#!/usr/bin/env python3
"""Refresh derived website assets; slide-figure exports optionally use PyMuPDF."""
import argparse
import hashlib
import json
from pathlib import Path, PurePosixPath
import posixpath
import shutil
import xml.etree.ElementTree as ET
from zipfile import ZipFile

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--thesis-root', type=Path, required=True)
parser.add_argument('--pdf-directory', type=Path, required=True,
                    help='Directory holding fresh LibreOffice exports of the three deliverables.')
parser.add_argument('--slides-pdf', type=Path,
                    help='Also refresh slide figures from this presentation PDF using the recorded crops (requires PyMuPDF).')
args = parser.parse_args()
site = Path(__file__).resolve().parents[1]
assets = site / 'assets'
source = args.thesis_root.resolve() / 'writing/tcc/Banner_IGARA_SystemC_EN.pptx'
ns = {'p': 'http://schemas.openxmlformats.org/presentationml/2006/main',
      'a': 'http://schemas.openxmlformats.org/drawingml/2006/main',
      'r': 'http://schemas.openxmlformats.org/officeDocument/2006/relationships',
      'asvg': 'http://schemas.microsoft.com/office/drawing/2016/SVG/main'}
with ZipFile(source) as package:
    slide = ET.fromstring(package.read('ppt/slides/slide1.xml'))
    picture = next(p for p in slide.findall('.//p:pic', ns)
                   if p.find('p:nvPicPr/p:cNvPr', ns).get('name', '').startswith('Exact workflow from final.odp'))
    svg = picture.find('.//asvg:svgBlip', ns)
    rid = svg.get('{%s}embed' % ns['r'])
    rels = ET.fromstring(package.read('ppt/slides/_rels/slide1.xml.rels'))
    target = next(r.get('Target') for r in rels if r.get('Id') == rid)
    part = str(PurePosixPath(posixpath.normpath('ppt/slides/' + target)))
    (assets / 'workflow.svg').write_bytes(package.read(part))

pdfs = {'Banner_IGARA_SystemC_EN.pdf': 'poster.pdf',
        'Press_Release_IGARA_SystemC_EN.pdf': 'press-release.pdf',
        'final.pdf': 'presentation.pdf'}
for original, destination in pdfs.items():
    shutil.copyfile(args.pdf_directory / original, assets / 'downloads' / destination)

provenance_path = assets / 'provenance.json'
provenance = json.loads(provenance_path.read_text()) if provenance_path.exists() else {}
if args.slides_pdf:
    try:
        import fitz
    except ImportError:
        raise SystemExit('Refreshing slide figures requires PyMuPDF: python3 -m pip install PyMuPDF')
    recipes = provenance.get('slide_figures', [])
    if not recipes:
        raise SystemExit('No slide-figure crop recipes are recorded in assets/provenance.json.')
    with fitz.open(args.slides_pdf) as presentation:
        for recipe in recipes:
            clip = fitz.Rect(*(value * 72 / 2.54 for value in recipe['crop_cm']))
            with fitz.open() as figure:
                page = figure.new_page(width=clip.width, height=clip.height)
                page.show_pdf_page(page.rect, presentation, recipe['slide'] - 1, clip=clip)
                target = site / recipe['asset']
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_bytes(page.get_svg_image(text_as_path=True).encode())
                recipe['sha256'] = hashlib.sha256(target.read_bytes()).hexdigest()
                recipe['width'], recipe['height'] = round(clip.width), round(clip.height)
    provenance['slide_figures_pdf_sha256'] = hashlib.sha256(args.slides_pdf.read_bytes()).hexdigest()

manifest = {}
for path in sorted([assets / 'workflow.svg', *list((assets / 'downloads').glob('*.pdf')),
                    *list((assets / 'figures').glob('*.svg'))]):
    manifest[str(path.relative_to(site))] = hashlib.sha256(path.read_bytes()).hexdigest()
provenance.update({
    'workflow_source': 'writing/slides/final.odp, slide 11; exact SVG embedded in the banner',
    'downloads_source': 'Current LibreOffice PDF exports of writing/tcc documents and writing/slides/final.odp',
    'sha256': manifest,
})
provenance_path.write_text(json.dumps(provenance, indent=2) + '\n')
print('Refreshed workflow, PDFs, provenance, and any requested slide figures.')

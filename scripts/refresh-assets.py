#!/usr/bin/env python3
"""Refresh derived website assets from the thesis deliverables; standard library only."""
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

manifest = {}
for path in sorted([assets / 'workflow.svg', *list((assets / 'downloads').glob('*.pdf'))]):
    manifest[str(path.relative_to(site))] = hashlib.sha256(path.read_bytes()).hexdigest()
(assets / 'provenance.json').write_text(json.dumps({
    'workflow_source': 'writing/slides/final.odp, slide 11; exact SVG embedded in the banner',
    'downloads_source': 'Current LibreOffice PDF exports of writing/tcc documents and writing/slides/final.odp',
    'sha256': manifest,
}, indent=2) + '\n')
print('Refreshed workflow, three PDFs, and provenance.json.')

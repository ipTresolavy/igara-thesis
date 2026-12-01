# IGARA thesis website

A self-contained English/Portuguese website for Igor Pontes Tresolavy’s thesis.
It uses plain HTML, CSS, and JavaScript, with local IBM Plex Sans and Charter fonts.
There is no package installation or build step.

## Preview locally

From this directory:

```sh
python3 -m http.server 8000
```

Open <http://localhost:8000>. The language buttons switch the full page, including
image descriptions and navigation labels. Share `?lang=en` or `?lang=pt` to select
a language explicitly. The English page also works without JavaScript.

## Publish using a separate GitHub Pages repository

The thesis source repository is private. A separate public repository lets you
publish these selected materials without publishing the rest of the thesis repo.
GitHub Pages is free for public repositories. Hosting directly from a private
repository depends on the GitHub plan.

1. Create a public repository in your account, for example `igara-thesis`.
2. Copy the **contents** of this directory into that repository’s root, including
   the hidden `.github` directory and `.nojekyll` file. Do not copy the whole thesis
   repository. Review the three PDFs under `assets/downloads` as the public downloads.
3. Commit and push the website files to that new repository.
4. Open **Settings → Pages**, then select **GitHub Actions** under **Build and deployment → Source**.
5. Open **Actions → Publish thesis website → Run workflow**.
6. When it succeeds, GitHub Pages shows the published address. With the example
   repository name it will be `https://iptresolavy.github.io/igara-thesis/`.

After edits, commit and push the updated website files and run the workflow again.
Publishing is manual: the supplied workflow does not deploy on every push.
Do not put `website/` itself at the repository root; `index.html` should be at the root.

Official instructions:
[creating a Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site),
[using GitHub Actions](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Edit content and appearance

- `index.html`: English text, section structure, download and repository links.
- `site.js`: Portuguese translations and the language switch. Keep translation keys
  aligned with the `data-i18n`, `data-i18n-alt`, and `data-i18n-aria` attributes in HTML.
- `styles.css`: colors, spacing, responsive layouts, typography.
- `assets/workflow.svg`: the exact workflow embedded in the banner, originally
  exported from `writing/slides/final.odp`, slide 11. It includes **Executable Models**.
- `assets/figures/`: exact vector crops of the runtime diagram (slide 27), specification-size
  graph (slide 17), and reception-cost graph (slide 18). Captions and image descriptions
  are translated; the original figure labels remain in English.
- `assets/downloads/`: the presentation, poster, and press release, all in English.
- `assets/fonts/`: fonts and their redistribution licenses.

The full thesis manuscript is not included: `writing/latex_project/FINAL/` currently
contains no final thesis PDF. Add a download link once the intended final manuscript
is ready to publish.

## Refresh generated assets from the thesis repository

First export the current banner, press release, and `final.odp` to PDF using
LibreOffice. Export into a directory accessible to your LibreOffice installation.
That directory should contain `Banner_IGARA_SystemC_EN.pdf`,
`Press_Release_IGARA_SystemC_EN.pdf`, and `final.pdf`.

Then run:

```sh
python3 scripts/refresh-assets.py \
  --thesis-root /absolute/path/to/thesis \
  --pdf-directory /absolute/path/to/exported-pdfs
```

The script extracts the banner’s SVG workflow, copies the PDF exports, and records
their SHA-256 digests in `assets/provenance.json`. It does not alter source documents.
SystemC/TLM evaluation results and the broader generation capability are described
separately; adding SystemVerilog generation does not change the scope of the
reported Linux-boot and performance measurements.

To also refresh the three figures from the presentation, install `PyMuPDF` in your
Python environment and add `--slides-pdf /absolute/path/to/exported-pdfs/final.pdf`
to the command above. Their slide numbers, crop boundaries, and file digests are
recorded in `assets/provenance.json`. This preserves the original plot data and
artwork while omitting slide headings and footers from the displayed crops.

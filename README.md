# Bangladesh Income Tax Act, 2023 — Interactive Legal Reference

A self-contained browser application generated from the uploaded `Income Tax 2023.PDF`.

## Run locally

1. Extract the ZIP file.
2. Open a terminal in the extracted `appdata` folder.
3. Run:

```bash
python -m http.server 8000
```

4. Open `http://localhost:8000` in your browser.

A local HTTP server is required because browsers restrict loading JSON data files from a `file://` URL.

## Included files

- `index.html` — responsive interactive application
- `sections.json` — detected section records, source PDF page numbers, extracted text and candidate cross-references
- `pages.json` — full extracted page text for all searchable PDF pages, including schedules and amendment notes
- `audit.json` — extraction counts, section-number gaps and validation notes
- `Income Tax 2023.PDF` — original source PDF for verification

## Implemented features

- Part- and chapter-wise collapsible navigation
- Full-text search across section text and all extracted PDF pages
- Bengali and Arabic numeral normalization for section searches
- Direct section navigation
- Internal links for references to detected sections
- Related-section chips for explicit references found in a section
- Bookmarks and recently viewed sections (browser local storage)
- Copy section, print section, and source PDF page navigation
- Responsive desktop/mobile layout and light/dark theme
- Extraction validation report

## Legal accuracy and extraction limitations

The source PDF is 244 pages. Automated extraction detected **339 section records**. The following section numbers were not reliably detected as standalone records: **20, 98, 103, 113, 164 and 341**. Some may be repealed or deleted; they are reported rather than fabricated and require manual review against the source PDF. The document contains OCR/layout artefacts such as split Bengali words, spacing irregularities and amendment markers. The app preserves extracted text and does not silently rewrite it.

Full-text search includes all extracted PDF pages, including schedules and amendment material. Section boundaries and cross-reference detection are automated and should be validated before official/legal reliance. Cross-reference links are created only for section numbers that have a detected record. The plain-language explanation panel is intentionally left unpopulated in this build to avoid presenting unverified AI interpretation as statutory text.

This is a functional extraction prototype and legal research aid, not a certified authoritative consolidation. Always verify legal wording against the supplied PDF and subsequent amendments.

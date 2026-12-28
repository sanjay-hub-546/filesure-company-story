# FileSure: Tell a Company's Story

Turns MCA-style filing records into a readable business story.

**Demonstration data only.** Nexora Technologies Private Limited, its CIN, people and figures are fictional. This is not an MCA record.

## Features
Company overview with a rule-based summary, financial charts and year-on-year table, year-by-year timeline, searchable and filterable filing history, explained data-quality findings, original JSON and report downloads, and loading your own JSON.

## Stack
HTML, CSS, JavaScript ES modules, Chart.js 4.4.1 (CDN). No build step or backend. Icons (Lucide) were left out to avoid a dependency.

## Folder structure
    index.html, serve.js
    src/data/        sample JSON
    src/services/    parsing and calculations, validation, story and timeline
    src/components/  rendering and charts
    src/utils/       formatting, dates, download
    tests/  docs/

## Data flow
filings.json → parseData → analyse (issues) and financialSeries (yearly rows) → render (summary, cards, charts, timeline, table, problems). See docs/ARCHITECTURE.md.

## Anomaly detection
Deterministic rules, listed in docs/DATA_VALIDATION.md. Confirmed errors are labelled separately from patterns to verify.

## Run
Needs Node.js 18 or newer. There are no packages to install.

    npm start        # open http://localhost:8000
    npm test

## Deploy (free)
- Vercel: import the repository, framework preset "Other", no build command, output directory `.`
- GitHub Pages: push, then Settings → Pages → deploy from branch, root folder.

## Known limitations
- Due dates assume an AGM on 30 September; extensions are not modelled.
- Thresholds for unusual changes are fixed (revenue 40%, profit 75%).
- Figures are read from AOC-4 records, in ₹ lakh; the first duplicate is used.
- Charts and web font need internet access. The tables still work without charts.
- Uploaded files get basic structure checks, not full schema validation.
- This is a screening aid, not an audit.

# Testing
`npm test` runs 8 tests with Node's built-in runner: calculations, gaps, every planted problem, date and due-date boundaries, director conflict, empty and invalid input, 5,000 records, and download content (with a stubbed DOM).

A separate headless Chromium check during development covered widths 1440, 1366, 768, 390 and 320px: no horizontal overflow or page errors, form filter and empty search state, byte-identical filings download, revenue chart values and 9 findings. Chart.js was served from a local copy and the web font was blocked. That script is not part of this package.

Not tested: real phones, Safari, Firefox, screen readers, live CDN loading, deployment, the report download button and file upload.

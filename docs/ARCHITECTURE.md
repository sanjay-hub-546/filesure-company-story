# Architecture
Static site with pure logic kept apart from the page.

| Module | Role |
|---|---|
| services/analysis.js | parsing, yearly series, year-on-year change |
| services/validation.js | detectors and `analyse` |
| services/story.js | timeline and summary |
| components/ui.js | DOM and charts |
| main.js | loading, errors, downloads |
| utils/ | formatting, strict dates, download |

Services never touch the DOM, so Node can test them. The downloaded filings file is the original loaded text, not a re-serialised copy. Loaded values are HTML-escaped before display.

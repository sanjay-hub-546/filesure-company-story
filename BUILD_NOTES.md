# Build notes
Built with AI assistance (Claude).

## Decisions
- Vanilla JavaScript: one page with local data does not justify a framework or build step.
- Detectors are pure functions returning one common issue shape.
- The original JSON text is kept for download.
- Missing values are null, and growth is not calculated across gaps or from a zero or negative base.

## Validation approach
Automated unit tests plus a one-off browser check (docs/TESTING.md).

## Issues during development
- The first browser check run exceeded the tool's time limit. The cause was not confirmed; it completed after adding timeouts and blocking the web font. No application code was changed.

## Known limitations
See README.md.

## My observations
(To be added after review.)

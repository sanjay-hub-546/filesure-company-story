# Data validation

| Rule | Severity | Type |
|---|---|---|
| Same year and form filed twice | Warning (Critical if details differ) | Error / verify |
| Missing AOC-4 figure | Warning | Error |
| Gap in financial years | Critical | Error |
| Filed after 29 Oct (AOC-4) or 28 Nov (MGT-7) | Warning | Verify |
| Impossible date, or before year end | Critical | Error |
| Revenue − expenses differs from PBT by over ₹1 L | Critical | Error |
| Revenue change over 40% or PAT change over 75% | Information | Verify |
| Appointment/resignation out of sequence | Critical | Error |
| Fewer than two directors after a resignation | Warning | Verify |

## Planted problems
Missing FY 2021-22; duplicate AOC-4 2022-23; late MGT-7 2023-24; PBT mismatch 2023-24; missing PAT 2024-25; revenue jump 2025-26; AOC-4 2020-21 dated before year end; MGT-7 2022-23 dated 31 November; single director after June 2023.

Records are never edited or deleted. Missing values are never treated as zero.

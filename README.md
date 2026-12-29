# FileSure – Tell a Company's Story

A web application that transforms complex MCA-style company filing records into a clear, understandable business story.

**Live Demo:** https://sanjay-hub-546.github.io/filesure-company-story/

**GitHub Repository:** https://github.com/sanjay-hub-546/filesure-company-story

> **Note:** This project uses fictional demonstration data. Nexora Technologies Private Limited, its CIN, directors, filings and financial figures are fictional and do not represent actual MCA records.

## Features

### 1. Company Overview
- Displays company master information.
- Shows incorporation details, company status and industry.
- Generates a readable company summary from the available data.

### 2. Financial Performance
- Revenue and expenses visualization.
- Profit after tax chart.
- Year-on-year financial comparisons.
- Financial performance table.
- Missing financial values remain missing rather than being treated as zero.

### 3. Year-by-Year Timeline
- Displays important company events.
- Shows filing activity across financial years.
- Highlights director appointments and resignations.

### 4. Filing History
- Searchable filing records.
- Filtering by financial year, form type and filing status.
- Filing descriptions and data-quality indicators.

### 5. Data Quality Analysis
The application uses rule-based validation to identify potential problems, including:

- Duplicate and multiple-version filings.
- Missing financial years.
- Missing financial information.
- Invalid calendar dates.
- Filings before the financial year ended.
- Late filing patterns.
- Financial inconsistencies.
- Unusual revenue and profit changes.
- Director record conflicts and board composition concerns.

Each finding explains what was detected, why it matters and how the application handled it.

Confirmed data errors are distinguished from patterns that require further verification.

### 6. JSON Downloads
- Download original filing data in JSON format.
- Download a separate data-quality report.
- Original uploaded JSON content is preserved for download.

### 7. Input Validation and Error Handling
- Validates JSON syntax and expected data structure.
- Checks essential filing fields and financial values.
- Validates consecutive financial-year ranges.
- Rejects files larger than 5 MB.
- Limits filing histories to 10,000 records.
- Displays understandable error messages for invalid inputs.
- Clears previously displayed company results when a new upload fails.

## Technology Stack

- HTML5
- CSS3
- JavaScript (ES Modules)
- Chart.js 4.4.1
- Node.js (local development server)
- Node.js built-in test runner

No frontend framework or build process is required.

## Project Structure

```text
filesure-company-story/
│
├── index.html
├── package.json
├── serve.js
├── README.md
├── BUILD_NOTES.md
│
├── src/
│   ├── components/
│   │   └── ui.js
│   │
│   ├── data/
│   │   └── filings.json
│   │
│   ├── services/
│   │   ├── analysis.js
│   │   ├── validation.js
│   │   └── story.js
│   │
│   ├── styles/
│   │   └── main.css
│   │
│   └── utils/
│       ├── download.js
│       └── format.js
│
├── tests/
│   └── app.test.js
│
└── docs/
    ├── ARCHITECTURE.md
    ├── DATA_VALIDATION.md
    └── TESTING.md
```

## How It Works

The application follows a modular processing pipeline:

1. Loads the sample filing data or accepts a user-uploaded JSON file.
2. Parses the JSON and validates its structure and essential fields.
3. Analyses financial records and generates yearly financial data.
4. Runs rule-based checks to identify data-quality issues.
5. Generates the company summary and year-by-year timeline.
6. Renders financial charts, filing history and detected problems.
7. Allows users to download the original JSON and quality report.

## Running Locally

### Prerequisites
- Node.js 18 or later.
- npm.

### Steps

Clone the repository:

```bash
git clone https://github.com/sanjay-hub-546/filesure-company-story.git
```

Navigate to the project directory:

```bash
cd filesure-company-story
```

Start the local development server:

```bash
npm start
```

Open the application:

```text
http://localhost:8000
```

### Run Tests

```bash
npm test
```

The project includes automated tests covering financial calculations, missing data, anomaly detection, input validation, large filing histories and JSON download preservation.

## Deployment

The application is deployed using GitHub Pages.

**Live URL:** https://sanjay-hub-546.github.io/filesure-company-story/

To deploy using GitHub Pages:

1. Open the GitHub repository.
2. Navigate to Settings → Pages.
3. Select Deploy from a branch.
4. Choose the `main` branch.
5. Select the root directory.
6. Save the configuration.

## Design Considerations

- Responsive layout for desktop and mobile devices.
- Clear visual hierarchy for financial information.
- Readable charts and filing tables.
- Understandable explanations of detected data problems.
- User-friendly input validation and error states.

## Known Limitations

- Filing due-date checks use assumed AGM dates; extensions and actual AGM dates are not modelled.
- Unusual financial changes are identified using fixed thresholds.
- The first AOC-4 record is used when duplicate records exist; all records remain available in the filing history and downloads.
- Financial figures are interpreted in ₹ lakh.
- Charts and web fonts require an internet connection.
- The application uses rule-based checks and does not replace professional auditing or legal verification.
- The project uses fictional demonstration data and is not connected to the MCA database.

## Purpose

This project demonstrates how complex company filing records can be transformed into an accessible business story through data processing, financial analysis, validation and visualization.

# Project Completion Review

## You

check whether the project is done according to the description?.... **A company’s story**\
**Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.**\
\
**FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.**\
\
**Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.**\
\
**There is one task. It takes about 3 hours. Send everything from the Send your work tab by Wednesday, 30 December at 11:59 pm India time.**\
\
**The task: tell a company’s story**\
**Companies file forms every year, and the raw list is hard to read. Build a page that turns one made-up company’s filings into a story a business owner understands in a minute. It should:**\
\
**Show what happened to the company, year by year**\
**Show how revenue and profit changed**\
**Find the problems hidden in the data, and tell the reader how you handled them**\
**Make it work as well on a phone as on a laptop**\
**Download the filings (JSON)**\
\
**Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).**\
\
**How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:**\
\
**How clear and pleasant it is to use, the first time, with no instructions**\
**Layout, typography, spacing and colour**\
**How it looks and works on a phone as well as on a laptop**\
**What it shows when the input is empty, wrong, or very long**\
**What to send**\
**Live link to the page. It must open for anyone, without signing in.**\
**Code repository. A public GitHub link, with all your code pushed.**\
**Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.**\
**A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.**\
**Without the AI chats and the video, the project is not reviewed.**\
\
**The video: show us your project, as you would in a live interview**\
**Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.**\
\
**We’d like to hear the story of your project:**\
\
**What you built. Open the page and use it, the way a customer would.**\
**How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.**\
**The decisions you made. What did you choose, and why? What did you decide against?**\
**How you steered the AI. What did you ask for, and where did you have to change its direction?**\
**What the AI got wrong. Show us a real example.**\
**How you fixed it. How did you notice, and what did you do?**\
**Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.**\
\
**If you read from a script, we can’t take your project forward, because we can’t tell what you understand.**\
\
**The next round: live, with your AI tools**\
**If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.**\
\
**What we look at**\
**Does it work? We know every problem we put in the data. We’ll check which ones you found.**\
**Is it well designed? Would a first-time visitor understand it and enjoy it?**\
**How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.**\
**Do you understand what you built? Can you explain it simply?**

## ChatGPT

I reviewed your uploaded **`filesure-company-story.zip`** against the complete FileSure take-home assignment.

My verdict: **Your project is functionally strong and covers most of the technical requirements. However, I would not call the submission 100% complete yet.** There are a few issues worth fixing before the final submission.

# 1. Requirement-by-requirement evaluation

**Overall project status**

**Mostly complete**

**85–90%**

My estimated completion assessment, not FileSure's official score.

---

Company story, year by year

**Pass**

Revenue and profit analysis

**Pass**

Data problem detection

**Pass**

Explain how problems were handled

**Pass**

Mobile responsiveness

**Implemented**

Download original JSON

**Pass**

Empty and invalid input

**Improve**

Very long input handling

**Improve**

Public GitHub repository

**Verify externally**

Live website

**Verify externally**

Full AI conversations

**Missing from ZIP**

Interview demonstration video

**Missing from ZIP**

# 2. What you have implemented correctly

I checked the actual source files, not just the README.

### A. Company story

**Implemented**

Your project includes:

- Company overview.
- CIN, industry and incorporation date.
- Company status.
- Financial year coverage.
- Filing records.
- Automatically generated company summary.
- Year-by-year company timeline.
- Director appointment and resignation events.

This satisfies the requirement to make company filings understandable to business owners.

### B. Financial analysis

**Implemented**

You have:

- Revenue and expenses chart.
- Profit after tax chart.
- Year-on-year change chart.
- Financial performance cards.
- Year-by-year financial table.

An important implementation detail: missing financial values are treated as missing, not as zero.

Your calculation logic also avoids calculating growth across missing years or from zero and negative previous values.

That is a good technical decision.

### C. Hidden problems in the data

**Implemented**

I checked your validation logic against the fictional data.

Your code detects these planted problems:

| Problem | Detection |
|---|---|
| Duplicate AOC-4 filing | **Pass** |
| Missing FY 2021-22 | **Pass** |
| Invalid November 31 date | **Pass** |
| Filing before financial year ended | **Pass** |
| Late MGT-7 filing | **Pass** |
| Financial inconsistency | **Pass** |
| Missing profit after tax | **Pass** |
| Unusual revenue increase | **Pass** |
| Director-related board issue | **Pass** |

This is particularly important because FileSure explicitly says they know the problems planted in their test data.

Your implementation finds all the problems that your test suite expects.

### D. Explaining how problems were handled

**Implemented**

Your `validation.js` doesn't simply display an error.

It explains:

1. What was detected.
2. Why it matters.
3. How it was handled.
4. Whether manual verification is recommended.

This is exactly the kind of explanation the assignment requests.

### E. JSON download

**Implemented**

You have two download options:

- Download Filings JSON.
- Download Quality Report.

Your implementation also preserves the original JSON text instead of unnecessarily reconstructing it.

That's a good architectural decision.

# 3. Actual issues I found

These are the areas I recommend addressing before submission.

**Issue 1: Invalid upload can leave old data visible**

**Important**

In `src/main.js`, your `load()` function displays an error when invalid JSON is uploaded.

However, it doesn't hide the previously rendered company report.

This can confuse users because they might see an error while the previous company's information remains on screen.

**Recommended fix:** When a new file fails validation, hide the previous report and show a clear error state.

---

**Issue 2: Very long input handling**

**Important**

You have a 5,000-record automated test, which is good.

However, the actual UI has no explicit file-size limit or user-friendly handling for exceptionally large files.

**Recommended fix:** Add reasonable upload-size validation and a clear message when a file is too large. Consider limiting expensive rendering for unusually large filing histories.

---

**Issue 3: Incomplete schema validation**

**Recommended**

`parseData()` checks whether the JSON contains a filings array and whether its entries are objects.

It does not comprehensively validate the fields within each filing or the company object.

**Recommended fix:** Validate essential fields and provide understandable error messages for malformed records.

---

**Issue 4: Financial-year validation**

**Recommended**

Your financial-year validation checks the format using a regular expression.

It doesn't verify that the ending year is actually the year following the starting year.

**Recommended fix:** Reject invalid financial-year ranges rather than silently processing them.

# 4. Automated test results

I extracted your ZIP and executed the actual test command:

```bash
npm test
```

**Automated test execution**

**Passed**

**8/8**

Tests passed

**0**

Tests failed

---

All eight tests passed, including:
- Financial calculations.
- Missing financial years.
- Planted data problems.
- Invalid dates.
- Director conflicts.
- Empty and invalid input.
- 5,000-record history.
- JSON download preservation.

One qualification: your `docs/TESTING.md` describes a separate browser test, but that test script isn't included in the ZIP. I independently verified the Node test suite, not that entire browser-testing procedure.

# 5. Assessment against FileSure's marking scheme

This is my estimated assessment of the current code, not an official prediction.

| Category | Maximum | My estimate |
|---|---:|---:|
| AI steering | 35 | Cannot assess from code alone |
| System architecture | 20 | 17 |
| Functionality | 20 | 17 |
| Presentation | 15 | 12 |
| Design | 10 | 8 |
| **Total excluding AI steering uncertainty** | **65** | **54** |

Your architecture is sensible:

- Vanilla JavaScript instead of unnecessary framework complexity.
- Separate analysis and validation services.
- Separate UI rendering.
- Reusable utility functions.
- Automated tests.
- Documentation.

The biggest unknown is AI steering, because FileSure explicitly wants to inspect your actual AI conversations.

# 6. Submission requirements still to verify

Your uploaded ZIP does not contain the following:

**AI conversations**

**Required**

FileSure explicitly requires complete, unedited AI conversations.

Create an `ai-chats` folder in your GitHub repository and include the actual exported Markdown conversations.

Do not substitute your BUILD_NOTES.md for these exports.

---

**Demonstration video**

**Required**

Record a 5-minute demonstration, ideally covering:

- Open the website and use it as a customer.
- Show the financial charts.
- Explain the detected data problems.
- Demonstrate JSON downloading.
- Explain your architectural decisions.
- Show one genuine AI mistake and how you corrected it.

Remember, FileSure specifically says not to read an AI-written script.

---

**Public GitHub and live website**

**Verify**

Your ZIP contains deployment instructions, but I cannot establish from the ZIP alone that your current GitHub repository and deployed website are accessible to everyone.

# 7. My final recommendation

I would prioritize these changes:

1. Fix the invalid-upload behaviour.
2. Improve validation for malformed and very large JSON files.
3. Validate financial-year ranges.
4. Export and push your complete AI conversations.
5. Prepare and record your genuine demonstration video.
6. Verify that the live website and GitHub repository are publicly accessible.

**One important point:** Don't unnecessarily rebuild the entire project. Your existing architecture and core functionality are already in place.

The next useful step is to inspect your actual deployed website against the design and usability requirements, because the ZIP review cannot fully establish how the final website looks and behaves in a real browser.

## You

Just leave the submission requirements and then you said you found some actual issues in the zip file I have uploaded, right? So can you fix those four issues and give the updated zip file

## ChatGPT

Done! I've fixed all four issues in your original project without rebuilding or unnecessarily changing its existing architecture.

**filesure-company-story-updated.zip**

Updated project · ZIP archive · 19 KB

**Ready**

### What I fixed

| Issue | Fix |
|---|---|
| Previous report visible after invalid upload | Previous report is cleared |
| Very large JSON files | 5 MB file-size limit and 10,000-record limit |
| Incomplete schema validation | Field-specific validation and error messages |
| Invalid financial-year ranges | Consecutive-year validation |

### Testing after fixes

**Automated tests**

**All passed**

**11 / 11**

- Original 8 tests passed.
- 3 additional regression tests passed.
- Local server startup verified.

**Important:** Replace your existing project files with the contents of this updated ZIP before pushing the changes to GitHub.

Your original project structure and existing functionality have been preserved.

## You

Can you give me the comments that have to be given in the terminal for checking the project to run in the localhost?

## ChatGPT

Follow these steps in **VS Code terminal** to run your updated FileSure project locally.

### 1. Extract the updated ZIP

Extract `filesure-company-story-updated.zip` and open the extracted `filesure-company-story` folder in VS Code.

### 2. Open terminal

Press `Ctrl + `` in VS Code.

### 3. Run these commands one by one

**Command 1 – Check Node.js**

```powershell
node -v
```

**Command 2 – Check npm**

```powershell
npm -v
```

**Command 3 – Start the project**

```powershell
npm start
```

### 4. Open your localhost

You should see:

```text
FileSure Company Story running at http://localhost:3000
```

Open this address in Chrome:

**Local website**

[http://localhost:3000](http://localhost:3000)

### 5. Run automated tests

Open another VS Code terminal (`Ctrl + Shift + ``) and execute:

```powershell
npm test
```

Expected result:

```text
11 tests
11 pass
0 fail
```

### 6. What to check on the website

- [ ] Company overview loads correctly.
- [ ] Year-by-year timeline displays.
- [ ] Revenue and profit charts display.
- [ ] Data quality issues are identified.
- [ ] Original JSON downloads successfully.
- [ ] Quality report downloads successfully.
- [ ] Invalid JSON upload displays an error.
- [ ] Previous report disappears after invalid upload.
- [ ] Large files display a size error.

**Important:** Don't run `npm start` from the parent folder. Run it inside the folder containing `package.json`.

If you encounter any terminal error, send me a screenshot and I'll help you fix it.

## You

i need to test the another json file so give me the dtas of what i need to put

## ChatGPT

Let's test your FileSure application with a **completely different fictional company**. This will help you verify whether the application works with data other than its default sample.

### Test company: BluePeak Technologies Private Limited

Create a new file called `bluepeak-test.json`, paste the following JSON into it, and save it.

**Valid test JSON**

```json
{
  "company": {
    "name": "BluePeak Technologies Private Limited",
    "cin": "U72900TN2019PTC128456",
    "industry": "Information Technology",
    "incorporationDate": "2019-06-15",
    "status": "Active"
  },
  "filings": [
    {
      "id": "BP001",
      "formType": "AOC-4",
      "financialYear": "2021-22",
      "filingDate": "2022-10-15",
      "srn": "SRN10001",
      "financials": {
        "revenue": 2500000,
        "totalExpenses": 1800000,
        "profitBeforeTax": 700000,
        "profitAfterTax": 520000
      }
    },
    {
      "id": "BP002",
      "formType": "MGT-7",
      "financialYear": "2021-22",
      "filingDate": "2022-11-10",
      "srn": "SRN10002"
    },
    {
      "id": "BP003",
      "formType": "AOC-4",
      "financialYear": "2022-23",
      "filingDate": "2023-10-20",
      "srn": "SRN10003",
      "financials": {
        "revenue": 3800000,
        "totalExpenses": 2700000,
        "profitBeforeTax": 1100000,
        "profitAfterTax": 825000
      }
    },
    {
      "id": "BP004",
      "formType": "MGT-7",
      "financialYear": "2022-23",
      "filingDate": "2023-11-15",
      "srn": "SRN10004"
    },
    {
      "id": "BP005",
      "formType": "AOC-4",
      "financialYear": "2023-24",
      "filingDate": "2024-10-15",
      "srn": "SRN10005",
      "financials": {
        "revenue": 5500000,
        "totalExpenses": 3900000,
        "profitBeforeTax": 1600000,
        "profitAfterTax": 1200000
      }
    },
    {
      "id": "BP006",
      "formType": "MGT-7",
      "financialYear": "2023-24",
      "filingDate": "2024-11-15",
      "srn": "SRN10006"
    },
    {
      "id": "BP007",
      "formType": "AOC-4",
      "financialYear": "2024-25",
      "filingDate": "2025-10-20",
      "srn": "SRN10007",
      "financials": {
        "revenue": 7200000,
        "totalExpenses": 5100000,
        "profitBeforeTax": 2100000,
        "profitAfterTax": 1575000
      }
    },
    {
      "id": "BP008",
      "formType": "MGT-7",
      "financialYear": "2024-25",
      "filingDate": "2025-11-15",
      "srn": "SRN10008"
    }
  ],
  "directorEvents": [
    {
      "name": "Rahul Sharma",
      "din": "01234567",
      "action": "Appointed",
      "date": "2019-06-15"
    },
    {
      "name": "Priya Kumar",
      "din": "01234568",
      "action": "Appointed",
      "date": "2020-01-10"
    },
    {
      "name": "Arun Kumar",
      "din": "01234569",
      "action": "Appointed",
      "date": "2022-05-10"
    },
    {
      "name": "Arun Kumar",
      "din": "01234569",
      "action": "Resigned",
      "date": "2024-03-15"
    }
  ]
}
```

### How to test it

1. Open Notepad or VS Code.
2. Paste the JSON above.
3. Save it as `bluepeak-test.json`.
4. Open your FileSure localhost.
5. Find the JSON upload option.
6. Upload `bluepeak-test.json`.

### Expected financial results

These are the values your application should display if it processes the data correctly.

| Financial year | Revenue | Profit after tax |
|---|---:|---:|
| 2021–22 | ₹25 lakh | ₹5.2 lakh |
| 2022–23 | ₹38 lakh | ₹8.25 lakh |
| 2023–24 | ₹55 lakh | ₹12 lakh |
| 2024–25 | ₹72 lakh | ₹15.75 lakh |


BluePeak Technologies, fictional test data. Values in ₹ lakh.

| Year | Revenue |
| --- | ---: |
| 2021–22 | 25 lakh |
| 2022–23 | 38 lakh |
| 2023–24 | 55 lakh |
| 2024–25 | 72 lakh |


### What I want you to verify

- [ ] Does the company name change?
- [ ] Does the timeline show all four financial years?
- [ ] Are revenue and profit charts updated?
- [ ] Are director appointments and resignation displayed?
- [ ] Does the JSON download contain BluePeak's data?
- [ ] Does the quality report download work?

**Important:** This is clean fictional data, so it should not generate the same planted errors as your original test dataset. It tests whether the application can process a different company's records.

---

If you want, I can:

- Proporcionar JSON completo de prueba
- Ayúdame a crear más datos de prueba
- Explica el formato JSON requerido
# QA Test Base Terms
---

## 1. Test Scenario

A high-level list of *what* to test. In a spreadsheet or tracker, it usually has very few columns.

* **Typical Columns:** `Scenario ID` | `Module / Feature` | `Test Scenario Description` | `Priority`
* **How to spot it:** Short, broad statements (e.g., *"Verify checkout with discount codes"*). No step-by-step clicks or
  exact input values.

## 2. Test Case

A detailed, repeatable script of *how* to test a single condition. Usually stored as a table or structured form.

* **Typical Columns:** `Test Case ID` | `Scenario ID` | `Preconditions` | `Test Steps` | `Test Data` |
  `Expected Result` | `Actual Result` | `Status (Pass/Fail)`
* **How to spot it:** Numbered action steps, specific inputs, and a clear **Expected Result** + **Status** column to
  record whether it passed or failed.

## 3. Bug Report (Defect Report)

A record of *something that broke* during testing. Usually a ticket/form rather than a multi-row table, though each
field acts like a column/attribute.

* **Typical Fields / Columns:** `Bug ID` | `Summary / Title` | `Environment / Test Data` | `Steps to Reproduce` |
  `Expected Result` | `Actual Result` | `Severity` | `Priority` | `Attachments / Evidence`
* **How to spot it:** Focuses on a **failure that already happened** (`Actual Result` contradicts `Expected Result`) and
  includes `Severity` and `Priority` (like in your `BUG_REPORT (5).pdf` file).

## 4. RTM (Requirements Traceability Matrix)

A **mapping table** that proves every requirement has test coverage (and shows related defects).

* **Typical Columns:** `Requirement ID` | `Requirement Description` | `Test Case ID(s)` | `Test Execution Status` |
  `Defect / Bug ID(s)`
* **How to spot it:** Its main job is **cross-referencing IDs**—linking business/system requirements to test cases and
  bug IDs so nothing is missed.

## 5. Test Report (Test Summary Report)

A **summary document** (often using summary tables and charts) written after a test cycle or release.

* **Typical Sections / Table Columns:** `Module / Suite` | `Total Cases` | `Passed` | `Failed` | `Blocked` |
  `Pass Rate (%)` | `Open Critical/Major Bugs` | `Release Recommendation`
* **How to spot it:** Aggregates **counts, percentages, and overall health** across many tests rather than detailing one
  step-by-step script or one single bug.

---

## Side-by-Side Column Comparison

| Artifact          | Usually a Table?            | Signature Columns / Fields That Give It Away                                  | Main Purpose                               |
|-------------------|-----------------------------|-------------------------------------------------------------------------------|--------------------------------------------|
| **Test Scenario** | Often (simple list)         | `Scenario ID`, `Feature`, `Scenario Description`                              | Define *what* flows to test                |
| **Test Case**     | Very often                  | `TC ID`, `Preconditions`, `Steps`, `Test Data`, `Expected Result`, `Status`   | Define *how* to execute & verify a test    |
| **Bug Report**    | Usually a form/ticket       | `Bug ID`, `Steps to Reproduce`, `Expected vs. Actual`, `Severity`, `Priority` | Document and track a defect                |
| **RTM**           | Almost always               | `Req ID`, `Test Case ID`, `Status`, `Bug ID`                                  | Map requirements to tests & bugs           |
| **Test Report**   | Mix (summary tables + text) | `Total`, `Passed`, `Failed`, `Pass %`, `Defect Summary`, `Go/No-Go`           | Report overall testing results & readiness |

---

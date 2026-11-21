# QA PROJECT FORMAT RULES (SAVE & COPY)

## Global Rules Across All Artifacts

* Follow any exact template given by your course first.
* Never put passwords, API keys, tokens, or sensitive credentials inside files or Git commits.
* Keep IDs consistent across all files (`TS_xxx` → `TC_xxx` → `BUG_xxx` / `REQ-xxx`).
* Never invent fake bugs if none are found; if a test fails, document the real cause instead of deleting/skipping the
  test.

---

## 1. Test Plan

* **Format:** Structured document (`.md`, `.docx`, or `.pdf`) with clear headings and short supporting tables.
* **Required Sections (1–13 in order):**

1. Project Introduction
2. Application Overview
3. Testing Objectives
4. Scope of Testing
5. Features to be Tested
6. Features Not to be Tested
7. Testing Approach and Strategy
8. Testing Types
9. Test Environment
10. Testing Tools
11. Roles and Responsibilities
12. Entry and Exit Criteria
13. Risks and Assumptions

* **Value Style:** Concrete, realistic scope, clear tool/environment details, and measurable entry/exit conditions.

---

## 2. Test Scenarios

* **Format:** Table (`.xlsx` sheet or Markdown/Doc table) stating *what* to test at a high level (no click-by-click
  scripts).

* **Columns & Values:**
* `Scenario ID` — Unique ID (e.g., `TS_001`)
* `Module / Feature` — Target app feature/flow
* `Scenario Type` — `Positive`, `Negative`, `Validation`, or `Boundary`
* `Test Scenario Description` — Clear, meaningful, testable flow statement
* `Priority` — `High`, `Medium`, or `Low`

* **Coverage Rule:** Include positive, negative, validation, and boundary scenarios across in-scope features.

---

## 3. Test Cases

* **Format:** Table (`.xlsx` sheet or Markdown/Doc table) defining *how* to test one specific condition/path at a time.

* **Columns & Values:**
* `Test Case ID` — Unique ID (e.g., `TC_001`)
* `Scenario ID` — Linked scenario ID (e.g., `TS_001`)
* `Module / Feature` — Target module
* `Test Type` — `Positive` or `Negative`
* `Priority` — `High`, `Medium`, or `Low`
* `Preconditions` — Setup/state required before execution
* `Test Data` — Exact inputs, accounts, or options used
* `Test Steps` — Numbered, step-by-step execution actions
* `Expected Result` — Exact expected outcome
* `Actual Result` — Observed outcome during execution
* `Status` — `Pass`, `Fail`, or `Blocked`

---

## 4. Manual Testing (Test Execution Report)

* **Format:** Summary overview + execution results table (`.md`, `.docx`, `.pdf`, or `.xlsx`).
* **Summary Block Values:** Total Test Cases, Passed, Failed, Blocked, Pass Rate (%), Environment summary, Key
  Observations/Blockers, and Evidence references (or coverage explanation if zero bugs were found).

* **Table Columns & Values:**
* `Test Case ID` — Matches Test Cases table
* `Scenario ID` — Linked scenario ID
* `Module / Feature` — Feature tested
* `Environment` — Browser/OS/URL/build used
* `Actual Result` — What actually happened
* `Status` — `Pass`, `Fail`, or `Blocked`
* `Bug ID` — Linked defect ID (e.g., `BUG_001`) or `None`

---

## 5. Bug Reports (Including Reproduction Steps)

* **Format:** Structured report/ticket document (`.md`, `.docx`, or `.pdf`) per defect or grouped cleanly in one bug
  report file; reproduction steps go **inside each Bug Report** (no separate reproduction guide file needed).

* **Required Fields & Values:**
* `Bug ID & Title` — Clear title naming component + broken behavior (e.g.,
  `BUG_001: [Filter] Product sort dropdown fails`)
* `Module / Feature` — Affected feature
* `Environment & Test Data` — Browser/version, URL, credentials/inputs
* `Preconditions` — State before reproducing
* `Steps to Reproduce` — Numbered steps to recreate the defect reliably
* `Expected Result` — What should happen
* `Actual Result` — What actually happens
* `Severity & Priority` — Rating + short reason (e.g., `Severity: Major`, `Priority: High`)
* `Evidence` — Screenshot/attachment reference
* `Retest Status` — Status after re-test where possible (e.g., `Open`, `Retested - Failed`, `Retested - Passed`)

---

## 6. RTM (Requirement Traceability Matrix)

* **Format:** Cross-reference table (`.xlsx` sheet or Markdown/Doc table) proving coverage from requirements/scenarios
  to test cases and defects.

* **Columns & Values:**
* `Requirement ID` — Requirement or feature flow ID (e.g., `REQ-01`)
* `Requirement / Flow` — Short description of requirement or workflow
* `Scenario ID(s)` — Linked scenario ID (s)
* `Test Case ID(s)` — Linked test case ID (s)
* `Execution Status` — `Pass`, `Fail`, `Blocked`, or `Pending`
* `Bug ID(s)` — Linked defect ID (s) or `None`

---

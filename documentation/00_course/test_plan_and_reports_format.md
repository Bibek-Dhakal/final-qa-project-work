# QA PROJECT FORMAT RULES (FINAL VERSION)

## Global Rules Across All Artifacts

* Follow any exact template given by your course first. Add only what the project PDF requires and the template lacks.
* Never put passwords, API keys, tokens, or sensitive credentials inside files or Git commits. Public demo logins (e.g.,
  SauceDemo's published users) may be listed; anything private uses a placeholder such as
  `<TEST_USER_PASSWORD>`.
* **ID convention (no spaces, module name inside the ID):**
    * Requirement: `REQ-01`
    * Scenario: `TS_LOGIN_001`
    * Test case: `TC_LOGIN_001_001`
    * Bug: `BUG_001`
* Keep IDs consistent across all files (`REQ` → `TS` → `TC` → `BUG`).
* Run-level information (Tester, dates, environment, build) is written **once in the header/summary block**, not
  repeated in every row.
* Never invent fake bugs if none are found; if a test fails, document the real cause instead of deleting or skipping
  the test. Explain the coverage performed when zero bugs are found.
* Allowed test statuses everywhere: `Pass`, `Fail`, `Blocked` (`Pending` only in the RTM before execution; nothing
  may remain `Pending` or not run at submission).

**Phase of each artifact:**

| Artifact                  | Phase                                               |
|---------------------------|-----------------------------------------------------|
| Test Plan, Test Scenarios | Pre-execution                                       |
| Test Cases, RTM           | Both (designed before; result columns filled after) |
| Bug Reports               | During execution (updated at retest)                |
| Test Execution Report     | Post-execution                                      |

---

## 1. Test Plan

* **Format:** Structured document (`.md`, `.docx`, or `.pdf`) with clear headings and short supporting tables.
* **Document Header Block (Top of Page 1):** `Project / Feature`, `Category`, `Version`, `Prepared By`, `Reviewed By`,
  `Approved By`, `Date`.
* **Required Sections (1–13 in order):**
    1. **Project Introduction** (include a short Background: project context and value of the tested module)
    2. **Application Overview** (business purpose, user roles, core workflows)
    3. **Testing Objectives**
    4. **Scope of Testing**
    5. **Features to be Tested** (In-Scope modules, lettered A, B, C... without skipping)
    6. **Features Not to be Tested** (Out-of-Scope items + rationale)
    7. **Testing Approach and Strategy** (include test design techniques such as Boundary Value Analysis, Equivalence
       Partitioning, State Transition, and Error Guessing, plus defect workflow:
       `New -> Open -> Fixed -> Retested -> Closed`, and what is logged in the bug log)
    8. **Testing Types** (only types actually performed: Functional, Smoke, Sanity, Regression, UI/UX, API,
       Controlled Performance, UI/API/Hybrid Automation; do not list unit, A/B, or alpha/beta testing)
    9. **Test Environment** (browsers/versions, OS, URLs, test accounts/data setup; no private credentials)
    10. **Testing Tools** (Manual tracking, Postman, JMeter, Playwright/Cypress/Selenium, Git/GitHub)
    11. **Roles and Responsibilities**
    12. **Entry and Exit Criteria** (measurable, e.g., "all test cases executed; zero open Critical/Blocker bugs")
    13. **Risks and Assumptions** (risks with mitigation, explicit assumptions, and high-level schedule/effort
        estimate; a Gantt chart is optional)
* **Performance note:** Controlled, small-volume JMeter runs only. No stress, spike, or high-volume load against
  public services (e.g., ReqRes) without explicit authorization.
* **Value Style:** Concrete, realistic scope, clear tool/environment details, and measurable entry/exit conditions.

---

## 2. Test Scenarios

* **Format:** Table (`.xlsx` sheet or Markdown/Doc table) stating *what* to test at a high level (no click-by-click
  scripts).
* **Columns & Values:**
    * `Scenario ID` — Unique ID (e.g., `TS_LOGIN_001`)
    * `Module / Feature` — Target app feature/flow
    * `Scenario Type` — `Positive`, `Negative`, `Validation`, or `Boundary`
    * `Test Scenario Description` — Clear, meaningful, testable flow statement
    * `Priority` — `High`, `Medium`, or `Low`
* **Coverage Rule:** Include positive, negative, validation, and boundary scenarios across in-scope features.

---

## 3. Test Cases

* **Format:** Table (`.xlsx` sheet or Markdown/Doc table) defining *how* to test one specific condition/path at a time.
  One sheet per module is allowed.
* **Sheet Header / Summary Block (once per sheet):** `Project`, `Module / Feature`, `Prepared By`, `Tester`,
  `Testing Start Date`, `Testing End Date`, `Environment`, `Reviewed By`, `Review Date`, `Notes`, plus status counts
  (`Pass`, `Fail`, `Blocked`, `Total`, `Completed`, `Remaining`) calculated with formulas, and an Abbreviation Legend
  (`TS` = Test Scenario, `TC` = Test Case, `N/A` = Not applicable).
* **Columns & Values (class template order):**
    * `Scenario ID` — Linked scenario ID (e.g., `TS_LOGIN_001`)
    * `Test Scenario` — Scenario description
    * `Test Case ID` — Unique ID (e.g., `TC_LOGIN_001_001`)
    * `Test Case Title` — Short title summarizing the exact check
    * `Test Type` — `Positive` or `Negative`
    * `Preconditions` — Setup/state required before execution
    * `Test Steps` — Numbered, step-by-step execution actions
    * `Post-Condition` — Expected system state after test completion
    * `Test Data` — Exact browser/URL, accounts, or inputs used
    * `Expected Result` — Exact expected outcome
    * `Actual Result` — Observed outcome during execution *(filled during execution)*
    * `Status` — `Pass`, `Fail`, or `Blocked` *(filled during execution)*
    * `Remarks / Bug ID` — Notes or linked defect ID (e.g., `BUG_001`); a failed test must link a bug
    * `Priority` — `High`, `Medium`, or `Low`

---

## 4. Manual Testing (Test Execution Report)

* **Format:** Summary overview + per-module summary table + execution results table (`.md`, `.docx`, `.pdf`, or
  `.xlsx`).
* **Summary Block Values (all fields filled, none left blank):** Project/Module Name, Tester, Execution Dates,
  Environment Summary, Build/Version, Total Test Cases, Passed, Failed, Blocked, Completed, Remaining, Pass Rate (%),
  Abbreviation Legend, Key Observations/Blockers, and Evidence references (or coverage explanation if zero bugs were
  found).
* **Per-Module Summary Table Columns:**
    * `Module / Feature`
    * `Total Test Cases`
    * `Passed`
    * `Failed`
    * `Blocked`
    * `Pass %`
    * `Bugs Found`
* **Execution Results Table Columns & Values:**
    * `Test Case ID` — Matches Test Cases table
    * `Scenario ID` — Linked scenario ID
    * `Module / Feature` — Feature tested
    * `Test Case Title` — Short title from Test Cases table
    * `Environment` — Browser/OS/URL/build used
    * `Actual Result` — What actually happened
    * `Status` — `Pass`, `Fail`, or `Blocked`
    * `Bug ID` — Linked defect ID (e.g., `BUG_001`) or `None`
    * `Evidence Link` — Screenshot/recording/report reference

---

## 5. Bug Reports (Including Reproduction Steps)

* **Format:** Structured report/ticket document (`.md`, `.docx`, or `.pdf`) per defect or grouped cleanly in one bug
  report file; reproduction steps go **inside each Bug Report** (no separate reproduction guide file needed).
* **Required Fields & Values:**
    * `Bug ID & Title` — Clear title naming component + broken behavior (e.g.,
      `BUG_001: [Filter] The product filter dropdown does not work on the main dashboard`)
    * `Module / Feature` — Affected feature
    * `Test Case ID` — Test case where the defect was found
    * `Preconditions` — State before reproducing
    * `Steps to Reproduce` — Numbered steps with the exact URL and UI text strings
    * `Expected Result` — What should happen
    * `Actual Result` — What actually happens
    * `Severity` — Rating (`Blocker`, `Critical`, `Major`, `Minor`) + brief technical/user impact reason
    * `Priority` — Rating (`High`, `Medium`, `Low`) + brief business/urgency reason
    * `Status` — `New`, `Open`, `Fixed`, `Retest`, `Closed`, or `Reopened`
    * `Test Data & Environment` — Exact browser/version, OS, URL, inputs used (no private credentials)
    * `Evidence` — Screenshot/attachment reference
    * `Reported By` — Name of the reporter
    * `Date Reported` — Date the defect was logged
    * `Retest Status` — Status after re-test where possible (e.g., `Open`, `Retested - Failed`, `Retested - Passed`)
    * `Retest Date` — Date of re-test
* **Self-Check Before Submitting (peer-review checklist):**
    * Is the bug clearly written, with title, steps, and UI text matching exactly?
    * Are the URL and test data identical in the steps and the Test Data section?
    * Are severity and priority each justified with a reason?
    * Is it a real defect and not expected behavior or a false positive?
    * Is the evidence attached and does it show the problem?

---

## 6. RTM (Requirement Traceability Matrix)

* **Format:** Cross-reference table (`.xlsx` sheet or Markdown/Doc table) proving coverage from requirements/scenarios
  to test cases and defects.
* **Rule:** `Requirement ID` must never be `N/A`. If the app has no formal requirements, derive one `REQ-xx` per
  feature/workflow.
* **Columns & Values:**
    * `SN` — Serial number (`1, 2, 3...`)
    * `Requirement ID` — Requirement or feature flow ID (e.g., `REQ-01`)
    * `Requirement / Flow Description` — Short description of requirement or workflow
    * `Scenario ID(s)` — Linked scenario ID (s)
    * `Test Case ID(s)` — Linked test case ID (s)
    * `Test Case Title` — Linked test case title (s)
    * `Execution Status` — `Pass`, `Fail`, `Blocked`, or `Pending` *(update after execution)*
    * `Bug ID(s)` — Linked defect ID (s) or `None`

---

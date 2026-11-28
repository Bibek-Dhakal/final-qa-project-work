# MASTER TEST PLAN — QA APPRENTICESHIP CAPSTONE

| Field | Details |
| :--- | :--- |
| **Project / Feature** | QA Apprenticeship Capstone — Automation Exercise (`https://automationexercise.com/`) & ReqRes API (`https://reqres.in/`) |
| **Category** | E-Commerce Web Application & REST API Quality Assurance |
| **Version** | 1.0 |
| **Prepared By** | Pratishtha Dhakal |
| **Reviewed By** | Course Mentor / QA Reviewer |
| **Approved By** | Course Mentor / QA Lead |
| **Date** | 2026-11-21 |

**Document ID:** TP-QA-2026-001

---

## 1. Project Introduction

**Background:** Modern e-commerce platforms rely on seamless coordination between user-facing storefront workflows (registration, authentication, product discovery, cart calculation, and checkout) and backend REST services. Failures in form validation, cart pricing, or API contract enforcement directly impact customer trust and revenue. This capstone project evaluates the end-to-end quality of **Automation Exercise** and **ReqRes** across manual QA, API testing, controlled performance testing, and cross-browser automation.

This Master Test Plan defines the test strategy, scope, schedule, deliverables, environment, risk mitigation, and exit criteria for the **QA Apprenticeship Capstone Project**. The project validates an end-to-end e-commerce web application alongside RESTful backend services using Manual Testing, API Testing (Postman), Controlled Performance Testing (JMeter), and Cross-Browser + Hybrid Test Automation (Playwright with TypeScript).

## 2. Application Overview

- **Business Purpose:**
  - **Automation Exercise (`https://automationexercise.com/`):** A full-featured e-commerce web platform supporting end-to-end online retail shopping workflows alongside documented public REST endpoints (`/api/*`).
  - **ReqRes (`https://reqres.in/`):** A hosted REST API service providing predictable CRUD endpoints (`/api/users`), authentication simulation (`/api/register`, `/api/login`), `x-api-key` header authorization, and standardized HTTP status responses (`200`, `201`, `204`, `400`, `401`, `404`).
- **User Roles:**
  - **Guest Visitor:** Can browse products, search/filter catalogue, manage shopping cart items, and is prompted to register/login upon checkout.
  - **Registered Customer:** Can create an account, log in/out, complete checkout with delivery/billing address verification, place orders, download invoices, and delete their account.
  - **REST API Consumer:** Automated/Postman client authenticating via `x-api-key` (ReqRes) or form-encoded endpoints (Automation Exercise).
- **Core Workflows:** User Registration & Account Deletion -> Login/Logout -> Product Browsing, Search & Filtering -> Shopping Cart Management -> Authenticated Checkout & Invoice Download -> REST API CRUD & Hybrid API+UI Lifecycle.

## 3. Testing Objectives

1. Verify core e-commerce user journeys function accurately across major desktop browsers (Chromium & Firefox).
2. Ensure robust input validation, boundary behavior, and graceful error handling on forms and APIs.
3. Validate REST API correctness, schema integrity, response times, and authentication enforcement.
4. Establish a safe, repeatable baseline performance profile for `GET /api/users?page=2`.
5. Deliver a maintainable, zero-secret, deterministic Playwright TypeScript automation suite integrating UI, API, and Hybrid workflows.

## 4. Scope of Testing

Testing covers **5 core functional modules** of Automation Exercise (`REQ-01` User Registration & Deletion, `REQ-02` Authentication, `REQ-03` Product Catalogue & Search, `REQ-04` Shopping Cart, `REQ-05` Checkout & Payment) plus **3 API functional groups** on ReqRes (Users CRUD, Auth Register/Login, Negative & Auth Error Handling).

## 5. Features to be Tested

A. **User Registration & Account Deletion (`REQ-01`):** New user signup, duplicate email rejection, input validation, account creation confirmation, and account deletion cleanup.
B. **Authentication (`REQ-02`):** Valid login (`Logged in as <username>`), invalid credential error handling, blank field validation, and session logout.
C. **Product Catalogue, Search & Filters (`REQ-03`):** All Products listing, product detail view, keyword search (`Blue Top`, `Tshirt`), non-existent/empty keyword handling, Category and Brand sidebar filtering.
D. **Shopping Cart Management (`REQ-04`):** Adding single and multiple products, quantity/price/total calculation, quantity boundary checks (`4`, `0`, `-1`), removing products, and empty cart state.
E. **Checkout, Payment & Invoice (`REQ-05`):** Guest checkout modal guard, authenticated checkout & delivery address display, payment form validation, order confirmation (`ORDER PLACED!`), and invoice download (`invoice.txt`).
F. **REST API Endpoints (Postman & Playwright):** `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, auth endpoints, missing/invalid `x-api-key` validation, and malformed JSON handling.
G. **Hybrid Workflows (API + UI):** API account provisioning -> UI login & cart price cross-verification -> API teardown.

## 6. Features Not to be Tested

- **Heavy Load, Stress, Spike, or Endurance Testing:** Explicitly excluded to protect shared public servers (`automationexercise.com` and `reqres.in`) from service disruption or rate-limit bans.
- **Security / Penetration / Vulnerability Scanning:** No SQL injection, XSS fuzzing, brute-force, or DDoS testing will be executed against public systems.
- **Third-Party Payment Gateway Integration:** Real credit-card processing is excluded because Automation Exercise provides a simulated payment form only.
- **Native Mobile Apps & Legacy Browsers (IE11):** Out of scope for this desktop web and API capstone.

## 7. Testing Approach and Strategy

- **Shift-Left & Risk-Based Prioritization:** Revenue-critical and blocker paths (Login, Cart, Checkout, Auth APIs) receive `High` priority; secondary navigation and edge validations receive `Medium`/`Low` priority.
- **Test Design Techniques:**
  - **Equivalence Partitioning:** Valid vs. invalid email formats, registered vs. unregistered credentials, valid vs. non-existent product keywords.
  - **Boundary Value Analysis:** Cart quantities (`-1`, `0`, `1`, `4`), empty required fields, and payment expiry month boundary (`13`).
  - **State Transition Testing:** Guest Cart -> Login Prompt -> Authenticated Checkout -> Order Placed -> Empty Cart; Logged Out -> Logged In -> Logged Out; Account Created -> Account Deleted.
  - **Error Guessing:** Submitting malformed JSON, missing `x-api-key`, non-numeric card/CVC strings, and blank search queries.
- **100% Traceability:** Every requirement (`REQ-01`–`REQ-05`) maps to Test Scenarios (`TS_<MODULE>_001`), Test Cases (`TC_<MODULE>_001_001`–`TC_CHK_003_002`), execution status, and defects (`BUG_001`–`BUG_002`) in the Requirement Traceability Matrix (RTM).
- **Defect Management Lifecycle & Bug Log Content:** All identified defects follow the workflow `New -> Open -> Fixed -> Retested -> Closed` (or `Reopened` if retest fails). Each entry in the bug log (`Bug-Reports.xlsx` / `Bug-Reports.pdf`) records: Bug ID & Title, Module / Feature, linked Test Case ID, Preconditions, Steps to Reproduce, Expected Result, Actual Result, Severity with impact justification, Priority with urgency justification, Status, Test Data & Environment, Screenshot/Evidence path, Reported By, Date Reported, Retest Status, and Retest Date.
- **Hybrid Test Isolation:** Automated hybrid specs dynamically generate unique emails (`timestamp + random suffix`), execute tests independently, and delete test accounts via `DELETE /api/deleteAccount` in `afterEach` hooks.

## 8. Testing Types

| Testing Type | Purpose | Tooling |
| :--- | :--- | :--- |
| **Functional Testing** | Verify end-to-end business workflows, forms, and error handling | Manual (Browser) & Playwright TS |
| **Smoke Testing** | Rapidly verify core availability of Home, Login, Products, and API health | Postman & Playwright |
| **Sanity Testing** | Verify targeted areas after test data updates or defect re-checks | Manual (Browser) |
| **Regression Testing** | Re-run full automated suite across Chromium & Firefox | Playwright (`retries: 1`) |
| **UI / UX Testing** | Verify visual layout, validation tooltips, modal behavior, and responsiveness | Manual (Browser) & Playwright |
| **API Testing** | Validate HTTP status codes, headers, latency, and JSON payloads | Postman + Playwright `request` |
| **Hybrid (API + UI) Testing** | Combine fast API setup/teardown with browser UI verification | Playwright (`page` + `request`) |
| **Controlled Performance Testing** | Measure baseline latency & throughput (`5` VUs calibrated within `5–15` VU safe cap, `500ms` pacing) | Apache JMeter (CLI mode) |

## 9. Test Environment

- **Operating System:** macOS
- **Browsers:** Google Chrome (Latest Stable), Chromium & Mozilla Firefox (Playwright managed builds)
- **URLs:** `https://automationexercise.com` (Web UI & REST API) and `https://reqres.in` (REST API)
- **Test Accounts & Data Setup:** Dynamic timestamped accounts (`qa_<timestamp>@example.com`) for manual/automated registration and checkout isolation; untracked `.env` holding `REQRES_API_KEY`; reusable JSON fixtures (`products.json`, `users.json`). No private credentials are stored in repository files.
- **Runtime & Tools:** Node.js v20+, TypeScript, Playwright Test, Postman v11+, Apache JMeter 5.6.3

## 10. Testing Tools

- **Test Management & Documentation:** Markdown, Excel (`.xlsx`), Word (`.docx`), PDF (`.pdf`)
- **API Testing:** Postman Collection Runner
- **Performance Testing:** Apache JMeter (Non-GUI CLI + HTML Dashboard)
- **Automation:** Playwright Test Runner + TypeScript + `dotenv`
- **Version Control:** Git & GitHub

## 11. Roles and Responsibilities

| Role | Responsibilities |
| :--- | :--- |
| **QA Engineer (Candidate)** | Test plan authoring, scenario/case derivation, manual execution, defect logging, Postman/JMeter setup, Playwright TS framework development, clean-clone audit, and live defense |
| **Course Mentor / Reviewer** | Capstone evaluation, documentation/code review, and live defense assessment |

## 12. Entry and Exit Criteria

### Entry Criteria

- Target URLs (`automationexercise.com`, `reqres.in`) are reachable and returning HTTP 200.
- Master Test Plan, Test Scenarios, and Test Cases reviewed and baselined.
- `.env` configured locally with a valid `REQRES_API_KEY` (never committed).

### Exit Criteria

- 100% of planned manual test cases (`30/30` cases across `REQ-01`–`REQ-05`) executed with zero remaining `Pending` items and recorded in `Manual-Test-Execution-Report`.
- Zero open `Blocker` or `Critical` defects; all genuinely observed defects documented with reproduction steps, Severity, Priority, and evidence screenshots.
- Postman collection executed (`14/14` requests) with runner evidence screenshots captured.
- JMeter controlled baseline test executed (`5` VUs, `15` samples, `0%` errors) with HTML dashboard exported.
- Playwright UI, API, and Hybrid suites run cleanly with HTML reports exported to `evidence/reports/`.
- Repository passes clean-clone and zero-secret audit.

## 13. Risks and Assumptions

### Risks & Mitigation

| Risk | Impact | Mitigation |
| :--- | :--- | :--- |
| Public demo site (`automationexercise.com`) injects third-party ads or cookie banners | Medium | Playwright `BasePage` blocks known ad domains via route interception and handles consent banners gracefully |
| Public demo database resets or contains shared accounts | Medium | Hybrid & UI registration tests generate unique timestamped emails and clean up via `DELETE /api/deleteAccount` |
| `reqres.in` rate-limits excessive requests or rejects missing `x-api-key` | High | Store `REQRES_API_KEY` in `.env`/Postman Env; add `500ms` Constant Timer in JMeter; keep VUs <= 15 (calibrated at 5 VUs / 15 samples) |
| Network latency variance on public internet | Low | Use Playwright auto-waiting assertions and reasonable response-time thresholds (`< 3000ms`) |

### Assumptions

1. Both `automationexercise.com` and `reqres.in` remain publicly accessible during the execution window.
2. Dummy payment cards on `automationexercise.com/payment` simulate order placement without real financial transactions.
3. Free-tier ReqRes API key limits remain sufficient for 14 Postman requests and a 5-VU / 3-loop (15-sample) JMeter baseline test.

### High-Level Schedule & Effort Estimate

| Phase | Activity | Estimated Effort |
| :--- | :--- | :--- |
| Phase 1 | Application Exploration & Master Test Plan | 2 Hours |
| Phase 2 | Test Scenarios, Test Cases (30) & RTM Design | 3 Hours |
| Phase 3 | Manual Execution, Evidence Capture & Bug Reporting | 2 Hours |
| Phase 4 | Postman Collection, Assertions & Runner Execution | 2 Hours |
| Phase 5 | JMeter Plan, Controlled CLI Load Run & Report | 1.5 Hours |
| Phase 6 | Playwright TS POM, API & Hybrid Automation | 4 Hours |
| Phase 7 | Final Documentation Review, Security Audit & Submission | 1.5 Hours |
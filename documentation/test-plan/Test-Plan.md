# MASTER TEST PLAN — QA APPRENTICESHIP CAPSTONE

**Document ID:** TP-QA-2026-001  
**Version:** 1.0  
**Target Applications:** Automation Exercise (`https://automationexercise.com/`) & ReqRes (`https://reqres.in/`)  
**Author:** Pratishtha Dhakal

---

## 1. Project Introduction

This Master Test Plan defines the test strategy, scope, schedule, deliverables, environment, risk mitigation, and exit
criteria for the **QA Apprenticeship Capstone Project**. The project validates an end-to-end e-commerce web application
alongside RESTful backend services using Manual Testing, API Testing (Postman), Controlled Performance Testing (JMeter),
and Cross-Browser + Hybrid Test Automation (Playwright with TypeScript).

## 2. Application Overview

- **Automation Exercise (`https://automationexercise.com/`):** A full-featured demo e-commerce platform offering User
  Registration, Login/Logout, Product Browsing & Search, Shopping Cart management, Checkout/Order Placement, Contact Us,
  and documented public REST APIs (`/api/*`).
- **ReqRes (`https://reqres.in/`):** A hosted REST API service providing predictable CRUD endpoints (`/api/users`),
  authentication simulation (`/api/register`, `/api/login`), `x-api-key` header authorization, and standardized HTTP
  status responses (`200`, `201`, `204`, `400`, `401`, `404`).

## 3. Testing Objectives

1. Verify core e-commerce user journeys function accurately across major desktop browsers (Chromium & Firefox).
2. Ensure robust input validation, boundary behavior, and graceful error handling on forms and APIs.
3. Validate REST API correctness, schema integrity, response times, and authentication enforcement.
4. Establish a safe, repeatable baseline performance profile for `GET /api/users?page=2`.
5. Deliver a maintainable, zero-secret, deterministic Playwright TypeScript automation suite integrating UI, API, and
   Hybrid workflows.

## 4. Scope of Testing

Testing covers **5 core functional modules** of Automation Exercise (User Registration, Authentication, Product
Catalogue & Search, Shopping Cart, Checkout) plus **3 API functional groups** on ReqRes (Users CRUD, Auth
Register/Login, Negative & Auth Error Handling).

## 5. Features to be Tested

1. **User Registration & Account Deletion:** New user signup, duplicate email rejection, account creation confirmation,
   account deletion cleanup.
2. **Authentication (Login & Logout):** Valid login (`Logged in as <username>`), invalid credential error handling,
   session logout.
3. **Product Catalogue & Search:** All Products listing, product detail view, keyword search (`Blue Top`, `Tshirt`),
   non-existent keyword handling.
4. **Shopping Cart Management:** Adding products to cart, quantity/price/total calculation, removing products from cart,
   empty cart state.
5. **Checkout & Order Placement:** Checkout flow for authenticated users, delivery address display, payment form
   submission, order confirmation (`ORDER PLACED!`).
6. **REST API Endpoints (Postman & Playwright):** `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, auth endpoints,
   missing/invalid `x-api-key` validation, malformed JSON handling.
7. **Hybrid Workflows (API + UI):** API account provisioning -> UI login & cart verification -> API teardown.

## 6. Features Not to be Tested

- **Heavy Load, Stress, Spike, or Endurance Testing:** Explicitly excluded to protect shared public servers
  (`automationexercise.com` and `reqres.in`) from service disruption or rate-limit bans.
- **Security / Penetration / Vulnerability Scanning:** No SQL injection, XSS fuzzing, brute-force, or DDoS testing will
  be executed against public systems.
- **Third-Party Payment Gateway Integration:** Real credit-card processing is excluded; Automation Exercise provides a
  simulated payment form only.
- **Native Mobile Apps / Legacy Browsers (IE11):** Out of scope for this web desktop capstone.

## 7. Testing Approach and Strategy

- **Shift-Left & Risk-Based Prioritization:** Revenue-critical and blocker paths (Login, Cart, Checkout, Auth APIs)
  receive `High` priority; secondary navigation and UI validations receive `Medium`/`Low` priority.
- **Test Design Techniques:** Equivalence Partitioning, Boundary Value Analysis (cart quantities, field lengths),
  Positive/Negative flows, and Error Guessing.
- **100% Traceability:** Every requirement/module maps to Test Scenarios (`TS_*`), Test Cases (`TC_*`), and execution
  status in the Requirement Traceability Matrix (RTM).
- **Hybrid Test Isolation:** Automated hybrid specs dynamically generate unique emails (`timestamp + random suffix`),
  execute tests independently, and delete test accounts via `DELETE /api/deleteAccount` in `afterEach` hooks.

## 8. Testing Types

| Testing Type                       | Purpose                                                         | Tooling                          |
|:-----------------------------------|:----------------------------------------------------------------|:---------------------------------|
| **Functional & UI Testing**        | Verify business workflows, forms, and visual states             | Manual (Browser) & Playwright TS |
| **Smoke Testing**                  | Rapidly validate critical endpoints and home/login availability | Postman & Playwright             |
| **Regression Testing**             | Re-run full automated suite across Chromium & Firefox           | Playwright (`retries: 1`)        |
| **API Testing**                    | Validate HTTP status codes, headers, latency, and JSON payloads | Postman + Playwright `request`   |
| **Hybrid (API + UI) Testing**      | Combine fast API setup/teardown with browser UI verification    | Playwright (`page` + `request`)  |
| **Controlled Performance Testing** | Measure baseline latency & throughput (`10` VUs max)            | Apache JMeter (CLI mode)         |

## 9. Test Environment

- **Operating System:** Linux (Desktop) / Cross-platform Windows & macOS compatible
- **Browsers:** Chromium (Latest Playwright build), Mozilla Firefox (Latest Playwright build)
- **URLs:** `https://automationexercise.com` | `https://reqres.in`
- **Runtime & Tools:** Node.js v20+, TypeScript 5.x, Playwright Test 1.48+, Postman v11+, Apache JMeter 5.6+

## 10. Testing Tools

- **Test Management & Documentation:** Markdown, Excel (`.xlsx`), Word (`.docx`), PDF (`.pdf`)
- **API Testing:** Postman Collection Runner / Newman
- **Performance Testing:** Apache JMeter (Non-GUI CLI + HTML Dashboard)
- **Automation:** Playwright Test Runner + TypeScript + `dotenv`
- **Version Control:** Git & GitHub (`final-qa-report`)

## 11. Roles and Responsibilities

| Role                        | Responsibilities                                                                                                                                                                |
|:----------------------------|:--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **QA Engineer (Candidate)** | Test plan authoring, scenario/case derivation, manual execution, defect logging, Postman/JMeter setup, Playwright TS framework development, clean-clone audit, and live defense |
| **Reviewer / Mentor**       | Capstone evaluation, code/documentation inspection, and live defense assessment                                                                                                 |

## 12. Entry and Exit Criteria

### Entry Criteria

- Target URLs (`automationexercise.com`, `reqres.in`) are reachable and returning HTTP 200.
- Test Plan, Test Scenarios, and Test Cases reviewed and baselined.
- `.env` configured locally with a valid `REQRES_API_KEY` (never committed).

### Exit Criteria

- 100% of planned manual test cases executed and recorded in `Manual-Test-Execution-Report`.
- All observed defects documented honestly with reproduction steps and screenshots.
- Postman collection executed with evidence screenshots captured.
- JMeter controlled baseline test executed (`0%` unexpected server errors) with HTML dashboard exported.
- Playwright UI, API, and Hybrid suites run cleanly with HTML reports exported to `evidence/reports/`.
- Repository passes clean-clone and zero-secret audit.

## 13. Risks and Assumptions

| Risk / Assumption                                                                     | Impact | Mitigation                                                                                                     |
|:--------------------------------------------------------------------------------------|:-------|:---------------------------------------------------------------------------------------------------------------|
| Public demo site (`automationexercise.com`) injects third-party ads or cookie banners | Medium | Playwright `BasePage` blocks known ad domains via route interception and handles consent banners gracefully    |
| Public demo database resets or contains shared accounts                               | Medium | Hybrid & UI registration tests generate unique timestamped emails and clean up via `DELETE /api/deleteAccount` |
| `reqres.in` rate-limits excessive requests or rejects missing `x-api-key`             | High   | Store `REQRES_API_KEY` in `.env`/Postman Env; add `500ms` Constant Timer in JMeter; keep VUs <= 15             |
| Network latency variance on public internet                                           | Low    | Use Playwright auto-waiting assertions and reasonable response-time thresholds (`< 3000ms`)                    |
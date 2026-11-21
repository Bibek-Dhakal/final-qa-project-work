# MANUAL TEST EXECUTION REPORT

**Document ID:** EXEC-QA-2026-001  
**Application Under Test:** `https://automationexercise.com/`

## Execution Summary

| Metric | Value |
| :--- | :--- |
| **Project / Module Name** | Automation Exercise E-Commerce Platform (`REQ_01` – `REQ_05`) |
| **Execution Dates** | 2026-11-21 |
| **Environment Summary** | Chrome / Firefox on macOS — `https://automationexercise.com` |
| **Total Test Cases** | 30 |
| **Passed** | 0 *(Injected automatically from `scripts/report-data.json`)* |
| **Failed** | 0 *(Injected automatically from `scripts/report-data.json`)* |
| **Blocked** | 0 *(Injected automatically from `scripts/report-data.json`)* |
| **Pass Rate (%)** | 0% |
| **Abbreviation Legend** | `REQ` = Requirement, `TS` = Test Scenario, `TC` = Test Case, `BUG` = Defect ID, `N/A` = Not Applicable |
| **Key Observations / Blockers** | No environment blockers encountered; update from `scripts/report-data.json` after browser execution. |
| **Evidence References** | `evidence/screenshots/` |

---

## Detailed Execution Log

| Test Case ID | Scenario ID | Module / Feature | Test Case Title | Environment | Actual Result | Status | Bug ID |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| TC_001 | TS_REG_01 | User Registration | Verify Home Page loads successfully | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_002 | TS_REG_01 | User Registration | Register new user with valid details | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_003 | TS_REG_01 | User Registration | Delete newly created user account | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_004 | TS_REG_02 | User Registration | Register with already existing email | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_005 | TS_REG_03 | User Registration | Signup with empty Name field | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_006 | TS_REG_03 | User Registration | Signup with invalid email format | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_007 | TS_REG_03 | User Registration | Account creation missing mandatory address fields | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_008 | TS_LOGIN_01 | Authentication | Login with valid email and password | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_009 | TS_LOGIN_02 | Authentication | Login with incorrect password | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_010 | TS_LOGIN_02 | Authentication | Login with unregistered email | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_011 | TS_LOGIN_03 | Authentication | Login with blank email and password | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_012 | TS_LOGIN_03 | Authentication | Logout authenticated user | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_013 | TS_PROD_01 | Products & Search | Verify All Products page and product list | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_014 | TS_PROD_01 | Products & Search | View single Product Detail page | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_015 | TS_PROD_02 | Products & Search | Search product with valid keyword | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_016 | TS_PROD_02 | Products & Search | Search product with partial category keyword | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_017 | TS_PROD_03 | Products & Search | Search with non-existent product keyword | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_018 | TS_PROD_03 | Products & Search | Search with empty keyword | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_019 | TS_PROD_04 | Products & Search | Filter products by Category sidebar | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_020 | TS_PROD_04 | Products & Search | Filter products by Brand sidebar | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_021 | TS_CART_01 | Shopping Cart | Add single product to Cart from Products page | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_022 | TS_CART_01 | Shopping Cart | Add two distinct products to Cart | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_023 | TS_CART_02 | Shopping Cart | Add product with boundary quantity = 4 | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_024 | TS_CART_02 | Shopping Cart | Boundary test quantity = 0 or negative in Product Detail | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_025 | TS_CART_03 | Shopping Cart | Remove product from Cart | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_026 | TS_CHK_01 | Checkout & Payment | Complete Checkout and Payment as logged-in user | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_027 | TS_CHK_02 | Checkout & Payment | Attempt Checkout as guest user | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_028 | TS_CHK_03 | Checkout & Payment | Payment form with blank card fields | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_029 | TS_CHK_03 | Checkout & Payment | Payment form with invalid card number / non-numeric CVC | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
| TC_030 | TS_CHK_01 | Checkout & Payment | Download Invoice after Order Placement | Chrome / Firefox on macOS — `https://automationexercise.com` | Pending manual verification | Pending | None |
# MANUAL TEST EXECUTION REPORT

**Document ID:** EXEC-QA-2026-001  
**Application Under Test:** `https://automationexercise.com/`  
**Execution Status:** Ready for Phase 3 Manual Browser Run *(Replace `Pending` with `Pass` / `Fail` / `Blocked` and actual observations after executing each TC in the browser, then run `npm run generate:docs` inside `scripts/` to update `.xlsx` & `.pdf`)*  

## Execution Summary
| Metric | Count |
| :--- | :---: |
| **Total Test Cases** | 30 |
| **Passed** | 0 *(Update after run)* |
| **Failed** | 0 *(Update after run)* |
| **Blocked** | 0 *(Update after run)* |
| **Pending** | 30 |
| **Pass Percentage** | 0% |

---

## Detailed Execution Log

| Test Case ID | Title | Priority | Expected Result | Actual Result (Record During Browser Run) | Status | Bug ID (If Failed) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| TC_001 | Verify Home Page loads successfully | High | Home page loads with logo & nav links | Pending manual verification | Pending | — |
| TC_002 | Register new user with valid details | High | `ACCOUNT CREATED!` and `Logged in as` shown | Pending manual verification | Pending | — |
| TC_003 | Delete newly created user account | High | `ACCOUNT DELETED!` displayed | Pending manual verification | Pending | — |
| TC_004 | Register with already existing email | High | `Email Address already exist!` error shown | Pending manual verification | Pending | — |
| TC_005 | Signup with empty Name field | Medium | HTML5 required field error blocks submit | Pending manual verification | Pending | — |
| TC_006 | Signup with invalid email format | Medium | Browser email validation blocks submit | Pending manual verification | Pending | — |
| TC_007 | Account creation missing mandatory address fields | Medium | Form blocks submit on missing fields | Pending manual verification | Pending | — |
| TC_008 | Login with valid email and password | High | Navbar shows `Logged in as <username>` | Pending manual verification | Pending | — |
| TC_009 | Login with incorrect password | High | `Your email or password is incorrect!` shown | Pending manual verification | Pending | — |
| TC_010 | Login with unregistered email | High | `Your email or password is incorrect!` shown | Pending manual verification | Pending | — |
| TC_011 | Login with blank email and password | Medium | Browser required field validation triggers | Pending manual verification | Pending | — |
| TC_012 | Logout authenticated user | High | Redirects to `/login`, session cleared | Pending manual verification | Pending | — |
| TC_013 | Verify All Products page and product list | Medium | `ALL PRODUCTS` and product cards visible | Pending manual verification | Pending | — |
| TC_014 | View single Product Detail page | Medium | Product Name, Price, Category, Brand shown | Pending manual verification | Pending | — |
| TC_015 | Search product with valid keyword | High | `SEARCHED PRODUCTS` displays `Blue Top` | Pending manual verification | Pending | — |
| TC_016 | Search product with partial category keyword | Medium | Matching `Tshirt` products listed | Pending manual verification | Pending | — |
| TC_017 | Search with non-existent product keyword | Medium | Zero product cards, no error/crash | Pending manual verification | Pending | — |
| TC_018 | Search with empty keyword | Low | Handled gracefully without HTTP 500 | Pending manual verification | Pending | — |
| TC_019 | Filter products by Category sidebar | Low | `WOMEN - DRESS PRODUCTS` displayed | Pending manual verification | Pending | — |
| TC_020 | Filter products by Brand sidebar | Low | `BRAND - POLO PRODUCTS` displayed | Pending manual verification | Pending | — |
| TC_021 | Add single product to Cart from Products page | High | Cart shows `Blue Top`, Qty `1`, `Rs. 500` | Pending manual verification | Pending | — |
| TC_022 | Add two distinct products to Cart | High | Cart shows 2 rows with accurate totals | Pending manual verification | Pending | — |
| TC_023 | Add product with boundary quantity = 4 | Medium | Cart shows Qty `4` and Total `Rs. 2000` | Pending manual verification | Pending | — |
| TC_024 | Boundary test quantity = 0 or negative in Product Detail | Medium | Rejects non-positive quantity `0` / `-1` | Pending manual verification | Pending | — |
| TC_025 | Remove product from Cart | High | Item removed; `Cart is empty!` shown | Pending manual verification | Pending | — |
| TC_026 | Complete Checkout and Payment as logged-in user | High | `ORDER PLACED!` shown and Cart cleared | Pending manual verification | Pending | — |
| TC_027 | Attempt Checkout as guest user | Medium | Modal prompts `Register / Login` | Pending manual verification | Pending | — |
| TC_028 | Payment form with blank card fields | Medium | Required validation prevents submission | Pending manual verification | Pending | — |
| TC_029 | Payment form with invalid card number / non-numeric CVC | Low | Rejects invalid card/CVC/month format | Pending manual verification | Pending | — |
| TC_030 | Download Invoice after Order Placement | Low | `invoice.txt` downloads cleanly | Pending manual verification | Pending | — |
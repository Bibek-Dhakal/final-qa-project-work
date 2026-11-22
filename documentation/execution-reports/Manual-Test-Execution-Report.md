# MANUAL TEST EXECUTION REPORT

**Document ID:** EXEC-QA-2026-001  
**Application Under Test:** `https://automationexercise.com/`

## Execution Summary

| Metric | Value |
| :--- | :--- |
| **Project / Module Name** | Automation Exercise E-Commerce Platform (`REQ-01` – `REQ-05`) |
| **Tester** | Pratishtha Dhakal |
| **Execution Dates** | 2026-11-21 |
| **Environment Summary** | Chrome (Latest) / Firefox on macOS — `https://automationexercise.com` |
| **Build / Version** | Production Live Web Build (v1.0 QA Baseline, 2026-11-21) |
| **Total Test Cases** | 30 |
| **Passed** | 28 |
| **Failed** | 2 |
| **Blocked** | 0 |
| **Completed** | 30 |
| **Remaining** | 0 |
| **Pass Rate (%)** | 93.3% |
| **Abbreviation Legend** | `REQ` = Requirement, `TS` = Test Scenario, `TC` = Test Case, `BUG` = Defect ID, `N/A` = Not Applicable |
| **Key Observations / Blockers** | 28 of 30 manual test cases passed across all 5 in-scope modules with zero blockers. 2 input validation defects (`BUG_001` and `BUG_002`) were observed and reproduced in Shopping Cart quantity handling and Payment form validation. |
| **Evidence References** | `evidence/screenshots/` (`TC_*` & `BUG_001`–`BUG_002` PNG screenshots) |

---

## Per-Module Summary

| Module / Feature | Total Test Cases | Passed | Failed | Blocked | Pass % | Bugs Found |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| User Registration (`REQ-01`) | 7 | 7 | 0 | 0 | 100.0% | None |
| Authentication (`REQ-02`) | 5 | 5 | 0 | 0 | 100.0% | None |
| Products & Search (`REQ-03`) | 8 | 8 | 0 | 0 | 100.0% | None |
| Shopping Cart (`REQ-04`) | 5 | 4 | 1 | 0 | 80.0% | BUG_001 |
| Checkout & Payment (`REQ-05`) | 5 | 4 | 1 | 0 | 80.0% | BUG_002 |
| **Total** | **30** | **28** | **2** | **0** | **93.3%** | **BUG_001, BUG_002** |

---

## Detailed Execution Log

| Test Case ID | Scenario ID | Module / Feature | Test Case Title | Environment | Actual Result | Status | Bug ID | Evidence Link |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| TC_REG_001_001 | TS_REG_001 | User Registration | Verify Home Page loads successfully | Chrome / Firefox on macOS — `https://automationexercise.com` | Home page loaded with HTTP 200; Automation Exercise logo, navigation bar, and Features Items rendered cleanly. | Pass | None | `evidence/screenshots/TC_REG_001_001_home_page.png` |
| TC_REG_001_002 | TS_REG_001 | User Registration | Register new user with valid details | Chrome / Firefox on macOS — `https://automationexercise.com` | Account created successfully for `pratishtha.manual.01@example.com`; `ACCOUNT CREATED!` displayed and navbar showed `Logged in as Pratishtha QA`. | Pass | None | `evidence/screenshots/TC_REG_001_002_account_created.png` |
| TC_REG_001_003 | TS_REG_001 | User Registration | Delete newly created user account | Chrome / Firefox on macOS — `https://automationexercise.com` | Clicked Delete Account; `ACCOUNT DELETED!` confirmation displayed and user session terminated. | Pass | None | `evidence/screenshots/TC_REG_001_003_account_deleted.png` |
| TC_REG_002_001 | TS_REG_002 | User Registration | Register with already existing email | Chrome / Firefox on macOS — `https://automationexercise.com` | Registration blocked; red error message `Email Address already exist!` displayed under New User Signup form. | Pass | None | `evidence/screenshots/TC_REG_002_001_duplicate_email_error.png` |
| TC_REG_003_001 | TS_REG_003 | User Registration | Signup with empty Name field | Chrome / Firefox on macOS — `https://automationexercise.com` | Browser HTML5 validation prevented form submission and displayed `Please fill out this field.` on the empty Name input. | Pass | None | `evidence/screenshots/TC_REG_003_001_signup_empty_name.png` |
| TC_REG_003_002 | TS_REG_003 | User Registration | Signup with invalid email format | Chrome / Firefox on macOS — `https://automationexercise.com` | Browser email validation blocked submission and prompted to include an `@` in the email address. | Pass | None | `evidence/screenshots/TC_REG_003_002_signup_invalid_email.png` |
| TC_REG_003_003 | TS_REG_003 | User Registration | Account creation missing mandatory address fields | Chrome / Firefox on macOS — `https://automationexercise.com` | Form scrolled to first empty mandatory field (First name) and blocked account creation with HTML5 required validation. | Pass | None | `evidence/screenshots/TC_REG_003_003_signup_missing_address.png` |
| TC_LOGIN_001_001 | TS_LOGIN_001 | Authentication | Login with valid email and password | Chrome / Firefox on macOS — `https://automationexercise.com` | Authenticated successfully and redirected to Home page; navbar displayed `Logged in as Pratishtha QA`. | Pass | None | `evidence/screenshots/TC_LOGIN_001_001_valid_login.png` |
| TC_LOGIN_002_001 | TS_LOGIN_002 | Authentication | Login with incorrect password | Chrome / Firefox on macOS — `https://automationexercise.com` | Login failed as expected; red error message `Your email or password is incorrect!` displayed. | Pass | None | `evidence/screenshots/TC_LOGIN_002_001_invalid_password.png` |
| TC_LOGIN_002_002 | TS_LOGIN_002 | Authentication | Login with unregistered email | Chrome / Firefox on macOS — `https://automationexercise.com` | Unregistered login rejected; `Your email or password is incorrect!` displayed. | Pass | None | `evidence/screenshots/TC_LOGIN_002_002_unregistered_email.png` |
| TC_LOGIN_003_001 | TS_LOGIN_003 | Authentication | Login with blank email and password | Chrome / Firefox on macOS — `https://automationexercise.com` | HTML5 required validation blocked blank login submission on Email Address input. | Pass | None | `evidence/screenshots/TC_LOGIN_003_001_blank_login.png` |
| TC_LOGIN_003_002 | TS_LOGIN_003 | Authentication | Logout authenticated user | Chrome / Firefox on macOS — `https://automationexercise.com` | User session terminated; redirected to `/login` and navbar reverted to `Signup / Login`. | Pass | None | `evidence/screenshots/TC_LOGIN_003_002_logout_redirect.png` |
| TC_PROD_001_001 | TS_PROD_001 | Products & Search | Verify All Products page and product list | Chrome / Firefox on macOS — `https://automationexercise.com` | `/products` loaded with `ALL PRODUCTS` heading and full product catalogue grid with prices and images. | Pass | None | `evidence/screenshots/TC_PROD_001_001_all_products.png` |
| TC_PROD_001_002 | TS_PROD_001 | Products & Search | View single Product Detail page | Chrome / Firefox on macOS — `https://automationexercise.com` | `/product_details/1` displayed Blue Top, Category, Rs. 500, Availability, Condition, and Brand Polo. | Pass | None | `evidence/screenshots/TC_PROD_001_002_product_detail.png` |
| TC_PROD_002_001 | TS_PROD_002 | Products & Search | Search product with valid keyword | Chrome / Firefox on macOS — `https://automationexercise.com` | `SEARCHED PRODUCTS` heading appeared and returned matching `Blue Top` product card. | Pass | None | `evidence/screenshots/TC_PROD_002_001_search_valid.png` |
| TC_PROD_002_002 | TS_PROD_002 | Products & Search | Search product with partial category keyword | Chrome / Firefox on macOS — `https://automationexercise.com` | Search for `Tshirt` returned multiple matching T-shirt product cards under `SEARCHED PRODUCTS`. | Pass | None | `evidence/screenshots/TC_PROD_002_002_search_partial.png` |
| TC_PROD_003_001 | TS_PROD_003 | Products & Search | Search with non-existent product keyword | Chrome / Firefox on macOS — `https://automationexercise.com` | `SEARCHED PRODUCTS` section rendered cleanly with zero product cards and no application error. | Pass | None | `evidence/screenshots/TC_PROD_003_001_search_nonexistent.png` |
| TC_PROD_003_002 | TS_PROD_003 | Products & Search | Search with empty keyword | Chrome / Firefox on macOS — `https://automationexercise.com` | Empty search submitted gracefully with HTTP 200 and no server error or UI crash. | Pass | None | `evidence/screenshots/TC_PROD_003_002_search_empty.png` |
| TC_PROD_004_001 | TS_PROD_004 | Products & Search | Filter products by Category sidebar | Chrome / Firefox on macOS — `https://automationexercise.com` | Navigated to `/category_products/1` and displayed `WOMEN - DRESS PRODUCTS` with filtered dress items. | Pass | None | `evidence/screenshots/TC_PROD_004_001_category_filter.png` |
| TC_PROD_004_002 | TS_PROD_004 | Products & Search | Filter products by Brand sidebar | Chrome / Firefox on macOS — `https://automationexercise.com` | Navigated to `/brand_products/Polo` and displayed `BRAND - POLO PRODUCTS` with Polo-branded items. | Pass | None | `evidence/screenshots/TC_PROD_004_002_brand_filter.png` |
| TC_CART_001_001 | TS_CART_001 | Shopping Cart | Add single product to Cart from Products page | Chrome / Firefox on macOS — `https://automationexercise.com` | `/view_cart` displayed Blue Top with Price Rs. 500, Quantity 1, and Total Rs. 500. | Pass | None | `evidence/screenshots/TC_CART_001_001_cart_single_item.png` |
| TC_CART_001_002 | TS_CART_001 | Shopping Cart | Add two distinct products to Cart | Chrome / Firefox on macOS — `https://automationexercise.com` | Cart displayed 2 distinct rows (Blue Top Rs. 500 and Men Tshirt Rs. 400), each with Quantity 1 and matching totals. | Pass | None | `evidence/screenshots/TC_CART_001_002_cart_two_items.png` |
| TC_CART_002_001 | TS_CART_002 | Shopping Cart | Add product with boundary quantity = 4 | Chrome / Firefox on macOS — `https://automationexercise.com` | Cart displayed Blue Top with Quantity 4 and calculated Total Rs. 2000 (4 x Rs. 500). | Pass | None | `evidence/screenshots/TC_CART_002_001_cart_qty_4.png` |
| TC_CART_002_002 | TS_CART_002 | Shopping Cart | Boundary test quantity = 0 or negative in Product Detail | Chrome / Firefox on macOS — `https://automationexercise.com` | System accepted negative quantity (`-1`) on `/product_details/1` and added Blue Top with Qty `-1` and negative Total `Rs. -500` in `/view_cart`. | Fail | BUG_001 | `evidence/screenshots/BUG_001_cart_negative_qty.png` |
| TC_CART_003_001 | TS_CART_003 | Shopping Cart | Remove product from Cart | Chrome / Firefox on macOS — `https://automationexercise.com` | Clicking the delete button removed items from cart and displayed `Cart is empty!` message. | Pass | None | `evidence/screenshots/TC_CART_003_001_cart_empty.png` |
| TC_CHK_001_001 | TS_CHK_001 | Checkout & Payment | Complete Checkout and Payment as logged-in user | Chrome / Firefox on macOS — `https://automationexercise.com` | Delivery/Billing addresses verified; valid dummy payment completed and `ORDER PLACED!` confirmation displayed. | Pass | None | `evidence/screenshots/TC_CHK_001_001_order_placed.png` |
| TC_CHK_001_002 | TS_CHK_001 | Checkout & Payment | Download Invoice after Order Placement | Chrome / Firefox on macOS — `https://automationexercise.com` | Clicking `Download Invoice` downloaded `invoice.txt` cleanly with non-zero file size containing order details. | Pass | None | `evidence/screenshots/TC_CHK_001_002_invoice_downloaded.png` |
| TC_CHK_002_001 | TS_CHK_002 | Checkout & Payment | Attempt Checkout as guest user | Chrome / Firefox on macOS — `https://automationexercise.com` | Guest checkout blocked; modal appeared prompting `Register / Login account to proceed on checkout.` | Pass | None | `evidence/screenshots/TC_CHK_002_001_guest_checkout_modal.png` |
| TC_CHK_003_001 | TS_CHK_003 | Checkout & Payment | Payment form with blank card fields | Chrome / Firefox on macOS — `https://automationexercise.com` | HTML5 required field validation prevented submission and highlighted Name on Card. | Pass | None | `evidence/screenshots/TC_CHK_003_001_payment_blank_fields.png` |
| TC_CHK_003_002 | TS_CHK_003 | Checkout & Payment | Payment form with invalid card number / non-numeric CVC | Chrome / Firefox on macOS — `https://automationexercise.com` | System accepted non-numeric card number (`abc`), non-numeric CVC (`xyz`), and invalid expiry month (`13`) and placed the order (`ORDER PLACED!`). | Fail | BUG_002 | `evidence/screenshots/BUG_002_payment_invalid_card.png` |
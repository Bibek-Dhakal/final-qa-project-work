# REQUIREMENT TRACEABILITY MATRIX (RTM)

**Document ID:** RTM-QA-2026-001  
**Traceability Coverage:** 100% of In-Scope Modules mapped to Scenarios, Test Cases, Execution Status, and Bugs  

| SN | Requirement ID | Requirement / Flow Description | Scenario ID(s) | Test Case ID(s) | Test Case Title | Execution Status | Bug ID(s) |
| :---: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **REQ_01** | User Registration & Account Deletion (Home load, valid signup, account cleanup) | TS_REG_01 | TC_001, TC_002, TC_003 | TC_001: Verify Home Page loads successfully<br>TC_002: Register new user with valid details<br>TC_003: Delete newly created user account | Pending | None |
| 2 | **REQ_01** | User Registration (Duplicate email rejection) | TS_REG_02 | TC_004 | TC_004: Register with already existing email | Pending | None |
| 3 | **REQ_01** | User Registration (Required fields & email format validation) | TS_REG_03 | TC_005, TC_006, TC_007 | TC_005: Signup with empty Name field<br>TC_006: Signup with invalid email format<br>TC_007: Account creation missing mandatory address fields | Pending | None |
| 4 | **REQ_02** | Authentication (Valid customer login) | TS_LOGIN_01 | TC_008 | TC_008: Login with valid email and password | Pending | None |
| 5 | **REQ_02** | Authentication (Invalid password & unregistered email rejection) | TS_LOGIN_02 | TC_009, TC_010 | TC_009: Login with incorrect password<br>TC_010: Login with unregistered email | Pending | None |
| 6 | **REQ_02** | Authentication (Blank credential validation & logout session clearing) | TS_LOGIN_03 | TC_011, TC_012 | TC_011: Login with blank email and password<br>TC_012: Logout authenticated user | Pending | None |
| 7 | **REQ_03** | Product Catalogue & Product Details view | TS_PROD_01 | TC_013, TC_014 | TC_013: Verify All Products page and product list<br>TC_014: View single Product Detail page | Pending | None |
| 8 | **REQ_03** | Product Search (Exact and partial keyword matching) | TS_PROD_02 | TC_015, TC_016 | TC_015: Search product with valid keyword<br>TC_016: Search product with partial category keyword | Pending | None |
| 9 | **REQ_03** | Product Search (Non-existent and empty search query handling) | TS_PROD_03 | TC_017, TC_018 | TC_017: Search with non-existent product keyword<br>TC_018: Search with empty keyword | Pending | None |
| 10 | **REQ_03** | Product Filtering by Category and Brand sidebars | TS_PROD_04 | TC_019, TC_020 | TC_019: Filter products by Category sidebar<br>TC_020: Filter products by Brand sidebar | Pending | None |
| 11 | **REQ_04** | Shopping Cart (Add single/multiple products & verify totals) | TS_CART_01 | TC_021, TC_022 | TC_021: Add single product to Cart from Products page<br>TC_022: Add two distinct products to Cart | Pending | None |
| 12 | **REQ_04** | Shopping Cart (Quantity boundary testing: positive & non-positive) | TS_CART_02 | TC_023, TC_024 | TC_023: Add product with boundary quantity = 4<br>TC_024: Boundary test quantity = 0 or negative in Product Detail | Pending | None |
| 13 | **REQ_04** | Shopping Cart (Remove product & verify empty cart state) | TS_CART_03 | TC_025 | TC_025: Remove product from Cart | Pending | None |
| 14 | **REQ_05** | Checkout & Order Placement (Authenticated checkout & invoice download) | TS_CHK_01 | TC_026, TC_030 | TC_026: Complete Checkout and Payment as logged-in user<br>TC_030: Download Invoice after Order Placement | Pending | None |
| 15 | **REQ_05** | Checkout Access Control (Guest user Register/Login prompt) | TS_CHK_02 | TC_027 | TC_027: Attempt Checkout as guest user | Pending | None |
| 16 | **REQ_05** | Payment Form Validation (Blank fields & invalid card/CVC/month) | TS_CHK_03 | TC_028, TC_029 | TC_028: Payment form with blank card fields<br>TC_029: Payment form with invalid card number / non-numeric CVC | Pending | None |
| — | **TOTAL** | **5 Core Modules (100% Requirements Covered)** | **16 Scenarios** | **TC_001 – TC_030 (30 Cases)** | **All 30 planned test cases traced across REQ_01 – REQ_05** | **Pending** | **None** |
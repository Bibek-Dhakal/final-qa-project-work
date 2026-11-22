# TEST SCENARIOS — AUTOMATION EXERCISE & REQRES

**Document ID:** TS-QA-2026-001  
**Application Under Test:** Automation Exercise (`https://automationexercise.com/`)

| Scenario ID | Module / Feature | Scenario Type | Test Scenario Description | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **TS_REG_001** | User Registration (`REQ-01`) | Positive | Register a brand-new user with all valid mandatory and optional details and verify account creation and deletion | High |
| **TS_REG_002** | User Registration (`REQ-01`) | Negative | Attempt registration using an email address already registered in the system | High |
| **TS_REG_003** | User Registration (`REQ-01`) | Validation | Validate email format and blank required fields on the Signup and Account Information forms | Medium |
| **TS_LOGIN_001** | Authentication (`REQ-02`) | Positive | Log in with valid registered email and password and verify navbar displays `Logged in as <username>` | High |
| **TS_LOGIN_002** | Authentication (`REQ-02`) | Negative | Attempt login with invalid password or unregistered email and verify error message | High |
| **TS_LOGIN_003** | Authentication (`REQ-02`) | Validation | Verify blank email/password validation and successful Logout session termination | Medium |
| **TS_PROD_001** | Products & Search (`REQ-03`) | Positive | Navigate to All Products page, inspect product list, and open a Product Detail page | Medium |
| **TS_PROD_002** | Products & Search (`REQ-03`) | Positive | Search products using a valid keyword (`Blue Top`, `Tshirt`) and verify matching results | High |
| **TS_PROD_003** | Products & Search (`REQ-03`) | Negative | Search using a non-existent keyword or empty string and verify graceful handling without errors | Medium |
| **TS_PROD_004** | Products & Search (`REQ-03`) | Positive | Filter products by Category (`Women > Dress`) and Brand (`Polo`) | Low |
| **TS_CART_001** | Shopping Cart (`REQ-04`) | Positive | Add single and multiple distinct products to Cart and verify unit price, quantity, and line total | High |
| **TS_CART_002** | Shopping Cart (`REQ-04`) | Boundary | Update product quantity on Product Detail page using boundary values (`1`, `4`, `0`, `-1`) | Medium |
| **TS_CART_003** | Shopping Cart (`REQ-04`) | Positive | Remove item from Cart and verify empty cart state (`Cart is empty!`) | High |
| **TS_CHK_001** | Checkout & Payment (`REQ-05`) | Positive | Complete end-to-end Checkout and Payment as an authenticated user and verify order confirmation and invoice | High |
| **TS_CHK_002** | Checkout & Payment (`REQ-05`) | Negative | Attempt Checkout as a guest user and verify prompt to Register / Login | Medium |
| **TS_CHK_003** | Checkout & Payment (`REQ-05`) | Validation | Validate blank and invalid payment card fields on the Payment page | Medium |
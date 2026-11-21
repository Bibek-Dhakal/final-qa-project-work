# TEST SCENARIOS — AUTOMATION EXERCISE & REQRES

**Document ID:** TS-QA-2026-001  
**Application Under Test:** Automation Exercise (`https://automationexercise.com/`)

| Scenario ID | Module / Feature | Scenario Type | Test Scenario Description | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **TS_REG_01** | User Registration (`REQ_01`) | Positive | Register a brand-new user with all valid mandatory and optional details and verify account creation and deletion | High |
| **TS_REG_02** | User Registration (`REQ_01`) | Negative | Attempt registration using an email address already registered in the system | High |
| **TS_REG_03** | User Registration (`REQ_01`) | Validation | Validate email format and blank required fields on the Signup and Account Information forms | Medium |
| **TS_LOGIN_01** | Authentication (`REQ_02`) | Positive | Log in with valid registered email and password and verify navbar displays `Logged in as <username>` | High |
| **TS_LOGIN_02** | Authentication (`REQ_02`) | Negative | Attempt login with invalid password or unregistered email and verify error message | High |
| **TS_LOGIN_03** | Authentication (`REQ_02`) | Validation | Verify blank email/password validation and successful Logout session termination | Medium |
| **TS_PROD_01** | Products & Search (`REQ_03`) | Positive | Navigate to All Products page, inspect product list, and open a Product Detail page | Medium |
| **TS_PROD_02** | Products & Search (`REQ_03`) | Positive | Search products using a valid keyword (`Blue Top`, `Tshirt`) and verify matching results | High |
| **TS_PROD_03** | Products & Search (`REQ_03`) | Negative | Search using a non-existent keyword or empty string and verify graceful handling without errors | Medium |
| **TS_PROD_04** | Products & Search (`REQ_03`) | Positive | Filter products by Category (`Women > Dress`) and Brand (`Polo`) | Low |
| **TS_CART_01** | Shopping Cart (`REQ_04`) | Positive | Add single and multiple distinct products to Cart and verify unit price, quantity, and line total | High |
| **TS_CART_02** | Shopping Cart (`REQ_04`) | Boundary | Update product quantity on Product Detail page using boundary values (`1`, `4`, `0`, `-1`) | Medium |
| **TS_CART_03** | Shopping Cart (`REQ_04`) | Positive | Remove item from Cart and verify empty cart state (`Cart is empty!`) | High |
| **TS_CHK_01** | Checkout & Payment (`REQ_05`) | Positive | Complete end-to-end Checkout and Payment as an authenticated user and verify order confirmation and invoice | High |
| **TS_CHK_02** | Checkout & Payment (`REQ_05`) | Negative | Attempt Checkout as a guest user and verify prompt to Register / Login | Medium |
| **TS_CHK_03** | Checkout & Payment (`REQ_05`) | Validation | Validate blank and invalid payment card fields on the Payment page | Medium |
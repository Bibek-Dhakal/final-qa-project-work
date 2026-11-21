# TEST SCENARIOS — AUTOMATION EXERCISE & REQRES

**Document ID:** TS-QA-2026-001  
**Application Under Test:** Automation Exercise (`https://automationexercise.com/`)

| Scenario ID     | Module / Requirement         | Scenario Description                                                                                         | Test Category       | Priority |
|:----------------|:-----------------------------|:-------------------------------------------------------------------------------------------------------------|:--------------------|:---------|
| **TS_REG_01**   | User Registration (`REQ_01`) | Register a brand-new user with all valid mandatory & optional details and verify account creation & deletion | Positive            | High     |
| **TS_REG_02**   | User Registration (`REQ_01`) | Attempt registration using an email address already registered in the system                                 | Negative            | High     |
| **TS_REG_03**   | User Registration (`REQ_01`) | Validate email format and blank required fields on the Signup & Account Information forms                    | Validation          | Medium   |
| **TS_LOGIN_01** | Authentication (`REQ_02`)    | Log in with valid registered email and password and verify navbar displays `Logged in as <username>`         | Positive            | High     |
| **TS_LOGIN_02** | Authentication (`REQ_02`)    | Attempt login with invalid password or unregistered email and verify error message                           | Negative            | High     |
| **TS_LOGIN_03** | Authentication (`REQ_02`)    | Verify blank email/password validation and successful Logout session termination                             | Validation          | Medium   |
| **TS_PROD_01**  | Products & Search (`REQ_03`) | Navigate to All Products page, inspect product list and open a Product Detail page                           | Positive            | Medium   |
| **TS_PROD_02**  | Products & Search (`REQ_03`) | Search products using a valid keyword (e.g., `Blue Top`, `Tshirt`) and verify matching results               | Positive            | High     |
| **TS_PROD_03**  | Products & Search (`REQ_03`) | Search using a non-existent keyword, empty string, or special characters                                     | Boundary / Negative | Medium   |
| **TS_PROD_04**  | Products & Search (`REQ_03`) | Filter products by Category (`Women > Dress`) and Brand (`Polo`)                                             | Positive            | Low      |
| **TS_CART_01**  | Shopping Cart (`REQ_04`)     | Add single and multiple distinct products to Cart and verify unit price, quantity, and line total            | Positive            | High     |
| **TS_CART_02**  | Shopping Cart (`REQ_04`)     | Update product quantity on Product Detail page using boundary values (`1`, `4`, `0`, `-1`)                   | Boundary            | Medium   |
| **TS_CART_03**  | Shopping Cart (`REQ_04`)     | Remove item from Cart and verify empty cart state (`Cart is empty!`)                                         | Positive            | High     |
| **TS_CHK_01**   | Checkout (`REQ_05`)          | Complete end-to-end Checkout & Payment as an authenticated user and verify order confirmation                | Positive            | High     |
| **TS_CHK_02**   | Checkout (`REQ_05`)          | Attempt Checkout as a guest user and verify prompt to Register / Login                                       | Negative            | Medium   |
| **TS_CHK_03**   | Checkout (`REQ_05`)          | Validate blank or invalid payment card fields on the Payment page                                            | Validation          | Medium   |
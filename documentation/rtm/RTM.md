# REQUIREMENT TRACEABILITY MATRIX (RTM)

**Document ID:** RTM-QA-2026-001  
**Traceability Coverage:** 100% of In-Scope Modules mapped to Scenarios and Test Cases  

| Requirement ID | Module / Feature | Scenario ID | Mapped Test Case IDs | Total Cases | Automation Coverage | Manual Status (Update After Run) |
| :--- | :--- | :--- | :--- | :---: | :--- | :--- |
| **REQ_01** | User Registration & Deletion | TS_REG_01 | TC_001, TC_002, TC_003 | 3 | `hybrid-tests/api-ui-user-lifecycle.spec.ts` | Pending Manual Run |
| **REQ_01** | User Registration (Duplicate) | TS_REG_02 | TC_004 | 1 | Covered manually + API negative | Pending Manual Run |
| **REQ_01** | User Registration (Validation) | TS_REG_03 | TC_005, TC_006, TC_007 | 3 | Manual Validation | Pending Manual Run |
| **REQ_02** | Authentication (Valid Login) | TS_LOGIN_01 | TC_008 | 1 | `ui-tests/auth.spec.ts` | Pending Manual Run |
| **REQ_02** | Authentication (Invalid Login) | TS_LOGIN_02 | TC_009, TC_010 | 2 | `ui-tests/auth.spec.ts` | Pending Manual Run |
| **REQ_02** | Authentication (Validation & Logout) | TS_LOGIN_03 | TC_011, TC_012 | 2 | `ui-tests/auth.spec.ts` | Pending Manual Run |
| **REQ_03** | Products Catalogue & Details | TS_PROD_01 | TC_013, TC_014 | 2 | `ui-tests/products-search.spec.ts` | Pending Manual Run |
| **REQ_03** | Product Search (Valid) | TS_PROD_02 | TC_015, TC_016 | 2 | `ui-tests/products-search.spec.ts` | Pending Manual Run |
| **REQ_03** | Product Search (Negative/Empty) | TS_PROD_03 | TC_017, TC_018 | 2 | `ui-tests/products-search.spec.ts` | Pending Manual Run |
| **REQ_03** | Category & Brand Filters | TS_PROD_04 | TC_019, TC_020 | 2 | Manual Functional | Pending Manual Run |
| **REQ_04** | Shopping Cart (Add & Totals) | TS_CART_01 | TC_021, TC_022 | 2 | `ui-tests/cart-checkout.spec.ts` | Pending Manual Run |
| **REQ_04** | Shopping Cart (Qty Boundaries) | TS_CART_02 | TC_023, TC_024 | 2 | `ui-tests/cart-checkout.spec.ts` | Pending Manual Run |
| **REQ_04** | Shopping Cart (Remove Item) | TS_CART_03 | TC_025 | 1 | `ui-tests/cart-checkout.spec.ts` | Pending Manual Run |
| **REQ_05** | Checkout & Payment (Auth User) | TS_CHK_01 | TC_026, TC_030 | 2 | `ui-tests/cart-checkout.spec.ts` | Pending Manual Run |
| **REQ_05** | Checkout (Guest Guard) | TS_CHK_02 | TC_027 | 1 | `ui-tests/cart-checkout.spec.ts` | Pending Manual Run |
| **REQ_05** | Payment Form Validation | TS_CHK_03 | TC_028, TC_029 | 2 | Manual Validation | Pending Manual Run |
| **TOTAL** | **5 Core Modules** | **16 Scenarios** | **TC_001 – TC_030** | **30** | **UI + API + Hybrid** | **Ready for Phase 3** |
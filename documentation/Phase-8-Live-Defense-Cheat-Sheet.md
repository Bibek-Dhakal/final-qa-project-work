# PHASE 8: LIVE DEFENSE CHEAT SHEET

## 1. Live Demo Commands (Run from `automation/`)
```bash
# 1. Verify TypeScript types cleanly
npm run typecheck

# 2. Run the full Playwright suite (UI Chromium + Firefox, API, Hybrid)
npx playwright test

# 3. Run only the Hybrid API + UI tests live in headed mode for demo impact
npx playwright test hybrid-tests/ --headed

# 4. Open interactive HTML report
npx playwright show-report
```

---

## 2. Answers to the 9 Mandatory Live Defense Questions

1. **Why did you choose Automation Exercise (+ ReqRes)?**  
   Automation Exercise provides a realistic end-to-end e-commerce UI (Registration, Login, Products, Search, Cart, Checkout) *and* documented public REST endpoints (`/api/createAccount`, `/api/deleteAccount`, `/api/searchProduct`), enabling true API + UI hybrid tests alongside ReqRes for strict REST CRUD/auth/key validation.

2. **How were your test scenarios and test cases derived?**  
   I decomposed the application into 5 core modules (`REQ-01`–`REQ-05`), applied Positive, Negative, Validation, and Boundary Value techniques (e.g., quantity `0`/`-1`/`4`, invalid emails, blank fields) to create 16 scenarios (`TS_<MODULE>_001`) and 30 high-signal test cases (`TC_REG_001_001`–`TC_CHK_003_002`), all mapped 100% in `RTM`.

3. **How did you prioritize testing?**  
   Risk-based prioritization: revenue-blocking and authentication flows (Login, Registration, Cart totals, Checkout) are `High` priority; secondary filters and edge validations (Category/Brand filters, Invoice download) are `Medium`/`Low`.

4. **What defects did you find, and what is the difference between Severity and Priority?**  
   *(Cite your genuine Phase 3 defects from `Bug-Reports.pdf`.)* **Severity** measures the technical impact of the defect on system functionality (e.g., Critical/Major), whereas **Priority** measures the business urgency to fix it (High/Medium/Low).

5. **How were API responses validated?**  
   Both Postman (`pm.test()`) and Playwright (`APIRequestContext`) assert HTTP status codes (`200`, `201`, `204`, `400`, `401/403`, `404`), response time `< 3000ms`, `Content-Type: application/json`, JSON field existence/types, and negative auth/malformed payload handling.

6. **What did your JMeter test show?**  
   We ran a controlled baseline of `5` virtual users with a `10s` ramp-up, `3` loops (`15` total samples), and `500ms` pacing against `GET /api/users?page=2`. *(An initial `10`-VU / `30`-sample run hit `429 Too Many Requests` after 20 requests, confirming ReqRes's free-tier burst quota, so the baseline was calibrated to `5` VUs to stay strictly within plan limits.)* The `5`-VU run achieved **0.00% error (15/15 passed)**, **272.33 ms average latency** (Min: `186 ms`, Max: `1091 ms`, 90th pct: `599 ms`), **1.57 req/s throughput**, and **0.967 Apdex**.

7. **How is the Playwright automation framework organized?**  
   It follows the Page Object Model (POM): `pages/` encapsulates locators and reusable UI actions (`BasePage`, `LoginPage`, `ProductsPage`, `CartPage`, `CheckoutPage`); `services/` wraps API clients (`AutomationExerciseApiService`, `ReqResService`); `test-data/` holds fixtures, `.env` helpers, and unique user factories; and specs live cleanly in `ui-tests/`, `api-tests/`, and `hybrid-tests/`.

8. **How were test data and cleanup handled?**  
   Registration and checkout tests dynamically generate unique timestamped emails via `createUniqueAeUser()`, secrets like `REQRES_API_KEY` stay strictly in untracked `.env` files, and `afterEach` hooks call `DELETE /api/deleteAccount` so every run is repeatable and idempotent.

9. **How do your UI and API tests work together in Hybrid testing?**  
   In `api-ui-user-lifecycle.spec.ts`, Playwright uses the `request` fixture to provision a brand-new user in milliseconds via `POST /api/createAccount`, opens the browser `page` fixture to log in via the UI and verify `"Logged in as <username>"` + cart behavior, and deletes the user via `DELETE /api/deleteAccount` in teardown. In `api-search-ui-cart.spec.ts`, it cross-checks the UI Cart price against live backend `/api/searchProduct` data.
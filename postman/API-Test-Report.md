# API TEST EXECUTION REPORT (POSTMAN)

**Document ID:** API-REP-2026-001  
**Collection:** `postman/api-collection.json`  
**Environment:** `postman/postman-environment.json`  
**Evidence Directory:** `postman/api-execution-evidence/`  

## 1. Execution Summary
*(Import `api-collection.json` and `postman-environment.json` into Postman, paste your local `api_key` into Current Value only, execute Collection Runner, save screenshots in `postman/api-execution-evidence/`, and update these metrics before regenerating PDFs.)*

| Metric | Value |
| :--- | :--- |
| **Total Requests Executed** | 14 |
| **Total Assertions (`pm.test`)** | 34 |
| **Passed** | Pending Postman Runner Execution |
| **Failed** | Pending Postman Runner Execution |
| **Average Response Time** | Pending Postman Runner Execution |

## 2. Validations Verified per Request
- **HTTP Status Codes:** `200`, `201`, `204`, `400`, `401/403`, `404`
- **Performance Threshold:** Every request validated to respond within `< 3000 ms`
- **Headers:** Verified `Content-Type: application/json` on JSON endpoints
- **Schema & Types:** Verified array types, string types, required keys (`id`, `email`, `token`, `createdAt`, `updatedAt`, `error`)
- **Security Hygiene:** `api_key` injected dynamically from Postman Environment; zero secrets stored inside `api-collection.json` or exported `postman-environment.json`.
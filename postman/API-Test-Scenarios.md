# API TEST SCENARIOS — REQRES REST API

**Document ID:** API-TS-2026-001  
**Target Base URL:** `https://reqres.in`  
**Authentication:** `x-api-key: {{api_key}}` (via Postman Environment)  

| Scenario ID | Folder | Method & Endpoint | Scenario Description | Expected Status | Key Assertions |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **API_TS_01** | 01_Users_CRUD | `GET /api/users?page=2` | List paginated users on page 2 | `200` | `page === 2`, non-empty `data[]`, user keys present, `< 3000ms` |
| **API_TS_02** | 01_Users_CRUD | `GET /api/users/2` | Retrieve single existing user by ID | `200` | `data.id === 2`, valid email string, `Content-Type` JSON |
| **API_TS_03** | 01_Users_CRUD | `POST /api/users` | Create a new user record | `201` | Echoes `name`/`job`, returns generated `id` and `createdAt` |
| **API_TS_04** | 01_Users_CRUD | `PUT /api/users/2` | Full update of user ID 2 | `200` | Updated `name`/`job` and `updatedAt` timestamp |
| **API_TS_05** | 01_Users_CRUD | `PATCH /api/users/2` | Partial update of user job field | `200` | Patched `job` and `updatedAt` timestamp |
| **API_TS_06** | 01_Users_CRUD | `DELETE /api/users/2` | Delete user record | `204` | Empty response body |
| **API_TS_07** | 02_Auth_Register_Login | `POST /api/register` | Register valid ReqRes user | `200` | Returns `id` and non-empty `token` |
| **API_TS_08** | 02_Auth_Register_Login | `POST /api/register` | Register missing `password` | `400` | Returns `error: "Missing password"` |
| **API_TS_09** | 02_Auth_Register_Login | `POST /api/login` | Login valid ReqRes user | `200` | Returns non-empty auth `token` |
| **API_TS_10** | 02_Auth_Register_Login | `POST /api/login` | Login missing `password` | `400` | Returns `error: "Missing password"` |
| **API_TS_11** | 03_Negative_And_Error_Handling | `GET /api/users/23` | Fetch non-existent user | `404` | Empty JSON object `{}` |
| **API_TS_12** | 03_Negative_And_Error_Handling | `POST /api/users` | Request without `x-api-key` header | `401` / `403` | Error message returned; unauthorized write blocked |
| **API_TS_13** | 03_Negative_And_Error_Handling | `POST /api/users` | Request with invalid `x-api-key` header | `401` / `403` | Invalid key rejected |
| **API_TS_14** | 03_Negative_And_Error_Handling | `POST /api/users` | Request with malformed JSON body | `400` | Syntax error rejected cleanly |
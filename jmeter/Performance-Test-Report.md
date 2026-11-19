# PERFORMANCE TEST REPORT — JMETER BASELINE

**Document ID:** PERF-QA-2026-001  
**Test Plan File:** `jmeter/performance-test.jmx`  
**Raw Results & HTML Dashboard:** `jmeter/execution-results/results.csv` & `jmeter/execution-results/html-report/index.html`  

---

## 1. Testing Objective
Establish a safe, controlled baseline performance profile for ReqRes (`GET /api/users?page=2`) without exceeding public API rate limits, verifying latency stability, throughput, and error rate under low concurrent load.

## 2. Target Endpoint
- **Method & URL:** `GET https://reqres.in/api/users?page=2`
- **Authentication:** `x-api-key` passed securely via CLI property `-Japi_key=...` (never stored inside `.jmx`)

## 3. Test Environment
- **Tool:** Apache JMeter 5.6.3 (Non-GUI CLI Mode)
- **Execution Command:**
  ```bash
  jmeter -n -t jmeter/performance-test.jmx -Japi_key=YOUR_KEY -Jusers=10 -Jrampup=10 -Jloops=3 -l jmeter/execution-results/results.csv -e -o jmeter/execution-results/html-report
  ```
- **Client OS / Network:** Local workstation over HTTPS

## 4. Virtual Users
- **Configured Threads:** `10` Virtual Users (safe range: `5–15`)

## 5. Ramp-up Period
- **Ramp-up:** `10` seconds (`1` user started per second)

## 6. Test Duration & Iterations
- **Loop Count:** `3` iterations per user (`30` total samples) with a `500 ms` Constant Timer pacing between requests
- **Actual Elapsed Duration:** `[Update from html-report/index.html after CLI run]`

## 7. Average Response Time
- **Average (ms):** `[Update from JMeter Summary Report]`

## 8. Minimum & Maximum Response Time
- **Min Response Time (ms):** `[Update from JMeter Summary Report]`
- **Max Response Time (ms):** `[Update from JMeter Summary Report]`
- **90th / 95th Percentile (ms):** `[Update from JMeter Dashboard]`

## 9. Throughput
- **Throughput (Requests/sec):** `[Update from JMeter Summary Report]`

## 10. Error Percentage
- **Error %:** `[Update from JMeter Summary Report — Expected: 0.00%]`

## 11. Observations & Conclusion
- **Rate-Limit Compliance:** Virtual users were strictly capped at `10` with a `500ms` pacing timer to avoid `429 Too Many Requests` or service strain on ReqRes.
- **Functional Assertions:** Every sample validated HTTP `200`, JSON `"data"` & `"page":2`, and response latency `< 3000ms`.
- **Conclusion:** `[Update conclusion after inspecting generated html-report/index.html]`.
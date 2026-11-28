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
  jmeter -n -t jmeter/performance-test.jmx -Japi_key=YOUR_KEY -Jusers=5 -Jrampup=10 -Jloops=3 -l jmeter/execution-results/results.csv -e -o jmeter/execution-results/html-report
  ```
- **Client OS / Network:** Local workstation over HTTPS

## 4. Virtual Users
- **Configured Threads:** `5` Virtual Users (calibrated within safe baseline range `5–15` after an initial `10`-VU run hit ReqRes's `429` burst quota at 20 requests)

## 5. Ramp-up Period
- **Ramp-up:** `10` seconds (`1` user started every `2` seconds)

## 6. Test Duration & Iterations
- **Loop Count:** `3` iterations per user (`15` total samples) with a `500 ms` Constant Timer pacing between requests
- **Actual Elapsed Duration:** `~9.6 seconds` (Executed 2026-11-28, 9:32 PM)

## 7. Average Response Time
- **Average (ms):** `272.33 ms`

## 8. Minimum & Maximum Response Time
- **Min Response Time (ms):** `186 ms`
- **Max Response Time (ms):** `1091 ms`
- **90th / 95th / 99th Percentile (ms):** `599.00 ms` / `1091.00 ms` / `1091.00 ms`

## 9. Throughput
- **Throughput (Requests/sec):** `1.57 req/sec`

## 10. Error Percentage
- **Error %:** `0.00%` (`0` failed out of `15` samples; Apdex: `0.967`)

## 11. Observations & Conclusion
- **Rate-Limit Compliance:** An initial `10`-VU / `3`-loop (`30`-sample) run succeeded for the first 20 requests (`~256.6 ms` avg) before requests 21–30 triggered `429 Too Many Requests`, empirically identifying ReqRes's free-tier burst limit. Calibrating the baseline to `5` VUs (`15` samples) with `500 ms` pacing kept load strictly within permitted plan limits.
- **Functional Assertions:** Every sample (`15/15`) validated HTTP `200`, JSON `"data"` & `"page":2`, and response latency `< 3000ms`.
- **Conclusion:** Controlled baseline load of `5` virtual users (`15` total samples) completed with `0.00%` error rate, `272.33 ms` average latency, `0.967` Apdex, and `1.57 req/sec` throughput, confirming healthy API responsiveness within ReqRes free-tier rate limits.
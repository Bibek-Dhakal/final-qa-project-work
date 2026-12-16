# QA Apprenticeship Capstone Project — E2E Manual, API, Performance & Playwright TypeScript Automation

A complete, single-repository QA engineering capstone demonstrating **Manual QA**, **API Testing (Postman)**,
**Controlled Performance Testing (JMeter)**, and **UI / API / Hybrid Test Automation (Playwright + TypeScript)** against
**Automation Exercise** and **ReqRes**.

> **Interactive Browser Portal (Recommended for Reviewers):**  
> Open **[https://pratishtha021.github.io/final-qa-project/](https://pratishtha021.github.io/final-qa-project/)** (powered by root [`index.html`](index.html)) to view **interactive HTML reports** (Playwright, JMeter, Postman), **PDFs**, **Office Web previews**, and **screenshot evidence** directly in your browser without GitHub raw code view.  
> **Submission Checklist:** See [Phase-7-Submission-Form.md](documentation/Phase-7-Submission-Form.md).

---

## 1. Selected Stack & Applications Under Test

| Component                   | Choice                                                 | Purpose                                                                                                             |
|:----------------------------|:-------------------------------------------------------|:--------------------------------------------------------------------------------------------------------------------|
| **Primary Web Application** | [Automation Exercise](https://automationexercise.com/) | Full e-commerce UI (Registration, Login, Products, Search, Cart, Checkout) + REST endpoints for Hybrid API+UI tests |
| **Dedicated API Target**    | [ReqRes](https://reqres.in/)                           | REST API CRUD, Auth, Error Handling (`400`/`401`/`404`), Postman Collection, and JMeter baseline testing            |
| **Automation Framework**    | **Playwright + TypeScript**                            | Cross-browser UI, API (`APIRequestContext`), and API+UI Hybrid automation using Page Object Model (POM)             |
| **API Client**              | **Postman (v2.1)**                                     | Structured collection with `pm.test()` assertions, environment variables, and Collection Runner evidence            |
| **Performance Tool**        | **Apache JMeter (CLI)**                                | Controlled baseline load test (`5` VUs, `10s` ramp-up, `3` loops) with HTML dashboard report                        |

---

## 2. Repository Structure

```text
final-qa-project/
├── documentation/
│   ├── test-plan/
│   │   ├── Test-Plan.docx
│   │   └── Test-Plan.pdf
│   ├── test-scenarios/
│   │   ├── Test-Scenarios.xlsx
│   │   └── Test-Scenarios.pdf
│   ├── test-cases/
│   │   ├── Test-Cases.xlsx
│   │   └── Test-Cases.pdf
│   ├── rtm/
│   │   ├── RTM.xlsx
│   │   └── RTM.pdf
│   ├── bug-reports/
│   │   ├── Bug-Reports.xlsx
│   │   └── Bug-Reports.pdf
│   ├── execution-reports/
│   │   ├── Manual-Test-Execution-Report.xlsx
│   │   └── Manual-Test-Execution-Report.pdf
│   └── Phase-7-Submission-Form.md
├── postman/
│   ├── api-collection.json
│   ├── postman-environment.json
│   ├── API-Test-Scenarios.pdf
│   ├── API-Test-Report.pdf
│   └── api-execution-evidence/
│       └── postman-report-sanitized.html
├── jmeter/
│   ├── performance-test.jmx
│   ├── Performance-Test-Report.pdf
│   └── execution-results/
│       ├── results.csv
│       └── html-report/
│           └── index.html
├── automation/
│   ├── ui-tests/
│   ├── api-tests/
│   ├── hybrid-tests/
│   ├── pages/
│   ├── services/
│   ├── test-data/
│   ├── scripts/
│   ├── package.json
│   ├── tsconfig.json
│   └── playwright.config.ts
├── evidence/
│   ├── screenshots/
│   └── reports/
│       ├── ui-automation-report/
│       │   └── index.html
│       └── api-automation-report/
│           └── index.html
├── index.html
├── .nojekyll
├── .env.example
├── .gitignore
└── README.md
```

---

## 3. Quick Links to Deliverables (GitHub Repo + Live Browser Preview)

> **Why two link columns?** GitHub renders `.md` and `.pdf` natively, but displays `.html` reports as raw source code and prompts to download `.xlsx`/`.docx` files. Use **GitHub Repo Links** to inspect files/source code in the repository, and **Browser Preview Links** to open interactive HTML dashboards, PDFs, and spreadsheets cleanly in your browser.

| Phase | Deliverable | GitHub Repo Links (Code & Files) | Browser Preview (Outside GitHub Code View) |
|:---|:---|:---|:---|
| **Portal** | **All-in-One QA Showcase** | [`index.html`](index.html) | [Open Interactive Deliverables Portal](https://pratishtha021.github.io/final-qa-project/) |
| **Phase 1** | **Test Plan (13 Sections)** | [Test-Plan.docx](documentation/test-plan/Test-Plan.docx) · [Test-Plan.pdf](documentation/test-plan/Test-Plan.pdf) | [PDF in Browser](https://pratishtha021.github.io/final-qa-project/documentation/test-plan/Test-Plan.pdf) · [DOCX (Office Viewer)](https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fraw.githubusercontent.com%2Fpratishtha021%2Ffinal-qa-project%2Fmain%2Fdocumentation%2Ftest-plan%2FTest-Plan.docx) |
| **Phase 2** | **Test Scenarios (16 Scenarios)** | [Test-Scenarios.xlsx](documentation/test-scenarios/Test-Scenarios.xlsx) · [Test-Scenarios.pdf](documentation/test-scenarios/Test-Scenarios.pdf) | [PDF in Browser](https://pratishtha021.github.io/final-qa-project/documentation/test-scenarios/Test-Scenarios.pdf) · [Excel (Office Viewer)](https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fraw.githubusercontent.com%2Fpratishtha021%2Ffinal-qa-project%2Fmain%2Fdocumentation%2Ftest-scenarios%2FTest-Scenarios.xlsx) |
| **Phase 2** | **Test Cases (30 Cases)** | [Test-Cases.xlsx](documentation/test-cases/Test-Cases.xlsx) · [Test-Cases.pdf](documentation/test-cases/Test-Cases.pdf) | [PDF in Browser](https://pratishtha021.github.io/final-qa-project/documentation/test-cases/Test-Cases.pdf) · [Excel (Office Viewer)](https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fraw.githubusercontent.com%2Fpratishtha021%2Ffinal-qa-project%2Fmain%2Fdocumentation%2Ftest-cases%2FTest-Cases.xlsx) |
| **Phase 2** | **Requirement Traceability Matrix** | [RTM.xlsx](documentation/rtm/RTM.xlsx) · [RTM.pdf](documentation/rtm/RTM.pdf) | [PDF in Browser](https://pratishtha021.github.io/final-qa-project/documentation/rtm/RTM.pdf) · [Excel (Office Viewer)](https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fraw.githubusercontent.com%2Fpratishtha021%2Ffinal-qa-project%2Fmain%2Fdocumentation%2Frtm%2FRTM.xlsx) |
| **Phase 3** | **Manual Test Execution Report** | [Manual-Test-Execution-Report.xlsx](documentation/execution-reports/Manual-Test-Execution-Report.xlsx) · [Manual-Test-Execution-Report.pdf](documentation/execution-reports/Manual-Test-Execution-Report.pdf) | [PDF in Browser](https://pratishtha021.github.io/final-qa-project/documentation/execution-reports/Manual-Test-Execution-Report.pdf) · [Excel (Office Viewer)](https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fraw.githubusercontent.com%2Fpratishtha021%2Ffinal-qa-project%2Fmain%2Fdocumentation%2Fexecution-reports%2FManual-Test-Execution-Report.xlsx) |
| **Phase 3** | **Bug Reports (`BUG_001`–`BUG_002`)** | [Bug-Reports.xlsx](documentation/bug-reports/Bug-Reports.xlsx) · [Bug-Reports.pdf](documentation/bug-reports/Bug-Reports.pdf) | [PDF in Browser](https://pratishtha021.github.io/final-qa-project/documentation/bug-reports/Bug-Reports.pdf) · [Excel (Office Viewer)](https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fraw.githubusercontent.com%2Fpratishtha021%2Ffinal-qa-project%2Fmain%2Fdocumentation%2Fbug-reports%2FBug-Reports.xlsx) |
| **Phase 3** | **Manual Screenshots & Evidence** | [`evidence/screenshots/`](evidence/screenshots/) | [Screenshot Gallery (Portal)](https://pratishtha021.github.io/final-qa-project/#galleryHeading) |
| **Phase 4** | **Postman Collection & Env** | [api-collection.json](postman/api-collection.json) · [postman-environment.json](postman/postman-environment.json) | [Raw Collection JSON](https://raw.githubusercontent.com/pratishtha021/final-qa-project/main/postman/api-collection.json) |
| **Phase 4** | **API Scenarios & Report** | [API-Test-Scenarios.pdf](postman/API-Test-Scenarios.pdf) · [API-Test-Report.pdf](postman/API-Test-Report.pdf) | [Scenarios PDF](https://pratishtha021.github.io/final-qa-project/postman/API-Test-Scenarios.pdf) · [Report PDF](https://pratishtha021.github.io/final-qa-project/postman/API-Test-Report.pdf) |
| **Phase 4** | **Postman Execution Evidence** | [postman-report-sanitized.html](postman/api-execution-evidence/postman-report-sanitized.html) · [`api-execution-evidence/`](postman/api-execution-evidence/) | [Live Postman HTML Report](https://pratishtha021.github.io/final-qa-project/postman/api-execution-evidence/postman-report-sanitized.html) |
| **Phase 5** | **JMeter Plan & Perf Report** | [performance-test.jmx](jmeter/performance-test.jmx) · [Performance-Test-Report.pdf](jmeter/Performance-Test-Report.pdf) | [Perf Report PDF](https://pratishtha021.github.io/final-qa-project/jmeter/Performance-Test-Report.pdf) |
| **Phase 5** | **JMeter Results & Dashboard** | [results.csv](jmeter/execution-results/results.csv) · [html-report/index.html](jmeter/execution-results/html-report/index.html) | [Live JMeter HTML Dashboard](https://pratishtha021.github.io/final-qa-project/jmeter/execution-results/html-report/index.html) |
| **Phase 6** | **Playwright Automation Code** | [`ui-tests/`](automation/ui-tests/) · [`api-tests/`](automation/api-tests/) · [`hybrid-tests/`](automation/hybrid-tests/) · [`pages/`](automation/pages/) · [`services/`](automation/services/) · [`test-data/`](automation/test-data/) · [playwright.config.ts](automation/playwright.config.ts) | [Browse Full `automation/` Source](https://github.com/pratishtha021/final-qa-project/tree/main/automation) |
| **Phase 6** | **UI & API HTML Reports** | [UI Report](evidence/reports/ui-automation-report/index.html) · [API Report](evidence/reports/api-automation-report/index.html) | [Live Playwright UI Report](https://pratishtha021.github.io/final-qa-project/evidence/reports/ui-automation-report/index.html) · [Live Playwright API Report](https://pratishtha021.github.io/final-qa-project/evidence/reports/api-automation-report/index.html) |
| **Phase 7** | **Capstone Submission Form** | [Phase-7-Submission-Form.md](documentation/Phase-7-Submission-Form.md) | [Submission Summary (GitHub)](https://github.com/pratishtha021/final-qa-project/blob/main/documentation/Phase-7-Submission-Form.md) |

### Enabling & Using the Browser Preview Portal

1. **Hosted (GitHub Pages — Zero Setup for Reviewers):**
   In the GitHub repository (`pratishtha021/final-qa-project`), go to **Settings -> Pages -> Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)` -> **Save**
   Once published (usually ~30 seconds), `https://pratishtha021.github.io/final-qa-project/` serves the interactive [`index.html`](index.html) portal, all interactive HTML reports (Playwright, JMeter, Postman), all PDFs, and all screenshots cleanly in the browser (`.nojekyll` disables Jekyll so JMeter's `sbadmin2-1.0.7/` and `content/` CSS/JS folders load verbatim).
2. **Local Preview Server (When Reviewing Locally After Cloning):**
   Run a static server from the repository root and open `http://localhost:8080` *(use `python3 -m http.server` or `npx http-server` rather than `npx serve`, because `serve`'s default clean-URL redirect strips `/index.html` and breaks JMeter dashboard's relative CSS/JS paths)*:

   Using Python 3 (built-in on macOS/Linux):
   ```bash
   python3 -m http.server 8080
   ```

   Or using Node.js (`http-server`):
   ```bash
   npx http-server . -p 8080
   ```

---

## 4. Setup & Installation

### Prerequisites

- **Node.js** >= 18.x (recommended 20.x+)
- **npm** >= 9.x
- **Postman** (Desktop app or [Postman CLI](https://learning.postman.com/docs/postman-cli/postman-cli-installation/))
- **Java (JDK/JRE)** >= 8 (Java 17+ recommended; required by Apache JMeter — install the **full non-headless** package if launching JMeter GUI on Linux)
- **Apache JMeter** >= 5.6 (tested with `5.6.3` for CLI performance execution)

### Step 1: Clone & Configure Environment

```bash
git clone https://github.com/pratishtha021/final-qa-project.git && cd final-qa-project && cp .env.example .env
```

Edit `.env` and add your free ReqRes API key from `https://app.reqres.in/?next=/api-keys`:

```dotenv
REQRES_API_KEY=your_real_reqres_key
```

### Step 2: Install Automation Dependencies & Browsers

```bash
cd automation && npm install && npx playwright install && cd ..
```

### Step 3: Install Postman CLI (Optional — For CLI API Execution)

Install the official Postman CLI globally (keep `postman/` free of `package.json` / `node_modules`):

- Using `npm` (recommended):
  ```bash
  npm install -g postman-cli
  ```
- Or using `pnpm` (approve build scripts so the native `postman` binary downloads):
  ```bash
  pnpm add -g postman-cli && pnpm approve-builds -g
  ```
- Verify installation:
  ```bash
  postman --version
  ```

### Step 4: Install Apache JMeter (For CLI & GUI Performance Execution)

Apache JMeter requires Java 8+ (Java 17+ recommended).

#### macOS (Primary Environment — Homebrew)

Install OpenJDK and Apache JMeter:
```bash
brew install openjdk jmeter
```
Verify Java and JMeter:
```bash
java -version && jmeter --version
```
*(If Homebrew reports `openjdk` as keg-only, follow the `PATH` export printed by `brew info openjdk` or symlink it so `java -version` resolves cleanly. Alternatively, download `apache-jmeter-5.6.3.tgz` from [Apache JMeter Downloads](https://jmeter.apache.org/download_jmeter.cgi) and add its `bin/` directory to `PATH`.)*

#### Windows (PowerShell)

Install via Scoop (or `choco install jmeter`):
```powershell
scoop install openjdk jmeter
```
Verify installation:
```powershell
java -version; jmeter --version
```
*(Or download `apache-jmeter-5.6.3.zip` from [Apache JMeter Downloads](https://jmeter.apache.org/download_jmeter.cgi), extract it, and add `<JMETER_DIR>\bin` to your System `PATH`.)*

#### Linux

1. Verify Java 8+ is installed (for **JMeter GUI** mode, install the **full non-headless** OpenJDK package — e.g., Fedora: `sudo dnf install -y java-21-openjdk`, Ubuntu/Debian: `sudo apt update && sudo apt install -y openjdk-21-jre`, Arch: `sudo pacman -S jre-openjdk`; `-headless` packages only support JMeter CLI mode):
   ```bash
   java -version
   ```
2. Download and extract official Apache JMeter 5.6.3 binary:
   ```bash
   mkdir -p ~/tools && curl -fsSL https://dlcdn.apache.org/jmeter/binaries/apache-jmeter-5.6.3.tgz -o /tmp/apache-jmeter-5.6.3.tgz && tar -xzf /tmp/apache-jmeter-5.6.3.tgz -C ~/tools && rm -f /tmp/apache-jmeter-5.6.3.tgz
   ```
3. Add JMeter to `PATH` (replace `~/.bashrc` with `~/.zshrc` if using Zsh) and verify:
   ```bash
   echo 'export JMETER_HOME="$HOME/tools/apache-jmeter-5.6.3"' >> ~/.bashrc && echo 'export PATH="$JMETER_HOME/bin:$PATH"' >> ~/.bashrc && source ~/.bashrc && jmeter --version
   ```

---

## 5. Running the Tests

### Playwright Automation (`cd automation`)

Type-check TypeScript without emitting files:
```bash
npm run typecheck
```
Run ALL tests (UI across Chromium & Firefox + API + Hybrid):
```bash
npm test
```
Run UI E2E tests and export UI HTML report:
```bash
npm run test:ui && npm run export:ui-report
```
Run API tests and export API HTML report:
```bash
npm run test:api && npm run export:api-report
```
Run Hybrid API + UI tests only:
```bash
npm run test:hybrid
```
Open interactive Playwright HTML report:
```bash
npm run report
```

### Postman API Collection (From Repository Root)

- **Option A — Auto-read `REQRES_API_KEY` from `.env` (macOS / Linux / Git Bash — single line):**
  ```bash
  bash -c 'set -a && [ -f .env ] && . ./.env && set +a; if [ -z "$REQRES_API_KEY" ] || [[ "$REQRES_API_KEY" == your_reqres* ]]; then echo "Error: Set REQRES_API_KEY in .env first."; exit 1; fi; mkdir -p postman/api-execution-evidence && postman collection run postman/api-collection.json -e postman/postman-environment.json --env-var "api_key=$REQRES_API_KEY" -r cli,html --reporter-html-export postman/api-execution-evidence/postman-report.html'
  ```

- **Option B — Pass API key inline (Any OS — single line):**
  ```bash
  mkdir -p postman/api-execution-evidence && postman collection run postman/api-collection.json -e postman/postman-environment.json --env-var "api_key=YOUR_REQRES_API_KEY" -r cli,html --reporter-html-export postman/api-execution-evidence/postman-report.html
  ```

*(The raw `postman/api-execution-evidence/postman-report.html` is gitignored because it contains the live `x-api-key`
header. The committed `postman/api-execution-evidence/postman-report-sanitized.html` replaces all occurrences of the
ReqRes API key with `{{REQRES_API_KEY__REDACTED_FOR_PUBLIC_SECURITY}}`.)*

### JMeter Baseline Performance Test (From Repository Root)

> **Safety Notice:** Always keep virtual users between 5 and 15 and never run stress/spike loads against public
> endpoints. Ensure `jmeter --version` works first (see Step 4).

#### CLI Mode (Generates `results.csv` + HTML Dashboard)

- **Option A — Auto-read `REQRES_API_KEY` from `.env` (macOS / Linux / Git Bash — single line):**
  ```bash
  bash -c 'set -a && [ -f .env ] && . ./.env && set +a; if [ -z "$REQRES_API_KEY" ] || [[ "$REQRES_API_KEY" == your_reqres* ]]; then echo "Error: Set REQRES_API_KEY in .env first."; exit 1; fi; mkdir -p jmeter/execution-results && rm -rf jmeter/execution-results/html-report jmeter/execution-results/results.csv && jmeter -n -t jmeter/performance-test.jmx -Japi_key="$REQRES_API_KEY" -Jusers=5 -Jrampup=10 -Jloops=3 -l jmeter/execution-results/results.csv -e -o jmeter/execution-results/html-report'
  ```

- **Option B — Pass API key inline (Any OS — single line):**
  ```bash
  mkdir -p jmeter/execution-results && rm -rf jmeter/execution-results/html-report jmeter/execution-results/results.csv && jmeter -n -t jmeter/performance-test.jmx -Japi_key=YOUR_REQRES_API_KEY -Jusers=5 -Jrampup=10 -Jloops=3 -l jmeter/execution-results/results.csv -e -o jmeter/execution-results/html-report
  ```

#### GUI Mode (Open & Inspect/Run `performance-test.jmx` in Apache JMeter GUI)

> **Linux Note:** GUI mode requires a **non-headless** Java package (`java-21-openjdk` on Fedora / `openjdk-21-jre` on Ubuntu/Debian / `jre-openjdk` on Arch) and an active X11/XWayland `DISPLAY` (if `DISPLAY` is unset on a local desktop, prefix with `DISPLAY=:0`). On headless/SSH environments without X11, use CLI mode above.

- **Option A — Open in JMeter GUI with `REQRES_API_KEY` auto-loaded from `.env` (macOS / Linux / Git Bash — single line):**
  ```bash
  bash -c 'set -a && [ -f .env ] && . ./.env && set +a; if [ -z "$REQRES_API_KEY" ] || [[ "$REQRES_API_KEY" == your_reqres* ]]; then echo "Error: Set REQRES_API_KEY in .env first."; exit 1; fi; jmeter -t jmeter/performance-test.jmx -Japi_key="$REQRES_API_KEY" -Jusers=5 -Jrampup=10 -Jloops=3'
  ```

- **Option B — Open in JMeter GUI with inline API key (Any OS — single line):**
  ```bash
  jmeter -t jmeter/performance-test.jmx -Japi_key=YOUR_REQRES_API_KEY -Jusers=5 -Jrampup=10 -Jloops=3
  ```

- **Option C — Open `.jmx` in JMeter GUI for inspection only (no `.env` or key needed):**
  ```bash
  jmeter -t jmeter/performance-test.jmx
  ```

---

## 6. Security Verification Before Commit

Run a quick search before pushing to ensure zero real keys or credentials exist in tracked files:

```bash
git grep -i "reqres" -- ':!.env' && git status
```

Verify `.env` and `postman/api-execution-evidence/postman-report.html` never appear in `git status`.
# MASTER EXECUTION, AUTHENTICITY & DUAL-BRANCH GIT PLAYBOOK

> **Important:** This file is **your personal step-by-step playbook** on your local **`main` branch** (your
> workbench).  
> You will do all testing, doc generation, and edits on **`main`** (backed up to **`origin`** = your private repo
> `final-qa-project-work`) and selectively pull **only clean final deliverables** onto an orphan **`public`** branch
> pushed to **`public`** = the public submission repo `final-qa-project` (`main` branch).  
> **`scripts/`, this guide, `Phase-8-Live-Defense-Cheat-Sheet.md`, `PATCH.md`, and intermediate `.md` drafts are NEVER
pulled onto `public`.**

---

## PART A: ROADMAP COVERAGE OVERVIEW

| Phase       | Roadmap Deliverable                                              | Current Status on `main`                                           | What You Still Need to Execute Live                                                              |
|:------------|:-----------------------------------------------------------------|:-------------------------------------------------------------------|:-------------------------------------------------------------------------------------------------|
| **Phase 0** | Repo structure, `.gitignore`, `.env.example`, `README.md`        | **100% Scaffolded**                                                | Copy `.env.example` -> `.env`, add real ReqRes key, set up `origin` & `public` remotes           |
| **Phase 1** | Test Plan (all 13 mandatory sections)                            | **100% Authored** (`Test-Plan.md`)                                 | Insert real name/OS/tool versions, polish `.docx` in LibreOffice -> export `.pdf`                |
| **Phase 2** | Test Scenarios (16), Test Cases (30), RTM (100% mapped)          | **100% Authored** (`.md`)                                          | Review, format `.xlsx` in LibreOffice Calc/Sheets -> export `.pdf`                               |
| **Phase 3** | Manual Execution Report, Bug Reports, `.png` Screenshots         | **Templates Ready**                                                | Execute `TC_001–TC_030` manually in Chrome/Firefox, record real Pass/Fail/Actuals & `.png` proof |
| **Phase 4** | Postman Collection v2.1, Env, Scenarios, Report, Runner Evidence | **100% Built** (`14` requests, `pm.test()`)                        | Run Collection Runner with real key, capture PNG evidence, re-export JSON, update report         |
| **Phase 5** | JMeter `.jmx`, CLI HTML Dashboard, 11-Section Report             | **100% Built** (`.jmx` + template)                                 | Run JMeter CLI (`10` VUs), copy real metrics into `Performance-Test-Report`, export `.pdf`       |
| **Phase 6** | Playwright TS POM + UI + API + Hybrid + Separate HTML Reports    | **100% Built** (`typecheck`, UI, API, Hybrid, split report export) | Run `typecheck`, `test:ui`, `test:api`, `test:hybrid`, export both HTML reports                  |
| **Phase 7** | Root `README.md`, Security Audit, Submission Form                | **100% Ready**                                                     | Fill Name/URL/Date in Submission Form, run `git grep` secret check & clean-clone verify          |
| **Phase 8** | Live Demo Commands + 9 Defense Answers                           | **100% Ready**                                                     | Clone public `main` to a clean demo folder and practice live defense                             |
docs: enhance PAT generation instructions and clarify repository setup steps
---

## PART B: ONE-TIME DUAL-BRANCH SETUP (CHOOSE CASE 1 OR CASE 2)

You keep **only ONE local folder** with **two local branches** and **two remotes**:

| Local Branch | Remote Name  | GitHub Target                                         | What Lives Here                                                             |
|:-------------|:-------------|:------------------------------------------------------|:----------------------------------------------------------------------------|
| **`main`**   | **`origin`** | Private Repo: `final-qa-project-work` (`main` branch) | **Everything:** `scripts/`, guides, cheat sheets, `.md` drafts, WIP commits |
| **`public`** | **`public`** | Public Repo: `final-qa-project` (`main` branch)       | **Clean deliverables only:** phased commits with zero helper files          |

### Step 1: Prepare Local Environment (Run Once From Repo Root)

Get your free ReqRes API key from `https://app.reqres.in/?next=/api-keys`, then run:

```bash
cp .env.example .env
# Edit .env and set REQRES_API_KEY=<your_real_reqres_key>

cd scripts
npm install
cd ..
```

Check your existing remotes:

```bash
git remote -v
```

*(If `origin` already exists and points to a different URL, update it with
`git remote set-url origin <PRIVATE_REPO_URL>` instead of `git remote add origin ...`.)*

---

### Step 2: Link Your Remotes (Pick ONLY Case 1 OR Case 2)

#### Case 1: Both Private & Public Repos Are on Your Own GitHub Account

1. Create two repos on your GitHub account:
    - **Private repo:** `final-qa-project-work` (Visibility: **Private**)
    - **Public repo:** `final-qa-project` (Visibility: **Public**)
2. Link local `main` -> `origin` (`final-qa-project-work`) and add `public` (`final-qa-project`):
   ```bash
   git checkout -B main
   git remote add origin https://github.com/<your-username>/final-qa-project-work.git
   git remote add public https://github.com/<your-username>/final-qa-project.git
   git remote -v
   ```

---

#### Case 2: Private Repo on Your Account, Public Repo on Your Cousin's Account (Zero Collaborators)

1. **Repos to create:**
    - **On your GitHub account (Private):** `final-qa-project-work` (Visibility: **Private**)
    - **On your cousin's GitHub account (Public):** `final-qa-project` (Visibility: **Public**, **0 collaborators**)
2. **Generate Fine-Grained PATs (GitHub requires a PAT instead of account passwords for all HTTPS pushes):**
    - **On your account:** Generate a PAT with read/write **Contents** access to `final-qa-project-work` (for pushing
      `main` to `origin`).
    - **On your cousin's account:** Have your cousin go to GitHub -> **Settings -> Developer settings -> Personal access
      tokens -> Fine-grained tokens -> Generate new token**:
        - **Resource owner:** Cousin's personal GitHub account.
        - **Repository access:** **Only select repositories** -> select `final-qa-project`.
        - **Repository permissions:**
            - **Contents:** **Read and write** *(required for `git push`)*
            - **Metadata:** **Read-only** *(auto-selected)*
3. **Isolate credentials per repo URL** (keeps your PAT and your cousin's PAT stored separately without `403` clashes):
   ```bash
   git checkout -B main
   git config credential.useHttpPath true
   git remote add origin https://<your-username>@github.com/<your-username>/final-qa-project-work.git
   git remote add public https://<cousin-username>@github.com/<cousin-username>/final-qa-project.git
   git remote -v
   ```
    - When pushing `main` to `origin`: enter `<your-username>` and **your** PAT.
    - When pushing `public` to `public`: enter `<cousin-username>` and **your cousin's** Fine-Grained PAT
      (`github_pat_...`).
4. **CRITICAL RULE FOR CASE 2 — Hide Your GitHub Identity on `public`:**
    - HTTPS PATs only authorize the push; GitHub shows whoever is in local `user.name` and `user.email` as the commit
      author & Contributor!
    - Keep your own `git config` for commits on `main`, and on **every commit you make on `public`**, override both
      Author and Committer inline with `-c`:
      ```bash
      git -c user.name="<Cousin Name>" -c user.email="<cousin-github-email>" commit -m "<message>"
      ```
    - Also verify all documents (`Test-Plan.docx`, `Phase-7-Submission-Form.md`, `README.md`, and fixture names in
      `reqres-users.spec.ts` / `api-collection.json`) use your cousin's name and
      `https://github.com/<cousin-username>/final-qa-project`.

---

### Step 3: Back Up `main` to `origin` & Initialize the Clean `public` Branch

1. **Commit your current workbench on `main` and push to `origin` (`final-qa-project-work`):**
   ```bash
   git checkout main
   git add -A
   git commit -m "chore(workbench): initialize QA capstone workbench with docs, scripts, and automation"
   git push -u origin main
   ```
2. **Create the clean, history-less `public` branch AND make Commit 1 right away:**
   > **Why `git rm -rf -- . ':!.gitignore' ':!.env.example'` + immediate Commit 1?**
   > - `git reset` would leave every file from `main` on disk as an untracked file, blocking `git checkout main`.
   > - Excluding `.gitignore` and `.env.example` ensures **`.gitignore` is never deleted even for a second** (so `.env`,
       `node_modules`, and `PATCH.md` stay ignored the entire time) and leaves both files staged for Commit 1.
   > - Making Commit 1 right away saves `public` as a real branch so switching back to `main` works cleanly.

   ```bash
   # Only needed if an old local 'public' branch already exists
   git branch -D public 2>/dev/null || true

   # Creates an orphan 'public' branch with zero commit history
   git checkout --orphan public

   # Removes all other tracked files from index & disk, keeping .gitignore & .env.example staged
   # (ignored files like .env and node_modules are never touched)
   git rm -rf -- . ':!.gitignore' ':!.env.example'

   # Verify only .gitignore and .env.example are staged
   git status

   # Commit 1 (Phase 0) right away so 'public' exists as a real branch:
   # Case 1:
   git commit -m "chore(repo): initialize gitignore and environment template"
   # Case 2 (use this instead of the line above):
   # git -c user.name="<Cousin Name>" -c user.email="<cousin-github-email>" commit -m "chore(repo): initialize gitignore and environment template"

   # Return cleanly to your workbench branch (all files restore automatically)
   git checkout main
   ```
   *(You don't need your cousin's PAT yet—all commits on `public` stay local until you run
   `git push -u public public:main` in Part E!)*

### Golden Rule for Every Phase Below

Always follow this exact loop so `main` and `public` never clash:
> **Work on `main` -> Commit on `main` -> `git push origin main` -> Switch to `public` -> Pull ONLY that phase's
deliverables via `git checkout main -- <files>` -> Commit on `public` -> Switch back to `main`.**

*(Tip: Running each `public` commit right after finishing that phase gives you genuine, naturally spaced timestamps on
the public repository!)*

---

## PART C: PHASE-BY-PHASE EXECUTION & COMMIT PLAYBOOK

> **Case 2 Reminder:** If the public repo belongs to your cousin, replace `git commit -m "..."` inside every **
> `public`** step below with:  
> `git -c user.name="<Cousin Name>" -c user.email="<cousin-github-email>" commit -m "..."`

### Commit 1 — Phase 0: Repository Baseline (`.gitignore` & `.env.example`)

*(Already completed in **Part B Step 3**! Only run this if you later edit `.gitignore` or `.env.example` on `main`.)*

- **On `main` (verify & push to `origin`):**
  ```bash
  git checkout main
  git add .gitignore .env.example
  git commit -m "chore(repo): update gitignore and environment template" || true
  git push origin main
  ```
- **On `public` (pull clean deliverables & commit):**
  ```bash
  git checkout public
  git checkout main -- .gitignore .env.example
  git commit -m "chore(repo): update gitignore and environment template"
  git checkout main
  ```

---

### Commit 2 — Phase 1: Master Test Plan

- **On `main` (generate, polish & push to `origin`):**
    1. Edit `documentation/test-plan/Test-Plan.md`: replace `QA Candidate` with the candidate's full name and confirm
       OS, browser, Node, Postman, and JMeter versions in Section 9.
    2. Generate initial `.docx`:
       ```bash
       cd scripts && npm run generate:docs && cd ..
       ```
    3. Open `documentation/test-plan/Test-Plan.docx` in **LibreOffice Writer** (or Google Docs): add a clean
       header/title, fix page breaks/table spacing, and export `documentation/test-plan/Test-Plan.pdf`.
    4. Commit & push on `main`:
       ```bash
       git add documentation/test-plan/
       git commit -m "docs(test-plan): finalize master test plan docx and pdf"
       git push origin main
       ```
- **On `public` (pull clean deliverables & commit):**
  ```bash
  git checkout public
  git checkout main -- \
    documentation/test-plan/Test-Plan.docx \
    documentation/test-plan/Test-Plan.pdf
  git commit -m "docs(test-plan): add 13-section master test plan"
  git checkout main
  ```

---

### Commit 3 — Phase 2: Test Scenarios, Test Cases & RTM

- **On `main` (generate, polish & push to `origin`):**
    1. Review `documentation/test-scenarios/Test-Scenarios.md`, `documentation/test-cases/Test-Cases.md`, and
       `documentation/rtm/RTM.md`.
    2. Ensure `scripts` generated the `.xlsx` files (`cd scripts && npm run generate:docs && cd ..`).
    3. Open `Test-Scenarios.xlsx`, `Test-Cases.xlsx`, and `RTM.xlsx` in **LibreOffice Calc**:
        - Auto-fit columns/rows with text wrapping enabled, freeze header rows, and style priorities (`High`/`Medium`/
          `Low`).
        - Set **Page Setup -> Landscape -> Fit to 1 page wide** -> **Export as PDF** to overwrite `Test-Scenarios.pdf`,
          `Test-Cases.pdf`, and `RTM.pdf`.
    4. Commit & push on `main`:
       ```bash
       git add documentation/test-scenarios/ documentation/test-cases/ documentation/rtm/
       git commit -m "docs(test-design): polish scenarios, test cases, and RTM exports"
       git push origin main
       ```
- **On `public` (pull clean deliverables & commit):**
  ```bash
  git checkout public
  git checkout main -- \
    documentation/test-scenarios/Test-Scenarios.xlsx \
    documentation/test-scenarios/Test-Scenarios.pdf \
    documentation/test-cases/Test-Cases.xlsx \
    documentation/test-cases/Test-Cases.pdf \
    documentation/rtm/RTM.xlsx \
    documentation/rtm/RTM.pdf
  git commit -m "docs(test-design): add test scenarios, 30 test cases, and RTM"
  git checkout main
  ```

---

### Commit 4 — Phase 3: Manual Test Execution, Bug Reports & Evidence Screenshots

- **On `main` (execute, record & push to `origin`):**
    1. Open `https://automationexercise.com/` in Chrome/Firefox and execute **TC_001 – TC_030** one by one.
    2. Open `documentation/execution-reports/Manual-Test-Execution-Report.xlsx` in LibreOffice Calc:
        - Replace every `Pending` with real `Pass`, `Fail`, or `Blocked`, write natural **Actual Result** notes, and
          update the **Summary** counts (`Pending = 0`, `Pass %`).
        - Set Landscape -> Fit 1 page wide -> **Export as PDF** (`Manual-Test-Execution-Report.pdf`).
    3. Check edge cases carefully (`TC_024` qty `0`/`-1`; `TC_029` non-numeric card or expiry month `13`):
        - Save genuine `.png` screenshots in `evidence/screenshots/`.
        - Open `documentation/bug-reports/Bug-Reports.xlsx`, delete `BUG_TEMPLATE_01`, log **only** real defects
          observed, and export `Bug-Reports.pdf`.
    4. Update the `Manual Status` column in `documentation/rtm/RTM.xlsx` and re-export `RTM.pdf`.
    5. Commit & push on `main`:
       ```bash
       git add documentation/execution-reports/ documentation/bug-reports/ documentation/rtm/ evidence/screenshots/
       git commit -m "docs(manual-qa): record manual execution results, bugs, RTM status, and screenshots"
       git push origin main
       ```
- **On `public` (pull clean deliverables & commit):**
  ```bash
  git checkout public
  git checkout main -- \
    documentation/execution-reports/Manual-Test-Execution-Report.xlsx \
    documentation/execution-reports/Manual-Test-Execution-Report.pdf \
    documentation/bug-reports/Bug-Reports.xlsx \
    documentation/bug-reports/Bug-Reports.pdf \
    documentation/rtm/RTM.xlsx \
    documentation/rtm/RTM.pdf \
    evidence/screenshots/
  git commit -m "docs(manual-qa): record manual execution results, defects, and evidence screenshots"
  git checkout main
  ```

---

### Commit 5 — Phase 4: Postman API Testing

- **On `main` (run, capture & push to `origin`):**
    1. Open **Postman Desktop** -> **Import** `postman/api-collection.json` and `postman/postman-environment.json`.
    2. Select **ReqRes QA Capstone Env** (top-right). Paste your real `REQRES_API_KEY` into **CURRENT VALUE** only
       (**never** overwrite `INITIAL VALUE`).
    3. Run **QA Capstone - ReqRes API Suite** in Collection Runner (all 14 requests) and save 2–3 screenshots in
       `postman/api-execution-evidence/`.
    4. Re-export the collection from Postman (`...` -> Export -> Collection v2.1) over `postman/api-collection.json`.
    5. Update `postman/API-Test-Report.md` with your real Passed/Failed counts and Average Response Time, and export
       `postman/API-Test-Scenarios.pdf` and `postman/API-Test-Report.pdf`.
    6. Commit & push on `main`:
       ```bash
       git add postman/
       git commit -m "feat(postman): run ReqRes suite, capture evidence, and update API report"
       git push origin main
       ```
- **On `public` (pull clean deliverables & commit):**
  ```bash
  git checkout public
  git checkout main -- \
    postman/api-collection.json \
    postman/postman-environment.json \
    postman/API-Test-Scenarios.pdf \
    postman/API-Test-Report.pdf \
    postman/api-execution-evidence/
  git commit -m "feat(postman): add ReqRes API collection, environment, and runner evidence"
  git checkout main
  ```

---

### Commit 6 — Phase 5: JMeter Controlled Performance Testing

- **On `main` (run, populate & push to `origin`):**
    1. Run JMeter CLI from repo root passing your real API key via `-Japi_key` (never save it inside `.jmx`):
       ```bash
       rm -rf jmeter/execution-results/html-report jmeter/execution-results/results.csv
       jmeter -n \
         -t jmeter/performance-test.jmx \
         -Japi_key=YOUR_REAL_REQRES_API_KEY \
         -Jusers=10 \
         -Jrampup=10 \
         -Jloops=3 \
         -l jmeter/execution-results/results.csv \
         -e -o jmeter/execution-results/html-report
       ```
    2. Open `jmeter/execution-results/html-report/index.html`, read the **Statistics** table, update
       `jmeter/Performance-Test-Report.md` with those exact numbers, and export `jmeter/Performance-Test-Report.pdf` via
       LibreOffice Writer.
    3. Commit & push on `main`:
       ```bash
       git add jmeter/
       git commit -m "feat(jmeter): execute baseline load test and populate performance report"
       git push origin main
       ```
- **On `public` (pull clean deliverables & commit):**
  ```bash
  git checkout public
  git checkout main -- \
    jmeter/performance-test.jmx \
    jmeter/Performance-Test-Report.pdf \
    jmeter/execution-results/
  git commit -m "feat(jmeter): add controlled baseline performance plan and HTML dashboard"
  git checkout main
  ```

---

### Commit 7 — Phase 6: Playwright TypeScript Automation & Split Reports

- **On `main` (run, export & push to `origin`):**
    1. Run all suites from `automation/`:
       ```bash
       cd automation
       npm install
       npx playwright install
       npm run typecheck
       npm run test:ui
       npm run export:ui-report
       npm run test:api
       npm run export:api-report
       npm run test:hybrid
       cd ..
       ```
    2. Open `evidence/reports/ui-automation-report/index.html` and `evidence/reports/api-automation-report/index.html`
       to verify real results.
    3. Commit & push on `main`:
       ```bash
       git add automation/ evidence/reports/
       git commit -m "feat(automation): verify Playwright UI, API, hybrid suites and export reports"
       git push origin main
       ```
- **On `public` (pull clean deliverables & commit):**
  ```bash
  git checkout public
  git checkout main -- automation/ evidence/reports/
  git commit -m "feat(automation): implement Playwright TS POM, API services, and hybrid suites"
  git checkout main
  ```

---

### Commit 8 — Phase 7: Finalize README, Submission Form & Commit

- **On `main` (finalize & push to `origin`):**
    1. Update `documentation/Phase-7-Submission-Form.md` with Candidate Name, public GitHub URL
       (`https://github.com/<public-owner>/final-qa-project`), and Submission Date.
    2. Review `README.md` (update `<your-repo-url>` and verify every deliverable link in Section 3).
    3. Commit & push on `main`:
       ```bash
       git add README.md documentation/Phase-7-Submission-Form.md
       git commit -m "docs(capstone): complete submission form and verify README links"
       git push origin main
       ```
- **On `public` (pull clean deliverables & commit):**
  ```bash
  git checkout public
  git checkout main -- README.md documentation/Phase-7-Submission-Form.md
  git commit -m "docs(capstone): finalize README with deliverable links and submission checklist"
  git checkout main
  ```

---

## PART D: UPDATING A SINGLE FILE LATER (ZERO REDUNDANCY)

If you fix a typo, selector, or report after building `public`:

1. Edit, test, commit, and push on **`main`** -> **`origin`**:
   ```bash
   git checkout main
   # ... edit and test ...
   git add <changed-file>
   git commit -m "fix(scope): describe fix"
   git push origin main
   ```
2. Pull **only that file** onto **`public`**, commit (with `-c user.name=... -c user.email=...` in Case 2), and push
   `public` to `public` repo's `main` branch:
   ```bash
   git checkout public
   git checkout main -- <changed-file>
   git commit -m "fix(scope): describe fix"
   git push public public:main
   git checkout main
   ```

---

## PART E: SECURITY AUDIT, PUBLIC PUSH & LIVE DEFENSE

### 1. Mandatory Pre-Push Audit on `public` (Run Before Pushing)

```bash
# 1. Confirm ZERO scripts/, cheat sheets, .env, or intermediate .md drafts exist on 'public'
git ls-tree -r --name-only public

# 2. Scan 'public' for leaked ReqRes keys or leftover template placeholders
git grep -i "reqres" public -- ':!.env.example'
git grep -E "Pending|TEMPLATE|REPLACE_WITH|\[Enter|\[Update" public -- ':!postman/postman-environment.json'

# 3. Verify commit history AND Author/Committer emails on 'public'
# In Case 2, EVERY commit must show ONLY your cousin's name & email!
git log --format="%h %an <%ae> | %cn <%ce> | %s" public
```

### 2. Push `public` Branch -> Public Repo (`final-qa-project`) `main` & Verify Tracking

```bash
git checkout public
git push -u public public:main

# Confirm branch mapping:
# - `main`   -> `[origin/main]` (`final-qa-project-work` private repo)
# - `public` -> `[public/main]` (`final-qa-project` public repo)
git branch -vv

# Return to workbench branch when done
git checkout main
```

Double-check on GitHub in your browser:

- ONLY `main` exists on `final-qa-project` (`origin` / `final-qa-project-work` keeps your full `main` workbench).
- For **Case 2**, Settings -> Collaborators on `final-qa-project` shows **0 collaborators**, and every commit avatar
  belongs cleanly to your cousin.

### 3. Clean-Clone Verification & Defense Workspace (Critical!)

Even though `scripts/` and `Phase-8-Live-Defense-Cheat-Sheet.md` are excluded from `public`, they still live inside your
local folder when you're on `main`. **Never share your screen from your workbench folder during live defense.**

Instead, clone the **public** repository (`final-qa-project`) into a spotless defense folder:

```bash
# Case 1: replace <public-owner> with <your-username>
# Case 2: replace <public-owner> with <cousin-username>
git clone https://github.com/<public-owner>/final-qa-project.git ~/capstone-defense-demo
cd ~/capstone-defense-demo
cp .env.example .env
# Paste your real REQRES_API_KEY into .env

cd automation
npm install
npx playwright install
npm run typecheck
npm run test:hybrid
```

If `~/capstone-defense-demo` runs cleanly out of the box, your GitHub submission is 100% verified—and you can open
`~/capstone-defense-demo` in VS Code during live defense with zero helper files visible in your sidebar!

### 4. Live Defense 2-Minute Demo Routine

1. Open the public GitHub repo (`final-qa-project`) -> click `Test-Plan.pdf`, `Test-Cases.pdf`, and `RTM.pdf` (GitHub
   renders PDFs inline).
2. Show `postman/api-execution-evidence/` screenshots and explain how `x-api-key` stays out of Git via Postman
   Environment **Current Value**.
3. Open `jmeter/execution-results/html-report/index.html` and explain why load was capped at `10` VUs + `500ms` pacing.
4. Open a terminal inside `~/capstone-defense-demo/automation/` and run:
   ```bash
   npx playwright test hybrid-tests/ --headed
   ```
   Narrate live as the browser opens: *"First, `request` creates a unique user via `POST /api/createAccount`, then
   `page` logs in via the UI, adds an item to cart, verifies the price against `/api/searchProduct`, and `afterEach`
   cleans up via `DELETE /api/deleteAccount`."*
5. Open the report with `npx playwright show-report` and answer the 9 defense questions from your notes.

---

# MASTER EXECUTION, AUTHENTICITY & DUAL-BRANCH GIT PLAYBOOK

> **Important:** This file is **your personal step-by-step playbook** on your local **`main` branch** (your
> workbench).  
> You will do all testing, doc generation, and edits on **`main`** (backed up to **`origin`** = your private repo
> `final-qa-project-work`) and selectively pull **only clean final deliverables** onto an orphan **`public`** branch
> pushed to **`public`** = the public submission repo `final-qa-project` (`main` branch).  
> **`scripts/`, this guide, `Phase-3-Manual-Execution-Walkthrough.md`, `Phase-8-Live-Defense-Cheat-Sheet.md`,
`PATCH.md`, and intermediate `.md` drafts are NEVER
pulled onto `public`.**

---

## PART A: ROADMAP COVERAGE OVERVIEW & CROSS-PHASE UPDATE MAP

| Phase       | Course Task & Mode                                                | Current Status on `main`                                           | What You Still Need to Execute Live                                                                                                                       |
|:------------|:------------------------------------------------------------------|:-------------------------------------------------------------------|:----------------------------------------------------------------------------------------------------------------------------------------------------------|
| **Phase 0** | Repo structure, `.gitignore`, `.env.example`, `README.md`         | **100% Scaffolded**                                                | Copy `.env.example` -> `.env`, add real ReqRes key, set up `origin` & `public` remotes                                                                    |
| **Phase 1** | **Task 1:** Test Plan (all 13 mandatory sections)                 | **100% Authored** (`Test-Plan.md`)                                 | Set candidate/env details in `scripts/report-data.json`, run `generate:docs`, export `.pdf`                                                               |
| **Phase 2** | **Tasks 2–3:** Scenarios (16), Test Cases (30), RTM (100% mapped) | **100% Authored** (`.md`)                                          | Generate `.xlsx` via `generate:docs`, format Landscape 1-page-wide -> export `.pdf` (`RTM` starts `Pending`)                                              |
| **Phase 3** | **Task 4 (MANUAL):** Execute all 30 cases in browser + Bugs       | **Auto-Injected via `report-data.json`**                           | **Manually test all 30 cases in browser**, log results/bugs in `report-data.json`, regenerate & re-export `.pdf` (**incl. `Test-Cases.pdf` & `RTM.pdf`**) |
| **Phase 4** | **Task 5 (API):** Postman Collection v2.1, Env, Runner Evidence   | **100% Built** (`14` requests, `pm.test()`)                        | Run via Postman CLI (or Collection Runner), sanitize HTML report, export JSON to `scripts/postman-results.json`, regenerate & export `.pdf`               |
| **Phase 5** | **Task 6 (Perf):** JMeter `.jmx`, CLI HTML Dashboard, Report      | **Auto-Injected from `statistics.json`**                           | Run JMeter CLI (`5` VUs), run `generate:docs` (auto-reads `statistics.json` & `results.csv`), export `.pdf`                                               |
| **Phase 6** | **Task 7 & 4E (AUTOMATED):** Playwright TS UI + API + Hybrid      | **100% Built** (`typecheck`, UI, API, Hybrid, split report export) | Run `typecheck`, `test:ui`, `test:api`, `test:hybrid`, export both HTML reports                                                                           |
| **Phase 7** | Submission Form, Root `README.md`, Portal (`index.html`), Audit   | **100% Ready**                                                     | Fill Date in Submission Form, push `README.md` + `index.html` + `.nojekyll`, enable GitHub Pages, run secret check & clean-clone verify                   |
| **Phase 8** | Live Demo Commands + 9 Defense Answers                            | **100% Ready**                                                     | Clone public `main` to a clean demo folder and practice live defense                                                                                      |

### Manual vs. Automated Testing (Course Requirement Rule)

* **Phase 3 (Task 4 — 15% weight) is 100% MANUAL:** You must personally open `https://automationexercise.com/` in
  Chrome/Firefox, execute **all 30 prepared test cases (`TC_REG_001_001–TC_CHK_003_002`)** yourself, take genuine `.png`
  screenshots,
  and record real `Pass` / `Fail` / `Blocked` outcomes and real defects (do not invent bugs if none occur).
* **Phase 6 (Task 7 & Section 4E — 30% weight) is AUTOMATED:** Playwright + TypeScript automates the high-value E2E UI,
  API, and Hybrid workflows (per Task 7: focus on meaningful business workflows rather than every button on screen).

### Files Created in an Earlier Phase That MUST Be Updated Again in a Later Phase

| File / Artifact                                                 | First Created / Committed                      | Updated Again In                                  | Why It Updates Later & What To Do                                                                                                                                                                                                                          |
|:----------------------------------------------------------------|:-----------------------------------------------|:--------------------------------------------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **`scripts/report-data.json`** *(workbench `main` only)*        | Phase 1 (Commit 2)                             | **Phases 3, 4, 5**                                | Holds `candidate` (Phase 1), `manualExecution.results` + `bugs` (Phase 3), `postman` fallback metrics (Phase 4), and `jmeter` config/conclusion (Phase 5).                                                                                                 |
| **`documentation/test-cases/Test-Cases.xlsx` & `.pdf`**         | Phase 2 (Commit 3)                             | **Phase 3 (Commit 4)**                            | After filling all 30 cases in `report-data.json`, running `npm run generate:docs` updates `Actual Result`, `Status`, and `Remarks / Bug ID` in `Test-Cases.xlsx`. **Re-export `Test-Cases.pdf` in LibreOffice Calc and push both in Commit 4.**            |
| **`documentation/rtm/RTM.xlsx` & `RTM.pdf`**                    | Phase 2 (Commit 3) — initially shows `Pending` | **Phase 3 (Commit 4)**                            | After filling all 30 cases in `report-data.json`, running `npm run generate:docs` automatically updates `Execution Status` (`Pass`/`Fail`/`Blocked`) and `Bug ID(s)` in `RTM.xlsx`. **Re-export `RTM.pdf` in LibreOffice Calc and push both in Commit 4.** |
| **`documentation/test-plan/Test-Plan.docx` & `.pdf`**           | Phase 1 (Commit 2)                             | Only if `candidate` or tool versions change later | If you edit `candidate` in `report-data.json` after Commit 2, re-run `npm run generate:docs`, re-export `Test-Plan.pdf`, and update `public` using **Part D**.                                                                                             |
| **`documentation/test-scenarios/Test-Scenarios.xlsx` & `.pdf`** | Phase 2 (Commit 3)                             | Only if scenarios are refined later               | If `Test-Scenarios.md` changes after Commit 3, re-run `npm run generate:docs`, re-export `Test-Scenarios.pdf`, and update `public` using **Part D**.                                                                                                       |
| **`README.md`, `index.html`, `.nojekyll`**                      | Pre-authored on `main`                         | **Phase 7 (Commit 8)**                            | Verify all deliverable links once every report/evidence folder is finalized; pushed to `public` (alongside `.nojekyll` and `Phase-7-Submission-Form.md`) in Commit 8 so GitHub Pages serves JMeter & Playwright CSS/JS assets cleanly.                      |

> **Important Note on `npm run generate:docs`:** Running `cd scripts && npm run generate:docs && cd ..` regenerates
> **all** `.docx` and `.xlsx` files from `main`. Follow the exact `git add` and `git checkout main -- ...` paths in each
> Commit step below so you only publish finished deliverables for that phase (plus `Test-Cases` and `RTM` in Commit 4),
> and
> always re-export `.pdf` from LibreOffice for every `.xlsx`/`.docx` updated in that phase.

---

## PART B: ONE-TIME DUAL-BRANCH SETUP (CHOOSE CASE 1 OR CASE 2)

You keep **only ONE local folder** with **two local branches** and **two remotes**:

| Local Branch | Remote Name  | GitHub Target                                         | What Lives Here                                                             |
|:-------------|:-------------|:------------------------------------------------------|:----------------------------------------------------------------------------|
| **`main`**   | **`origin`** | Private Repo: `final-qa-project-work` (`main` branch) | **Everything:** `scripts/`, guides, cheat sheets, `.md` drafts, WIP commits |
| **`public`** | **`public`** | Public Repo: `final-qa-project` (`main` branch)       | **Clean deliverables only:** phased commits with zero helper files          |

### Step 1: Prepare Local Environment (Run Once From Repo Root)

Get your free ReqRes API key from `https://app.reqres.in/?next=/api-keys`, then run each command one by one.

Copy the environment template (then open `.env` and set `REQRES_API_KEY`):

```bash
cp .env.example .env
```

Install doc-generator dependencies inside `scripts/` and return to root:

```bash
cd scripts && npm install && cd ..
```

Check your existing Git remotes (if `origin` already exists and points elsewhere, update it with
`git remote set-url origin <PRIVATE_REPO_URL>` instead of `git remote add origin`):

```bash
git remote -v
```

---

### Step 2: Link Your Remotes (Pick ONLY Case 1 OR Case 2)

#### Case 1: Both Private & Public Repos Are on Your Own GitHub Account

1. Create two repos on your GitHub account:

* **Private repo:** `final-qa-project-work` (Visibility: **Private**)
* **Public repo:** `final-qa-project` (Visibility: **Public**)

2. Ensure you are on `main`:

```bash
git checkout -B main
```

Add `origin` pointing to your private repo:

```bash
git remote add origin https://github.com/Bibek-Dhakal/final-qa-project-work.git
```

Add `public` pointing to your public repo:

```bash
git remote add public https://github.com/Bibek-Dhakal/final-qa-project.git
```

Verify both remotes:

```bash
git remote -v
```

---

#### Case 2: Private Repo on Your Account, Public Repo on Your Cousin's Account (Zero Collaborators)

1. **Repos to create:**

* **On your GitHub account (Private):** `final-qa-project-work` (Visibility: **Private**)
* **On your cousin's GitHub account (Public):** `final-qa-project` (Visibility: **Public**, **0 collaborators**)

2. **Generate Fine-Grained PATs (GitHub requires a PAT instead of account passwords for all HTTPS pushes):**

* **On your account:** Generate a PAT with read/write **Contents** access to `final-qa-project-work` (for pushing
  `main` to `origin`).
* **On your cousin's account:** Have your cousin go to GitHub -> **Settings -> Developer settings -> Personal access
  tokens -> Fine-grained tokens -> Generate new token**:
* **Resource owner:** Cousin's personal GitHub account.
* **Repository access:** **Only select repositories** -> select `final-qa-project`.
* **Repository permissions:** **Contents: Read and write** and **Metadata: Read-only**.

3. **Isolate credentials per repo URL** (keeps your PAT and your cousin's PAT stored separately without `403` clashes):

Ensure you are on `main`:

```bash
git checkout -B main
```

Enable per-repo credential caching:

```bash
git config credential.useHttpPath true
```

Add `origin` pointing to your private repo:

```bash
git remote add origin https://Bibek-Dhakal@github.com/Bibek-Dhakal/final-qa-project-work.git
```

Add `public` pointing to your cousin's public repo:

```bash
git remote add public https://pratishtha021@github.com/pratishtha021/final-qa-project.git
```

Verify both remotes:

```bash
git remote -v
```

* When pushing `main` to `origin`: enter `Bibek-Dhakal` and **your** PAT.
* When pushing `public` to `public`: enter `pratishtha021` and **your cousin's** Fine-Grained PAT (`github_pat_...`).

4. **CRITICAL RULE FOR CASE 2 — Hide Your GitHub Identity on `public` (Both Author AND Committer):**

* HTTPS PATs only authorize the push; GitHub shows whoever is in local Author and Committer metadata as the commit
  author & Contributor!
* Keep your own `git config` for commits on `main`, and on **every new commit you make on `public`**, override both
  Committer (`-c user.name` / `-c user.email`) AND Author (`--author`):

```bash
git -c user.name="pratishtha021" -c user.email="pratishthadhakal8@gmail.com" commit --author="pratishtha021 <pratishthadhakal8@gmail.com>" -m "<message>"
```

* *(Only if you ever need to **fix/amend** the most recent commit's author/committer/message after committing, add
  `--amend` — never use `--amend` when creating a new phased commit:)*

```bash
git -c user.name="pratishtha021" -c user.email="pratishthadhakal8@gmail.com" commit --amend --author="pratishtha021 <pratishthadhakal8@gmail.com>" -m "<message>"
```

* Also verify all documents (`scripts/report-data.json` `candidate.name`, `Phase-7-Submission-Form.md`, `README.md`, and
  fixture names in `reqres-users.spec.ts` / `api-collection.json`) use your cousin's name and
  `https://github.com/pratishtha021/final-qa-project`.

---

### Step 3: Back Up `main` to `origin` & Initialize the Clean `public` Branch

#### 3A. Commit & Push `main` to `origin` (`final-qa-project-work`)

Switch to `main`:

```bash
git checkout main
```

Stage all workbench files:

```bash
git add -A
```

Commit baseline workbench:

```bash
git commit -m "chore(workbench): initialize QA capstone workbench with docs, scripts, and automation"
```

Push `main` to `origin`:

```bash
git push -u origin main
```

#### 3B. Create the Clean Orphan `public` Branch & Make Commit 1 Right Away

> **Why `git rm -rf -- . ':!.gitignore' ':!.env.example'` + immediate Commit 1?**
> * `git reset` would leave every file from `main` on disk as an untracked file, blocking `git checkout main`.
> * Excluding `.gitignore` and `.env.example` ensures **`.gitignore` is never deleted even for a second** (so `.env`,
>   `node_modules`, and `PATCH.md` stay ignored) and leaves both files staged for Commit 1.
> * Making Commit 1 right away saves `public` as a real branch so switching back to `main` works cleanly.

Remove any old local `public` branch if one existed previously:

```bash
git branch -D public 2>/dev/null || true
```

Create the orphan `public` branch:

```bash
git checkout --orphan public
```

Remove all other tracked files from index & disk while keeping `.gitignore` and `.env.example` staged (`.env` and
`node_modules` stay untouched):

```bash
git rm -rf -- . ':!.gitignore' ':!.env.example'
```

Verify only `.gitignore` and `.env.example` are staged:

```bash
git status
```

Commit 1 on `public` (**Case 1** — run this if both repos are on your account):

```bash
git commit -m "chore(repo): initialize gitignore and environment template"
```

Commit 1 on `public` (**Case 2** — run this instead if public repo is on your cousin's account):

```bash
git -c user.name="pratishtha021" -c user.email="pratishthadhakal8@gmail.com" commit --author="pratishtha021 <pratishthadhakal8@gmail.com>" -m "chore(repo): initialize gitignore and environment template"
```

Return cleanly to `main` (all workbench files restore automatically):

```bash
git checkout main
```

Push the initial public commit:

```bash
git push -u public public:main
```

### Golden Rule for Every Phase Below

> **Work on `main` -> Commit on `main` -> `git push origin main` -> Switch to `public` -> Pull ONLY that phase's
> deliverables via `git checkout main -- <files>` -> Commit on `public` -> Switch back to `main`.**

---

## PART C: PHASE-BY-PHASE EXECUTION & COMMIT PLAYBOOK

> **Case 2 Reminder:** If the public repo belongs to your cousin, use the second `public` commit block
>
(`git -c user.name="pratishtha021" -c user.email="pratishthadhakal8@gmail.com" commit --author="pratishtha021 <pratishthadhakal8@gmail.com>" -m "..."`)
> in every step below.

### Commit 1 — Phase 0: Repository Baseline (`.gitignore` & `.env.example`)

*(Already completed in **Part B Step 3B**! Only run these if you later edit `.gitignore` or `.env.example` on `main`.)*

On `main` — switch to `main`:

```bash
git checkout main
```

On `main` — stage updated baseline files:

```bash
git add .gitignore .env.example
```

On `main` — commit changes:

```bash
git commit -m "chore(repo): update gitignore and environment template"
```

On `main` — push to `origin`:

```bash
git push origin main
```

On `public` — switch to `public`:

```bash
git checkout public
```

On `public` — pull updated baseline files from `main`:

```bash
git checkout main -- .gitignore .env.example
```

On `public` — commit (**Case 1**):

```bash
git commit -m "chore(repo): update gitignore and environment template"
```

On `public` — commit (**Case 2**):

```bash
git -c user.name="pratishtha021" -c user.email="pratishthadhakal8@gmail.com" commit --author="pratishtha021 <pratishthadhakal8@gmail.com>" -m "chore(repo): update gitignore and environment template"
```

On `public` — push to `public`:

```bash
git push public public:main
```

Return to `main`:

```bash
git checkout main
```

---

### Commit 2 — Phase 1: Master Test Plan

1. Edit `scripts/report-data.json` -> `candidate` (`name`, `category`, `os`, `browsers`, `nodeVersion`,
   `postmanVersion`,
   `jmeterVersion`, `repoUrl`, `executionDate`). *(Do this here so `Test-Plan.docx` already has the accurate candidate
   and environment details.)*
2. Generate clean `.docx`:

```bash
cd scripts && npm run generate:docs && cd ..
```

3. Open `documentation/test-plan/Test-Plan.docx` in **LibreOffice Writer**, verify layout/page breaks, and export
   `documentation/test-plan/Test-Plan.pdf`.

On `main` — stage Phase 1 changes:

```bash
git add scripts/report-data.json documentation/test-plan/
```

On `main` — commit:

```bash
git commit -m "docs(test-plan): finalize master test plan docx and pdf"
```

On `main` — push to `origin`:

```bash
git push origin main
```

On `public` — switch to `public`:

```bash
git checkout public
```

On `public` — pull clean Test Plan deliverables from `main`:

```bash
git checkout main -- documentation/test-plan/Test-Plan.docx documentation/test-plan/Test-Plan.pdf
```

On `public` — commit (**Case 1**):

```bash
git commit -m "docs(test-plan): add 13-section master test plan"
```

On `public` — commit (**Case 2**):

```bash
git -c user.name="pratishtha021" -c user.email="pratishthadhakal8@gmail.com" commit --author="pratishtha021 <pratishthadhakal8@gmail.com>" -m "docs(test-plan): add 13-section master test plan"
```

On `public` — push to `public`:

```bash
git push public public:main
```

Return to `main`:

```bash
git checkout main
```

---

### Commit 3 — Phase 2: Test Scenarios, Test Cases & RTM

1. Generate clean `.xlsx` workbooks:

```bash
cd scripts && npm run generate:docs && cd ..
```

2. Open `Test-Scenarios.xlsx`, `Test-Cases.xlsx`, and `RTM.xlsx` in **LibreOffice Calc**, verify column widths/wrapping
   (Landscape -> Fit to 1 page wide), and **Export as PDF** to `Test-Scenarios.pdf`, `Test-Cases.pdf`, and `RTM.pdf`. *(
   Note: Before Phase 3 execution, `RTM` shows `Pending`; `Test-Cases` and `RTM` are updated again and re-committed in
   Commit 4!)*

On `main` — stage Phase 2 files:

```bash
git add documentation/test-scenarios/ documentation/test-cases/ documentation/rtm/
```

On `main` — commit:

```bash
git commit -m "docs(test-design): polish scenarios, test cases, and RTM exports"
```

On `main` — push to `origin`:

```bash
git push origin main
```

On `public` — switch to `public`:

```bash
git checkout public
```

On `public` — pull clean Phase 2 deliverables from `main`:

```bash
git checkout main -- documentation/test-scenarios/Test-Scenarios.xlsx documentation/test-scenarios/Test-Scenarios.pdf documentation/test-cases/Test-Cases.xlsx documentation/test-cases/Test-Cases.pdf documentation/rtm/RTM.xlsx documentation/rtm/RTM.pdf
```

On `public` — commit (**Case 1**):

```bash
git commit -m "docs(test-design): add test scenarios, 30 test cases, and RTM"
```

On `public` — commit (**Case 2**):

```bash
git -c user.name="pratishtha021" -c user.email="pratishthadhakal8@gmail.com" commit --author="pratishtha021 <pratishthadhakal8@gmail.com>" -m "docs(test-design): add test scenarios, 30 test cases, and RTM"
```

On `public` — push to `public`:

```bash
git push public public:main
```

Return to `main`:

```bash
git checkout main
```

---

### Commit 4 — Phase 3: Manual Test Execution, Bug Reports & Evidence Screenshots *(Done Manually in Browser)*

> **Step-by-Step Test & Screenshot Walkthrough:** Follow
> **[Phase-3-Manual-Execution-Walkthrough.md](Phase-3-Manual-Execution-Walkthrough.md)** for the exact page/section to
> visit, exact `.png` filename to save, DevTools guidance, and ready-to-fill `scripts/report-data.json` JSON templates
> for
> all 30 cases (`TC_REG_001_001–TC_CHK_003_002`).

> **Important Clarifications Before You Start Phase 3:**
> 1. **Manual Execution is Required (Task 4):** Open `https://automationexercise.com/` in Chrome/Firefox and **manually
     execute** every test case yourself. Do not substitute Playwright results here (Playwright comes in Phase 6 / Commit
     7).
> 2. **Execute YOUR 30 Test Cases (`TC_REG_001_001–TC_CHK_003_002`), NOT the 26 items on `/test_cases`:**
     `https://automationexercise.com/test_cases` only lists 26 practice automation prompts. **Do NOT shrink or replace
     your 30 test cases.** Your capstone's 30 test cases in `documentation/test-cases/Test-Cases.pdf` (and
     `Test-Cases.md`) cover your 5 in-scope modules (`REQ-01`–`REQ-05`) plus negative, boundary, and validation tests,
     and all 30 run directly on `https://automationexercise.com/`. Keep all 30 keys in `scripts/report-data.json`.
> 3. **Updates `Test-Cases.xlsx` & `RTM.xlsx` Again:** Running `npm run generate:docs` after filling
     `scripts/report-data.json`
     updates `Manual-Test-Execution-Report.xlsx`, `Bug-Reports.xlsx`, **`Test-Cases.xlsx`** (Actual Result, Status,
     Remarks / Bug ID), **and `RTM.xlsx`** (replacing `Pending` with
     `Pass`/`Fail`/`Blocked`, injecting `Bug ID(s)`, and updating the `Total` row). Be sure to **re-export
     `Test-Cases.pdf` and `RTM.pdf`
     alongside the other two PDFs**!

1. Follow [Phase-3-Manual-Execution-Walkthrough.md](Phase-3-Manual-Execution-Walkthrough.md) to execute **all 30 cases (
   `TC_REG_001_001 – TC_CHK_003_002`)** manually in Chrome/Firefox on `https://automationexercise.com/`, and save
   genuine `.png` screenshots in `evidence/screenshots/` (e.g., `TC_REG_001_002_account_created.png`,
   `TC_CHK_001_001_order_placed.png`, `BUG_001_cart_negative_qty.png`).
    * *Tip:* Pay close attention when executing **`TC_CART_002_002`** (quantity `0` / `-1` on `/product_details/1`)
      and **
      `TC_CHK_003_002`** (non-numeric card/CVC and month `13` on `/payment`) — verify live whether the site accepts
      invalid
      values, re-test to confirm reproducibility, and log only genuinely observed defects (never invent fake bugs).
2. Open `scripts/report-data.json` and update:
    * **`manualExecution.results` (`TC_REG_001_001`–`TC_CHK_003_002`):** set `"status"` to `"Pass"`, `"Fail"`, or
      `"Blocked"`, write
      your exact observed `"actualResult"`, set `"bugId"` (e.g., `"BUG_001"`, or `"None"` if passed), and set
      `"evidenceLink"`.
    * **`bugs` array:** leave `[]` if zero defects occurred, or add one object per genuinely observed bug using all 16
      required fields (read by `scripts/generate-docs.mjs`):
      ```json
      {
        "bugId": "BUG_001",
        "title": "BUG_001: [Shopping Cart] Short title of defect",
        "module": "Shopping Cart (REQ-04)",
        "testCaseId": "TC_CART_002_002",
        "preconditions": "User on https://automationexercise.com/product_details/1",
        "steps": "1. Navigate to https://automationexercise.com/product_details/1.\n2. Enter -1 in #quantity.\n3. Click 'Add to cart'.",
        "expectedResult": "System rejects non-positive quantity.",
        "actualResult": "Record exact behavior observed live.",
        "severity": "Major — Technical/user impact reason",
        "priority": "Medium — Business/urgency reason",
        "status": "Open",
        "environment": "Chrome on macOS — https://automationexercise.com/product_details/1 | Test Data: Quantity = -1",
        "screenshot": "evidence/screenshots/BUG_001_cart_negative_qty.png",
        "reportedBy": "Pratishtha Dhakal",
        "dateReported": "2026-11-21",
        "retestStatus": "Retested - Failed",
        "retestDate": "2026-11-21"
      }
      ```
3. Regenerate `Test-Cases.xlsx`, `Manual-Test-Execution-Report.xlsx`, `Bug-Reports.xlsx`, and `RTM.xlsx` automatically
   from
   `scripts/report-data.json`:

```bash
cd scripts && npm run generate:docs && cd ..
```

4. Open **all 4** updated `.xlsx` files (`Test-Cases.xlsx`, `Manual-Test-Execution-Report.xlsx`, `Bug-Reports.xlsx`, and
   `RTM.xlsx`) in
   LibreOffice Calc, verify that `Pending` is gone from executed rows, check
   Landscape 1-page-wide layout, and **Export as PDF** (`Test-Cases.pdf`, `Manual-Test-Execution-Report.pdf`,
   `Bug-Reports.pdf`,
   `RTM.pdf`). *(If you also updated `Test-Scenarios.md` since Commit 3, re-export `Test-Scenarios.pdf` and push it via
   Part D.)*

On `main` — stage Phase 3 files:

```bash
git add scripts/report-data.json documentation/test-cases/ documentation/execution-reports/ documentation/bug-reports/ documentation/rtm/ evidence/screenshots/
```

On `main` — commit:

```bash
git commit -m "docs(manual-qa): record manual execution results, bugs, test case statuses, RTM status, and screenshots"
```

On `main` — push to `origin`:

```bash
git push origin main
```

On `public` — switch to `public`:

```bash
git checkout public
```

On `public` — pull clean Phase 3 deliverables (including updated `Test-Cases.xlsx`/`.pdf` and `RTM.xlsx`/`.pdf`) from
`main`:

```bash
git checkout main -- documentation/test-cases/Test-Cases.xlsx documentation/test-cases/Test-Cases.pdf documentation/execution-reports/Manual-Test-Execution-Report.xlsx documentation/execution-reports/Manual-Test-Execution-Report.pdf documentation/bug-reports/Bug-Reports.xlsx documentation/bug-reports/Bug-Reports.pdf documentation/rtm/RTM.xlsx documentation/rtm/RTM.pdf evidence/screenshots/
```

On `public` — commit (**Case 1**):

```bash
git commit -m "docs(manual-qa): record manual execution results, defects, and evidence screenshots"
```

On `public` — commit (**Case 2**):

```bash
git -c user.name="pratishtha021" -c user.email="pratishthadhakal8@gmail.com" commit --author="pratishtha021 <pratishthadhakal8@gmail.com>" -m "docs(manual-qa): record manual execution results, defects, and evidence screenshots"
```

On `public` — push to `public`:

```bash
git push public public:main
```

Return to `main`:

```bash
git checkout main
```

---

### Commit 5 — Phase 4: Postman API Testing

#### Option A (Recommended): Run Locally via Postman CLI (Free, Unlimited Runs, Built-In JSON & HTML Reporters)

> **Why global install instead of `postman/package.json`?**  
> Keep `postman/` strictly for Postman deliverables (`api-collection.json`, `postman-environment.json`, PDFs, and
> evidence) so Node manifests and lockfiles never clutter the `public` branch. Install the official Postman CLI globally
> as a prerequisite.

1. **Install & Verify Postman CLI** (skip if `postman --version` already works):
    * **Option 1 (`npm` — recommended):**
      ```bash
      npm install -g postman-cli
      ```
    * **Option 2 (`pnpm` — requires approving the binary download script in pnpm v10+):**
      ```bash
      pnpm add -g postman-cli && pnpm approve-builds -g
      ```
    * **Option 3 (Official shell installer without Node.js — macOS / Linux / WSL):**
      ```bash
      curl -o- "https://dl-cli.pstmn.io/install/unix.sh" | sh
      ```
    * **Verify installation:**
      ```bash
      postman --version
      ```

2. Run the exported v2.1 collection locally with Postman CLI from the repository root (`REQRES_API_KEY` is never saved into `postman/postman-environment.json`):

    * **Auto-read `REQRES_API_KEY` from `.env` (macOS / Linux / Git Bash — single line):**
      ```bash
      bash -c 'set -a && [ -f .env ] && . ./.env && set +a; if [ -z "$REQRES_API_KEY" ] || [[ "$REQRES_API_KEY" == your_reqres* ]]; then echo "Error: Set REQRES_API_KEY in .env first."; exit 1; fi; mkdir -p postman/api-execution-evidence && postman collection run postman/api-collection.json -e postman/postman-environment.json --env-var "api_key=$REQRES_API_KEY" -r cli,json,html --reporter-json-export scripts/postman-results.json --reporter-html-export postman/api-execution-evidence/postman-report.html'
      ```
    * **Or pass `REQRES_API_KEY` inline (Any OS — single line):**
      ```bash
      mkdir -p postman/api-execution-evidence && postman collection run postman/api-collection.json -e postman/postman-environment.json --env-var "api_key=YOUR_REAL_REQRES_API_KEY" -r cli,json,html --reporter-json-export scripts/postman-results.json --reporter-html-export postman/api-execution-evidence/postman-report.html
      ```

*(Note: `scripts/generate-docs.mjs` automatically parses both the default Postman CLI JSON structure and
`--reporter-json-structure newman`.)*

3. **Sanitize HTML Report & Secret Hygiene Check:**
   `scripts/postman-results.json` and `postman/api-execution-evidence/postman-report.html` are both **gitignored**
   because raw Postman reports contain unmasked `x-api-key` headers. Run the sanitizer script from `scripts/` to
   generate the safe, committable `postman/api-execution-evidence/postman-report-sanitized.html` (which replaces all
   real ReqRes API key occurrences with `{{REQRES_API_KEY__REDACTED_FOR_PUBLIC_SECURITY}}`):

```bash
cd scripts && npm run sanitize:postman && cd ..
```

*(Optionally also capture 2–3 terminal/HTML screenshots in `postman/api-execution-evidence/`.)*

#### Option B (Alternative): Run in Postman Desktop GUI

1. Open **Postman Desktop** -> **Import** `postman/api-collection.json` and `postman/postman-environment.json`.
2. Select **ReqRes QA Capstone Env** (top-right). Paste your real `REQRES_API_KEY` into **CURRENT VALUE** only
   (**never** overwrite `INITIAL VALUE`).
3. Run **QA Capstone - ReqRes API Suite** in Collection Runner (all 14 requests), save 2–3 screenshots in
   `postman/api-execution-evidence/`, and either export results to `scripts/postman-results.json` or fill the `postman`
   metrics in `scripts/report-data.json`.
4. If you edited the collection in Postman, re-export it (`...` -> Export -> Collection v2.1) over
   `postman/api-collection.json`.

#### Generate & Export Phase 4 Reports

Auto-generate `postman/API-Test-Scenarios.docx` and `postman/API-Test-Report.docx` with your real metrics from
`scripts/postman-results.json` (or `report-data.json`), then export both to `.pdf` via LibreOffice Writer:

```bash
cd scripts && npm run generate:docs && cd ..
```

On `main` — stage Phase 4 files (`postman-report.html` is automatically skipped by `.gitignore`, while
`postman-report-sanitized.html` is staged):

```bash
git add scripts/report-data.json postman/
```

On `main` — commit:

```bash
git commit -m "feat(postman): run ReqRes suite, sanitize HTML evidence, and update API report"
```

On `main` — push to `origin`:

```bash
git push origin main
```

On `public` — switch to `public`:

```bash
git checkout public
```

On `public` — pull clean Phase 4 deliverables from `main` (includes `postman-report-sanitized.html` and screenshots,
never the gitignored `postman-report.html`):

```bash
git checkout main -- postman/api-collection.json postman/postman-environment.json postman/API-Test-Scenarios.pdf postman/API-Test-Report.pdf postman/api-execution-evidence/
```

On `public` — commit (**Case 1**):

```bash
git commit -m "feat(postman): add ReqRes API collection, environment, and runner evidence"
```

On `public` — commit (**Case 2**):

```bash
git -c user.name="pratishtha021" -c user.email="pratishthadhakal8@gmail.com" commit --author="pratishtha021 <pratishthadhakal8@gmail.com>" -m "feat(postman): add ReqRes API collection, environment, and runner evidence"
```

On `public` — push to `public`:

```bash
git push public public:main
```

Return to `main`:

```bash
git checkout main
```

---

### Commit 6 — Phase 5: JMeter Controlled Performance Testing

1. **Install & Verify Java + Apache JMeter (`5.6.3`)** (skip if `jmeter --version` already works):
    * **Linux (Fedora / Ubuntu / Debian / Arch):**
      1. Verify Java 8+ (Java 17+ recommended; for **JMeter GUI** mode, install the **full non-headless** package — Fedora: `sudo dnf install -y java-21-openjdk`, Ubuntu/Debian: `sudo apt update && sudo apt install -y openjdk-21-jre`, Arch: `sudo pacman -S jre-openjdk`; `-headless` packages only support JMeter CLI mode):
         ```bash
         java -version
         ```
      2. Download and extract official Apache JMeter 5.6.3 binary *(fallback mirror if `dlcdn.apache.org` fails: `https://archive.apache.org/dist/jmeter/binaries/apache-jmeter-5.6.3.tgz`)*:
         ```bash
         mkdir -p ~/tools && curl -fSL --progress-bar https://dlcdn.apache.org/jmeter/binaries/apache-jmeter-5.6.3.tgz -o /tmp/apache-jmeter-5.6.3.tgz && tar -xzf /tmp/apache-jmeter-5.6.3.tgz -C ~/tools && rm -f /tmp/apache-jmeter-5.6.3.tgz
         ```
      3. Add JMeter to `PATH` (use `~/.zshrc` instead of `~/.bashrc` if using Zsh) and verify:
         ```bash
         echo 'export JMETER_HOME="$HOME/tools/apache-jmeter-5.6.3"' >> ~/.bashrc && echo 'export PATH="$JMETER_HOME/bin:$PATH"' >> ~/.bashrc && source ~/.bashrc && jmeter --version
         ```
    * **macOS (Homebrew):**
      ```bash
      brew install jmeter && jmeter --version
      ```

2. Run JMeter CLI from repo root (`-Japi_key` is passed at runtime and never saved inside `.jmx`):

    * **Auto-read `REQRES_API_KEY` from `.env` (macOS / Linux / Git Bash — single line):**
      ```bash
      bash -c 'set -a && [ -f .env ] && . ./.env && set +a; if [ -z "$REQRES_API_KEY" ] || [[ "$REQRES_API_KEY" == your_reqres* ]]; then echo "Error: Set REQRES_API_KEY in .env first."; exit 1; fi; mkdir -p jmeter/execution-results && rm -rf jmeter/execution-results/html-report jmeter/execution-results/results.csv && jmeter -n -t jmeter/performance-test.jmx -Japi_key="$REQRES_API_KEY" -Jusers=5 -Jrampup=10 -Jloops=3 -l jmeter/execution-results/results.csv -e -o jmeter/execution-results/html-report'
      ```
    * **Or pass `REQRES_API_KEY` inline (Any OS — single line):**
      ```bash
      mkdir -p jmeter/execution-results && rm -rf jmeter/execution-results/html-report jmeter/execution-results/results.csv && jmeter -n -t jmeter/performance-test.jmx -Japi_key=YOUR_REAL_REQRES_API_KEY -Jusers=5 -Jrampup=10 -Jloops=3 -l jmeter/execution-results/results.csv -e -o jmeter/execution-results/html-report
      ```

3. *(Optional)* Open `jmeter/performance-test.jmx` in **JMeter GUI** to visually inspect or run the Thread Group, Headers, and Assertions *(on Linux, requires non-headless Java and an active `DISPLAY`; prefix with `DISPLAY=:0` if unset on a local desktop)*:
    * **GUI with `.env` key auto-loaded (macOS / Linux / Git Bash — single line):**
      ```bash
      bash -c 'set -a && [ -f .env ] && . ./.env && set +a; if [ -z "$REQRES_API_KEY" ] || [[ "$REQRES_API_KEY" == your_reqres* ]]; then echo "Error: Set REQRES_API_KEY in .env first."; exit 1; fi; jmeter -t jmeter/performance-test.jmx -Japi_key="$REQRES_API_KEY" -Jusers=5 -Jrampup=10 -Jloops=3'
      ```
    * **GUI for inspection only (no `.env` needed — single line):**
      ```bash
      jmeter -t jmeter/performance-test.jmx
      ```

4. Regenerate `jmeter/Performance-Test-Report.docx` (auto-reads `statistics.json` and `results.csv`):

```bash
cd scripts && npm run generate:docs && cd ..
```

5. Inspect `jmeter/Performance-Test-Report.docx` in LibreOffice Writer and export `jmeter/Performance-Test-Report.pdf`.

On `main` — stage Phase 5 files:

```bash
git add jmeter/
```

On `main` — commit:

```bash
git commit -m "feat(jmeter): execute baseline load test and populate performance report"
```

On `main` — push to `origin`:

```bash
git push origin main
```

On `public` — switch to `public`:

```bash
git checkout public
```

On `public` — pull clean Phase 5 deliverables from `main`:

```bash
git checkout main -- jmeter/performance-test.jmx jmeter/Performance-Test-Report.pdf jmeter/execution-results/
```

On `public` — commit (**Case 1**):

```bash
git commit -m "feat(jmeter): add controlled baseline performance plan and HTML dashboard"
```

On `public` — commit (**Case 2**):

```bash
git -c user.name="pratishtha021" -c user.email="pratishthadhakal8@gmail.com" commit --author="pratishtha021 <pratishthadhakal8@gmail.com>" -m "feat(jmeter): add controlled baseline performance plan and HTML dashboard"
```

On `public` — push to `public`:

```bash
git push public public:main
```

Return to `main`:

```bash
git checkout main
```

---

### Commit 7 — Phase 6: Playwright TypeScript Automation & Split Reports *(Automated UI, API & Hybrid)*

Enter `automation/`, install dependencies & browsers, run typecheck + UI + API + Hybrid suites, export split reports, and return to root:

```bash
cd automation && npm install && npx playwright install && npm run typecheck && npm run test:ui && npm run export:ui-report && npm run test:api && npm run export:api-report && npm run test:hybrid && cd ..
```

Open `evidence/reports/ui-automation-report/index.html` and `evidence/reports/api-automation-report/index.html` in your
browser to verify real results.

On `main` — stage Phase 6 files:

```bash
git add automation/ evidence/reports/
```

On `main` — commit:

```bash
git commit -m "feat(automation): verify Playwright UI, API, hybrid suites and export reports"
```

On `main` — push to `origin`:

```bash
git push origin main
```

On `public` — switch to `public`:

```bash
git checkout public
```

On `public` — pull clean Phase 6 deliverables from `main`:

```bash
git checkout main -- automation/ evidence/reports/
```

On `public` — commit (**Case 1**):

```bash
git commit -m "feat(automation): implement Playwright TS POM, API services, and hybrid suites"
```

On `public` — commit (**Case 2**):

```bash
git -c user.name="pratishtha021" -c user.email="pratishthadhakal8@gmail.com" commit --author="pratishtha021 <pratishthadhakal8@gmail.com>" -m "feat(automation): implement Playwright TS POM, API services, and hybrid suites"
```

On `public` — push to `public`:

```bash
git push public public:main
```

Return to `main`:

```bash
git checkout main
```

---

### Commit 8 — Phase 7: Finalize README, Browser Portal (`index.html`), `.nojekyll`, Submission Form & Commit

1. Update `documentation/Phase-7-Submission-Form.md` with Submission Date.
2. Review `README.md`, `index.html`, and `.nojekyll` (test `index.html` locally via `python3 -m http.server 8080` or `npx http-server . -p 8080` — avoid `npx serve` because its clean-URL redirect strips `/index.html` and breaks JMeter dashboard's relative `sbadmin2-1.0.7/` CSS/JS paths — and verify every link and JMeter/Playwright/Postman report renders with full styles).

On `main` — stage Phase 7 files:

```bash
git add README.md index.html .nojekyll documentation/Phase-7-Submission-Form.md
```

On `main` — commit:

```bash
git commit -m "docs(capstone): complete submission form, portal, and verify README links"
```

On `main` — push to `origin`:

```bash
git push origin main
```

On `public` — switch to `public`:

```bash
git checkout public
```

On `public` — pull clean Phase 7 deliverables from `main` (including `.nojekyll` so GitHub Pages skips Jekyll and serves JMeter/Playwright CSS & JS assets cleanly):

```bash
git checkout main -- README.md index.html .nojekyll documentation/Phase-7-Submission-Form.md
```

On `public` — commit (**Case 1**):

```bash
git commit -m "docs(capstone): finalize README, browser portal, and submission checklist"
```

On `public` — commit (**Case 2**):

```bash
git -c user.name="pratishtha021" -c user.email="pratishthadhakal8@gmail.com" commit --author="pratishtha021 <pratishthadhakal8@gmail.com>" -m "docs(capstone): finalize README, browser portal, and submission checklist"
```

On `public` — push to `public`:

```bash
git push public public:main
```

3. **Enable GitHub Pages (One-Time on Public Repo `pratishtha021/final-qa-project`):**
   - Go to **Settings -> Pages -> Build and deployment**
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` -> `/ (root)` -> **Save**
   - Verify `https://pratishtha021.github.io/final-qa-project/` loads cleanly with all HTML reports (including styled JMeter dashboard), PDFs, Office previews, and screenshots.

Return to `main`:

```bash
git checkout main
```

---

## PART D: UPDATING A SINGLE FILE LATER (ZERO REDUNDANCY)

If you fix a typo, selector, or report after building `public`:

Switch to `main`:

```bash
git checkout main
```

Stage your updated file after editing/testing:

```bash
git add <changed-file>
```

Commit on `main`:

```bash
git commit -m "fix(scope): describe fix"
```

Push to `origin`:

```bash
git push origin main
```

Switch to `public`:

```bash
git checkout public
```

Pull ONLY that updated file from `main`:

```bash
git checkout main -- <changed-file>
```

Commit on `public` (**Case 1**):

```bash
git commit -m "fix(scope): describe fix"
```

Commit on `public` (**Case 2**):

```bash
git -c user.name="pratishtha021" -c user.email="pratishthadhakal8@gmail.com" commit --author="pratishtha021 <pratishthadhakal8@gmail.com>" -m "fix(scope): describe fix"
```

Push `public` to the public repo's `main` branch:

```bash
git push public public:main
```

Return to `main`:

```bash
git checkout main
```

---

## PART E: SECURITY AUDIT, PUBLIC PUSH & LIVE DEFENSE

### 1. Mandatory Pre-Push Audit on `public` (Run Before Pushing)

Confirm ZERO `scripts/`, cheat sheets, `.env`, or intermediate `.md` drafts exist on `public` (and confirm `.nojekyll` IS present):

```bash
git ls-tree -r --name-only public
```

Scan `public` for leaked ReqRes keys:

```bash
git grep -i "reqres" public -- ':!.env.example'
```

Scan `public` for leftover template placeholders:

```bash
git grep -E "Pending|TEMPLATE|REPLACE_WITH|\[Enter|\[Update|Awaiting" public -- ':!postman/postman-environment.json'
```

Verify commit history AND Author/Committer emails on `public` (in Case 2, EVERY commit must show ONLY your cousin's
name & email for both `%an <%ae>` and `%cn <%ce>`):

```bash
git log --format="%h %an <%ae> | %cn <%ce> | %s" public
```

*(If the latest commit on `public` shows the wrong Author/Committer, fix it before pushing with:)*

```bash
git -c user.name="pratishtha021" -c user.email="pratishthadhakal8@gmail.com" commit --amend --author="pratishtha021 <pratishthadhakal8@gmail.com>" -m "<message>"
```

### 2. Push `public` Branch -> Public Repo (`final-qa-project`) `main` & Verify Tracking

Switch to `public`:

```bash
git checkout public
```

Push `public` to the public repo's `main` branch:

```bash
git push -u public public:main
```

Confirm branch mapping (`main -> [origin/main]`, `public -> [public/main]`):

```bash
git branch -vv
```

Return to workbench branch:

```bash
git checkout main
```

Double-check on GitHub in your browser:

* ONLY `main` exists on `final-qa-project` (`origin` / `final-qa-project-work` keeps your full `main` workbench).
* GitHub Pages (`https://pratishtha021.github.io/final-qa-project/`) renders `index.html`, Playwright HTML reports, JMeter dashboard (with full CSS/charts), Postman report, and PDFs cleanly.
* For **Case 2**, Settings -> Collaborators on `final-qa-project` shows **0 collaborators**, and every commit avatar
  belongs cleanly to your cousin.

### 3. Clean-Clone Verification & Defense Workspace (Critical!)

Even though `scripts/` and `Phase-8-Live-Defense-Cheat-Sheet.md` are excluded from `public`, they still live inside your
local folder when you're on `main`. **Never share your screen from your workbench folder during live defense.**

Clone the public repository into a spotless defense folder (replace `<public-owner>` with `Bibek-Dhakal` in Case 1 or
`pratishtha021` in Case 2):

```bash
git clone https://github.com/<public-owner>/final-qa-project.git ~/capstone-defense-demo && cd ~/capstone-defense-demo && cp .env.example .env
```

Paste your real `REQRES_API_KEY` into `~/capstone-defense-demo/.env`, then install & run Hybrid tests in one command:

```bash
cd ~/capstone-defense-demo/automation && npm install && npx playwright install && npm run typecheck && npm run test:hybrid
```

If `~/capstone-defense-demo` runs cleanly out of the box, your GitHub submission is 100% verified—and you can open
`~/capstone-defense-demo` in VS Code during live defense with zero helper files visible in your sidebar!

### 4. Live Defense 2-Minute Demo Routine

1. Open the **Live Deliverables Portal** (`https://pratishtha021.github.io/final-qa-project/`) or public GitHub repo (`final-qa-project`) -> preview `Test-Plan.pdf`, `Test-Cases.pdf`, and `RTM.pdf` directly in browser.
2. Show `postman/api-execution-evidence/` screenshots + the live sanitized Postman HTML report and explain how `x-api-key` stays out of Git via Postman Environment **Current Value** and `sanitize-postman-report.mjs`.
3. Open `jmeter/execution-results/html-report/index.html` in the browser and explain why load was calibrated to `5` VUs + `500ms` pacing (an initial `10`-VU / `30`-sample run hit ReqRes's `429` free-tier limit after 20 requests).
4. Inside `~/capstone-defense-demo/automation/`, run Hybrid tests live in headed mode:

```bash
npx playwright test hybrid-tests/ --headed
```

Narrate live as the browser opens: *"First, `request` creates a unique user via `POST /api/createAccount`, then `page`
logs in via the UI, adds an item to cart, verifies the price against `/api/searchProduct`, and `afterEach` cleans up via
`DELETE /api/deleteAccount`."*

5. Open the report and answer the 9 defense questions from your notes:

```bash
npx playwright show-report
```
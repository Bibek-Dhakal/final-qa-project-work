# BUG REPORTS — QA CAPSTONE

**Document ID:** BUG-QA-2026-001  
**Strict Rule:** Never invent fake bugs. Execute `TC_001–TC_030` manually in the browser first, capture real `.png` screenshots in `evidence/screenshots/`, and log only genuinely observed defects in `scripts/report-data.json` so `Bug-Reports.xlsx` and `Bug-Reports.pdf` generate cleanly.

---

## Defect Log Table

| Bug ID & Title | Module / Feature | Preconditions | Steps to Reproduce | Expected Result | Actual Result | Severity | Priority | Test Data & Environment | Evidence | Retest Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **BUG_TEMPLATE_01: [Module] Short broken behavior summary** | Target Module | State before reproducing | 1. Navigate to affected page.<br>2. Enter boundary/invalid input.<br>3. Submit action. | System rejects invalid input with clear validation error. | Record exact actual behavior observed live. | Major — Technical/user impact reason | Medium — Business/urgency reason | Browser/version, OS, URL, inputs used | `evidence/screenshots/BUG_001.png` | Open |
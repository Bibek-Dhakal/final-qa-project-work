# BUG REPORTS — QA CAPSTONE

**Document ID:** BUG-QA-2026-001  
**Strict Rule:** Never invent fake bugs. Execute TC_001–TC_030 manually in the browser first, capture real `.png` screenshots in `evidence/screenshots/`, and log only genuinely observed defects here. *(Note: Two candidate edge cases from TC_024 and TC_029—negative cart quantity and non-numeric payment card inputs—frequently exhibit real validation defects on Automation Exercise. Verify them live before marking Open!)*  

---

## Defect Log Table

| Bug ID | Summary | Module | Environment | Preconditions | Reproduction Steps | Expected Result | Actual Result | Severity | Priority | Status | Screenshot Filename |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **BUG_TEMPLATE_01** | `[VERIFY IN PHASE 3]` Replace with genuine defect observed during manual testing (e.g., TC_024 quantity `0`/`-1` or TC_029 non-numeric card acceptance) | Shopping Cart / Checkout | Chrome / Firefox on Linux, `https://automationexercise.com` | User on target page | 1. Navigate to affected page. 2. Enter boundary/invalid input. 3. Submit action. | System rejects invalid input with clear validation error. | `[Record exact actual behavior observed live]` | Major | Medium | Draft — Verify Live | `evidence/screenshots/BUG_01.png` |
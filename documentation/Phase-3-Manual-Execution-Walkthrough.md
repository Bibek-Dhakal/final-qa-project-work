# PHASE 3 MANUAL EXECUTION & SCREENSHOT WALKTHROUGH (`TC_001 – TC_030`)

> **Workbench-Only Guide:** Keep this file on `main` only (do **not** pull it onto `public`).  
> **Strict Authenticity Rule:** Never copy-paste a `Pass` or `Fail` blindly. Execute each step live on `https://automationexercise.com/`, observe what actually happens in your browser, capture real `.png` screenshots in `evidence/screenshots/`, and record the genuine `actualResult` in `scripts/report-data.json`.

---

## 1. Do You Need Chrome DevTools or Web Vitals?

| Tool | Needed in Phase 3? | When to Use It |
| :--- | :--- | :--- |
| **Chrome Web Vitals / Lighthouse** | **No** | Performance is evaluated separately in **Phase 5 (JMeter)**. Skip Web Vitals completely here. |
| **Regular Browser Screenshot** (URL bar + page area visible) | **Yes (All TCs)** | Required proof for `TC_001–TC_030`. Keep the browser address bar visible so the URL (`/login`, `/products`, `/view_cart`, `/payment`) is clear. |
| **Chrome DevTools (`F12`)** | **Optional (4 cases only)** | Helpful—not mandatory—in **`TC_001`** (Network tab -> `200 OK`), **`TC_018`** (Network tab -> no `500` error), and **`TC_024` / `TC_029`** (Elements tab inspecting `<input>` validation attributes if a bug occurs). |

### Pro Tip for HTML5 Validation Tooltips (`TC_005`, `TC_006`, `TC_007`, `TC_011`, `TC_028`)
Native browser tooltips (`"Please fill out this field."`) disappear as soon as you click elsewhere. Press your screenshot hotkey (`PrtSc` / `Shift+PrtSc` / `Ctrl+Shift+PrtSc`) **immediately without clicking outside the browser**.

---

## 2. Smart Execution Order (Saves Time — ~35 Minutes Total)

Running `TC_001–TC_030` strictly numerically forces you to register and re-login repeatedly. Follow this **6-Block Session Order** instead, while still saving every result under its exact `TC_001`–`TC_030` key in `scripts/report-data.json`:

1. **Block A — Home & Registration (`TC_001` -> `TC_002` -> `TC_012` -> `TC_004` -> `TC_005` -> `TC_006` -> `TC_007`)** *(Create **Account A**, keep it alive for Login & Checkout!)*
2. **Block B — Login & Logout (`TC_009` -> `TC_010` -> `TC_011` -> `TC_008` -> `TC_012`)**
3. **Block C — Products, Search & Filters (`TC_013` -> `TC_014` -> `TC_015` -> `TC_016` -> `TC_017` -> `TC_018` -> `TC_019` -> `TC_020`)**
4. **Block D — Shopping Cart & Boundaries (`TC_021` -> `TC_022` -> `TC_025` -> `TC_023` -> `TC_024`)**
5. **Block E — Guest & Authenticated Checkout + Invoice + Payment Validation (`TC_027` -> `TC_008` -> `TC_026` -> `TC_030` -> `TC_028` -> `TC_029`)**
6. **Block F — Account Cleanup (`TC_003`)** *(Delete **Account A** at the end so `TC_003` is verified cleanly!)*

> **Tip before starting:** Open a fresh Chrome/Firefox window, create a unique email you will remember for **Account A** (for example: `pratishtha.manual.01@example.com` / Password: `QaPass123!`), and keep `evidence/screenshots/` open in your file manager.

---

## 3. Exact Step-by-Step Guide, Screenshots & JSON Templates

### Block A: Home & User Registration (`REQ_01`)

#### `TC_001` — Verify Home Page loads successfully
* **Where:** `https://automationexercise.com/`
* **What to do:** Open the site in Chrome/Firefox. Verify the Automation Exercise logo, `Signup / Login` nav link, and `FEATURES ITEMS` section load cleanly.
* **DevTools:** *Optional:* Network tab -> `Doc` showing status `200`.
* **Screenshot:** `evidence/screenshots/TC_001_home_page.png` (showing full navbar + logo + hero slider).
* **`scripts/report-data.json` entry:**
  ```json
  "TC_001": {
    "status": "Pass",
    "actualResult": "Home page loaded with HTTP 200; Automation Exercise logo, navigation bar, and Features Items rendered cleanly.",
    "bugId": "—"
  }
  ```

#### `TC_002` — Register new user with valid details (**Creates Account A**)
* **Where:** `/login` -> `New User Signup!` -> `/signup` -> `/account_created`
* **What to do:** Click `Signup / Login`. Enter Name `Pratishtha QA` and unique Email `pratishtha.manual.01@example.com`. Click `Signup`. Fill Title, Password (`QaPass123!`), DOB, First/Last name, Address, Country, State, City, Zipcode, Mobile. Click `Create Account`. Click `Continue` to confirm navbar shows `Logged in as Pratishtha QA`.
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_002_account_created.png` (capture `ACCOUNT CREATED!` screen before clicking `Continue`).
* **`scripts/report-data.json` entry:**
  ```json
  "TC_002": {
    "status": "Pass",
    "actualResult": "Account created successfully for pratishtha.manual.01@example.com; 'ACCOUNT CREATED!' displayed and navbar showed 'Logged in as Pratishtha QA'.",
    "bugId": "—"
  }
  ```

*(Now click `Logout` in navbar to prepare for `TC_004–TC_007`!)*

#### `TC_004` — Register with already existing email
* **Where:** `https://automationexercise.com/login` -> right-hand `New User Signup!` form
* **What to do:** Enter Name `Dup User` and Account A's email (`pratishtha.manual.01@example.com`). Click `Signup`.
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_004_duplicate_email_error.png` (showing red error `Email Address already exist!` below the Signup inputs).
* **`scripts/report-data.json` entry:**
  ```json
  "TC_004": {
    "status": "Pass",
    "actualResult": "Registration blocked; red error message 'Email Address already exist!' displayed under New User Signup form.",
    "bugId": "—"
  }
  ```

#### `TC_005` — Signup with empty Name field
* **Where:** `/login` -> `New User Signup!` form
* **What to do:** Leave `Name` blank, enter `valid_check@example.com` in Email, click `Signup`.
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_005_signup_empty_name.png` (showing browser tooltip `Please fill out this field.` on Name input).
* **`scripts/report-data.json` entry:**
  ```json
  "TC_005": {
    "status": "Pass",
    "actualResult": "Browser HTML5 validation prevented form submission and displayed 'Please fill out this field.' on the empty Name input.",
    "bugId": "—"
  }
  ```

#### `TC_006` — Signup with invalid email format
* **Where:** `/login` -> `New User Signup!` form
* **What to do:** Enter Name `Test User`, enter `invalid-email` (missing `@` and domain) in Email, click `Signup`.
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_006_signup_invalid_email.png` (showing HTML5 email validation tooltip).
* **`scripts/report-data.json` entry:**
  ```json
  "TC_006": {
    "status": "Pass",
    "actualResult": "Browser email validation blocked submission and prompted to include an '@' in the email address.",
    "bugId": "—"
  }
  ```

#### `TC_007` — Account creation missing mandatory address fields
* **Where:** `/login` -> enter Name `Partial User` and fresh unique Email `partial.qa.01@example.com` -> `/signup`
* **What to do:** On the Account Information form, fill Password (`QaPass123!`), leave First Name and Address1 empty, scroll down and click `Create Account`.
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_007_signup_missing_address.png` (showing browser focus & validation tooltip on missing `First name *`).
* **`scripts/report-data.json` entry:**
  ```json
  "TC_007": {
    "status": "Pass",
    "actualResult": "Form scrolled to first empty mandatory field (First name) and blocked account creation with HTML5 required validation.",
    "bugId": "—"
  }
  ```

---

### Block B: Authentication (`REQ_02`)

#### `TC_009` — Login with incorrect password
* **Where:** `https://automationexercise.com/login` -> left-hand `Login to your account` form
* **What to do:** Enter Account A's email (`pratishtha.manual.01@example.com`) and password `WrongPassword!`. Click `Login`.
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_009_invalid_password.png` (showing `Your email or password is incorrect!` in red).
* **`scripts/report-data.json` entry:**
  ```json
  "TC_009": {
    "status": "Pass",
    "actualResult": "Login failed as expected; red error message 'Your email or password is incorrect!' displayed.",
    "bugId": "—"
  }
  ```

#### `TC_010` — Login with unregistered email
* **Where:** `/login` -> `Login to your account` form
* **What to do:** Enter `nobody_99999@example.com` and `Pass1234!`. Click `Login`.
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_010_unregistered_email.png` (showing `Your email or password is incorrect!`).
* **`scripts/report-data.json` entry:**
  ```json
  "TC_010": {
    "status": "Pass",
    "actualResult": "Unregistered login rejected; 'Your email or password is incorrect!' displayed.",
    "bugId": "—"
  }
  ```

#### `TC_011` — Login with blank email and password
* **Where:** `/login` -> `Login to your account` form
* **What to do:** Clear both Email and Password fields and click `Login`.
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_011_blank_login.png` (showing HTML5 required validation tooltip).
* **`scripts/report-data.json` entry:**
  ```json
  "TC_011": {
    "status": "Pass",
    "actualResult": "HTML5 required validation blocked blank login submission on Email Address input.",
    "bugId": "—"
  }
  ```

#### `TC_008` — Login with valid email and password
* **Where:** `/login` -> `Login to your account` form
* **What to do:** Enter Account A's email (`pratishtha.manual.01@example.com`) and password (`QaPass123!`). Click `Login`.
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_008_valid_login.png` (showing Home page with `Logged in as Pratishtha QA` in navbar).
* **`scripts/report-data.json` entry:**
  ```json
  "TC_008": {
    "status": "Pass",
    "actualResult": "Authenticated successfully and redirected to Home page; navbar displayed 'Logged in as Pratishtha QA'.",
    "bugId": "—"
  }
  ```

#### `TC_012` — Logout authenticated user
* **Where:** Top navigation bar on `/`
* **What to do:** Click `Logout`. Verify URL changes to `/login` and navbar resets to `Signup / Login`.
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_012_logout_redirect.png` (showing `/login` URL bar and `Signup / Login` link).
* **`scripts/report-data.json` entry:**
  ```json
  "TC_012": {
    "status": "Pass",
    "actualResult": "User session terminated; redirected to /login and navbar reverted to 'Signup / Login'.",
    "bugId": "—"
  }
  ```

---

### Block C: Product Catalogue, Search & Filters (`REQ_03`)

#### `TC_013` — Verify All Products page and product list
* **Where:** Click `Products` in navbar -> `https://automationexercise.com/products`
* **What to do:** Verify `ALL PRODUCTS` heading and product grid load with images, prices, `Add to cart`, and `View Product`.
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_013_all_products.png`
* **`scripts/report-data.json` entry:**
  ```json
  "TC_013": {
    "status": "Pass",
    "actualResult": "/products loaded with 'ALL PRODUCTS' heading and full product catalogue grid with prices and images.",
    "bugId": "—"
  }
  ```

#### `TC_014` — View single Product Detail page
* **Where:** On `/products`, click `View Product` on `Blue Top` -> `/product_details/1`
* **What to do:** Verify Product Name (`Blue Top`), Category (`Women > Tops`), Price (`Rs. 500`), Availability, Condition, and Brand (`Polo`).
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_014_product_detail.png`
* **`scripts/report-data.json` entry:**
  ```json
  "TC_014": {
    "status": "Pass",
    "actualResult": "/product_details/1 displayed Blue Top, Category, Rs. 500, Availability, Condition, and Brand Polo.",
    "bugId": "—"
  }
  ```

#### `TC_015` — Search product with valid keyword
* **Where:** `/products` -> `#search_product` bar
* **What to do:** Type `Blue Top` and click the magnifying glass (`#submit_search`).
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_015_search_valid.png` (showing `SEARCHED PRODUCTS` and `Blue Top` card).
* **`scripts/report-data.json` entry:**
  ```json
  "TC_015": {
    "status": "Pass",
    "actualResult": "'SEARCHED PRODUCTS' heading appeared and returned matching 'Blue Top' product card.",
    "bugId": "—"
  }
  ```

#### `TC_016` — Search product with partial category keyword
* **Where:** `/products` -> `#search_product` bar
* **What to do:** Enter `Tshirt` and click search. Confirm multiple matching Tshirt items render.
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_016_search_partial.png`
* **`scripts/report-data.json` entry:**
  ```json
  "TC_016": {
    "status": "Pass",
    "actualResult": "Search for 'Tshirt' returned multiple matching T-shirt product cards under SEARCHED PRODUCTS.",
    "bugId": "—"
  }
  ```

#### `TC_017` — Search with non-existent product keyword
* **Where:** `/products` -> `#search_product` bar
* **What to do:** Enter `NonExistentProductXYZ99` and click search. Verify `SEARCHED PRODUCTS` renders zero cards without crashing.
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_017_search_nonexistent.png`
* **`scripts/report-data.json` entry:**
  ```json
  "TC_017": {
    "status": "Pass",
    "actualResult": "'SEARCHED PRODUCTS' section rendered cleanly with zero product cards and no application error.",
    "bugId": "—"
  }
  ```

#### `TC_018` — Search with empty keyword
* **Where:** `/products` -> `#search_product` bar
* **What to do:** Clear the search input and click search. Verify page responds cleanly (e.g., loads products or empty results without HTTP 500).
* **DevTools:** *Optional:* Network tab confirming `200 OK` (no `500` error).
* **Screenshot:** `evidence/screenshots/TC_018_search_empty.png`
* **`scripts/report-data.json` entry:**
  ```json
  "TC_018": {
    "status": "Pass",
    "actualResult": "Empty search submitted gracefully with HTTP 200 and no server error or UI crash.",
    "bugId": "—"
  }
  ```

#### `TC_019` — Filter products by Category sidebar
* **Where:** Left sidebar `CATEGORY` on `/products`
* **What to do:** Click `Women` -> click `Dress`. Verify navigation to `/category_products/1` and heading `WOMEN - DRESS PRODUCTS`.
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_019_category_filter.png`
* **`scripts/report-data.json` entry:**
  ```json
  "TC_019": {
    "status": "Pass",
    "actualResult": "Navigated to /category_products/1 and displayed 'WOMEN - DRESS PRODUCTS' with filtered dress items.",
    "bugId": "—"
  }
  ```

#### `TC_020` — Filter products by Brand sidebar
* **Where:** Left sidebar `BRANDS` on `/products`
* **What to do:** Click `Polo`. Verify navigation to `/brand_products/Polo` and heading `BRAND - POLO PRODUCTS`.
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_020_brand_filter.png`
* **`scripts/report-data.json` entry:**
  ```json
  "TC_020": {
    "status": "Pass",
    "actualResult": "Navigated to /brand_products/Polo and displayed 'BRAND - POLO PRODUCTS' with Polo-branded items.",
    "bugId": "—"
  }
  ```

---

### Block D: Shopping Cart & Quantity Boundaries (`REQ_04`)

#### `TC_021` — Add single product to Cart from Products page
* **Where:** `/products` -> `Blue Top` -> modal -> `/view_cart`
* **What to do:** Click `Add to cart` on `Blue Top`, then click `View Cart` inside the confirmation modal. Verify `Blue Top`, Price `Rs. 500`, Qty `1`, Total `Rs. 500`.
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_021_cart_single_item.png`
* **`scripts/report-data.json` entry:**
  ```json
  "TC_021": {
    "status": "Pass",
    "actualResult": "/view_cart displayed Blue Top with Price Rs. 500, Quantity 1, and Total Rs. 500.",
    "bugId": "—"
  }
  ```

#### `TC_022` — Add two distinct products to Cart
* **Where:** `/products` -> `Men Tshirt` (`Rs. 400`) -> `/view_cart`
* **What to do:** Since `Blue Top` is already in cart from `TC_021` (or start fresh with Product #1 + `Continue Shopping`), add Product #2 (`Men Tshirt`) and click `View Cart`. Confirm 2 separate rows with accurate unit prices, quantities (`1`), and row totals.
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_022_cart_two_items.png`
* **`scripts/report-data.json` entry:**
  ```json
  "TC_022": {
    "status": "Pass",
    "actualResult": "Cart displayed 2 distinct rows (Blue Top Rs. 500 and Men Tshirt Rs. 400), each with Quantity 1 and matching totals.",
    "bugId": "—"
  }
  ```

#### `TC_025` — Remove product from Cart *(Run before `TC_023` so cart becomes clean!)*
* **Where:** `/view_cart`
* **What to do:** Click the `X` delete button on each item row in `/view_cart`. Verify rows disappear and `Cart is empty!` appears when the last item is removed.
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_025_cart_empty.png` (showing `Cart is empty! Click here to buy products.`).
* **`scripts/report-data.json` entry:**
  ```json
  "TC_025": {
    "status": "Pass",
    "actualResult": "Clicking the delete button removed items from cart and displayed 'Cart is empty!' message.",
    "bugId": "—"
  }
  ```

#### `TC_023` — Add product with boundary quantity = `4`
* **Where:** `/product_details/1` -> `/view_cart`
* **What to do:** Clear the `#quantity` field, type `4`, click `Add to cart`, then click `View Cart`. Confirm Quantity = `4` and Total = `Rs. 2000`. *(Remove the item afterward so the cart is empty for `TC_024`!)*
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_023_cart_qty_4.png`
* **`scripts/report-data.json` entry:**
  ```json
  "TC_023": {
    "status": "Pass",
    "actualResult": "Cart displayed Blue Top with Quantity 4 and calculated Total Rs. 2000 (4 x Rs. 500).",
    "bugId": "—"
  }
  ```

#### `TC_024` — Boundary test quantity = `0` or negative (`-1`) in Product Detail *(Inspect Closely!)*
* **Where:** `/product_details/1` -> `/view_cart`
* **What to do:**
  1. Clear `#quantity`, type `0`, click `Add to cart` -> check Cart.
  2. Clear cart if needed, go back to `/product_details/1`, type `-1`, click `Add to cart` -> click `View Cart` and check what appears!
* **DevTools:** *Recommended if defect occurs:* Open Elements tab inspecting `<input id="quantity">` (shows whether `min="1"` is missing or bypassed).
* **Screenshot:**
  * If it **rejects** `0`/`-1`: `evidence/screenshots/TC_024_cart_negative_qty_blocked.png`
  * If it **accepts** `0`/`-1` (e.g., adds negative quantity `-1` and negative total `Rs. -500`, or `0`): `evidence/screenshots/BUG_001_cart_negative_qty.png`
* **`scripts/report-data.json` entry (ONLY mark `Fail` if you observe it accepting `0` or `-1` live!):**
  ```json
  "TC_024": {
    "status": "Fail",
    "actualResult": "System accepted negative quantity (-1) on /product_details/1 and added Blue Top with Qty -1 and negative Total Rs. -500 in /view_cart.",
    "bugId": "BUG_001"
  }
  ```
  *(Note: Re-test once to confirm it is reproducible, then remove the bad item from Cart so your cart is clean for Block E!)*

---

### Block E: Checkout, Payment Validation & Invoice (`REQ_05`)

#### `TC_027` — Attempt Checkout as guest user *(Verify you are logged out first!)*
* **Where:** `/products` -> add `Blue Top` -> `/view_cart` -> click `Proceed To Checkout`
* **What to do:** While logged out, click `Proceed To Checkout`. Verify the `Checkout` modal prompts you to `Register / Login`.
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_027_guest_checkout_modal.png` (showing the modal with `Register / Login` link).
* **`scripts/report-data.json` entry:**
  ```json
  "TC_027": {
    "status": "Pass",
    "actualResult": "Guest checkout blocked; modal appeared prompting 'Register / Login account to proceed on checkout.'",
    "bugId": "—"
  }
  ```

*(Click `Register / Login` in the modal and log back in with **Account A**: `pratishtha.manual.01@example.com` / `QaPass123!`, then open `/view_cart`—`Blue Top` is still in your cart!)*

#### `TC_026` — Complete Checkout and Payment as logged-in user
* **Where:** `/view_cart` -> `/checkout` -> `/payment` -> `/payment_done`
* **What to do:** Click `Proceed To Checkout`. Verify `YOUR DELIVERY ADDRESS` and `YOUR BILLING ADDRESS` match Account A. Enter comment `Manual QA E2E Checkout`, click `Place Order`. Fill Payment details (`Name on Card`: `Pratishtha Dhakal`, `Card Number`: `4111111111111111`, `CVC`: `123`, `Expiration`: `12` / `2028`) and click `Pay and Confirm Order`.
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_026_order_placed.png` (showing `ORDER PLACED! Congratulations! Your order has been confirmed!`).
* **`scripts/report-data.json` entry:**
  ```json
  "TC_026": {
    "status": "Pass",
    "actualResult": "Delivery/Billing addresses verified; valid dummy payment completed and 'ORDER PLACED!' confirmation displayed.",
    "bugId": "—"
  }
  ```

#### `TC_030` — Download Invoice after Order Placement *(Right after `TC_026`!)*
* **Where:** `/payment_done` page
* **What to do:** Click the `Download Invoice` button. Check Chrome's Downloads popup / `~/Downloads/invoice.txt` and verify file size > 0 bytes.
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_030_invoice_downloaded.png` (showing `Download Invoice` button + browser downloads bar/list with `invoice.txt`).
* **`scripts/report-data.json` entry:**
  ```json
  "TC_030": {
    "status": "Pass",
    "actualResult": "Clicking 'Download Invoice' downloaded invoice.txt cleanly with non-zero file size containing order details.",
    "bugId": "—"
  }
  ```

*(Now go to `/products`, add `Blue Top` again -> `/view_cart` -> `Proceed To Checkout` -> `Place Order` to reach `/payment` for `TC_028` & `TC_029`!)*

#### `TC_028` — Payment form with blank card fields
* **Where:** `/payment`
* **What to do:** Leave all 5 payment fields empty and click `Pay and Confirm Order`.
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_028_payment_blank_fields.png` (showing HTML5 required validation tooltip on `Name on Card`).
* **`scripts/report-data.json` entry:**
  ```json
  "TC_028": {
    "status": "Pass",
    "actualResult": "HTML5 required field validation prevented submission and highlighted Name on Card.",
    "bugId": "—"
  }
  ```

#### `TC_029` — Payment form with invalid card number / non-numeric CVC / Month `13` *(Inspect Closely!)*
* **Where:** `/payment`
* **What to do:** Enter `Name on Card`: `Test User`, `Card Number`: `abc`, `CVC`: `xyz`, `Expiration Month`: `13`, `Year`: `2028`. Click `Pay and Confirm Order`.
* **DevTools:** *Recommended if defect occurs:* Elements tab showing `<input>` lacks `type="number"` / pattern validation for card/CVC/month.
* **Screenshot:**
  * If **rejected** with validation error: `evidence/screenshots/TC_029_payment_invalid_blocked.png`
  * If **accepted** and redirects to `ORDER PLACED!`: `evidence/screenshots/BUG_002_payment_invalid_card.png`
* **`scripts/report-data.json` entry (ONLY mark `Fail` if you observe it accepting `abc` / `xyz` / `13` live!):**
  ```json
  "TC_029": {
    "status": "Fail",
    "actualResult": "System accepted non-numeric card number ('abc'), non-numeric CVC ('xyz'), and invalid expiry month ('13') and placed the order ('ORDER PLACED!').",
    "bugId": "BUG_002"
  }
  ```

---

### Block F: Account Cleanup (`REQ_01`)

#### `TC_003` — Delete newly created user account (**Cleans Up Account A**)
* **Where:** Top navigation bar (`Delete Account`) -> `/delete_account`
* **What to do:** While still logged in as Account A, click `Delete Account` in the top navbar. Verify `ACCOUNT DELETED!` heading appears and click `Continue`.
* **DevTools:** Not needed.
* **Screenshot:** `evidence/screenshots/TC_003_account_deleted.png` (capture `ACCOUNT DELETED!` confirmation screen).
* **`scripts/report-data.json` entry:**
  ```json
  "TC_003": {
    "status": "Pass",
    "actualResult": "Clicked Delete Account; 'ACCOUNT DELETED!' confirmation displayed and user session terminated.",
    "bugId": "—"
  }
  ```

---

## 4. `bugs` Array Template in `scripts/report-data.json`

Only add entries to `"bugs": [ ... ]` for defects you **genuinely observed and reproduced live** during execution. If zero bugs occurred, leave `"bugs": []`.

Example structure (adjust `actualResult` and `screenshot` to match what you truly saw):

```json
"bugs": [
  {
    "bugId": "BUG_001",
    "summary": "Shopping Cart accepts zero and negative product quantities from Product Detail page",
    "module": "Shopping Cart",
    "environment": "Chrome on Linux — https://automationexercise.com",
    "preconditions": "User is on /product_details/1 (Blue Top, Rs. 500)",
    "steps": "1. Clear the #quantity input field. 2. Enter -1 (or 0). 3. Click 'Add to cart'. 4. Click 'View Cart'.",
    "expectedResult": "System rejects non-positive quantities (<= 0) with a clear validation error and prevents adding invalid cart rows.",
    "actualResult": "Product is added to cart with Quantity -1 and Total Rs. -500 (or 0) without any validation error.",
    "severity": "Major",
    "priority": "Medium",
    "status": "Open",
    "screenshot": "evidence/screenshots/BUG_001_cart_negative_qty.png"
  },
  {
    "bugId": "BUG_002",
    "summary": "Payment form accepts non-numeric card/CVC values and invalid expiry month (> 12)",
    "module": "Checkout & Payment",
    "environment": "Chrome on Linux — https://automationexercise.com",
    "preconditions": "Logged-in user has an item in cart and has navigated to /payment",
    "steps": "1. Enter 'Test User' in Name on Card. 2. Enter 'abc' in Card Number, 'xyz' in CVC, '13' in Expiry Month, and '2028' in Year. 3. Click 'Pay and Confirm Order'.",
    "expectedResult": "System validates numeric card number length, numeric CVC, and expiry month between 01 and 12, blocking submission on invalid values.",
    "actualResult": "Form accepts non-numeric card ('abc'), non-numeric CVC ('xyz'), and month '13', redirecting to /payment_done with 'ORDER PLACED!'.",
    "severity": "Major",
    "priority": "Medium",
    "status": "Open",
    "screenshot": "evidence/screenshots/BUG_002_payment_invalid_card.png"
  }
]
```

---

## 5. Final Verification After Updating `scripts/report-data.json`

Once all 30 keys (`TC_001`–`TC_030`) and `bugs` are filled in `scripts/report-data.json`:

1. Regenerate `.xlsx` workbooks:
   ```bash
   cd scripts && npm run generate:docs && cd ..
   ```
2. Open **all 3** updated `.xlsx` files in **LibreOffice Calc**:
   * `documentation/execution-reports/Manual-Test-Execution-Report.xlsx`
   * `documentation/bug-reports/Bug-Reports.xlsx`
   * `documentation/rtm/RTM.xlsx`
3. Verify `"Not Executed"` is completely gone, check Landscape -> Fit to 1 page wide, and **Export as PDF** for all 3 (`Manual-Test-Execution-Report.pdf`, `Bug-Reports.pdf`, `RTM.pdf`).
4. Return to [CAPSTONE-EXECUTION-AND-AUTHENTICITY-GUIDE.md](CAPSTONE-EXECUTION-AND-AUTHENTICITY-GUIDE.md#commit-4--phase-3-manual-test-execution-bug-reports--evidence-screenshots-done-manually-in-browser) and run the Commit 4 git commands for `main` and `public`.
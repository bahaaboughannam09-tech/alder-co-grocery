# Alder & Co. — Fresh Grocery Store & Delivery Operations

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Firebase Hosting](https://img.shields.io/badge/Firebase-Hosting-FFCA28?style=flat-square&logo=firebase&logoColor=black)
![Architecture](https://img.shields.io/badge/Architecture-Client--Side%20Vanilla%20Web-153A2B?style=flat-square)

**Alder & Co.** is a complete, client-side online grocery storefront and delivery operations console built exclusively with **vanilla HTML5, CSS3, and ES6 JavaScript**. Designed for a **Web Client 1** final project, it demonstrates real-world e-commerce interactions—product browsing, barcode scanning, promo code calculation, animated basket feedback, home delivery checkout, order tracking, and fleet dispatch management—without requiring a backend server or external JavaScript frameworks.

All application data persists directly in the browser using `localStorage`, allowing changes made on the customer storefront and the separate Admin dashboard to stay synchronized in real time.

---

## Table of Contents

1. [Live Deployment](#live-deployment)
2. [Architecture & Data Flow](#architecture--data-flow)
3. [Key Features Explained](#key-features-explained)
4. [Application Pages](#application-pages)
5. [Technical Deep Dive](#technical-deep-dive)
6. [Testing Walkthrough (Barcodes, Promos & Delivery)](#testing-walkthrough-barcodes-promos--delivery)
7. [Reference Tables](#reference-tables)
8. [Project Structure](#project-structure)
9. [Running Locally](#running-locally)
10. [Deployment & Maintenance](#deployment--maintenance)
11. [Scope, Limitations & Future Enhancements](#scope-limitations--future-enhancements)

---

## Live Deployment

| Page | Live URL | Audience |
| --- | --- | --- |
| **Customer Storefront** | https://alder-co-grocery-2027.web.app/index.html | Customers |
| **Login / Sign Up** | https://alder-co-grocery-2027.web.app/login.html | Customers |
| **Order Tracking** | https://alder-co-grocery-2027.web.app/track.html | Customers |
| **Operations Admin** | https://alder-co-grocery-2027.web.app/admin.html | Store Staff / Admin |
| **Source Code** | https://github.com/bahaaboughannam09-tech/alder-co-grocery | Developers / Reviewers |

> **Separation of Concerns:** The customer navigation bar intentionally omits any link to `admin.html`. Staff access the Admin Operations console directly through its own dedicated URL.

---

## Architecture & Data Flow

Because this is a pure front-end web application, `localStorage` acts as the shared client-side data store connecting every page on the same origin:

```mermaid
flowchart LR
    A["index.html (Customer Shop)"] -->|"Add/Remove Cart Items"| LS[("localStorage Shared Store")]
    A -->|"Scan Barcode / Apply Promo"| LS
    A -->|"Submit Delivery Order"| LS
    B["login.html (Auth)"] -->|"Save Active User (wc1_user)"| LS
    LS -->|"Read Order Status & Carrier"| C["track.html (Order Tracking)"]
    D["admin.html (Operations Console)"] -->|"Manage Products, Companies & Vehicles"| LS
    D -->|"Assign Company, Driver & Status"| LS
    LS -->|"Sync Orders & Catalog"| A
```

### Why This Design Works Well for Web Client 1
- **Zero build step:** Double-clicking `index.html` runs the entire project immediately in any modern browser.
- **Modular separation:** Core rendering/state, barcode/promo handling, and checkout validation live in three focused, readable JavaScript files instead of one large monolithic script.
- **Predictable state:** Every action reads from `localStorage`, performs a clean update, writes back, and re-renders the affected DOM section.

---

## Key Features Explained

### 1. Product Browsing, Filtering & Search
- Displays **16 grocery items** organized across five departments: **Vegetables**, **Fruits**, **Nuts & Seeds**, **Dairy**, and **Pantry**.
- Clicking any category button filters the rendered grid immediately; typing in the **Search** box combines text matching with the currently selected category.
- Every product card shows a local photograph, category label, name, weight/unit, demo barcode number (e.g., `#89010005`), formatted price, and **Add to Cart** button.

### 2. Interactive Shopping Basket & Fly-to-Basket Animation
- Clicking **Add to Cart** triggers three coordinated responses:
  1. Updates the cart in `localStorage` and recalculates **item count**, **subtotal**, **promo discount**, **delivery fee**, and **grand total**.
  2. Runs a **fly-to-basket arc animation** powered by the browser's **Web Animations API** (`clone.animate(...)`): a thumbnail clone lifts upward above the card, arcs smoothly toward the floating **supermarket basket icon** (or the header **Basket** link if hidden), shrinks on arrival, and triggers a subtle bounce pulse (`@keyframes basketBounce`).
  3. Shows a temporary green **toast notification** confirming the added item.
- Clicking either the header **Basket (N)** link or the circular floating **supermarket basket icon** opens a **slide-over Basket Drawer** with `- / +` quantity buttons, item removal, live totals, and a **Proceed to Checkout** button.

### 3. Barcode Scanner (`BarcodeDetector` API) & Manual Fallback
- Clicking **Scan Barcode** opens an accessible modal dialog that attempts to start the device camera using `navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } })` and detect codes with the native **`BarcodeDetector` API** (`ean_13`, `ean_8`, `code_128`, `upc_a`, `qr_code`).
- **Graceful Fallback:** On desktop browsers where `BarcodeDetector` is unavailable or camera permission is denied, the video preview hides automatically, an explanatory status message is shown, and users can immediately use:
  - The **manual barcode / promo input field**, or
  - Clickable **Sample Demo Barcodes & Promo Codes** chips.
- Scanning or entering a **product barcode** adds that product straight to the cart. Scanning or entering a **promo barcode** (`PROMO-SAVE10`, `PROMO-FRESH15`, `PROMO-FREE`) applies the linked discount immediately.

### 4. Promo Code Discount Engine
- Supports percentage discounts and free-delivery waivers defined in a single `PROMO_CODES` configuration object in `js/barcode-promo.js`.
- Provides immediate, color-coded validation feedback:
  - **Green (Valid):** Applied code and benefit description shown, totals recalculated immediately.
  - **Amber (Duplicate):** Warns the user that the same code is already applied without losing it.
  - **Red (Invalid):** Explains the code is invalid and lists supported demo codes while keeping any previously valid discount intact.
- Delivery fee logic automatically charges **`$3.99`** for orders under **`$40.00`**, and waives it to **`FREE`** when the subtotal reaches `$40.00` or when `FREEDELIVERY` is applied.

### 5. Home Delivery Checkout, Validation & Confirmation
- Captures complete home delivery details: **Full Name**, **Phone Number**, **Street Address**, **Building Name/No.**, **Floor**, **Apartment**, **Preferred Delivery Window**, **Payment Method** (`Cash on Delivery` or `Demo Card`), and optional **Delivery Notes**.
- Selecting **Demo Card** dynamically reveals clearly labeled fake-card fields (`Cardholder Name`, `Demo Card Digits`) with no real payment processing.
- Custom JavaScript validation checks required fields and displays **inline error messages** right under each invalid input before allowing submission.
- On success, the app:
  1. Generates a sequential Order ID (e.g., `#104`, `#105`).
  2. Persists the full order object (address, line items, subtotal, discount, promo code, delivery fee, total, ETA, payment method, and status `Packed`) into `localStorage` (`wc1_orders`).
  3. Clears the active cart and promo code.
  4. Replaces the checkout form with an **Order Confirmed** summary card featuring **Start New Order**, **View Order History**, and **Track Order** actions.
  5. Appends the order to **Recent Orders** on `index.html`, makes it searchable on `track.html`, and sends it straight to **Admin → Orders**.

### 6. Admin Operations Console (Sidebar Multi-View)
A dedicated management interface organized with a left **sidebar navigation** where each section acts as its own focused page:
- **Dashboard:** Four live summary cards (`Products`, `Delivery Companies`, `Available Vehicles` broken down into motorcycles / cars / trucks, and `Active Orders`) plus a recent orders snapshot.
- **Orders & Dispatch:** Lists every order placed in the Customer Shop along with ordered items and total. Staff assign each order to a **Delivery Company** and **Driver / Vehicle** using live dropdowns synced from the fleet tables, and advance its delivery status (`Packed` → `Picked Up` → `Out for Delivery` → `Delivered`).
- **Delivery Companies:** Lists all partner courier companies with counts of **Motorcycles**, **Cars**, and **Trucks**, total fleet size, status selector (`Available`, `Busy`, `Offline`), delete action, and an **Add Delivery Company** form.
- **Vehicles & Drivers:** Lists individual fleet units with vehicle-type filtering (`All`, `Motorcycle`, `Car`, `Truck`), driver names, live status selector (`Available`, `On Delivery`, `Offline`), remove action, and an **Add Vehicle** form.
- **Products Inventory:** Add new products (with category selector, price, opening stock, photo dropdown, and auto-generated barcode) and remove outdated items.

---

## Application Pages

| File | Purpose |
| --- | --- |
| `index.html` | Customer storefront, category filters, search, barcode scanner modal, slide-over basket drawer, promo codes, home delivery checkout, order confirmation, recent orders, and About & Contact. |
| `login.html` | Responsive split-screen Sign In & Create Account page with tab switching, field validation, **Remember me**, and **Continue as guest**. |
| `track.html` | Public order lookup page displaying customer name, assigned delivery company, ETA, current status, and a 4-stage visual progress bar. |
| `admin.html` | Separate staff dashboard with sidebar views for Dashboard, Orders, Delivery Companies, Vehicles & Drivers, and Products. |
| `privacy.html` | Static privacy policy page. |
| `terms.html` | Static terms of service page. |

---

## Technical Deep Dive

### JavaScript Modules
- **`js/script.js`** — Core application state and shared utilities:
  - Product catalog (`defaultProducts`), sample orders (`defaultOrders`), delivery companies (`defaultCompanies`), and vehicles (`defaultVehicles`).
  - `localStorage` getter/setter helpers (`getProducts`, `saveProducts`, `getCart`, `saveCart`, `getOrders`, `saveOrders`, `getCompanies`, `saveCompanies`, `getVehicles`, `saveVehicles`).
  - Backward-compatible barcode hydration inside `getProducts()` so older saved `localStorage` catalogs automatically receive demo barcodes.
  - Storefront rendering (`showProducts`, `setCategory`, `showCart`, `getCartSummary`, `changeCartQty`, `removeFromCart`).
  - Fly-to-basket animation (`flyToBasket`), toast notification (`showCartToast`), and slide-over drawer (`openBasketDrawer`, `closeBasketDrawer`, `renderBasketDrawer`).
  - Authentication handlers (`switchAuthTab`, `handleLogin`, `handleSignup`).
  - Order tracking renderer (`trackOrder`).
  - Admin console view switching and CRUD (`showAdminPage`, `renderAdminStats`, `renderAdminOrders`, `renderCompanies`, `renderVehicles`, `renderAdminProducts`).
- **`js/barcode-promo.js`** — Scanner modal and promo engine:
  - `PROMO_CODES` & `BARCODE_PROMO_MAP` configuration maps.
  - Camera lifecycle (`startBarcodeCamera`, `stopBarcodeCamera`) ensuring video tracks are properly released whenever the modal closes or `Escape` is pressed.
  - `processBarcodeValue()` routing scanned or typed codes to either promo application or product insertion.
- **`js/checkout.js`** — Home delivery checkout and confirmation:
  - `togglePaymentFields()` showing/hiding demo card inputs.
  - `validateDeliveryForm()` performing inline validation and formatting the combined street/building/floor/apartment address.
  - `submitDeliveryOrder()`, `showOrderConfirmation()`, `startNewOrder()`, and `renderOrderHistory()`.

### Styling (`css/style.css`)
- Single clean stylesheet built with CSS custom properties (`--bg`, `--white`, `--light`, `--green`, `--text`, `--muted`, `--border`, `--red`).
- Responsive layouts using **Flexbox** and **CSS Grid** with breakpoints at `900px`, `760px`, `700px`, and `560px` so the storefront, split login page, checkout form, and admin sidebar adapt cleanly to tablets and phones.
- Custom visual components: status badges (`badge-green`, `badge-amber`, `badge-red`), floating supermarket basket button + red count badge, slide-over drawer, barcode modal overlay, and `@keyframes basketBounce`.

---

## Testing Walkthrough (Barcodes, Promos & Delivery)

1. **Browse & Add Items:**
   - Open `index.html`, click a category filter (e.g., **Nuts & Seeds**), and type in the search bar.
   - Click **Add to Cart** on any item and watch the product thumbnail jump in an arc into the bottom-right **supermarket basket icon**.
   - Click the basket icon to open the drawer, test `- / +` quantity buttons, refresh the page, and confirm items remain persisted.
2. **Test Barcode Scanner:**
   - Click **Scan Barcode** in the hero, filter bar, or cart header.
   - If your browser supports camera scanning, point at a barcode; otherwise use the manual input or click a demo chip (e.g., **Almonds (`89010005`)** or **SAVE10 (`PROMO-SAVE10`)**).
3. **Test Promo Code Feedback:**
   - Enter **`SAVE10`** → verify green success message and 10% subtotal discount.
   - Re-enter **`SAVE10`** → verify amber `"already applied"` warning.
   - Enter **`BADCODE`** → verify red `"Invalid promo code"` message while keeping `SAVE10` active.
   - Click **Remove**, then apply **`FREEDELIVERY`** to waive the `$3.99` delivery fee.
4. **Test Home Delivery Checkout:**
   - Click **Place Home Delivery Order** with empty fields to verify inline validation errors.
   - Fill in valid details, toggle **Demo Card** (or leave **Cash on Delivery**), and submit.
   - Confirm the **Order Confirmed** card renders with your generated Order ID, itemized totals, discount, delivery fee, address, and ETA.
   - Scroll to **Recent Orders** to see it persisted, then open `track.html` and search that same Order ID.
5. **Test Shop → Admin Synchronization:**
   - Open `admin.html` → **Orders** to view the new order received from the Shop.
   - Assign a **Delivery Company** and **Driver / Vehicle**, then change the status to **Out for Delivery**.
   - Refresh `track.html` and look up the order to see the updated company and progress bar.

---

## Reference Tables

### Demo Product Barcodes
| Barcode | Product | Category | Price |
| --- | --- | --- | --- |
| `89010001` | Fresh Vine-On Red Tomatoes | Vegetables | `$4.60` |
| `89010005` | Raw Whole Almonds | Nuts & Seeds | `$8.90` |
| `89010008` | Raw Cashew Pieces | Nuts & Seeds | `$8.50` |

> Every product (`1`–`16`) has its own barcode (`89010001`–`89010016`) printed directly on its product card.

### Promo Codes
| Code | Barcode Alias | Effect |
| --- | --- | --- |
| `SAVE10` | `PROMO-SAVE10` | `10%` off subtotal |
| `FRESH15` | `PROMO-FRESH15` | `15%` off subtotal |
| `FREEDELIVERY` | `PROMO-FREE` | Sets delivery fee to `$0.00` |

### Default Sample Orders (for `track.html`)
| Order ID | Customer | Delivery Company | Status | ETA |
| --- | --- | --- | --- | --- |
| `101` | Hannah Miller | SwiftFresh Courier | Out for Delivery | `1:40 PM` |
| `102` | David Okafor | Alder Cold Van | Picked Up | `2:05 PM` |
| `103` | Claire Bennett | MetroCold Express | Delivered | `12:20 PM` |

### `localStorage` Keys
| Key | Contents |
| --- | --- |
| `wc1_products` | Full product catalog (including items added in Admin and auto-generated barcodes) |
| `wc1_cart` | Active customer basket items and quantities |
| `wc1_promo` | Currently applied promo code string |
| `wc1_orders` | Array of placed & default orders shared across Shop, Track Order, and Admin |
| `wc1_companies` | Partner delivery companies with motorcycle, car, and truck counts |
| `wc1_vehicles` | Individual fleet vehicles, drivers, and availability statuses |
| `wc1_user` | Active signed-in user name or email from `login.html` |

---

## Project Structure

```text
alder-co-grocery/
├── index.html              # Customer storefront, scanner modal, basket drawer, checkout, history
├── login.html              # Split-screen Sign In & Create Account page
├── track.html              # Order lookup & 4-step delivery progress tracker
├── admin.html              # Separate staff dashboard with sidebar page views
├── privacy.html            # Privacy policy
├── terms.html              # Terms of service
├── firebase.json           # Firebase Hosting deployment rules
├── .firebaserc             # Firebase project configuration (alder-co-grocery-2027)
├── .gitignore              # Keeps logs, OS files, and local artifacts out of Git
├── css/
│   └── style.css           # Shared responsive stylesheet
├── js/
│   ├── script.js           # Core catalog, basket, animations, auth, tracking, and admin CRUD
│   ├── barcode-promo.js    # BarcodeDetector API camera scanner, fallback UI & promo engine
│   └── checkout.js         # Delivery checkout validation, confirmation card & order history
├── photos/                 # Local hero and product photography
├── README.md               # Full project documentation (this file)
└── README.txt              # Concise plain-text quick start
```

---

## Running Locally

### Option 1 — Direct Browser Open
Double-click `index.html` (or `admin.html`) to open it directly in any modern browser—no installation required.

### Option 2 — Local HTTP Server (Recommended for Camera API)
```bash
git clone https://github.com/bahaaboughannam09-tech/alder-co-grocery.git
cd alder-co-grocery
python -m http.server 8080
```
Then open:
- Shop: `http://localhost:8080/index.html`
- Admin: `http://localhost:8080/admin.html`

> Most browsers require `https://` or `http://localhost` to grant camera access for the `BarcodeDetector` API.

---

## Deployment & Maintenance

Push changes to **GitHub** and redeploy to **Firebase Hosting**:

```powershell
# Commit and push to GitHub
git add .
git commit -m "Describe your change"
git push

# Deploy to Firebase Hosting (PowerShell with Node 26+)
$env:NODE_OPTIONS = "--use-system-ca"
npx.cmd -y firebase-tools@latest deploy --only hosting --project alder-co-grocery-2027
```

---

## Scope, Limitations & Future Enhancements

Because this project is intentionally built with **client-side vanilla web technologies**:
- **Persistence is browser-local:** Data stored in `localStorage` is scoped to the user's browser and device rather than a centralized cloud database.
- **Demo authentication & payment:** Sign-in and card entry are simulated for course demonstration—no real passwords or card charges are processed.
- **Camera API support:** `BarcodeDetector` availability varies by browser (best supported on Chromium-based browsers on HTTPS/localhost); manual input and demo chips provide universal fallback.

Natural next steps for a future **Web Client 2 / Full-Stack** version include connecting **Firebase Authentication** and **Cloud Firestore** for real multi-device sync, role-based Admin access control, and server-verified payment processing.

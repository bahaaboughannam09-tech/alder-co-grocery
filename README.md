# Alder & Co. — Fresh Grocery Store

A clean, beginner-friendly **Web Client 1** grocery store web project built with **vanilla HTML, CSS, and JavaScript** (no backend server or heavy frameworks). All cart, promo, product, order, delivery company, and vehicle data persists in the browser via `localStorage`.

---

## Live Demo

- **Shop (Customer Storefront):** https://alder-co-grocery-2027.web.app/index.html
- **Login / Sign Up:** https://alder-co-grocery-2027.web.app/login.html
- **Track Order:** https://alder-co-grocery-2027.web.app/track.html
- **Admin Dashboard (separate link):** https://alder-co-grocery-2027.web.app/admin.html
- **GitHub Repository:** https://github.com/bahaaboughannam09-tech/alder-co-grocery

---

## Pages Overview

Shop and Admin are intentionally kept on **separate links** (customers never see an Admin link in the storefront navbar).

### 1. Customer Shop (`index.html`)
- Browse **16 grocery products** across 5 categories: **Vegetables**, **Fruits**, **Nuts & Seeds**, **Dairy**, and **Pantry**.
- Live **category filtering** and **search bar**.
- **Add to Cart** with a **fly-to-basket jump animation** (using the Web Animations API), instant confirmation toast, and a floating **supermarket basket icon** button with item-count badge.
- **Slide-over Basket Drawer** accessible from anywhere on the page with `- / +` quantity buttons, item removal, live subtotal/delivery/total, and a quick **Proceed to Checkout** button.
- **Barcode Scanner Modal** (`Scan Barcode`) using the browser's **`BarcodeDetector` API**, with a clean manual input fallback and clickable sample demo chips when a camera isn't available or permission is denied.
- **Promo Code Discount System** with immediate recalculation and clear feedback (`valid`, `invalid`, or `already applied`).
- **Home Delivery Checkout Form** with inline validation for:
  - Full Name, Phone Number, Street Address, Building Name/No., Floor, Apartment
  - Delivery Notes
  - Preferred Delivery Window (`ASAP (30–45 min)`, `12:00 PM – 2:00 PM`, `2:00 PM – 4:00 PM`, `4:00 PM – 6:00 PM`, `6:00 PM – 8:00 PM`)
  - Payment Method (`Cash on Delivery` or `Demo Card` — no real payment processed)
- **Order Confirmation Summary** showing the generated Order ID, itemized list, applied discount, delivery fee, address, payment method, and estimated arrival.
- **Recent Orders History** persisted in `localStorage` and synced directly to **Track Order** and **Admin → Orders**.
- **About & Contact** section.

### 2. Login / Sign Up (`login.html`)
- Responsive two-column split layout featuring grocery photography and underlined **Sign In / Create Account** tabs.
- Basic HTML & JS validation, **Remember me** option, and **Continue as guest** link.
- Saves the signed-in user in `localStorage` (`wc1_user`).

### 3. Track Order (`track.html`)
- Look up any order by Order ID (try **`101`**, **`102`**, **`103`**, or any new order placed in the Shop).
- Displays assigned delivery company, current status, ETA, and a 4-step progress bar: **Packed → Picked Up → Out for Delivery → Delivered**.

### 4. Admin Dashboard (`admin.html`)
Sidebar navigation where each management section opens as its own clean view:
- **Dashboard:** Live summary stat cards (`Products`, `Delivery Companies`, `Available Vehicles` broken down by motor/car/truck, and `Active Orders`) + recent orders table.
- **Orders & Dispatch:** Shows orders received from the Shop. Assign each order to a **Delivery Company** and **Driver / Vehicle**, and update order status live.
- **Delivery Companies:** List, add, delete, and update status (`Available`, `Busy`, `Offline`) for partner companies and their available **Motorcycles**, **Cars**, and **Trucks**.
- **Vehicles & Drivers:** List, filter by vehicle type, add, remove, and update status (`Available`, `On Delivery`, `Offline`) for individual fleet units.
- **Products Inventory:** Add new products (with photo selector and auto-generated barcode) and delete existing products.

---

## Demo Barcodes & Promo Codes

### Sample Product Barcodes
| Barcode | Product Added |
| --- | --- |
| `89010001` | Fresh Vine-On Red Tomatoes |
| `89010005` | Raw Whole Almonds |
| `89010008` | Raw Cashew Pieces |

### Promo Codes (Manual Entry or Barcode Scan)
| Code | Barcode Alias | Benefit |
| --- | --- | --- |
| `SAVE10` | `PROMO-SAVE10` | 10% off subtotal |
| `FRESH15` | `PROMO-FRESH15` | 15% off subtotal |
| `FREEDELIVERY` | `PROMO-FREE` | Waives the `$3.99` delivery fee |

> Standard delivery fee is **`$3.99`**, automatically **FREE** on orders of **`$40.00` or more** (or with `FREEDELIVERY`).

### Sample Order IDs for Tracking
- `101` — Hannah Miller (SwiftFresh Courier · Out for Delivery)
- `102` — David Okafor (Alder Cold Van · Picked Up)
- `103` — Claire Bennett (MetroCold Express · Delivered)

---

## Project Structure

```text
alder-co-grocery/
├── index.html          # Customer storefront, cart, scanner modal, checkout, history
├── login.html          # Split-screen Sign In & Create Account page
├── track.html          # Order tracking page
├── admin.html          # Separate Admin Dashboard with sidebar views
├── privacy.html        # Privacy policy page
├── terms.html          # Terms of service page
├── firebase.json       # Firebase Hosting configuration
├── .firebaserc         # Firebase project alias (alder-co-grocery-2027)
├── css/
│   └── style.css       # Single shared stylesheet (responsive Flexbox & Grid)
├── js/
│   ├── script.js       # Products, cart, fly-to-basket animation, login, tracking, admin
│   ├── barcode-promo.js# BarcodeDetector API modal, manual fallback, promo validation
│   └── checkout.js     # Home delivery validation, confirmation card, order history
├── photos/             # Local hero and product photography
├── README.md           # Full GitHub documentation
└── README.txt          # Short quick-start text file
```

---

## How `localStorage` Persistence Works

| Key | Stored Data |
| --- | --- |
| `wc1_products` | Store & Admin product catalog (with demo barcodes) |
| `wc1_cart` | Current customer shopping basket |
| `wc1_promo` | Currently applied promo code |
| `wc1_orders` | Placed orders (shared between Shop, Track Order, and Admin) |
| `wc1_companies` | Delivery companies and their motor/car/truck counts |
| `wc1_vehicles` | Individual delivery vehicles, drivers, and statuses |
| `wc1_user` | Currently signed-in customer name/email |

---

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/bahaaboughannam09-tech/alder-co-grocery.git
   cd alder-co-grocery
   ```
2. Open `index.html` directly in your browser **or** start a local server:
   ```bash
   python -m http.server 8080
   ```
3. Visit `http://localhost:8080/index.html` (Shop) or `http://localhost:8080/admin.html` (Admin).

---

## Redeploying to Firebase Hosting

```powershell
$env:NODE_OPTIONS = "--use-system-ca"
npx.cmd -y firebase-tools@latest deploy --only hosting --project alder-co-grocery-2027
```

---

## Tech Stack

- **HTML5** (semantic markup, forms, modal dialogs)
- **CSS3** (custom properties, Flexbox, CSS Grid, responsive media queries, keyframe animations)
- **Vanilla JavaScript (ES6)** (`localStorage`, `BarcodeDetector` API, Web Animations API, DOM manipulation)
- **Firebase Hosting** (static site deployment)

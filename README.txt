Alder & Co. — Grocery Store (Web Client 1 Final Project)
========================================================

How to Run
----------
Open index.html directly in any web browser, or run a local server:
  python -m http.server 8080

Pages (Shop and Admin are kept separate)
----------------------------------------
- index.html  : Customer Shop (products, category filters, search, barcode scanner,
                promo codes, cart with +/- qty, home delivery checkout, order confirmation,
                recent orders history, About & Contact)
- login.html  : Split-screen Sign In & Create Account forms (with basic validation)
- track.html  : Order Tracking page (try order IDs: 101, 102, 103 or any placed order)
- admin.html  : Separate Admin Dashboard with sidebar views:
                Dashboard, Orders (received from Shop), Delivery Companies,
                Vehicles & Drivers (motorcycles, cars, trucks), and Products.

Main Files
----------
- css/style.css       : Single shared stylesheet
- js/script.js        : Products, cart, login, tracking, and admin logic
- js/barcode-promo.js : BarcodeDetector scanner modal, manual fallback, promo codes
- js/checkout.js      : Home delivery validation, confirmation view, order history
- photos/             : Local product and hero images

Demo Barcodes & Promo Codes
---------------------------
- 89010001 : Adds Fresh Vine-On Red Tomatoes
- 89010005 : Adds Raw Whole Almonds
- 89010008 : Adds Raw Cashew Pieces
- SAVE10 (or PROMO-SAVE10)     : 10% off subtotal
- FRESH15 (or PROMO-FRESH15)   : 15% off subtotal
- FREEDELIVERY (or PROMO-FREE) : Free home delivery (normal fee is $3.99, free over $40)

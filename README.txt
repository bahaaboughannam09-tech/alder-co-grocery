Alder & Co. — Grocery Store (Web Client 1 Project)
==================================================

How to Run
----------
Open index.html directly in any web browser, or run a local server:
  python -m http.server 8080

Pages (Shop and Admin are kept separate)
----------------------------------------
- index.html  : Customer Shop (products, category filters, search, cart with +/- qty, checkout, About & Contact)
- login.html  : Split-screen Sign In & Create Account forms (with basic validation)
- track.html  : Order Tracking page (try order IDs: 101, 102, 103)
- admin.html  : Separate Admin Dashboard with sidebar views:
                Dashboard, Orders (received from Shop), Delivery Companies,
                Vehicles & Drivers (motorcycles, cars, trucks), and Products.

Main Files
----------
- css/style.css : Single shared stylesheet
- js/script.js  : Shared vanilla JavaScript using localStorage
- photos/       : Local product and hero images

// ========================================
// Alder & Co. — Simple JavaScript
// Web Client 1 Project
// ========================================

// 1. Default Product List (with uploaded photos & demo barcodes)
const BASE_DELIVERY_FEE = 3.99;
const FREE_DELIVERY_THRESHOLD = 40.00;

const defaultProducts = [
  { id: 1, barcode: "89010001", name: "Fresh Vine-On Red Tomatoes", category: "Vegetables", weight: "1 kg", price: 4.60, stock: 24, image: "photos/fresh-crate-tomatoes.jpg" },
  { id: 2, barcode: "89010002", name: "Organic Berry Medley", category: "Fruits", weight: "400 g", price: 4.90, stock: 12, image: "photos/prod-berries.jpg" },
  { id: 3, barcode: "89010003", name: "Hass Avocados", category: "Fruits", weight: "Pack of 3", price: 3.95, stock: 28, image: "photos/prod-avocado.jpg" },
  { id: 4, barcode: "89010004", name: "Bell Peppers, Herbs & Garlic", category: "Vegetables", weight: "1 bundle", price: 5.40, stock: 18, image: "photos/food-peppers-herbs.jpg" },
  { id: 5, barcode: "89010005", name: "Raw Whole Almonds", category: "Nuts & Seeds", weight: "500 g", price: 8.90, stock: 32, image: "photos/fresh-almonds.jpg" },
  { id: 6, barcode: "89010006", name: "Blanched Slivered Almonds", category: "Nuts & Seeds", weight: "300 g", price: 6.40, stock: 26, image: "photos/fresh-slivered-almonds.jpg" },
  { id: 7, barcode: "89010007", name: "Shelled Walnut Halves", category: "Nuts & Seeds", weight: "400 g", price: 9.20, stock: 18, image: "photos/fresh-walnuts.jpg" },
  { id: 8, barcode: "89010008", name: "Raw Cashew Pieces", category: "Nuts & Seeds", weight: "400 g", price: 8.50, stock: 21, image: "photos/fresh-cashews.jpg" },
  { id: 9, barcode: "89010009", name: "Sun-Dried Golden Raisins", category: "Nuts & Seeds", weight: "500 g", price: 5.80, stock: 29, image: "photos/fresh-golden-raisins.jpg" },
  { id: 10, barcode: "89010010", name: "Roasted Pumpkin Seeds", category: "Nuts & Seeds", weight: "350 g", price: 4.50, stock: 30, image: "photos/fresh-pumpkin-seeds.jpg" },
  { id: 11, barcode: "89010011", name: "Golden Roasted Squash Seeds", category: "Nuts & Seeds", weight: "350 g", price: 4.80, stock: 22, image: "photos/fresh-squash-seeds.jpg" },
  { id: 12, barcode: "89010012", name: "Black Striped Sunflower Seeds", category: "Nuts & Seeds", weight: "400 g", price: 3.90, stock: 38, image: "photos/fresh-sunflower-seeds.jpg" },
  { id: 13, barcode: "89010013", name: "Crispy Coated Peanuts", category: "Nuts & Seeds", weight: "350 g", price: 4.40, stock: 27, image: "photos/fresh-coated-peanuts.jpg" },
  { id: 14, barcode: "89010014", name: "Greek Yogurt, Honey & Figs", category: "Dairy", weight: "450 g", price: 6.90, stock: 15, image: "photos/food-yogurt-figs.jpg" },
  { id: 15, barcode: "89010015", name: "Extra Virgin Olive Oil", category: "Pantry", weight: "500 ml", price: 16.50, stock: 17, image: "photos/food-olive-oil.jpg" },
  { id: 16, barcode: "89010016", name: "Small-Batch Chili Crisp", category: "Pantry", weight: "220 ml", price: 9.40, stock: 41, image: "photos/chili-crisp.jpg" }
];

// 2. Default Delivery Orders (for Track & Admin pages)
const defaultOrders = [
  { id: "101", customer: "Hannah Miller", company: "SwiftFresh Courier", driver: "Karim Hassan (Motorcycle)", status: "Out for Delivery", eta: "1:40 PM" },
  { id: "102", customer: "David Okafor", company: "Alder Cold Van", driver: "Mateo Alvarez (Car)", status: "Picked Up", eta: "2:05 PM" },
  { id: "103", customer: "Claire Bennett", company: "MetroCold Express", driver: "Rachel Brooks (Truck)", status: "Delivered", eta: "12:20 PM" }
];

// 3. Default Delivery Companies & Available Vehicles (for Admin page)
const defaultCompanies = [
  { id: 1, name: "SwiftFresh Courier", motors: 4, cars: 2, trucks: 1, status: "Available" },
  { id: 2, name: "Alder Cold Van", motors: 2, cars: 3, trucks: 2, status: "Available" },
  { id: 3, name: "MetroCold Express", motors: 1, cars: 1, trucks: 4, status: "Busy" },
  { id: 4, name: "GreenMile Electric", motors: 5, cars: 2, trucks: 0, status: "Available" }
];

const defaultVehicles = [
  { id: "V-01", company: "SwiftFresh Courier", type: "Motorcycle", driver: "Karim Hassan", status: "Available" },
  { id: "V-02", company: "Alder Cold Van", type: "Car", driver: "Mateo Alvarez", status: "Available" },
  { id: "V-03", company: "MetroCold Express", type: "Truck", driver: "Rachel Brooks", status: "On Delivery" },
  { id: "V-04", company: "GreenMile Electric", type: "Motorcycle", driver: "Owen Park", status: "Available" },
  { id: "V-05", company: "Alder Cold Van", type: "Truck", driver: "Nadia Chen", status: "Available" },
  { id: "V-06", company: "SwiftFresh Courier", type: "Car", driver: "Lucas Grant", status: "Offline" }
];

// Helper functions to save/load from localStorage
function getProducts() {
  const saved = localStorage.getItem("wc1_products");
  if (!saved) return defaultProducts;
  const list = JSON.parse(saved);
  // Ensure older saved products still get their default demo barcode
  return list.map(function (p) {
    if (!p.barcode) {
      const def = defaultProducts.find(function (d) { return d.id === p.id; });
      if (def) return Object.assign({}, p, { barcode: def.barcode });
    }
    return p;
  });
}

function saveProducts(list) {
  localStorage.setItem("wc1_products", JSON.stringify(list));
}

function getCart() {
  const saved = localStorage.getItem("wc1_cart");
  return saved ? JSON.parse(saved) : [];
}

function saveCart(cart) {
  localStorage.setItem("wc1_cart", JSON.stringify(cart));
}

function getOrders() {
  const saved = localStorage.getItem("wc1_orders");
  return saved ? JSON.parse(saved) : defaultOrders;
}

function saveOrders(orders) {
  localStorage.setItem("wc1_orders", JSON.stringify(orders));
}

function getCompanies() {
  const saved = localStorage.getItem("wc1_companies");
  return saved ? JSON.parse(saved) : defaultCompanies;
}

function saveCompanies(companies) {
  localStorage.setItem("wc1_companies", JSON.stringify(companies));
}

function getVehicles() {
  const saved = localStorage.getItem("wc1_vehicles");
  return saved ? JSON.parse(saved) : defaultVehicles;
}

function saveVehicles(vehicles) {
  localStorage.setItem("wc1_vehicles", JSON.stringify(vehicles));
}

// ========================================
// STOREFRONT PAGE (index.html)
// ========================================
let activeCategory = "All";

function showProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  const searchBox = document.getElementById("searchBox");
  const searchText = searchBox ? searchBox.value.toLowerCase() : "";
  const products = getProducts();

  const filtered = products.filter(function (item) {
    const matchCategory = activeCategory === "All" || item.category === activeCategory;
    const matchSearch = item.name.toLowerCase().includes(searchText);
    return matchCategory && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = "<p>No products found.</p>";
    return;
  }

  let html = "";
  for (let i = 0; i < filtered.length; i++) {
    const p = filtered[i];
    html += `
      <div class="product-card">
        <img src="${p.image}" alt="${p.name}">
        <div class="product-info">
          <div class="product-category">${p.category}</div>
          <div class="product-name">${p.name}</div>
          <div class="product-weight">${p.weight}${p.barcode ? " · #" + p.barcode : ""}</div>
          <div class="product-bottom">
            <span class="price">$${Number(p.price).toFixed(2)}</span>
            <button class="btn" onclick="addToCart(${p.id}, this)">Add to Cart</button>
          </div>
        </div>
      </div>
    `;
  }
  grid.innerHTML = html;
}

function setCategory(category, btn) {
  activeCategory = category;
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(function (b) { b.classList.remove("active"); });
  if (btn) btn.classList.add("active");
  showProducts();
}

function addToCart(productId, btnEl) {
  const products = getProducts();
  const product = products.find(function (p) { return p.id === productId; });
  if (!product) return;

  const cart = getCart();
  const existing = cart.find(function (c) { return c.id === productId; });

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
  }

  saveCart(cart);
  showCart();
  flyToBasket(btnEl, product.image);
  showCartToast("Added " + product.name + " to basket");
}

// Fly/jump product thumbnail into the Basket button using Web Animations API
function flyToBasket(btnEl, imageSrc) {
  if (!btnEl || !imageSrc) return;
  const card = btnEl.closest(".product-card");
  const sourceImg = card ? card.querySelector("img") : null;
  if (!sourceImg) return;

  const fab = document.getElementById("basketFab");
  const navBasket = document.getElementById("navBasketLink");
  const target = (fab && !fab.hidden) ? fab : navBasket;
  if (!target) return;

  const from = sourceImg.getBoundingClientRect();
  const to = target.getBoundingClientRect();

  const size = 84;
  const startX = from.left + from.width / 2 - size / 2;
  const startY = from.top + from.height / 2 - size / 2;
  const endX = to.left + to.width / 2 - size / 2;
  const endY = to.top + to.height / 2 - size / 2;

  const clone = document.createElement("img");
  clone.src = imageSrc;
  clone.className = "flying-item";
  clone.style.left = startX + "px";
  clone.style.top = startY + "px";
  clone.style.width = size + "px";
  clone.style.height = size + "px";
  clone.style.transition = "none";
  document.body.appendChild(clone);

  const dx = endX - startX;
  const dy = endY - startY;
  const jumpHeight = Math.min(startY, endY) - 90 - startY;

  if (clone.animate) {
    const anim = clone.animate([
      { transform: "translate(0px, 0px) scale(1)", opacity: 1, offset: 0 },
      { transform: "translate(" + (dx * 0.45) + "px, " + (dy * 0.25 + jumpHeight) + "px) scale(1.12)", opacity: 1, offset: 0.35 },
      { transform: "translate(" + dx + "px, " + dy + "px) scale(0.2)", opacity: 0.25, offset: 1 }
    ], {
      duration: 750,
      easing: "ease-in-out",
      fill: "forwards"
    });

    anim.onfinish = function () {
      clone.remove();
      target.classList.remove("basket-bounce");
      void target.offsetWidth;
      target.classList.add("basket-bounce");
    };
  } else {
    setTimeout(function () { clone.remove(); }, 400);
  }
}

// Brief toast message when an item is added
let toastTimeout = null;
function showCartToast(message) {
  const el = document.getElementById("cartToast");
  if (!el) return;
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(function () { el.hidden = true; }, 2200);
}

// Open / close slide-over Basket Drawer
function openBasketDrawer() {
  const drawer = document.getElementById("basketDrawer");
  const backdrop = document.getElementById("basketBackdrop");
  if (drawer) drawer.hidden = false;
  if (backdrop) backdrop.hidden = false;
  renderBasketDrawer();
}

function closeBasketDrawer() {
  const drawer = document.getElementById("basketDrawer");
  const backdrop = document.getElementById("basketBackdrop");
  if (drawer) drawer.hidden = true;
  if (backdrop) backdrop.hidden = true;
}

function goToCheckout() {
  closeBasketDrawer();
  const target = document.getElementById("cartSection");
  if (target) target.scrollIntoView({ behavior: "smooth" });
}

function renderBasketDrawer() {
  const body = document.getElementById("drawerItems");
  const fab = document.getElementById("basketFab");
  const fabCount = document.getElementById("fabCount");
  const fabTotal = document.getElementById("fabTotal");
  const subEl = document.getElementById("drawerSubtotal");
  const delEl = document.getElementById("drawerDelivery");
  const totEl = document.getElementById("drawerTotal");

  const cart = getCart();
  const summary = getCartSummary();

  if (fab) fab.hidden = summary.itemCount === 0;
  if (fabCount) fabCount.textContent = summary.itemCount;
  if (fabTotal) fabTotal.textContent = "$" + summary.total.toFixed(2);
  if (subEl) subEl.textContent = "$" + summary.subtotal.toFixed(2);
  if (delEl) {
    delEl.textContent = summary.deliveryFee === 0 ? (summary.subtotal === 0 ? "$0.00" : "FREE") : "$" + summary.deliveryFee.toFixed(2);
  }
  if (totEl) totEl.textContent = "$" + summary.total.toFixed(2);

  if (!body) return;
  if (cart.length === 0) {
    body.innerHTML = "<p style='color:#5c665f;margin-top:20px;'>Your basket is empty.</p>";
    return;
  }

  let html = "";
  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    html += `
      <div class="drawer-item">
        <div>
          <strong>${item.name}</strong>
          <div style="font-size:12px;color:#5c665f;">$${Number(item.price).toFixed(2)} each</div>
        </div>
        <div class="drawer-item__controls">
          <button class="filter-btn" style="padding:3px 8px;" onclick="changeCartQty(${item.id}, -1)">-</button>
          <span>${item.qty}</span>
          <button class="filter-btn" style="padding:3px 8px;" onclick="changeCartQty(${item.id}, 1)">+</button>
          <button class="btn btn-danger" style="padding:4px 8px;font-size:12px;" onclick="removeFromCart(${item.id})">×</button>
        </div>
      </div>
    `;
  }
  body.innerHTML = html;
}

function changeCartQty(productId, delta) {
  let cart = getCart();
  const item = cart.find(function (c) { return c.id === productId; });
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(function (c) { return c.id !== productId; });
  }
  saveCart(cart);
  showCart();
}

function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(function (c) { return c.id !== productId; });
  saveCart(cart);
  showCart();
}

function getCartSummary() {
  const cart = getCart();
  let subtotal = 0;
  let itemCount = 0;
  for (let i = 0; i < cart.length; i++) {
    subtotal += cart[i].price * cart[i].qty;
    itemCount += cart[i].qty;
  }

  const baseFee = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : BASE_DELIVERY_FEE;
  const promo = typeof calculatePromo === "function"
    ? calculatePromo(subtotal, baseFee)
    : { code: "", discount: 0, deliveryFee: baseFee, label: "" };

  const total = Math.max(0, subtotal - promo.discount + promo.deliveryFee);
  return {
    itemCount: itemCount,
    subtotal: subtotal,
    promoCode: promo.code,
    promoLabel: promo.label,
    discount: promo.discount,
    deliveryFee: promo.deliveryFee,
    total: total
  };
}

function showCart() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  const cartCount = document.getElementById("cartCount");
  const sumSub = document.getElementById("sumSubtotal");
  const sumDisc = document.getElementById("sumDiscount");
  const sumDiscRow = document.getElementById("sumDiscountRow");
  const sumDel = document.getElementById("sumDelivery");
  const removePromoBtn = document.getElementById("removePromoBtn");
  if (!cartItems) return;

  const cart = getCart();
  const summary = getCartSummary();

  if (cart.length === 0) {
    cartItems.innerHTML = "<p>Your cart is empty. Browse products or click <strong>Scan Barcode</strong> to add an item.</p>";
  } else {
    let html = "";
    for (let i = 0; i < cart.length; i++) {
      const item = cart[i];
      html += `
        <div class="cart-item">
          <span><strong>${item.name}</strong></span>
          <span style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <button class="filter-btn" style="padding:3px 9px;" onclick="changeCartQty(${item.id}, -1)">-</button>
            <span>${item.qty}</span>
            <button class="filter-btn" style="padding:3px 9px;" onclick="changeCartQty(${item.id}, 1)">+</button>
            <strong style="min-width:60px; text-align:right;">$${(item.price * item.qty).toFixed(2)}</strong>
            <button class="btn btn-danger" onclick="removeFromCart(${item.id})">Remove</button>
          </span>
        </div>
      `;
    }
    cartItems.innerHTML = html;
  }

  if (sumSub) sumSub.textContent = "$" + summary.subtotal.toFixed(2);
  if (sumDel) {
    sumDel.textContent = summary.deliveryFee === 0 ? (summary.subtotal === 0 ? "$0.00" : "FREE") : "$" + summary.deliveryFee.toFixed(2);
  }
  if (sumDiscRow && sumDisc) {
    if (summary.promoCode) {
      sumDiscRow.hidden = false;
      sumDisc.textContent = summary.discount > 0
        ? "-$" + summary.discount.toFixed(2) + " (" + summary.promoCode + ")"
        : "FREE DELIVERY (" + summary.promoCode + ")";
    } else {
      sumDiscRow.hidden = true;
    }
  }
  if (removePromoBtn) removePromoBtn.hidden = !summary.promoCode;
  if (cartTotal) cartTotal.textContent = "$" + summary.total.toFixed(2);
  if (cartCount) cartCount.textContent = summary.itemCount;
  renderBasketDrawer();
}

function checkout() {
  const cart = getCart();
  const msg = document.getElementById("checkoutMsg");
  if (cart.length === 0) {
    if (msg) msg.textContent = "Please add at least one item first.";
    return;
  }

  // Get customer name from input, signed-in user, or default "Guest"
  const nameInput = document.getElementById("checkoutName");
  const savedUser = localStorage.getItem("wc1_user");
  const customerName = (nameInput && nameInput.value.trim()) || savedUser || "Guest Customer";

  // Count items and total price
  let total = 0;
  let itemsText = [];
  for (let i = 0; i < cart.length; i++) {
    total += cart[i].price * cart[i].qty;
    itemsText.push(cart[i].name + " x" + cart[i].qty);
  }

  // Save the new order so Admin receives it in Orders page
  const orders = getOrders();
  const nextId = String(101 + orders.length);
  orders.unshift({
    id: nextId,
    customer: customerName,
    items: itemsText.join(", "),
    total: total,
    company: "Unassigned",
    driver: "Unassigned",
    status: "Packed",
    eta: "Pending"
  });
  saveOrders(orders);

  saveCart([]);
  showCart();
  if (nameInput) nameInput.value = "";
  if (msg) msg.textContent = "Order #" + nextId + " sent to Alder & Co.! Track it on the Track Order page.";
}

// ========================================
// LOGIN / SIGN UP PAGE (login.html)
// ========================================
function switchAuthTab(mode) {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  const loginTab = document.getElementById("loginTab");
  const signupTab = document.getElementById("signupTab");
  if (!loginForm || !signupForm) return;

  if (mode === "login") {
    loginForm.style.display = "block";
    signupForm.style.display = "none";
    loginTab.classList.add("active");
    signupTab.classList.remove("active");
  } else {
    loginForm.style.display = "none";
    signupForm.style.display = "block";
    loginTab.classList.remove("active");
    signupTab.classList.add("active");
  }
}

function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();
  const msg = document.getElementById("authMsg");

  if (!email || !password) {
    msg.textContent = "Please enter your email and password.";
    return;
  }
  localStorage.setItem("wc1_user", email);
  msg.textContent = "Signed in as " + email + "! Redirecting...";
  setTimeout(function () { window.location.href = "index.html"; }, 700);
}

function handleSignup(event) {
  event.preventDefault();
  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value.trim();
  const msg = document.getElementById("authMsg");

  if (!name || !email || !password) {
    msg.textContent = "Please fill in all fields.";
    return;
  }
  localStorage.setItem("wc1_user", name);
  msg.textContent = "Account created for " + name + "! Redirecting...";
  setTimeout(function () { window.location.href = "index.html"; }, 700);
}

// ========================================
// TRACK ORDER PAGE (track.html)
// ========================================
function trackOrder(event) {
  if (event) event.preventDefault();
  const input = document.getElementById("orderInput");
  const result = document.getElementById("trackResult");
  if (!input || !result) return;

  const orderId = input.value.trim();
  const orders = getOrders();
  const order = orders.find(function (o) { return o.id === orderId; });

  if (!order) {
    result.innerHTML = `<div class="status-card"><p>Order #${orderId} not found. Try <strong>101</strong>, <strong>102</strong>, or <strong>103</strong>.</p></div>`;
    return;
  }

  const steps = ["Packed", "Picked Up", "Out for Delivery", "Delivered"];
  const currentIndex = steps.indexOf(order.status);

  let stepsHtml = "";
  for (let i = 0; i < steps.length; i++) {
    const cls = i <= currentIndex ? "step active" : "step";
    stepsHtml += `<div class="${cls}">${steps[i]}</div>`;
  }

  result.innerHTML = `
    <div class="status-card">
      <h2>Order #${order.id}</h2>
      <p>Customer: <strong>${order.customer}</strong></p>
      <p>Delivery Company: <strong>${order.company}</strong></p>
      <p>Current Status: <strong>${order.status}</strong></p>
      <p>Estimated Arrival: <strong>${order.eta}</strong></p>
      <div class="progress-steps">${stepsHtml}</div>
    </div>
  `;
}

// ========================================
// ADMIN PAGE (admin.html)
// ========================================
function renderAdminStats() {
  const wrap = document.getElementById("adminStats");
  if (!wrap) return;

  const products = getProducts();
  const orders = getOrders();
  const companies = getCompanies();
  const vehicles = getVehicles();

  const availableVeh = vehicles.filter(function (v) { return v.status === "Available"; });
  const motors = availableVeh.filter(function (v) { return v.type === "Motorcycle"; }).length;
  const cars = availableVeh.filter(function (v) { return v.type === "Car"; }).length;
  const trucks = availableVeh.filter(function (v) { return v.type === "Truck"; }).length;
  const activeOrders = orders.filter(function (o) { return o.status !== "Delivered"; }).length;
  const activeCompanies = companies.filter(function (c) { return c.status === "Available"; }).length;

  wrap.innerHTML = `
    <div class="stat-card">
      <div class="stat-label">Products</div>
      <div class="stat-number">${products.length}</div>
      <div class="stat-sub">Listed in store</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Delivery Companies</div>
      <div class="stat-number">${companies.length}</div>
      <div class="stat-sub">${activeCompanies} available now</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Available Vehicles</div>
      <div class="stat-number">${availableVeh.length}</div>
      <div class="stat-sub">${motors} motor · ${cars} car · ${trucks} truck</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Active Orders</div>
      <div class="stat-number">${activeOrders}</div>
      <div class="stat-sub">${orders.length} total orders</div>
    </div>
  `;
}

function getBadgeClass(status) {
  if (status === "Available" || status === "Delivered") return "badge badge-green";
  if (status === "Busy" || status === "On Delivery" || status === "Picked Up" || status === "Out for Delivery") return "badge badge-amber";
  return "badge badge-red";
}

function renderAdminProducts() {
  const tableBody = document.getElementById("adminProductsBody");
  if (!tableBody) return;

  const products = getProducts();
  let html = "";
  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    html += `
      <tr>
        <td><img class="thumb" src="${p.image}" alt="${p.name}"></td>
        <td><strong>${p.name}</strong></td>
        <td>${p.category}</td>
        <td>${p.weight}</td>
        <td>$${Number(p.price).toFixed(2)}</td>
        <td>${p.stock}</td>
        <td><button class="btn btn-danger" onclick="deleteProduct(${p.id})">Delete</button></td>
      </tr>
    `;
  }
  tableBody.innerHTML = html;
}

function addProduct(event) {
  event.preventDefault();
  const name = document.getElementById("newName").value.trim();
  const category = document.getElementById("newCategory").value;
  const weight = document.getElementById("newWeight").value.trim();
  const price = parseFloat(document.getElementById("newPrice").value);
  const stock = parseInt(document.getElementById("newStock").value, 10);
  const image = document.getElementById("newImage").value;

  if (!name || isNaN(price)) return;

  const products = getProducts();
  products.push({
    id: Date.now(),
    barcode: "8901" + String(1000 + products.length + 1),
    name: name,
    category: category,
    weight: weight || "500 g",
    price: price,
    stock: isNaN(stock) ? 10 : stock,
    image: image
  });

  saveProducts(products);
  renderAdminProducts();
  renderAdminStats();
  event.target.reset();
}

function deleteProduct(id) {
  let products = getProducts();
  products = products.filter(function (p) { return p.id !== id; });
  saveProducts(products);
  renderAdminProducts();
  renderAdminStats();
}

function showAdminPage(pageName, btn) {
  const pages = document.querySelectorAll(".admin-page");
  pages.forEach(function (p) { p.classList.remove("active"); });

  const target = document.getElementById("page-" + pageName);
  if (target) target.classList.add("active");

  const buttons = document.querySelectorAll(".sidebar-btn");
  buttons.forEach(function (b) { b.classList.remove("active"); });
  if (btn) btn.classList.add("active");
}

function renderAdminOrders() {
  const body = document.getElementById("adminOrdersBody");
  const dashBody = document.getElementById("dashboardOrdersBody");
  const orders = getOrders();
  const companies = getCompanies();
  const vehicles = getVehicles();
  const statuses = ["Packed", "Picked Up", "Out for Delivery", "Delivered"];

  // Fill "Create New Order" dropdowns too
  const ordCompany = document.getElementById("ordCompany");
  const ordDriver = document.getElementById("ordDriver");
  if (ordCompany) {
    ordCompany.innerHTML = companies.map(function (c) {
      return `<option value="${c.name}">${c.name}</option>`;
    }).join("");
  }
  if (ordDriver) {
    ordDriver.innerHTML = vehicles.map(function (v) {
      const label = v.driver + " (" + v.type + ")";
      return `<option value="${label}">${label}</option>`;
    }).join("");
  }

  if (dashBody) {
    dashBody.innerHTML = orders.map(function (o) {
      return `
        <tr>
          <td>#${o.id}</td>
          <td>${o.customer}</td>
          <td>${o.company}</td>
          <td>${o.driver || "Unassigned"}</td>
          <td><span class="${getBadgeClass(o.status)}">${o.status}</span></td>
        </tr>
      `;
    }).join("");
  }

  if (!body) return;

  let html = "";
  for (let i = 0; i < orders.length; i++) {
    const o = orders[i];
    const companyOpts = `<option value="Unassigned" ${o.company === "Unassigned" ? "selected" : ""}>Unassigned</option>` +
      companies.map(function (c) {
        return `<option value="${c.name}" ${o.company === c.name ? "selected" : ""}>${c.name}</option>`;
      }).join("");

    const driverOpts = vehicles.map(function (v) {
      const label = v.driver + " (" + v.type + ")";
      return `<option value="${label}" ${o.driver === label ? "selected" : ""}>${label}</option>`;
    }).join("");

    const statusOpts = statuses.map(function (s) {
      return `<option value="${s}" ${o.status === s ? "selected" : ""}>${s}</option>`;
    }).join("");

    html += `
      <tr>
        <td>#${o.id}</td>
        <td>
          <strong>${o.customer}</strong>
          ${o.items ? `<div style="font-size:12px;color:#5c665f;">${o.items} ($${Number(o.total || 0).toFixed(2)})</div>` : ""}
        </td>
        <td>
          <select onchange="updateOrderCompany('${o.id}', this.value)">
            ${companyOpts}
          </select>
        </td>
        <td>
          <select onchange="updateOrderDriver('${o.id}', this.value)">
            <option value="Unassigned">Unassigned</option>
            ${driverOpts}
          </select>
        </td>
        <td>${o.eta}</td>
        <td>
          <span class="${getBadgeClass(o.status)}">${o.status}</span>
          <select onchange="updateOrderStatus('${o.id}', this.value)" style="margin-left:6px;">
            ${statusOpts}
          </select>
        </td>
      </tr>
    `;
  }
  body.innerHTML = html;
}

function addOrder(event) {
  event.preventDefault();
  const customer = document.getElementById("ordCustomer").value.trim();
  const company = document.getElementById("ordCompany").value;
  const driver = document.getElementById("ordDriver").value;
  const eta = document.getElementById("ordEta").value.trim();
  if (!customer) return;

  const orders = getOrders();
  const nextId = String(101 + orders.length);
  orders.unshift({ id: nextId, customer: customer, company: company, driver: driver, status: "Packed", eta: eta || "Soon" });
  saveOrders(orders);
  renderAdminOrders();
  renderAdminStats();
  event.target.reset();
}

function updateOrderCompany(orderId, newCompany) {
  const orders = getOrders();
  const order = orders.find(function (o) { return o.id === orderId; });
  if (order) {
    order.company = newCompany;
    saveOrders(orders);
    renderAdminOrders();
  }
}

function updateOrderDriver(orderId, newDriver) {
  const orders = getOrders();
  const order = orders.find(function (o) { return o.id === orderId; });
  if (order) {
    order.driver = newDriver;
    saveOrders(orders);
    renderAdminOrders();
  }
}

function updateOrderStatus(orderId, newStatus) {
  const orders = getOrders();
  const order = orders.find(function (o) { return o.id === orderId; });
  if (order) {
    order.status = newStatus;
    saveOrders(orders);
    renderAdminOrders();
    renderAdminStats();
  }
}

// Delivery Companies & Vehicles (Admin)
function renderCompanies() {
  const body = document.getElementById("companiesBody");
  if (!body) return;

  const companies = getCompanies();
  let html = "";
  for (let i = 0; i < companies.length; i++) {
    const c = companies[i];
    const total = Number(c.motors) + Number(c.cars) + Number(c.trucks);
    html += `
      <tr>
        <td><strong>${c.name}</strong></td>
        <td>${c.motors}</td>
        <td>${c.cars}</td>
        <td>${c.trucks}</td>
        <td><strong>${total}</strong></td>
        <td>
          <span class="${getBadgeClass(c.status)}">${c.status}</span>
          <select onchange="updateCompanyStatus(${c.id}, this.value)" style="margin-left:6px;">
            <option value="Available" ${c.status === "Available" ? "selected" : ""}>Available</option>
            <option value="Busy" ${c.status === "Busy" ? "selected" : ""}>Busy</option>
            <option value="Offline" ${c.status === "Offline" ? "selected" : ""}>Offline</option>
          </select>
        </td>
        <td><button class="btn btn-danger" onclick="deleteCompany(${c.id})">Delete</button></td>
      </tr>
    `;
  }
  body.innerHTML = html;
}

function addCompany(event) {
  event.preventDefault();
  const name = document.getElementById("compName").value.trim();
  const motors = parseInt(document.getElementById("compMotors").value, 10) || 0;
  const cars = parseInt(document.getElementById("compCars").value, 10) || 0;
  const trucks = parseInt(document.getElementById("compTrucks").value, 10) || 0;
  if (!name) return;

  const companies = getCompanies();
  companies.push({ id: Date.now(), name: name, motors: motors, cars: cars, trucks: trucks, status: "Available" });
  saveCompanies(companies);
  renderCompanies();
  renderAdminOrders();
  renderAdminStats();
  event.target.reset();
}

function updateCompanyStatus(id, newStatus) {
  const companies = getCompanies();
  const comp = companies.find(function (c) { return c.id === id; });
  if (comp) {
    comp.status = newStatus;
    saveCompanies(companies);
    renderCompanies();
    renderAdminStats();
  }
}

function deleteCompany(id) {
  let companies = getCompanies();
  companies = companies.filter(function (c) { return c.id !== id; });
  saveCompanies(companies);
  renderCompanies();
  renderAdminStats();
}

function renderVehicles() {
  const body = document.getElementById("vehiclesBody");
  if (!body) return;

  const vehicles = getVehicles();
  const filterSel = document.getElementById("vehicleTypeFilter");
  const typeFilter = filterSel ? filterSel.value : "All";

  const filtered = vehicles.filter(function (v) {
    return typeFilter === "All" || v.type === typeFilter;
  });

  let html = "";
  for (let i = 0; i < filtered.length; i++) {
    const v = filtered[i];
    html += `
      <tr>
        <td>${v.id}</td>
        <td><strong>${v.company}</strong></td>
        <td>${v.type}</td>
        <td>${v.driver}</td>
        <td>
          <span class="${getBadgeClass(v.status)}">${v.status}</span>
          <select onchange="updateVehicleStatus('${v.id}', this.value)" style="margin-left:6px;">
            <option value="Available" ${v.status === "Available" ? "selected" : ""}>Available</option>
            <option value="On Delivery" ${v.status === "On Delivery" ? "selected" : ""}>On Delivery</option>
            <option value="Offline" ${v.status === "Offline" ? "selected" : ""}>Offline</option>
          </select>
        </td>
        <td><button class="btn btn-danger" onclick="deleteVehicle('${v.id}')">Remove</button></td>
      </tr>
    `;
  }
  body.innerHTML = html;
}

function addVehicle(event) {
  event.preventDefault();
  const company = document.getElementById("vehCompany").value.trim();
  const type = document.getElementById("vehType").value;
  const driver = document.getElementById("vehDriver").value.trim();
  if (!company || !driver) return;

  const vehicles = getVehicles();
  const nextId = "V-" + String(vehicles.length + 1).padStart(2, "0");
  vehicles.push({ id: nextId, company: company, type: type, driver: driver, status: "Available" });
  saveVehicles(vehicles);
  renderVehicles();
  renderAdminOrders();
  renderAdminStats();
  event.target.reset();
}

function updateVehicleStatus(id, newStatus) {
  const vehicles = getVehicles();
  const veh = vehicles.find(function (v) { return v.id === id; });
  if (veh) {
    veh.status = newStatus;
    saveVehicles(vehicles);
    renderVehicles();
    renderAdminStats();
  }
}

function deleteVehicle(id) {
  let vehicles = getVehicles();
  vehicles = vehicles.filter(function (v) { return v.id !== id; });
  saveVehicles(vehicles);
  renderVehicles();
  renderAdminStats();
}

// Run when page loads
document.addEventListener("DOMContentLoaded", function () {
  showProducts();
  showCart();
  renderAdminStats();
  renderAdminProducts();
  renderAdminOrders();
  renderCompanies();
  renderVehicles();
  if (typeof renderOrderHistory === "function") renderOrderHistory();
  if (typeof togglePaymentFields === "function") togglePaymentFields();

  const searchBox = document.getElementById("searchBox");
  if (searchBox) {
    searchBox.addEventListener("input", showProducts);
  }

  // If on track.html, show order 101 by default
  const trackResult = document.getElementById("trackResult");
  if (trackResult) {
    document.getElementById("orderInput").value = "101";
    trackOrder();
  }
});

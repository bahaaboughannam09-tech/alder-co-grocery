// ========================================
// Alder & Co. — Home Delivery Checkout & Order History
// ========================================

// Show/hide demo card fields when payment method changes
function togglePaymentFields() {
  const method = document.getElementById("payMethod");
  const cardBox = document.getElementById("demoCardFields");
  if (!method || !cardBox) return;
  cardBox.hidden = method.value !== "Demo Card";
}

// Helper to display/clear field validation messages
function setFieldError(id, msg) {
  const el = document.getElementById(id);
  if (el) el.textContent = msg || "";
}

// Validate delivery form fields and return clean data object (or null if invalid)
function validateDeliveryForm() {
  let valid = true;

  const fullName = (document.getElementById("delName")?.value || "").trim();
  const phone = (document.getElementById("delPhone")?.value || "").trim();
  const street = (document.getElementById("delStreet")?.value || "").trim();
  const building = (document.getElementById("delBuilding")?.value || "").trim();
  const floor = (document.getElementById("delFloor")?.value || "").trim();
  const apt = (document.getElementById("delApt")?.value || "").trim();
  const notes = (document.getElementById("delNotes")?.value || "").trim();
  const slot = document.getElementById("delSlot")?.value || "ASAP (30–45 min)";
  const payment = document.getElementById("payMethod")?.value || "Cash on Delivery";
  const cardName = (document.getElementById("cardHolder")?.value || "").trim();
  const cardLast4 = (document.getElementById("cardNumber")?.value || "").replace(/\D/g, "");

  setFieldError("errName", "");
  setFieldError("errPhone", "");
  setFieldError("errStreet", "");
  setFieldError("errBuilding", "");
  setFieldError("errCard", "");

  if (fullName.length < 2) {
    setFieldError("errName", "Please enter your full name.");
    valid = false;
  }

  if (phone.replace(/\D/g, "").length < 7) {
    setFieldError("errPhone", "Please enter a valid phone number.");
    valid = false;
  }

  if (street.length < 3) {
    setFieldError("errStreet", "Please enter your street name.");
    valid = false;
  }

  if (!building) {
    setFieldError("errBuilding", "Please enter a building name or number.");
    valid = false;
  }

  if (payment === "Demo Card" && (cardName.length < 2 || cardLast4.length < 4)) {
    setFieldError("errCard", "Enter cardholder name and at least 4 demo digits.");
    valid = false;
  }

  if (!valid) return null;

  const addressParts = [
    street,
    "Bldg " + building,
    floor ? "Floor " + floor : "",
    apt ? "Apt " + apt : ""
  ].filter(Boolean);

  return {
    fullName: fullName,
    phone: phone,
    address: addressParts.join(", "),
    notes: notes,
    slot: slot,
    payment: payment === "Demo Card" ? "Demo Card (•••• " + cardLast4.slice(-4) + ")" : "Cash on Delivery"
  };
}

// Handle final order submission
function submitDeliveryOrder(event) {
  event.preventDefault();
  const msg = document.getElementById("checkoutMsg");
  const cart = getCart();

  if (cart.length === 0) {
    if (msg) msg.textContent = "Your cart is empty. Please add at least one item before placing an order.";
    return;
  }

  const formData = validateDeliveryForm();
  if (!formData) {
    if (msg) msg.textContent = "Please fix the highlighted fields above.";
    return;
  }

  const summary = getCartSummary();
  const orders = getOrders();
  const nextId = String(101 + orders.length);
  const now = new Date();
  const placedAt = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

  const newOrder = {
    id: nextId,
    customer: formData.fullName,
    phone: formData.phone,
    address: formData.address,
    notes: formData.notes,
    slot: formData.slot,
    payment: formData.payment,
    lineItems: cart.map(function (c) { return { name: c.name, qty: c.qty, price: c.price }; }),
    items: cart.map(function (c) { return c.name + " x" + c.qty; }).join(", "),
    subtotal: summary.subtotal,
    discount: summary.discount,
    promoCode: summary.promoCode,
    deliveryFee: summary.deliveryFee,
    total: summary.total,
    company: "Alder Cold Van",
    driver: "Unassigned",
    status: "Packed",
    eta: formData.slot === "ASAP (30–45 min)" ? "30–45 mins" : formData.slot,
    placedAt: placedAt
  };

  orders.unshift(newOrder);
  saveOrders(orders);

  // Clear cart and promo after successful checkout
  saveCart([]);
  if (typeof saveAppliedPromo === "function") saveAppliedPromo("");
  const promoInput = document.getElementById("promoInput");
  if (promoInput) promoInput.value = "";
  if (typeof setPromoFeedback === "function") setPromoFeedback("", "");

  showCart();
  showOrderConfirmation(newOrder);
  renderOrderHistory();
  if (msg) msg.textContent = "";
}

// Render the order confirmation / delivery summary view
function showOrderConfirmation(order) {
  const formWrap = document.getElementById("checkoutFormWrap");
  const confirmBox = document.getElementById("orderConfirmation");
  if (!confirmBox) return;

  if (formWrap) formWrap.hidden = true;
  confirmBox.hidden = false;

  const itemsHtml = (order.lineItems || []).map(function (item) {
    return `
      <div class="confirm-row">
        <span>${item.name} × ${item.qty}</span>
        <strong>$${(item.price * item.qty).toFixed(2)}</strong>
      </div>
    `;
  }).join("");

  confirmBox.innerHTML = `
    <div class="confirm-header">
      <span class="badge badge-green">Order Confirmed</span>
      <h3>Order #${order.id}</h3>
      <p>Thank you, <strong>${order.customer}</strong>. Your order has been saved and queued for home delivery.</p>
    </div>

    <div class="confirm-grid">
      <div>
        <div class="confirm-label">Delivery Address</div>
        <p>${order.address}</p>
        <p class="muted-small">Phone: ${order.phone}</p>
        ${order.notes ? `<p class="muted-small">Notes: ${order.notes}</p>` : ""}
      </div>
      <div>
        <div class="confirm-label">Delivery Status &amp; Payment</div>
        <p><strong>${order.status}</strong> · ETA: ${order.eta}</p>
        <p class="muted-small">Window: ${order.slot}</p>
        <p class="muted-small">Payment: ${order.payment}</p>
      </div>
    </div>

    <div class="confirm-items">
      <div class="confirm-label">Order Summary</div>
      ${itemsHtml}
      <div class="confirm-row"><span>Subtotal</span><span>$${Number(order.subtotal || 0).toFixed(2)}</span></div>
      ${order.discount > 0 ? `<div class="confirm-row discount-text"><span>Discount (${order.promoCode})</span><span>-$${Number(order.discount).toFixed(2)}</span></div>` : ""}
      <div class="confirm-row"><span>Delivery Fee</span><span>${order.deliveryFee === 0 ? "FREE" : "$" + Number(order.deliveryFee).toFixed(2)}</span></div>
      <div class="confirm-row confirm-total"><span>Total Paid / Due</span><span>$${Number(order.total || 0).toFixed(2)}</span></div>
    </div>

    <div class="confirm-actions">
      <button type="button" class="btn" onclick="startNewOrder()">Start New Order</button>
      <a href="#orderHistorySection" class="btn btn-outline">View Order History</a>
      <a href="track.html" class="btn btn-outline">Track Order</a>
    </div>
  `;

  confirmBox.scrollIntoView({ behavior: "smooth", block: "start" });
}

function startNewOrder() {
  const formWrap = document.getElementById("checkoutFormWrap");
  const confirmBox = document.getElementById("orderConfirmation");
  const form = document.getElementById("deliveryForm");
  if (form) form.reset();
  togglePaymentFields();
  if (confirmBox) confirmBox.hidden = true;
  if (formWrap) formWrap.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Render persisted recent order history on the shop page
function renderOrderHistory() {
  const body = document.getElementById("orderHistoryList");
  if (!body) return;

  const orders = getOrders();
  if (orders.length === 0) {
    body.innerHTML = "<p>No orders placed yet.</p>";
    return;
  }

  let html = "";
  for (let i = 0; i < orders.length; i++) {
    const o = orders[i];
    html += `
      <div class="history-card">
        <div class="history-top">
          <strong>Order #${o.id} — ${o.customer}</strong>
          <span class="${getBadgeClass(o.status)}">${o.status}</span>
        </div>
        <div class="muted-small">${o.items || "Grocery basket"}</div>
        <div class="history-meta">
          <span>${o.address ? o.address : (o.company || "Home Delivery")}</span>
          <span>ETA: ${o.eta || "Pending"}</span>
          <strong>$${Number(o.total || 0).toFixed(2)}</strong>
        </div>
      </div>
    `;
  }
  body.innerHTML = html;
}

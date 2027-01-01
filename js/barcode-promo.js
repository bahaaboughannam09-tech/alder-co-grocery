// ========================================
// Alder & Co. — Barcode Scanner & Promo Codes
// Uses browser BarcodeDetector API with manual fallback
// ========================================

// Promo code rules (easily editable for testing/demos)
const PROMO_CODES = {
  SAVE10: { type: "percent", value: 10, label: "10% off subtotal" },
  FRESH15: { type: "percent", value: 15, label: "15% off subtotal" },
  FREEDELIVERY: { type: "free_delivery", value: 0, label: "Free home delivery" }
};

// Optional barcode -> promo code mapping for demo scans
const BARCODE_PROMO_MAP = {
  "PROMO-SAVE10": "SAVE10",
  "PROMO-FRESH15": "FRESH15",
  "PROMO-FREE": "FREEDELIVERY"
};

let scannerStream = null;
let scannerTimer = null;

// -------- Promo Code Storage Helpers --------
function getAppliedPromo() {
  return localStorage.getItem("wc1_promo") || "";
}

function saveAppliedPromo(code) {
  if (code) {
    localStorage.setItem("wc1_promo", code);
  } else {
    localStorage.removeItem("wc1_promo");
  }
}

// Compute discount amount & whether delivery fee is waived
function calculatePromo(subtotal, baseDeliveryFee) {
  const code = getAppliedPromo();
  const rule = PROMO_CODES[code];
  if (!rule || subtotal <= 0) {
    return { code: "", discount: 0, deliveryFee: subtotal <= 0 ? 0 : baseDeliveryFee, label: "" };
  }

  if (rule.type === "percent") {
    const discount = subtotal * (rule.value / 100);
    return { code: code, discount: discount, deliveryFee: baseDeliveryFee, label: rule.label };
  }

  if (rule.type === "free_delivery") {
    return { code: code, discount: 0, deliveryFee: 0, label: rule.label };
  }

  return { code: "", discount: 0, deliveryFee: baseDeliveryFee, label: "" };
}

// Show clear promo feedback text with status color
function setPromoFeedback(message, type) {
  const el = document.getElementById("promoFeedback");
  if (!el) return;
  el.textContent = message;
  el.className = "promo-feedback";
  if (type) el.classList.add("is-" + type);
}

// Apply a promo code from input box or scanned barcode
function applyPromoCode(rawCode) {
  const code = String(rawCode || "").trim().toUpperCase();
  if (!code) {
    setPromoFeedback("Please enter a promo code.", "error");
    return false;
  }

  const rule = PROMO_CODES[code];
  if (!rule) {
    setPromoFeedback("Invalid promo code. Try SAVE10, FRESH15, or FREEDELIVERY.", "error");
    return false;
  }

  if (getAppliedPromo() === code) {
    setPromoFeedback("Code " + code + " is already applied.", "warn");
    return false;
  }

  saveAppliedPromo(code);
  const input = document.getElementById("promoInput");
  if (input) input.value = code;
  setPromoFeedback("Applied " + code + " (" + rule.label + ")!", "success");
  showCart();
  return true;
}

function handlePromoSubmit(event) {
  event.preventDefault();
  const input = document.getElementById("promoInput");
  applyPromoCode(input ? input.value : "");
}

function removePromoCode() {
  saveAppliedPromo("");
  const input = document.getElementById("promoInput");
  if (input) input.value = "";
  setPromoFeedback("Promo code removed.", "");
  showCart();
}

// -------- Handle a Scanned or Manually Entered Barcode --------
function processBarcodeValue(rawValue, sourceLabel) {
  const value = String(rawValue || "").trim().toUpperCase();
  const statusEl = document.getElementById("scannerStatus");
  if (!value) {
    if (statusEl) statusEl.textContent = "Please enter a barcode or promo code.";
    return;
  }

  // 1. Check if barcode maps to a promo code (or matches a promo code directly)
  const mappedPromo = BARCODE_PROMO_MAP[value] || (PROMO_CODES[value] ? value : null);
  if (mappedPromo) {
    applyPromoCode(mappedPromo);
    if (statusEl) {
      statusEl.textContent = (sourceLabel || "Matched") + ": promo code " + mappedPromo + " applied!";
    }
    closeBarcodeModal();
    return;
  }

  // 2. Check if barcode matches a product
  const products = getProducts();
  const product = products.find(function (p) {
    return String(p.barcode || "").toUpperCase() === value;
  });

  if (product) {
    addToCart(product.id);
    if (statusEl) {
      statusEl.textContent = "Added " + product.name + " to your cart!";
    }
    setPromoFeedback("Scanned barcode " + value + " — added " + product.name + " to cart.", "success");
    closeBarcodeModal();
    return;
  }

  // 3. Unknown barcode
  if (statusEl) {
    statusEl.textContent = "No product or promo found for \"" + value + "\". Try a demo barcode below.";
  }
}

function handleManualBarcode(event) {
  event.preventDefault();
  const input = document.getElementById("manualBarcodeInput");
  processBarcodeValue(input ? input.value : "", "Entered");
  if (input) input.value = "";
}

// -------- Camera & BarcodeDetector API Modal --------
function openBarcodeModal() {
  const modal = document.getElementById("barcodeModal");
  if (!modal) return;
  modal.hidden = false;
  startBarcodeCamera();
}

function closeBarcodeModal() {
  stopBarcodeCamera();
  const modal = document.getElementById("barcodeModal");
  if (modal) modal.hidden = true;
}

async function startBarcodeCamera() {
  const video = document.getElementById("barcodeVideo");
  const statusEl = document.getElementById("scannerStatus");
  const cameraWrap = document.getElementById("cameraPreviewWrap");
  if (!statusEl) return;

  // Check browser support cleanly
  if (!("BarcodeDetector" in window)) {
    if (cameraWrap) cameraWrap.style.display = "none";
    statusEl.textContent = "Camera BarcodeDetector is not supported in this browser. Use manual entry or the demo barcodes below.";
    return;
  }

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    if (cameraWrap) cameraWrap.style.display = "none";
    statusEl.textContent = "Camera access is unavailable. Use manual entry or the demo barcodes below.";
    return;
  }

  try {
    if (cameraWrap) cameraWrap.style.display = "block";
    statusEl.textContent = "Requesting camera access...";
    scannerStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "environment" }
    });
    if (video) {
      video.srcObject = scannerStream;
      await video.play();
    }

    const detector = new BarcodeDetector({
      formats: ["ean_13", "ean_8", "code_128", "upc_a", "qr_code"]
    });
    statusEl.textContent = "Point your camera at a product barcode or promo QR code.";

    scannerTimer = setInterval(async function () {
      if (!video || video.readyState < 2) return;
      try {
        const codes = await detector.detect(video);
        if (codes && codes.length > 0) {
          processBarcodeValue(codes[0].rawValue, "Scanned");
        }
      } catch (err) {
        // Ignore single-frame detection errors
      }
    }, 500);
  } catch (err) {
    if (cameraWrap) cameraWrap.style.display = "none";
    statusEl.textContent = "Camera permission denied or no camera found. Use manual entry or click a demo barcode below.";
  }
}

function stopBarcodeCamera() {
  if (scannerTimer) {
    clearInterval(scannerTimer);
    scannerTimer = null;
  }
  if (scannerStream) {
    scannerStream.getTracks().forEach(function (track) { track.stop(); });
    scannerStream = null;
  }
  const video = document.getElementById("barcodeVideo");
  if (video) video.srcObject = null;
}

// Close modal on Escape key
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeBarcodeModal();
  }
});

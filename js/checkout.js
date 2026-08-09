/* Checkout: shipping form, demo payment selection, order placement.
   NOTE: This is a demo storefront — no real payment gateway is wired up.
   Card fields (if shown) are validated for format only and are never
   stored, logged, or transmitted anywhere. */

(function () {
  const params = new URLSearchParams(window.location.search);
  const buynowId = params.get("buynow");
  const isBuyNow = Boolean(buynowId && getProductById(buynowId));

  function getOrderItems() {
    if (isBuyNow) {
      return [{ id: buynowId, size: params.get("size") || getProductById(buynowId).sizes[0], qty: Number(params.get("qty")) || 1 }];
    }
    return getCart();
  }

  const items = getOrderItems();
  const root = document.getElementById("checkout-root");

  if (items.length === 0) {
    root.innerHTML = `
      <div class="empty-state">
        <h2>Your cart is empty</h2>
        <p>Add a few products before checking out.</p>
        <a href="shop.html" class="btn btn-primary">Start Shopping</a>
      </div>`;
    return;
  }

  const FREE_SHIP_THRESHOLD = 40;
  const SHIP_COST = 5.99;

  function subtotal() {
    return items.reduce((sum, i) => {
      const p = getProductById(i.id);
      return p ? sum + p.price * i.qty : sum;
    }, 0);
  }

  function shippingCost() {
    return subtotal() >= FREE_SHIP_THRESHOLD ? 0 : SHIP_COST;
  }

  function total() {
    return subtotal() + shippingCost();
  }

  root.innerHTML = `
    <div class="breadcrumb" style="padding-left:0;"><a href="index.html">Home</a> / <a href="cart.html">Cart</a> / <span>Checkout</span></div>
    <h1 style="font-size:28px;margin:14px 0 4px;">Checkout</h1>
    <div class="checkout-steps"><span class="active">1. Shipping</span> · <span class="active">2. Payment</span> · <span>3. Confirmation</span></div>

    <div class="checkout-layout">
      <div>
        <form id="checkout-form" novalidate>
          <div class="form-section">
            <h3>Contact & Shipping</h3>
            <div class="form-grid">
              <div class="field full">
                <label for="fullName">Full name</label>
                <input id="fullName" name="fullName" required autocomplete="name" />
                <div class="error-msg">Please enter your full name.</div>
              </div>
              <div class="field full">
                <label for="email">Email</label>
                <input id="email" type="email" name="email" required autocomplete="email" />
                <div class="error-msg">Please enter a valid email address.</div>
              </div>
              <div class="field full">
                <label for="phone">Phone</label>
                <input id="phone" type="tel" name="phone" required autocomplete="tel" />
                <div class="error-msg">Please enter a valid phone number.</div>
              </div>
              <div class="field full">
                <label for="address1">Address</label>
                <input id="address1" name="address1" required autocomplete="address-line1" />
                <div class="error-msg">Please enter your address.</div>
              </div>
              <div class="field full">
                <label for="address2">Apt, suite, etc. (optional)</label>
                <input id="address2" name="address2" autocomplete="address-line2" />
              </div>
              <div class="field">
                <label for="city">City</label>
                <input id="city" name="city" required autocomplete="address-level2" />
                <div class="error-msg">Required.</div>
              </div>
              <div class="field">
                <label for="state">State / Province</label>
                <input id="state" name="state" required autocomplete="address-level1" />
                <div class="error-msg">Required.</div>
              </div>
              <div class="field">
                <label for="zip">ZIP / Postal code</label>
                <input id="zip" name="zip" required autocomplete="postal-code" />
                <div class="error-msg">Required.</div>
              </div>
              <div class="field">
                <label for="country">Country</label>
                <select id="country" name="country" required autocomplete="country-name">
                  <option value="">Select…</option>
                  <option>United States</option>
                  <option>Canada</option>
                  <option>United Kingdom</option>
                  <option>Australia</option>
                  <option>Pakistan</option>
                  <option>India</option>
                  <option>Other</option>
                </select>
                <div class="error-msg">Please select a country.</div>
              </div>
            </div>
          </div>

          <div class="form-section">
            <h3>Payment</h3>
            <p style="font-size:13px;background:var(--sage-light);color:var(--sage-dark);padding:10px 12px;border-radius:8px;margin-top:-4px;">
              Demo checkout — no real payment is processed. Please don't enter real card details.
            </p>
            <div class="pay-options" id="pay-options">
              <label class="pay-option selected">
                <input type="radio" name="payment" value="cod" checked /> Cash on Delivery
              </label>
              <label class="pay-option">
                <input type="radio" name="payment" value="card" /> Credit / Debit Card (demo)
              </label>
              <label class="pay-option">
                <input type="radio" name="payment" value="paypal" /> PayPal (demo)
              </label>
            </div>

            <div class="form-grid" id="card-fields" style="margin-top:16px;display:none;">
              <div class="field full">
                <label for="cardName">Name on card</label>
                <input id="cardName" name="cardName" autocomplete="cc-name" />
                <div class="error-msg">Required.</div>
              </div>
              <div class="field full">
                <label for="cardNumber">Card number</label>
                <input id="cardNumber" name="cardNumber" inputmode="numeric" maxlength="19" placeholder="•••• •••• •••• ••••" autocomplete="cc-number" />
                <div class="error-msg">Enter a 16-digit card number.</div>
              </div>
              <div class="field">
                <label for="cardExpiry">Expiry (MM/YY)</label>
                <input id="cardExpiry" name="cardExpiry" placeholder="MM/YY" maxlength="5" autocomplete="cc-exp" />
                <div class="error-msg">Enter a valid expiry date.</div>
              </div>
              <div class="field">
                <label for="cardCvc">CVC</label>
                <input id="cardCvc" name="cardCvc" inputmode="numeric" maxlength="4" placeholder="•••" autocomplete="cc-csc" />
                <div class="error-msg">Enter a valid CVC.</div>
              </div>
            </div>
          </div>

          <label style="display:flex;gap:10px;align-items:flex-start;font-size:13px;color:var(--ink-soft);margin-bottom:20px;">
            <input type="checkbox" id="agreeTerms" required style="margin-top:3px;accent-color:var(--sage-dark);" />
            I agree to the Terms of Service and Privacy Policy.
            <span class="error-msg" style="display:none;" id="terms-error">Please accept the terms to continue.</span>
          </label>

          <button type="submit" class="btn btn-primary btn-block" id="place-order-btn">Place Order — <span id="place-order-total"></span></button>
        </form>
      </div>

      <aside class="summary-card">
        <h3>Order Summary</h3>
        <div id="order-lines"></div>
        <div class="summary-row" style="margin-top:14px;"><span>Subtotal</span><span id="co-subtotal"></span></div>
        <div class="summary-row"><span>Shipping</span><span id="co-shipping"></span></div>
        <div class="summary-row total"><span>Total</span><span id="co-total"></span></div>
      </aside>
    </div>
  `;

  function renderSummary() {
    const lines = items
      .map((i) => {
        const p = getProductById(i.id);
        if (!p) return "";
        return `
        <div class="order-line">
          <div class="thumb-mini" style="background:${p.color}33;color:${p.color}">${ICONS[p.icon] || ICONS.jar}</div>
          <div class="grow">
            <strong>${p.name}</strong>
            <span>${i.size} · Qty ${i.qty}</span>
          </div>
          <span>${money(p.price * i.qty)}</span>
        </div>`;
      })
      .join("");
    document.getElementById("order-lines").innerHTML = lines;
    document.getElementById("co-subtotal").textContent = money(subtotal());
    document.getElementById("co-shipping").textContent = shippingCost() === 0 ? "Free" : money(shippingCost());
    document.getElementById("co-total").textContent = money(total());
    document.getElementById("place-order-total").textContent = money(total());
  }
  renderSummary();

  // Payment method toggle
  const payOptions = document.querySelectorAll("#pay-options .pay-option");
  const cardFields = document.getElementById("card-fields");
  payOptions.forEach((label) => {
    const input = label.querySelector("input");
    input.addEventListener("change", () => {
      payOptions.forEach((l) => l.classList.toggle("selected", l === label));
      cardFields.style.display = input.value === "card" ? "grid" : "none";
      document.querySelectorAll("#card-fields input").forEach((el) => (el.required = input.value === "card"));
    });
  });

  // Card number/expiry formatting
  const cardNumberEl = document.getElementById("cardNumber");
  cardNumberEl.addEventListener("input", () => {
    cardNumberEl.value = cardNumberEl.value
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(.{4})/g, "$1 ")
      .trim();
  });
  const cardExpiryEl = document.getElementById("cardExpiry");
  cardExpiryEl.addEventListener("input", () => {
    let v = cardExpiryEl.value.replace(/\D/g, "").slice(0, 4);
    if (v.length > 2) v = v.slice(0, 2) + "/" + v.slice(2);
    cardExpiryEl.value = v;
  });

  // Validation + submit
  const form = document.getElementById("checkout-form");

  function validateField(field) {
    const wrapper = field.closest(".field");
    if (!wrapper) return true;
    field.setAttribute("data-touched", "true");
    let valid = field.checkValidity();
    if (field.id === "cardNumber" && field.required) {
      valid = field.value.replace(/\s/g, "").length === 16;
    }
    if (field.id === "cardExpiry" && field.required) {
      valid = /^\d{2}\/\d{2}$/.test(field.value);
    }
    if (field.id === "cardCvc" && field.required) {
      valid = /^\d{3,4}$/.test(field.value);
    }
    wrapper.classList.toggle("invalid", !valid);
    return valid;
  }

  form.querySelectorAll("input, select").forEach((field) => {
    field.addEventListener("blur", () => validateField(field));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let allValid = true;
    form.querySelectorAll("input:not([type=checkbox]):not([type=radio]), select").forEach((field) => {
      if (field.offsetParent === null && field !== document.activeElement) {
        if (cardFields.style.display === "none" && field.closest("#card-fields")) return;
      }
      if (!validateField(field)) allValid = false;
    });

    const terms = document.getElementById("agreeTerms");
    const termsError = document.getElementById("terms-error");
    if (!terms.checked) {
      termsError.style.display = "inline";
      allValid = false;
    } else {
      termsError.style.display = "none";
    }

    if (!allValid) {
      form.querySelector(".invalid input, .invalid select, input:invalid")?.focus();
      return;
    }

    const orderNumber = "SAHAK-" + Math.floor(100000 + Math.random() * 900000);
    const order = {
      orderNumber,
      date: new Date().toISOString(),
      items: items.map((i) => {
        const p = getProductById(i.id);
        return { id: i.id, name: p.name, size: i.size, qty: i.qty, price: p.price };
      }),
      subtotal: subtotal(),
      shipping: shippingCost(),
      total: total(),
      customerName: document.getElementById("fullName").value,
      email: document.getElementById("email").value,
      paymentMethod: form.querySelector('input[name="payment"]:checked').value,
    };

    localStorage.setItem("sahak_last_order", JSON.stringify(order));

    if (!isBuyNow) clearCart();

    window.location.href = "confirmation.html";
  });
})();

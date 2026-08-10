/* Cart page: render items, adjust quantities, promo code, totals. */

(function () {
  const FREE_SHIP_THRESHOLD = 40;
  const SHIP_COST = 5.99;
  let promoApplied = false;

  function render() {
    const cart = getCart();
    const layout = document.getElementById("cart-layout");
    const empty = document.getElementById("cart-empty");

    if (cart.length === 0) {
      layout.hidden = true;
      empty.hidden = false;
      return;
    }
    layout.hidden = false;
    empty.hidden = true;

    const itemsHTML = cart
      .map((item) => {
        const p = getProductById(item.id);
        if (!p) return "";
        return `
        <div class="cart-item" data-id="${p.id}" data-size="${item.size}">
          <div class="cart-item-thumb" style="background:${p.color}33;color:${p.color}">${ICONS[p.icon] || ICONS.jar}</div>
          <div>
            <h4><a href="product.html?id=${p.id}">${p.name}</a></h4>
            <div class="muted">Size: ${item.size}</div>
            <div class="muted">${money(p.price)} each</div>
            <button class="cart-item-remove" data-remove>Remove</button>
          </div>
          <div class="cart-item-qty">
            <div class="qty-stepper">
              <button type="button" data-minus aria-label="Decrease quantity">−</button>
              <input type="text" value="${item.qty}" readonly aria-label="Quantity" />
              <button type="button" data-plus aria-label="Increase quantity">+</button>
            </div>
          </div>
          <div class="cart-item-total" style="font-weight:700;">${money(p.price * item.qty)}</div>
        </div>`;
      })
      .join("");

    document.getElementById("cart-items").innerHTML = itemsHTML;
    updateSummary();

    document.querySelectorAll("[data-plus]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const row = btn.closest(".cart-item");
        const item = cart.find((i) => i.id === row.dataset.id && i.size === row.dataset.size);
        updateCartItem(row.dataset.id, row.dataset.size, item.qty + 1);
        render();
      })
    );
    document.querySelectorAll("[data-minus]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const row = btn.closest(".cart-item");
        const item = cart.find((i) => i.id === row.dataset.id && i.size === row.dataset.size);
        updateCartItem(row.dataset.id, row.dataset.size, item.qty - 1);
        render();
      })
    );
    document.querySelectorAll("[data-remove]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const row = btn.closest(".cart-item");
        removeFromCart(row.dataset.id, row.dataset.size);
        render();
      })
    );
  }

  function updateSummary() {
    const subtotal = cartSubtotal();
    const shipping = subtotal === 0 || subtotal >= FREE_SHIP_THRESHOLD ? 0 : SHIP_COST;
    const discount = promoApplied ? subtotal * 0.1 : 0;
    const total = subtotal + shipping - discount;

    document.getElementById("sum-subtotal").textContent = money(subtotal);
    document.getElementById("sum-shipping").textContent = shipping === 0 ? "Free" : money(shipping);
    document.getElementById("sum-total").textContent = money(total);
  }

  document.getElementById("apply-promo").addEventListener("click", () => {
    const code = document.getElementById("promo").value.trim().toUpperCase();
    const msg = document.getElementById("promo-msg");
    if (code === "SAHAK10") {
      promoApplied = true;
      msg.textContent = "Promo code applied! 10% off.";
      msg.style.display = "block";
    } else {
      promoApplied = false;
      msg.textContent = "Invalid promo code.";
      msg.style.color = "var(--danger)";
      msg.style.display = "block";
    }
    updateSummary();
  });

  render();
})();

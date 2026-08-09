/* Product detail page rendering + add-to-cart interactions. */

(function () {
  const params = new URLSearchParams(window.location.search);
  const product = getProductById(params.get("id"));
  const root = document.getElementById("pdp-root");
  const tabsRoot = document.getElementById("tabs-root");

  if (!product) {
    root.innerHTML = `
      <div class="empty-state">
        <h2>Product not found</h2>
        <p>We couldn't find that product.</p>
        <a href="shop.html" class="btn btn-primary">Back to Shop</a>
      </div>`;
    document.title = "Product not found — SAHAK";
    return;
  }

  document.title = `${product.name} — SAHAK`;
  document.getElementById("page-title").textContent = `${product.name} — SAHAK`;
  document.getElementById("crumb-name").textContent = product.name;

  let selectedSize = product.sizes[0];
  let qty = 1;

  function renderPdp() {
    root.innerHTML = `
      <div class="pdp">
        <div class="pdp-gallery" style="background:${product.color}22;color:${product.color}">
          ${product.badge ? `<span class="pdp-badge">${product.badge}</span>` : ""}
          ${ICONS[product.icon] || ICONS.jar}
        </div>
        <div class="pdp-info">
          <span class="product-cat">${product.category}</span>
          <h1>${product.name}</h1>
          <div class="stars" style="margin-bottom:10px;">${renderStars(product.rating)} <span>${product.rating} (${product.reviews} reviews)</span></div>
          <div class="pdp-price">
            <span>${money(product.price)}</span>
            ${product.oldPrice ? `<span class="price-old">${money(product.oldPrice)}</span>` : ""}
          </div>
          <p class="pdp-short">${product.short}</p>

          <div class="option-group">
            <label class="opt-label">Size</label>
            <div class="size-pills" id="size-pills">
              ${product.sizes
                .map((s) => `<button type="button" class="size-pill${s === selectedSize ? " selected" : ""}" data-size="${s}">${s}</button>`)
                .join("")}
            </div>
          </div>

          <div class="option-group">
            <label class="opt-label">Quantity</label>
            <div class="qty-stepper">
              <button type="button" id="qty-minus" aria-label="Decrease quantity">−</button>
              <input type="text" id="qty-input" value="${qty}" readonly aria-label="Quantity" />
              <button type="button" id="qty-plus" aria-label="Increase quantity">+</button>
            </div>
          </div>

          <div class="pdp-actions">
            <button class="btn btn-primary" id="add-to-cart-btn">Add to Cart — ${money(product.price)}</button>
            <a href="checkout.html?buynow=${product.id}&size=${encodeURIComponent(selectedSize)}&qty=${qty}" class="btn btn-outline" id="buy-now-link">Buy Now</a>
          </div>

          <div class="pdp-meta">
            <span>✓ In stock, ships in 1-2 business days</span>
            <span>✓ Free shipping on orders over $40</span>
            <span>✓ 30-day money-back guarantee</span>
          </div>
        </div>
      </div>`;

    root.querySelectorAll("[data-size]").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedSize = btn.getAttribute("data-size");
        root.querySelectorAll("[data-size]").forEach((b) => b.classList.toggle("selected", b === btn));
        updateBuyNowLink();
      });
    });

    document.getElementById("qty-minus").addEventListener("click", () => {
      qty = Math.max(1, qty - 1);
      document.getElementById("qty-input").value = qty;
      updateBuyNowLink();
    });
    document.getElementById("qty-plus").addEventListener("click", () => {
      qty = Math.min(20, qty + 1);
      document.getElementById("qty-input").value = qty;
      updateBuyNowLink();
    });
    document.getElementById("add-to-cart-btn").addEventListener("click", () => {
      addToCart(product.id, selectedSize, qty);
      showToast(`${product.name} (${selectedSize}) × ${qty} added to cart`);
    });

    function updateBuyNowLink() {
      document.getElementById("buy-now-link").href = `checkout.html?buynow=${product.id}&size=${encodeURIComponent(selectedSize)}&qty=${qty}`;
    }
  }

  function renderTabs() {
    tabsRoot.innerHTML = `
      <div class="tab-buttons" role="tablist">
        <button class="active" data-tab="desc" role="tab" aria-selected="true">Description</button>
        <button data-tab="ingredients" role="tab" aria-selected="false">Ingredients</button>
        <button data-tab="use" role="tab" aria-selected="false">How to Use</button>
      </div>
      <div class="tab-panel active" data-panel="desc"><p>${product.description}</p></div>
      <div class="tab-panel" data-panel="ingredients"><p>${product.ingredients}</p></div>
      <div class="tab-panel" data-panel="use"><p>${product.howToUse}</p></div>
    `;
    tabsRoot.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        tabsRoot.querySelectorAll("[data-tab]").forEach((b) => {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-selected", String(b === btn));
        });
        tabsRoot.querySelectorAll("[data-panel]").forEach((p) => {
          p.classList.toggle("active", p.getAttribute("data-panel") === btn.getAttribute("data-tab"));
        });
      });
    });
  }

  function renderRelated() {
    const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
    const fallback = related.length ? related : PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);
    document.getElementById("related-grid").innerHTML = fallback.map(productCardHTML).join("");
  }

  renderPdp();
  renderTabs();
  renderRelated();
})();

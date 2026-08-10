/* Shared UI helpers: icons, product card rendering, nav, search, newsletter. */

const ICONS = {
  bottle:
    '<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="22" y="6" width="20" height="10" rx="2" fill="currentColor" opacity=".55"/><path d="M20 18h24l4 8v30a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V26l4-8Z" fill="currentColor"/><rect x="18" y="30" width="28" height="4" fill="#fff" opacity=".5"/></svg>',
  jar:
    '<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="10" width="36" height="8" rx="3" fill="currentColor" opacity=".55"/><rect x="12" y="20" width="40" height="34" rx="8" fill="currentColor"/><rect x="16" y="30" width="32" height="4" fill="#fff" opacity=".5"/></svg>',
  drop:
    '<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M32 6C24 20 14 30 14 42a18 18 0 0 0 36 0C50 30 40 20 32 6Z" fill="currentColor"/><ellipse cx="26" cy="40" rx="4" ry="6" fill="#fff" opacity=".45"/></svg>',
  sun:
    '<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="14" fill="currentColor"/><g stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M32 6v8M32 50v8M6 32h8M50 32h8M13 13l6 6M45 45l6 6M51 13l-6 6M19 45l-6 6"/></g></svg>',
  moon:
    '<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M42 8a24 24 0 1 0 14 40 20 20 0 0 1-14-40Z" fill="currentColor"/></svg>',
  gift:
    '<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="24" width="44" height="34" rx="3" fill="currentColor"/><rect x="10" y="16" width="44" height="10" rx="2" fill="currentColor" opacity=".6"/><rect x="29" y="16" width="6" height="42" fill="#fff" opacity=".5"/><path d="M32 16c-6 0-10-4-10-8s4-6 8-4 6 8 2 12ZM32 16c6 0 10-4 10-8s-4-6-8-4-6 8-2 12Z" fill="currentColor" opacity=".6"/></svg>',
  leaf:
    '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 4C10 4 4 10 4 20c10 0 16-6 16-16Z" fill="currentColor"/></svg>',
  shield:
    '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2 4 5v6c0 5 3.4 9 8 11 4.6-2 8-6 8-11V5l-8-3Z" fill="currentColor"/></svg>',
  truck:
    '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 6h13v10H2zM15 10h4l3 3v3h-7z" fill="currentColor"/><circle cx="6.5" cy="18.5" r="2" fill="currentColor"/><circle cx="17.5" cy="18.5" r="2" fill="currentColor"/></svg>',
  heart:
    '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 21s-7.5-4.6-10-9.3C.4 8 2.3 4 6.3 4c2 0 3.7 1.1 4.7 2.7C12 5.1 13.7 4 15.7 4c4 0 5.9 4 4.3 7.7C19.5 16.4 12 21 12 21Z" fill="currentColor"/></svg>',
};

function iconSvg(name, extraStyle = "") {
  return `<span style="color:inherit;${extraStyle}">${ICONS[name] || ICONS.jar}</span>`;
}

function renderStars(rating) {
  const full = Math.round(rating);
  return `<span class="star-row" aria-hidden="true">${"★".repeat(full)}${"☆".repeat(5 - full)}</span>`;
}

function money(n) {
  return `$${n.toFixed(2)}`;
}

function productCardHTML(p) {
  const badgeClass = p.badge === "Sale" ? "product-badge sale" : "product-badge";
  return `
  <article class="product-card">
    ${p.badge ? `<span class="${badgeClass}">${p.badge}</span>` : ""}
    <a href="product.html?id=${p.id}" aria-label="${p.name}">
      <div class="product-thumb" style="background:${tint(p.color)};color:${p.color}">
        ${ICONS[p.icon] || ICONS.jar}
      </div>
    </a>
    <div class="product-info">
      <span class="product-cat">${p.category}</span>
      <h3 class="product-name"><a href="product.html?id=${p.id}">${p.name}</a></h3>
      <div class="stars">${renderStars(p.rating)} <span>(${p.reviews})</span></div>
      <div class="price-row">
        <span class="price">${money(p.price)}</span>
        ${p.oldPrice ? `<span class="price-old">${money(p.oldPrice)}</span>` : ""}
      </div>
    </div>
    <button class="quick-add" title="Add to cart" aria-label="Add ${p.name} to cart" data-quick-add="${p.id}">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 6h15l-1.5 9h-12L5 3H2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="20" r="1.5" fill="currentColor"/><circle cx="18" cy="20" r="1.5" fill="currentColor"/></svg>
    </button>
  </article>`;
}

function tint(hex) {
  return hex + "33";
}

function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");
  const scrim = document.querySelector(".nav-scrim");
  if (!toggle || !nav) return;
  const close = () => {
    nav.classList.remove("open");
    scrim && scrim.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  };
  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    scrim && scrim.classList.toggle("open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
  scrim && scrim.addEventListener("click", close);
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
}

function initHeaderSearch() {
  const form = document.querySelector("[data-search-form]");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = form.querySelector("input").value.trim();
    window.location.href = `shop.html${q ? "?q=" + encodeURIComponent(q) : ""}`;
  });
}

function initQuickAdd() {
  document.body.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-quick-add]");
    if (!btn) return;
    e.preventDefault();
    const id = btn.getAttribute("data-quick-add");
    const product = getProductById(id);
    if (!product) return;
    addToCart(id, product.sizes[0], 1);
    showToast(`${product.name} added to cart`);
  });
}

function showToast(message) {
  let toast = document.querySelector(".add-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "add-toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function initNewsletter() {
  const form = document.querySelector("[data-newsletter-form]");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = form.querySelector("input");
    if (!input.value.trim()) return;
    form.innerHTML = '<p style="color:#fff;margin:0;">Thanks for subscribing! 🌿 Check your inbox to confirm.</p>';
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initNav();
  initHeaderSearch();
  initQuickAdd();
  initNewsletter();
});

/* Shared cart logic backed by localStorage. */

const CART_KEY = "sahak_cart";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function addToCart(productId, size, qty = 1) {
  const cart = getCart();
  const existing = cart.find((i) => i.id === productId && i.size === size);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, size, qty });
  }
  saveCart(cart);
}

function updateCartItem(productId, size, qty) {
  let cart = getCart();
  if (qty <= 0) {
    cart = cart.filter((i) => !(i.id === productId && i.size === size));
  } else {
    const item = cart.find((i) => i.id === productId && i.size === size);
    if (item) item.qty = qty;
  }
  saveCart(cart);
}

function removeFromCart(productId, size) {
  const cart = getCart().filter((i) => !(i.id === productId && i.size === size));
  saveCart(cart);
}

function clearCart() {
  saveCart([]);
}

function cartCount() {
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}

function cartSubtotal() {
  return getCart().reduce((sum, i) => {
    const product = getProductById(i.id);
    return product ? sum + product.price * i.qty : sum;
  }, 0);
}

function updateCartCount() {
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    el.textContent = cartCount();
  });
}

document.addEventListener("DOMContentLoaded", updateCartCount);

# SAHAK Skincare

A clean, responsive skincare e-commerce site inspired by the SAHAK Amazon storefront. Built with plain HTML, CSS, and JavaScript — no build step, no dependencies, deployable anywhere static files are served (GitHub Pages, Netlify, S3, etc.).

## Preview locally

```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

## Pages

- `index.html` – Home: hero, categories, bestsellers, new arrivals, newsletter
- `shop.html` – Full catalog with category/price filters, sorting, and search
- `product.html` – Product detail with sizes, quantity, tabs, related products
- `cart.html` – Cart with quantity editing, promo code, order summary
- `checkout.html` – Guest checkout: shipping form + demo payment (COD / Card / PayPal), no account required
- `confirmation.html` – Order confirmation
- `about.html`, `contact.html` – Brand story and support/FAQ

## Notes

- The product catalog (`js/products.js`) is placeholder data — swap in the real SAHAK product names, prices, and images when available (the Amazon store page couldn't be scraped from this environment).
- Checkout is a **demo flow**: no real payment processor is connected. Card fields (if selected) are validated for format only and are never stored or transmitted — swap in a real gateway (Stripe, PayPal, etc.) before taking real orders.
- Cart and orders persist in the browser via `localStorage`.

# Atelier Meridian

Static fashion storefront under the portfolio site: home, collection, product, and cart.

## Local URLs (Vite)

- `/demo/atelier-meridian/` (keep the trailing slash so `js/`, `data/`, and asset paths resolve correctly)
- `/demo/atelier-meridian/collection.html`
- `/demo/atelier-meridian/product.html?slug=<slug>`
- `/demo/atelier-meridian/cart.html`

After changing `vite.config.js`, restart `npm run dev`. Vite’s `publicDir` is set to `projects/`, so this demo is served from `projects/demo/atelier-meridian/`. The dev server maps `/demo/atelier-meridian/` to `index.html` so the main site root is not served by mistake.

## Stitch and design reference

See [`designs/atelier-meridian/design.md`](../../../designs/atelier-meridian/design.md) for Stitch project **Atelier Meridian UI Concept** (ID `17172519911943971608`) and exported screen IDs.

## Images

Product photos in `data/products.json` use [Unsplash](https://unsplash.com/) URLs. Replace with your own licensed assets in `images/` if you prefer fully local files.

## Stack

Static HTML, Tailwind CDN, ES modules under `js/`, catalog in `data/products.json`, cart in `localStorage` (key `atelier-meridian-cart`). Checkout UI does not process payments.

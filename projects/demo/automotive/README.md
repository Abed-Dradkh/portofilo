# CURATOR automotive (static preview)

Mock e-commerce experience. Fictional inventory only.

## Stitch

- **Project ID:** `213719968799662983`
- **Screens:** Home `0e83ee0d3eab415dbf3e52cfd16659af`, Inventory `1f4b2f11829841cba44af8dce36bf821`, Vehicle detail `b74591310dcd47589749bc94fbaf6e0a`, Inventory mobile `2a4650266d9a4cf3956c7658e74593ab`, Style tile `ea4939be1975492289b4db809a442c89`

## Local URLs (Vite)

- `/demo/automotive/` (keep the trailing slash so `js/` and `data/` resolve correctly)
- `/demo/automotive/inventory.html`
- `/demo/automotive/vehicle.html?id=<id>`

After changing `vite.config.js`, restart `npm run dev`. Vite’s `publicDir` is set to `projects/`, so this demo is served from `projects/demo/automotive/`. The dev server plugin `demo-directory-index` maps `/demo/automotive/` to that `index.html` so you do not get the main site’s root `index.html` by mistake.

## Images

Vehicle photos are from [Unsplash](https://unsplash.com/) (download snapshots in `images/`). Replace as needed for your own licensing.

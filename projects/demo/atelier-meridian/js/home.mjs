import {
  loadProducts,
  formatPrice,
  escapeHtml,
  productSubtitle,
} from "./catalog.mjs";
import { syncCartBadge } from "./cart.mjs";

syncCartBadge();

const root = document.getElementById("featured-products");
if (root) {
  try {
    const all = await loadProducts();
    const featured = [...all]
      .sort((a, b) => {
        if (a.isNew === b.isNew) {
          return 0;
        }
        return a.isNew ? -1 : 1;
      })
      .slice(0, 4);
    root.innerHTML = featured
      .map(
        (p) => `
<div class="group cursor-pointer">
  <a href="product.html?slug=${encodeURIComponent(p.slug)}" class="block no-underline text-inherit">
    <div class="mb-6 aspect-[3/4] overflow-hidden rounded-atelier bg-atelier-card">
      <img alt="" class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" src="${escapeHtml(p.images[0] ?? "")}" width="600" height="800" loading="lazy"/>
    </div>
    <div class="space-y-1">
      <h3 class="text-lg font-medium text-atelier-text">${escapeHtml(p.title)}</h3>
      <p class="font-sans text-sm text-atelier-soft">${escapeHtml(productSubtitle(p))}</p>
      <p class="pt-2 font-medium text-atelier-accent">${formatPrice(p.price, p.currency)}</p>
    </div>
  </a>
</div>`,
      )
      .join("");
  } catch {
    root.innerHTML =
      '<p class="col-span-full text-atelier-muted">Unable to load featured pieces.</p>';
  }
}

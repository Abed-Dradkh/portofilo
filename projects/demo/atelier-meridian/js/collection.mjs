import {
  loadProducts,
  formatPrice,
  escapeHtml,
  productSubtitle,
  getCategories,
  filterProducts,
  sortProducts,
} from "./catalog.mjs";
import { syncCartBadge } from "./cart.mjs";

syncCartBadge();

const grid = document.getElementById("product-grid");
const empty = document.getElementById("collection-empty");
const categoryEl = document.getElementById("filter-category");
const newOnlyEl = document.getElementById("filter-new");
const sortEl = document.getElementById("sort");

let allProducts = [];

function render() {
  if (!grid || !categoryEl || !newOnlyEl || !sortEl) {
    return;
  }
  const category = categoryEl.value || null;
  const newOnly = newOnlyEl.checked;
  const sortKey = /** @type {'price-asc' | 'price-desc' | 'name'} */ (
    sortEl.value || "name"
  );
  let list = filterProducts(allProducts, {
    category: category || undefined,
    newOnly,
  });
  list = sortProducts(list, sortKey);
  if (list.length === 0) {
    grid.innerHTML = "";
    if (empty) {
      empty.hidden = false;
    }
    return;
  }
  if (empty) {
    empty.hidden = true;
  }
  grid.innerHTML = list
    .map(
      (p) => `
<article class="group cursor-pointer">
  <a href="product.html?slug=${encodeURIComponent(p.slug)}" class="block no-underline text-inherit">
    <div class="relative mb-6 aspect-[3/4] overflow-hidden rounded-atelier bg-atelier-card">
      <img alt="" class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" src="${escapeHtml(p.images[0] ?? "")}" width="600" height="800" loading="lazy"/>
      ${p.isNew ? '<span class="absolute left-3 top-3 rounded-full bg-atelier-text px-2 py-0.5 text-xs font-medium text-atelier-surface">New</span>' : ""}
    </div>
    <div class="space-y-1">
      <h3 class="text-lg font-medium text-atelier-text">${escapeHtml(p.title)}</h3>
      <p class="font-sans text-sm text-atelier-soft">${escapeHtml(productSubtitle(p))}</p>
      <p class="pt-2 font-medium text-atelier-accent">${formatPrice(p.price, p.currency)}</p>
    </div>
  </a>
</article>`,
    )
    .join("");
}

try {
  allProducts = await loadProducts();
  if (categoryEl) {
    const cats = getCategories(allProducts);
    for (const c of cats) {
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      categoryEl.appendChild(opt);
    }
  }
  categoryEl?.addEventListener("change", render);
  newOnlyEl?.addEventListener("change", render);
  sortEl?.addEventListener("change", render);
  render();
} catch {
  if (grid) {
    grid.innerHTML =
      '<p class="col-span-full text-atelier-muted">Unable to load collection.</p>';
  }
}

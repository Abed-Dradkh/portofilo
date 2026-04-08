/** @typedef {{ name: string, swatch?: string }} ProductColor */
/** @typedef {{ id: string, slug: string, title: string, price: number, currency: string, category: string, isNew?: boolean, images: string[], sizes: string[], colors: ProductColor[], description: string, materials?: string }} Product */

let cache = /** @type {Product[] | null} */ (null);

/** @returns {Promise<Product[]>} */
export async function loadProducts() {
  if (cache) {
    return cache;
  }
  const res = await fetch("data/products.json");
  if (!res.ok) {
    throw new Error("Failed to load catalog");
  }
  cache = await res.json();
  return cache;
}

/** @param {Product[]} products @param {string} slug */
export function getProductBySlug(products, slug) {
  return products.find((p) => p.slug === slug) ?? null;
}

/** @param {number} n @param {string} [currency='USD'] */
export function formatPrice(n, currency = "USD") {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(n);
}

/** @param {Product[]} products */
export function getCategories(products) {
  const set = new Set(products.map((p) => p.category));
  return [...set].sort();
}

/**
 * @param {Product[]} products
 * @param {{ category?: string | null, newOnly?: boolean }} filters
 */
export function filterProducts(products, filters) {
  let list = [...products];
  if (filters.category) {
    list = list.filter((p) => p.category === filters.category);
  }
  if (filters.newOnly) {
    list = list.filter((p) => p.isNew === true);
  }
  return list;
}

/**
 * @param {Product[]} products
 * @param {'price-asc' | 'price-desc' | 'name'} sortKey
 */
export function sortProducts(products, sortKey) {
  const list = [...products];
  if (sortKey === "price-asc") {
    list.sort((a, b) => a.price - b.price);
  } else if (sortKey === "price-desc") {
    list.sort((a, b) => b.price - a.price);
  } else {
    list.sort((a, b) => a.title.localeCompare(b.title));
  }
  return list;
}

/** @param {{ category: string, materials?: string }} p */
export function productSubtitle(p) {
  if (p.materials) {
    return p.materials.split(".")[0].trim();
  }
  return p.category;
}

/** @param {string} s */
export function escapeHtml(s) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

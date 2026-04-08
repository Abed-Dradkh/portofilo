import { loadProducts, getProductBySlug, formatPrice, escapeHtml } from "./catalog.mjs";
import { addLine, syncCartBadge } from "./cart.mjs";

syncCartBadge();

const params = new URLSearchParams(window.location.search);
const slug = params.get("slug");
const root = document.getElementById("product-root");
const statusEl = document.getElementById("product-status");

if (!root) {
  throw new Error("Missing #product-root");
}

if (!slug) {
  root.innerHTML = "";
  if (statusEl) {
    statusEl.textContent = "Select a product from the collection.";
    statusEl.hidden = false;
  }
} else {
  try {
    const products = await loadProducts();
    const p = getProductBySlug(products, slug);
    if (!p) {
      root.innerHTML = "";
      if (statusEl) {
        statusEl.textContent = "Product not found.";
        statusEl.hidden = false;
      }
    } else {
      if (statusEl) {
        statusEl.hidden = true;
      }
      const mainImg = p.images[0] ?? "";
      const thumbs = p.images
        .map(
          (src, i) =>
            `<button type="button" class="rounded-lg border border-atelier-border overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-atelier-accent ${i === 0 ? "ring-2 ring-atelier-accent" : ""}" data-thumb="${escapeHtml(src)}" aria-label="View image ${i + 1}">
          <img alt="" src="${escapeHtml(src)}" class="h-20 w-16 object-cover" width="64" height="80"/>
        </button>`,
        )
        .join("");
      const sizeOptions = p.sizes
        .map(
          (s) =>
            `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`,
        )
        .join("");
      const colorRadios = p.colors
        .map(
          (c, i) =>
            `<label class="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-atelier-border px-3 py-2 has-[:checked]:border-atelier-accent has-[:checked]:ring-1 has-[:checked]:ring-atelier-accent">
            <input type="radio" name="color" value="${escapeHtml(c.name)}" class="sr-only" ${i === 0 ? "checked" : ""}/>
            <span class="h-4 w-4 rounded-full border border-atelier-border" style="background:${escapeHtml(c.swatch ?? "#ccc")}"></span>
            <span class="text-sm text-atelier-text">${escapeHtml(c.name)}</span>
          </label>`,
        )
        .join("");

      root.innerHTML = `
<div class="grid gap-12 lg:grid-cols-2">
  <div>
    <div class="mb-4 overflow-hidden rounded-atelier bg-atelier-card shadow-lg">
      <img id="product-main-img" alt="" src="${escapeHtml(mainImg)}" class="aspect-[3/4] w-full object-cover" width="900" height="1200"/>
    </div>
    <div class="flex flex-wrap gap-2" role="group" aria-label="Product images">${thumbs}</div>
  </div>
  <div>
    <h1 class="font-serif text-3xl font-semibold tracking-tight text-atelier-text md:text-4xl">${escapeHtml(p.title)}</h1>
    <p class="mt-2 text-xl font-medium text-atelier-accent">${formatPrice(p.price, p.currency)}</p>
    <p class="mt-6 leading-relaxed text-atelier-soft">${escapeHtml(p.description)}</p>
    ${p.materials ? `<p class="mt-4 text-sm text-atelier-muted">${escapeHtml(p.materials)}</p>` : ""}
    <form id="add-form" class="mt-8 space-y-6">
      <div>
        <label for="size-select" class="mb-2 block text-sm font-medium text-atelier-text">Size</label>
        <select id="size-select" name="size" required class="w-full max-w-xs rounded-lg border border-atelier-border bg-atelier-surface px-4 py-3 text-atelier-text focus:border-atelier-accent focus:outline-none focus:ring-1 focus:ring-atelier-accent">
          <option value="">Choose size</option>
          ${sizeOptions}
        </select>
      </div>
      <div>
        <span class="mb-2 block text-sm font-medium text-atelier-text">Color</span>
        <div class="flex flex-wrap gap-2" role="radiogroup" aria-label="Color">${colorRadios}</div>
      </div>
      <button type="submit" class="rounded-lg bg-atelier-accent px-10 py-4 text-sm font-semibold uppercase tracking-[0.08em] text-white shadow-lg shadow-atelier-accent/20 transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-atelier-accent focus-visible:ring-offset-2 focus-visible:ring-offset-atelier-canvas">
        Add to cart
      </button>
      <p id="add-feedback" class="hidden text-sm text-atelier-accent" role="status"></p>
    </form>
  </div>
</div>`;

      const mainImgEl = document.getElementById("product-main-img");
      root.querySelectorAll("[data-thumb]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const src = btn.getAttribute("data-thumb");
          if (src && mainImgEl) {
            mainImgEl.src = src;
          }
          root.querySelectorAll("[data-thumb]").forEach((b) => {
            b.classList.toggle("ring-2", b === btn);
            b.classList.toggle("ring-atelier-accent", b === btn);
          });
        });
      });

      const form = document.getElementById("add-form");
      form?.addEventListener("submit", (e) => {
        e.preventDefault();
        const size = /** @type {HTMLSelectElement} */ (
          document.getElementById("size-select")
        ).value;
        const colorInput = root.querySelector('input[name="color"]:checked');
        const color = colorInput ? /** @type {HTMLInputElement} */ (colorInput).value : "";
        const feedback = document.getElementById("add-feedback");
        if (!size) {
          if (feedback) {
            feedback.textContent = "Please select a size.";
            feedback.classList.remove("hidden");
          }
          return;
        }
        if (!color) {
          if (feedback) {
            feedback.textContent = "Please select a color.";
            feedback.classList.remove("hidden");
          }
          return;
        }
        addLine({
          productId: p.id,
          slug: p.slug,
          title: p.title,
          price: p.price,
          currency: p.currency,
          size,
          color,
          qty: 1,
          image: p.images[0] ?? "",
        });
        if (feedback) {
          feedback.textContent = "Added to cart.";
          feedback.classList.remove("hidden");
        }
        syncCartBadge();
      });
    }
  } catch {
    root.innerHTML = "";
    if (statusEl) {
      statusEl.textContent = "Unable to load product.";
      statusEl.hidden = false;
    }
  }
}

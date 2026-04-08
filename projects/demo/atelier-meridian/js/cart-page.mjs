import { formatPrice, escapeHtml } from "./catalog.mjs";
import {
  getCart,
  updateQty,
  removeLine,
  getCartSubtotal,
  syncCartBadge,
} from "./cart.mjs";

syncCartBadge();

const listRoot = document.getElementById("cart-lines");
const emptyEl = document.getElementById("cart-empty");
const subtotalEl = document.getElementById("cart-subtotal");
const dialog = document.getElementById("checkout-dialog");
const checkoutBtn = document.getElementById("checkout-btn");
const checkoutClose = document.getElementById("checkout-close");

function render() {
  syncCartBadge();
  const cart = getCart();
  if (!listRoot || !emptyEl || !subtotalEl) {
    return;
  }
  if (cart.length === 0) {
    listRoot.innerHTML = "";
    emptyEl.hidden = false;
    subtotalEl.textContent = formatPrice(0);
    if (checkoutBtn) {
      checkoutBtn.disabled = true;
    }
    return;
  }
  emptyEl.hidden = true;
  if (checkoutBtn) {
    checkoutBtn.disabled = false;
  }
  listRoot.innerHTML = cart
    .map(
      (line, index) => `
<li class="flex flex-col gap-4 border-b border-atelier-border py-6 sm:flex-row sm:items-center">
  <a href="product.html?slug=${encodeURIComponent(line.slug)}" class="shrink-0">
    <img alt="" src="${escapeHtml(line.image)}" class="h-28 w-24 rounded-atelier object-cover border border-atelier-border" width="96" height="112"/>
  </a>
  <div class="min-w-0 flex-1">
    <a href="product.html?slug=${encodeURIComponent(line.slug)}" class="font-serif text-lg text-atelier-text hover:text-atelier-accent">${escapeHtml(line.title)}</a>
    <p class="mt-1 text-sm text-atelier-muted">${escapeHtml(line.size)} · ${escapeHtml(line.color)}</p>
    <p class="mt-2 text-sm font-medium text-atelier-text">${formatPrice(line.price, line.currency ?? "USD")} each</p>
  </div>
  <div class="flex items-center gap-4">
    <label class="sr-only" for="qty-${index}">Quantity for ${escapeHtml(line.title)}</label>
    <input id="qty-${index}" type="number" min="1" max="99" value="${line.qty}" data-index="${index}" class="w-16 rounded-lg border border-atelier-border bg-atelier-surface px-2 py-2 text-center text-atelier-text"/>
    <p class="min-w-[4rem] text-right font-medium text-atelier-text">${formatPrice(line.price * line.qty, line.currency ?? "USD")}</p>
    <button type="button" class="text-sm text-atelier-muted underline hover:text-atelier-text" data-remove="${index}">Remove</button>
  </div>
</li>`,
    )
    .join("");

  subtotalEl.textContent = formatPrice(getCartSubtotal());

  listRoot.querySelectorAll("input[type=number][data-index]").forEach((input) => {
    input.addEventListener("change", () => {
      const idx = Number(input.getAttribute("data-index"));
      const v = Number(input.value);
      if (Number.isFinite(v)) {
        updateQty(idx, v);
        render();
      }
    });
  });
  listRoot.querySelectorAll("[data-remove]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-remove"));
      removeLine(idx);
      render();
    });
  });
}

render();

checkoutBtn?.addEventListener("click", () => {
  dialog?.showModal();
  checkoutClose?.focus();
});

checkoutClose?.addEventListener("click", () => {
  dialog?.close();
});

dialog?.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    dialog.close();
  }
});

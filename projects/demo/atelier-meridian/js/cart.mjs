export const STORAGE_KEY = "atelier-meridian-cart";

/** @typedef {{ productId: string, slug: string, title: string, price: number, currency: string, size: string, color: string, qty: number, image: string }} CartLine */

/** @returns {CartLine[]} */
export function getCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** @param {CartLine[]} lines */
export function setCart(lines) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  syncCartBadge();
}

/** @param {CartLine} line */
export function addLine(line) {
  const cart = getCart();
  const i = cart.findIndex(
    (l) =>
      l.productId === line.productId &&
      l.size === line.size &&
      l.color === line.color,
  );
  if (i >= 0) {
    cart[i].qty += line.qty;
  } else {
    cart.push({ ...line });
  }
  setCart(cart);
}

/** @param {number} index @param {number} qty */
export function updateQty(index, qty) {
  const cart = getCart();
  if (index < 0 || index >= cart.length) {
    return;
  }
  if (qty <= 0) {
    cart.splice(index, 1);
  } else {
    cart[index].qty = qty;
  }
  setCart(cart);
}

/** @param {number} index */
export function removeLine(index) {
  const cart = getCart();
  if (index < 0 || index >= cart.length) {
    return;
  }
  cart.splice(index, 1);
  setCart(cart);
}

export function getCartCount() {
  return getCart().reduce((sum, l) => sum + l.qty, 0);
}

export function getCartSubtotal() {
  return getCart().reduce((sum, l) => sum + l.price * l.qty, 0);
}

export function syncCartBadge() {
  const n = getCartCount();
  document.querySelectorAll("[data-cart-count]").forEach((el) => {
    el.textContent = String(n);
  });
}

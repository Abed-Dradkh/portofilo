import { loadVehicles, formatPrice } from "./catalog.mjs";

const GRID_CLASS =
  "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6";
const LIST_CLASS = "flex flex-col gap-4";

const VIEW_STORAGE_KEY = "curator-automotive-inventory-view";

const gridEl = document.getElementById("inventory-grid");
const countEl = document.getElementById("inventory-count");
const showingEl = document.getElementById("inventory-showing");
const gridBtn = document.getElementById("inventory-view-grid");
const listBtn = document.getElementById("inventory-view-list");

const btnActive =
  "bg-surface-container-lowest shadow-sm rounded-lg text-sm font-bold text-primary";
const btnInactive =
  "text-sm font-medium text-on-surface-variant hover:text-primary transition-colors";

/** @returns {"grid" | "list"} */
function readStoredView() {
  try {
    const v = sessionStorage.getItem(VIEW_STORAGE_KEY);
    if (v === "list" || v === "grid") {
      return v;
    }
  } catch {
    /* ignore */
  }
  return "grid";
}

/** @param {"grid" | "list"} mode */
function writeStoredView(mode) {
  try {
    sessionStorage.setItem(VIEW_STORAGE_KEY, mode);
  } catch {
    /* ignore */
  }
}

/** @param {"grid" | "list"} mode */
function syncToggleUi(mode) {
  if (gridBtn && listBtn) {
    gridBtn.setAttribute("aria-pressed", mode === "grid" ? "true" : "false");
    listBtn.setAttribute("aria-pressed", mode === "list" ? "true" : "false");
    gridBtn.className =
      "inventory-view-btn px-4 py-2 rounded-lg " +
      (mode === "grid" ? btnActive : btnInactive);
    listBtn.className =
      "inventory-view-btn px-4 py-2 rounded-lg " +
      (mode === "list" ? btnActive : btnInactive);
  }
}

/** @param {{id:string,title:string,year:number,image:string,price:number}} v */
function cardGridHtml(v) {
  return `
<div class="group bg-surface-container-lowest rounded-xl overflow-hidden hover:scale-[1.02] transition-all duration-300">
  <a href="vehicle.html?id=${encodeURIComponent(v.id)}" class="block no-underline text-inherit">
    <div class="aspect-[4/3] bg-surface-container-low overflow-hidden relative">
      <img alt="" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" src="${v.image}"/>
    </div>
    <div class="p-6">
      <div class="flex justify-between items-start mb-1">
        <h3 class="text-lg font-extrabold text-primary tracking-tight">${escapeHtml(v.title)}</h3>
      </div>
      <p class="text-sm font-medium text-on-surface-variant mb-4">${v.year}</p>
      <div class="flex items-center justify-between">
        <span class="text-xl font-black text-primary">${formatPrice(v.price)}</span>
        <span class="text-secondary font-bold text-sm">Details</span>
      </div>
    </div>
  </a>
</div>`;
}

/** @param {{id:string,title:string,year:number,image:string,price:number}} v */
function cardListHtml(v) {
  return `
<article class="group rounded-xl border border-outline-variant/15 bg-surface-container-lowest overflow-hidden transition-shadow hover:shadow-md">
  <a href="vehicle.html?id=${encodeURIComponent(v.id)}" class="flex flex-row gap-4 p-4 sm:gap-6 sm:p-5 no-underline text-inherit items-stretch min-h-[6.5rem]">
    <div class="w-28 shrink-0 sm:w-36 rounded-lg overflow-hidden bg-surface-container-low aspect-[4/3]">
      <img alt="" class="w-full h-full object-cover" src="${v.image}"/>
    </div>
    <div class="flex min-w-0 flex-1 flex-col justify-center gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <div class="min-w-0">
        <h3 class="text-lg font-extrabold text-primary tracking-tight truncate">${escapeHtml(v.title)}</h3>
        <p class="text-sm font-medium text-on-surface-variant">${v.year}</p>
      </div>
      <div class="flex shrink-0 flex-row items-center justify-between gap-4 sm:flex-col sm:items-end sm:justify-center sm:gap-1">
        <span class="text-xl font-black text-primary">${formatPrice(v.price)}</span>
        <span class="text-secondary font-bold text-sm">Details</span>
      </div>
    </div>
  </a>
</article>`;
}

/** @param {string} s */
function escapeHtml(s) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

if (gridEl) {
  let viewMode = readStoredView();
  syncToggleUi(viewMode);

  try {
    const vehicles = await loadVehicles();
    if (countEl) {
      countEl.textContent = String(vehicles.length);
    }
    if (showingEl) {
      showingEl.textContent = `Showing all ${vehicles.length} vehicles`;
    }

    /** @param {"grid" | "list"} mode */
    function render(mode) {
      viewMode = mode;
      writeStoredView(mode);
      syncToggleUi(mode);
      gridEl.className = mode === "grid" ? GRID_CLASS : LIST_CLASS;
      gridEl.innerHTML = vehicles
        .map((v) => (mode === "grid" ? cardGridHtml(v) : cardListHtml(v)))
        .join("");
    }

    render(viewMode);

    gridBtn?.addEventListener("click", () => render("grid"));
    listBtn?.addEventListener("click", () => render("list"));
  } catch {
    gridEl.className = GRID_CLASS;
    gridEl.innerHTML =
      '<p class="text-on-surface-variant w-full py-8 text-center">Unable to load inventory.</p>';
  }
}

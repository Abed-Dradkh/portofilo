import { loadVehicles, formatPrice } from "./catalog.mjs";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const heroImg = document.getElementById("vehicle-hero-img");
const titleEl = document.getElementById("vehicle-title");
const yearEl = document.getElementById("vehicle-year");
const priceEl = document.getElementById("vehicle-price");
const missingEl = document.getElementById("vehicle-missing");
const mainEl = document.getElementById("vehicle-main");

try {
  const vehicles = await loadVehicles();
  const v = id ? vehicles.find((x) => x.id === id) : null;

  if (!v) {
    if (missingEl) missingEl.classList.remove("hidden");
    if (mainEl) mainEl.classList.add("hidden");
    document.title = "Vehicle | CURATOR Automotive";
  } else {
    if (missingEl) missingEl.classList.add("hidden");
    if (mainEl) mainEl.classList.remove("hidden");
    if (heroImg) {
      heroImg.src = v.image;
      heroImg.alt = v.title;
    }
    if (titleEl) titleEl.textContent = v.title;
    if (yearEl) yearEl.textContent = String(v.year);
    if (priceEl) priceEl.textContent = formatPrice(v.price);
    document.title = `${v.title} | CURATOR Automotive`;
  }
} catch {
  if (missingEl) missingEl.classList.remove("hidden");
  if (mainEl) mainEl.classList.add("hidden");
}

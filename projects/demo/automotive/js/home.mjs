import { loadVehicles, formatPrice } from "./catalog.mjs";

const root = document.getElementById("featured-vehicles");
if (root) {
  try {
    const all = await loadVehicles();
    const slice = all.slice(0, 3);
    root.innerHTML = slice
      .map(
        (v) => `
<div class="group cursor-pointer">
  <a href="vehicle.html?id=${encodeURIComponent(v.id)}" class="block no-underline text-inherit">
    <div class="relative rounded-xl overflow-hidden mb-6 bg-surface-container-low transition-all duration-300 group-hover:scale-[1.02]">
      <img alt="" class="w-full aspect-[16/10] object-cover grayscale group-hover:grayscale-0 transition-all duration-500" src="${v.image}"/>
    </div>
    <div class="space-y-1">
      <div class="flex justify-between items-start">
        <h3 class="font-headline font-bold text-2xl text-primary">${escapeHtml(v.title)}</h3>
        <p class="font-headline font-bold text-xl text-secondary">${formatPrice(v.price)}</p>
      </div>
      <div class="flex items-center gap-4 text-on-surface-variant text-sm">
        <span class="flex items-center gap-1"><span class="material-symbols-outlined text-[1rem]">calendar_today</span> ${v.year}</span>
      </div>
    </div>
  </a>
</div>`,
      )
      .join("");
  } catch {
    root.innerHTML =
      '<p class="text-on-surface-variant col-span-full">Unable to load featured vehicles.</p>';
  }
}

/** @param {string} s */
function escapeHtml(s) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

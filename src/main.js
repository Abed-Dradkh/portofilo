import "./style.css";
import { inject } from "@vercel/analytics";

inject();

const navToggle = document.querySelector("#nav-toggle");
const mobileNav = document.querySelector("#mobile-nav");
const menuIcon = document.querySelector("#nav-menu-icon");

function setMobileNavOpen(open) {
  if (!mobileNav || !navToggle) {
    return;
  }
  mobileNav.classList.toggle("hidden", !open);
  navToggle.setAttribute("aria-expanded", String(open));
  if (menuIcon) {
    menuIcon.textContent = open ? "close" : "menu";
  }
}

navToggle?.addEventListener("click", () => {
  const isHidden = mobileNav?.classList.contains("hidden") ?? true;
  setMobileNavOpen(isHidden);
});

mobileNav?.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", () => setMobileNavOpen(false));
});

window.addEventListener("resize", () => {
  if (window.matchMedia("(min-width: 768px)").matches) {
    setMobileNavOpen(false);
  }
});

document.querySelector("#contact-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
});

const toastEl = document.querySelector("#toast");
let toastHideTimer;

function showCopyToast() {
  if (!toastEl) {
    return;
  }
  toastEl.classList.add("toast--visible");
  toastEl.setAttribute("aria-hidden", "false");
  window.clearTimeout(toastHideTimer);
  toastHideTimer = window.setTimeout(() => {
    toastEl.classList.remove("toast--visible");
    toastEl.setAttribute("aria-hidden", "true");
  }, 2600);
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    showCopyToast();
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("aria-hidden", "true");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showCopyToast();
  }
}

document.querySelectorAll("[data-copy]").forEach((el) => {
  el.addEventListener("click", () => {
    const text = el.getAttribute("data-copy");
    if (text) {
      void copyToClipboard(text);
    }
  });
});

const THEME_KEY = "theme";

function currentTheme() {
  return document.documentElement.classList.contains("light")
    ? "light"
    : "dark";
}

function applyTheme(mode) {
  const root = document.documentElement;
  root.classList.remove("dark", "light");
  root.classList.add(mode === "light" ? "light" : "dark");
  try {
    localStorage.setItem(THEME_KEY, mode);
  } catch {
    /* ignore */
  }
  syncThemeToggle();
}

function syncThemeToggle() {
  const isDark = currentTheme() === "dark";
  const icon = document.querySelector("#theme-toggle-icon");
  const label = document.querySelector("#theme-toggle-label");
  const btn = document.querySelector("#theme-toggle");
  if (!icon || !label || !btn) {
    return;
  }
  if (isDark) {
    icon.textContent = "light_mode";
    label.textContent = "Light";
    btn.setAttribute("aria-label", "Switch to light theme");
  } else {
    icon.textContent = "dark_mode";
    label.textContent = "Dark";
    btn.setAttribute("aria-label", "Switch to dark theme");
  }
}

document.querySelector("#theme-toggle")?.addEventListener("click", () => {
  applyTheme(currentTheme() === "dark" ? "light" : "dark");
});

syncThemeToggle();

const SECTION_IDS = [
  "home",
  "about",
  "projects",
  "experience",
  "expertise",
  "contact",
];

const HEADER_SCROLL_OFFSET = 80;

function getActiveSectionId() {
  const scrollY = window.scrollY;
  const line = scrollY + HEADER_SCROLL_OFFSET + 1;
  let activeId = SECTION_IDS[0];
  for (const id of SECTION_IDS) {
    const el = document.getElementById(id);
    if (!el) {
      continue;
    }
    const top = el.getBoundingClientRect().top + scrollY;
    if (line >= top) {
      activeId = id;
    }
  }
  return activeId;
}

function syncSectionNav() {
  const activeId = getActiveSectionId();
  document.querySelectorAll("[data-section-nav]").forEach((link) => {
    const href = link.getAttribute("href");
    const id = href?.startsWith("#") ? href.slice(1) : "";
    const isActive = id === activeId;
    link.classList.toggle("nav-link--active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

let sectionNavRaf = 0;
function onScrollOrResizeForNav() {
  window.cancelAnimationFrame(sectionNavRaf);
  sectionNavRaf = window.requestAnimationFrame(syncSectionNav);
}

window.addEventListener("scroll", onScrollOrResizeForNav, { passive: true });
window.addEventListener("resize", onScrollOrResizeForNav);
window.addEventListener("hashchange", syncSectionNav);
syncSectionNav();
requestAnimationFrame(() => syncSectionNav());

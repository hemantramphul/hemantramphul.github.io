import { S, THEME_EVENT } from "./strings";

const root = document.documentElement;
const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
const isDark = () => root.dataset.theme === "dark" || (!root.dataset.theme && darkQuery.matches);
const notifyTheme = () => document.dispatchEvent(new CustomEvent(THEME_EVENT));

/* Theme toggle (the choice is remembered; Base.astro applies it before first paint). */
document.getElementById("theme-toggle")?.addEventListener("click", () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  try {
    localStorage.setItem("gs-theme", root.dataset.theme);
  } catch {}
  notifyTheme();
});
darkQuery.addEventListener("change", notifyTheme);

/* Language switch: remember the choice and keep the current section. */
document.querySelectorAll<HTMLAnchorElement>(".seg a[data-lang]").forEach((link) => {
  link.addEventListener("click", (event) => {
    try {
      localStorage.setItem("gs-lang", link.dataset.lang || "en");
    } catch {}
    event.preventDefault();
    location.assign((link.getAttribute("href") || "/") + location.hash);
  });
});

/* Light up the nav entry of the section in view. */
const navLinks = [...document.querySelectorAll<HTMLAnchorElement>(".nav a")];
const sectionObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${entry.target.id}`));
    }
  },
  { rootMargin: "-35% 0px -60% 0px" },
);
document.querySelectorAll(".log section").forEach((section) => sectionObserver.observe(section));

/* Copy buttons for email and phone. */
document.querySelectorAll<HTMLButtonElement>(".copy").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.getElementById(button.dataset.copy || "");
    if (!target) return;
    const done = () => {
      button.textContent = S.copied;
      setTimeout(() => (button.textContent = S.copy), 1800);
    };
    const selectText = () => {
      const range = document.createRange();
      range.selectNodeContents(target);
      const selection = getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    };
    if (navigator.clipboard?.writeText) navigator.clipboard.writeText(target.textContent || "").then(done, selectText);
    else selectText();
  });
});

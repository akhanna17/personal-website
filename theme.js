// Light or dark. The first visit follows the visitor's computer or phone. After that, the button decides.

const SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M5 19l1.4-1.4M17.6 6.4L19 5" /></svg>';
const MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" /></svg>';
const systemDark = matchMedia("(prefers-color-scheme: dark)");

// Some browsers block saving. The button still works, but it is forgotten after the visit.
function savedTheme() {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
}

function setTheme(name) {
  document.documentElement.dataset.theme = name;
  const toggle = document.getElementById("theme");
  if (!toggle) return;
  toggle.innerHTML = name === "dark" ? SUN : MOON;
  toggle.setAttribute("aria-pressed", name === "dark");
}

const chooseTheme = () => setTheme(savedTheme() || (systemDark.matches ? "dark" : "light"));

chooseTheme();
systemDark.addEventListener("change", chooseTheme);
document.addEventListener("DOMContentLoaded", () => {
  chooseTheme();
  document.getElementById("theme").addEventListener("click", () => {
    const name = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("theme", name);
    } catch {}
    setTheme(name);
  });
});

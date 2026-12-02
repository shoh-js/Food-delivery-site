// Light / Dark switch shown on the right side of the navbar, before the cart
function themeSwitch() {
  const b = (t, icon, label) =>
    `<button data-t="${t}" class="${theme === t ? "on" : ""}" aria-pressed="${theme === t}" aria-label="${label} theme">${icon}<span> ${label}</span></button>`;
  return `<div class="theme" role="group" aria-label="Color theme">${b("light", "☀️", "Light")}${b("dark", "🌙", "Dark")}</div>`;
}
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-t]");
  if (t) setTheme(t.dataset.t);
});

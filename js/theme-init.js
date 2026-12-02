// Runs in <head> before the page paints, so there is no flash of the wrong theme
(function () {
  var KEY = "basil-theme",
    saved = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch (e) {}
  var sys =
    window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  window.theme = saved || sys;
  document.documentElement.dataset.theme = window.theme;
  window.setTheme = function (t) {
    window.theme = t;
    document.documentElement.dataset.theme = t;
    try {
      localStorage.setItem(KEY, t);
    } catch (e) {}
    document.querySelectorAll(".theme button").forEach(function (b) {
      b.classList.toggle("on", b.dataset.t === t);
      b.setAttribute("aria-pressed", b.dataset.t === t);
    });
  };
})();

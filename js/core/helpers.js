// Small helpers shared by every file
const $ = (s) => document.querySelector(s),
  K = "basil-co-v1";
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
const $$ = (n) => "$" + Number(n).toFixed(2),
  stars = (n) => "★".repeat(Math.round(n)) + "☆".repeat(5 - Math.round(n));
const V = {}; // page registry: V.home, V.menu, ...

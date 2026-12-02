// Router: shows the page that matches the #hash
function go() {
  const r = location.hash.slice(1) || "home";
  $("#app").innerHTML = (V[r] || V.home)();
  head();
  renderFooter();
  window.scrollTo(0, 0);
  if (r === "menu") {
    grid();
    $("#ms").value = S.sort;
  }
  const pm = $("#pm");
  if (pm) pm.onchange = () => ($("#cardf").style.display = pm.value === "card" ? "" : "none");
}

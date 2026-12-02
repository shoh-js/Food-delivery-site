// Pages: Menu and Categories (+ grid filter)
V.menu = function () {
  return `<div class="pg"><section><h2>Our menu</h2><div class="ctl"><input type="search" id="mq" placeholder="Search dishes" value="${esc(S.q)}" aria-label="Search dishes"><select id="ms" aria-label="Sort"><option value="pop">Top rated</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option></select><label><input type="checkbox" id="mo" ${S.off ? "checked" : ""}> Offers only</label></div><div class="chips" id="chips"></div><div class="grid" id="grid"></div></section></div>`;
};
V.categories = function () {
  return `<div class="pg"><section><h2>Food categories</h2><div class="cats">${D.cats.map((c) => `<div class="cat" tabindex="0" role="link" data-a="cat" data-id="${c.id}"><i>${c.e}</i>${esc(c.n)}<br><small>${D.items.filter((i) => i.c === c.id).length} dishes</small></div>`).join("")}</div></section></div>`;
};
function grid() {
  let L = D.items.filter(
    (i) =>
      (S.cat === "all" || i.c === S.cat) &&
      (!S.off || i.o) &&
      (i.n + i.d).toLowerCase().includes(S.q.toLowerCase()),
  );
  L.sort((a, b) => (S.sort === "lo" ? a.p - b.p : S.sort === "hi" ? b.p - a.p : b.r - a.r));
  $("#chips").innerHTML = [{ id: "all", n: "All" }, ...D.cats]
    .map(
      (c) =>
        `<button class="chip ${S.cat === c.id ? "on" : ""}" data-a="cat2" data-id="${c.id}">${esc(c.n)}</button>`,
    )
    .join("");
  $("#grid").innerHTML =
    L.map(card).join("") || "<p>No dishes match. Try another search or filter.</p>";
}

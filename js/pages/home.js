// Page: Home
V.home = function () {
  const top = [...D.items].sort((a, b) => b.r - a.r).slice(0, 4),
    off = D.items.filter((i) => i.o).slice(0, 4);
  return `<div class="pg"><div class="hero"><div><h1>Hot food at your door in 30 minutes.</h1><p>Burgers, pizza, sushi and more from kitchens you’ll love. Free delivery on orders over $30.</p><form class="search" data-f="hs"><input type="search" id="hq" placeholder="Search for pizza, sushi, lemonade…" aria-label="Search food"><button class="btn">Search</button></form></div><div class="plates">${D.items
    .filter((i) => [1, 4, 5, 7, 9, 12].includes(i.id))
    .map((i, k) => `<span style="--h:${i.h};animation-delay:${k * 0.08}s">${i.e}</span>`)
    .join("")}</div></div>
${stats()}<section><h2>Browse by category</h2><div class="cats">${D.cats.map((c) => `<div class="cat" tabindex="0" role="link" data-a="cat" data-id="${c.id}"><i>${c.e}</i>${esc(c.n)}</div>`).join("")}</div></section>
<section><div class="banner"><div><h2>Special offer: 10% off your first order</h2><p>Use code <code>SAVE10</code> at checkout. Delivery is free over $30.</p></div><a class="btn" style="background:var(--sun);color:#222" href="#menu">Order now</a></div></section>
<section><h2>Deals today</h2><div class="grid">${off.map(card).join("")}</div></section>
${how()}<section><h2>Customer favorites</h2><div class="grid">${top.map(card).join("")}</div></section>
${why()}<section><h2>What customers say</h2><div class="rv">${D.reviews
    .slice(-6)
    .map(
      (r) =>
        `<div class="box"><span class="st">${stars(r.r)}</span><p>${esc(r.t)}</p><b>${esc(r.n)}</b></div>`,
    )
    .join("")}</div></section>${faq()}${newsletter()}</div>`;
};

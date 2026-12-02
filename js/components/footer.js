// Footer: brand, links, categories, contact
function renderFooter() {
  const cats = D.cats
    .map(
      (c) =>
        `<a href="#menu" data-a="cat" data-id="${c.id}">${c.e} ${esc(c.n)}</a>`,
    )
    .join("");
  $("#site-footer").innerHTML = `<div class="w fgrid">
    <div><a class="logo" href="#home">Basil &amp; Co.</a>
      <p>Fresh food from local kitchens, cooked to order and delivered hot in about 30 minutes.</p></div>
    <div><h4>Explore</h4><a href="#menu">Menu</a><a href="#offers">Offers</a><a href="#about">About Us</a>
      <a href="#contact">Contact Us</a><a href="#orders">My Orders</a></div>
    <div><h4>Categories</h4>${cats}</div>
    <div><h4>Contact</h4><p>📍 Tashkent, Uzbekistan</p><p>📞 +998 71 000 00 00</p>
      <p>✉️ support@basil.co</p><p>🕘 Daily 9:00–23:00</p></div>
  </div>
  <div class="w fbot"><span>© 2026 Basil &amp; Co. All rights reserved.</span><span>💳 Card · 💵 Cash on delivery</span></div>`;
}

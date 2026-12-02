// Page: Offers (new)
V.offers = function () {
  const off = D.items.filter((i) => i.o);
  return `<div class="pg"><section><h2>Special offers</h2><div class="promo">
    <div class="box"><i>🎟️</i><h3>10% off</h3><p>Use code <b>SAVE10</b> in your cart.</p></div>
    <div class="box"><i>🛵</i><h3>Free delivery</h3><p>On every order over $30.</p></div>
    <div class="box"><i>⭐</i><h3>Share your review</h3><p>Rate delivered orders to help others choose.</p></div></div></section>
    <section><h2>Discounted dishes</h2><div class="grid">${off.map(card).join("") || "<p>No discounts right now.</p>"}</div></section></div>`;
};

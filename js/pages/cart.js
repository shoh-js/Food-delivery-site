// Pages: Cart and Checkout (+ order summary box)
V.cart = function () {
  const ids = Object.keys(D.cart).filter((id) => item(id)),
    T = totals();
  if (!ids.length)
    return `<div class="pg"><section><h2>Your cart is empty</h2><p>Add a dish from the menu to get started.</p><a class="btn" href="#menu">Browse menu</a></section></div>`;
  return `<div class="pg"><section><h2>Your cart</h2><div class="two"><div class="box">${ids
    .map((id) => {
      const i = item(id);
      return `<div class="row"><span class="e">${i.e}</span><div class="g"><b>${esc(i.n)}</b><br>${$$(i.p)}</div><span class="q"><button data-a="dec" data-id="${id}" aria-label="Less">−</button>${D.cart[id]}<button data-a="inc" data-id="${id}" aria-label="More">+</button></span><button class="btn alt sm" data-a="rm" data-id="${id}">Remove</button></div>`;
    })
    .join("")}</div>${sum(T)}</div></section></div>`;
};
V.checkout = function () {
  const u = user();
  if (!count()) return V.cart();
  if (!u)
    return `<div class="pg"><section><h2>Log in to check out</h2><a class="btn" href="#login">Log in</a> <a class="btn alt" href="#register">Register</a></section></div>`;
  return `<div class="pg"><section><h2>Checkout</h2><div class="two"><form class="box f" data-f="co"><label>Full name<input name="n" value="${esc(u.n)}" required></label><div class="g2"><label>Phone<input name="ph" type="tel" required></label><label>Payment<select name="pm" id="pm"><option value="card">Credit/debit card</option><option value="cash">Cash on delivery</option></select></label></div><label>Delivery address<textarea name="ad" rows="2" required></textarea></label><div id="cardf" class="f"><label>Card number<input name="cn" inputmode="numeric" placeholder="4242 4242 4242 4242" autocomplete="cc-number"></label><div class="g2"><label>Expiry (MM/YY)<input name="ex" placeholder="08/29" autocomplete="cc-exp"></label><label>CVC<input name="cv" inputmode="numeric" maxlength="4" autocomplete="cc-csc"></label></div><small>🔒 Demo checkout: card details are checked in your browser and never stored or sent.</small></div><div class="msg" id="msg"></div><button class="btn">Place order</button></form>${sum(totals(), 1)}</div></section></div>`;
};
function sum(T, co) {
  return `<aside class="box sum"><div><span>Subtotal</span><span>${$$(T.s)}</span></div>${T.disc ? `<div><span>Discount (SAVE10)</span><span>−${$$(T.disc)}</span></div>` : ""}<div><span>Delivery</span><span>${T.ship ? $$(T.ship) : "Free"}</span></div><div><span>Tax (8%)</span><span>${$$(T.tax)}</span></div><div class="t"><span>Total</span><span>${$$(T.t)}</span></div>${co ? "" : `<form class="f" data-f="cp" style="grid-template-columns:1fr auto;margin:12px 0"><input name="c" placeholder="Promo code" value="${D.coupon}" aria-label="Promo code"><button class="btn alt">Apply</button></form><a class="btn" style="width:100%" href="#checkout">Go to checkout</a>`}</aside>`;
}

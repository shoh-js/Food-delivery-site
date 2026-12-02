// Page: My Orders
V.orders = function () {
  const u = user();
  if (!u)
    return `<div class="pg"><section><h2>My orders</h2><p>Log in to see your orders.</p><a class="btn" href="#login">Log in</a></section></div>`;
  const L = D.orders.filter((o) => o.uid === u.id).reverse(),
    ST = ["Placed", "Preparing", "On the way", "Delivered"];
  return `<div class="pg"><section><h2>My orders</h2>${L.length ? L.map((o) => `<div class="box" style="margin-bottom:14px"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px"><b>Order #${o.id}</b><span class="badge s-${o.st.replace(/ /g, "-")}">${o.st}</span></div><small>${o.date} · ${o.pm === "card" ? "Paid by card" : "Cash on delivery"}</small>${o.st !== "Cancelled" ? `<div class="steps">${ST.map((s, k) => `<i class="${k <= ST.indexOf(o.st) ? "on" : ""}" title="${s}"></i>`).join("")}</div>` : ""}<p>${o.it.map((x) => `${x.e} ${esc(x.n)} × ${x.q}`).join("<br>")}</p><b>Total ${$$(o.t)}</b> ${o.st === "Placed" ? `<button class="btn alt sm" data-a="cancel" data-id="${o.id}">Cancel</button>` : ""}${o.st === "Delivered" && !o.rv ? `<form class="f" data-f="rv" data-id="${o.id}" style="margin-top:12px;grid-template-columns:110px 1fr auto"><select name="r" aria-label="Rating"><option value="5">★★★★★</option><option value="4">★★★★</option><option value="3">★★★</option><option value="2">★★</option><option value="1">★</option></select><input name="t" placeholder="How was your food?" required><button class="btn sm">Post review</button></form>` : ""}</div>`).join("") : `<p>No orders yet.</p><a class="btn" href="#menu">Order something</a>`}</section></div>`;
};

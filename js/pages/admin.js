// Page: Admin dashboard
V.admin = function () {
  const u = user();
  if (!u || u.role !== "admin")
    return `<div class="pg"><section><h2>Admin only</h2><p>Log in with an admin account to manage the store.</p><a class="btn" href="#login">Log in</a></section></div>`;
  const T = ["overview", "items", "categories", "orders", "customers"],
    rev = D.orders.filter((o) => o.st !== "Cancelled").reduce((a, o) => a + o.t, 0);
  let b = "";
  if (S.tab === "overview")
    b = `<div class="kpi"><div class="box">Orders<b>${D.orders.length}</b></div><div class="box">Revenue<b>${$$(rev)}</b></div><div class="box">Dishes<b>${D.items.length}</b></div><div class="box">Customers<b>${D.users.filter((x) => x.role !== "admin").length}</b></div></div>`;
  if (S.tab === "items") {
    const e = item(S.edit) || { n: "", e: "🍽️", c: D.cats[0]?.id, p: "", o: 0, d: "" };
    b = `<form class="box f" data-f="item" style="margin-bottom:16px"><b>${S.edit ? "Edit dish" : "Add a dish"}</b><div class="g2"><label>Name<input name="n" value="${esc(e.n)}" required></label><label>Emoji<input name="e" value="${e.e}" required></label></div><div class="g2"><label>Category<select name="c">${D.cats.map((c) => `<option value="${c.id}" ${c.id === e.c ? "selected" : ""}>${esc(c.n)}</option>`).join("")}</select></label><label>Price<input name="p" type="number" step=".01" min="0" value="${e.p}" required></label></div><div class="g2"><label>Old price (optional, shows a discount)<input name="o" type="number" step=".01" min="0" value="${e.o || ""}"></label><label>Description<input name="d" value="${esc(e.d)}" required></label></div><div><button class="btn">${S.edit ? "Save changes" : "Add dish"}</button> ${S.edit ? '<button type="button" class="btn alt" data-a="ecan">Cancel</button>' : ""}</div></form><div class="box scroll"><table><tr><th>Dish</th><th>Category</th><th>Price</th><th></th></tr>${D.items.map((i) => `<tr><td>${i.e} ${esc(i.n)}</td><td>${esc(catn(i.c))}</td><td>${$$(i.p)}</td><td><button class="btn alt sm" data-a="iedit" data-id="${i.id}">Edit</button> <button class="btn hot sm" data-a="idel" data-id="${i.id}">Delete</button></td></tr>`).join("")}</table></div>`;
  }
  if (S.tab === "categories")
    b = `<form class="box f" data-f="cat" style="margin-bottom:16px;grid-template-columns:80px 1fr auto"><input name="e" placeholder="🍝" required aria-label="Emoji"><input name="n" placeholder="Category name" required aria-label="Name"><button class="btn">Add category</button></form><div class="box">${D.cats.map((c) => `<div class="row"><span class="e">${c.e}</span><div class="g">${esc(c.n)}</div><button class="btn hot sm" data-a="cdel" data-id="${c.id}">Delete</button></div>`).join("")}</div>`;
  if (S.tab === "orders")
    b = `<div class="box scroll"><table><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th></tr>${
      D.orders.length
        ? [...D.orders]
            .reverse()
            .map(
              (o) =>
                `<tr><td>#${o.id}<br><small>${o.date}</small></td><td>${esc(o.cn)}<br><small>${esc(o.ad)}</small></td><td>${o.it.map((x) => x.q + "× " + esc(x.n)).join("<br>")}</td><td>${$$(o.t)}</td><td><select data-a="ost" data-id="${o.id}" aria-label="Status">${["Placed", "Preparing", "On the way", "Delivered", "Cancelled"].map((s) => `<option ${s === o.st ? "selected" : ""}>${s}</option>`).join("")}</select></td></tr>`,
            )
            .join("")
        : '<tr><td colspan="5">No orders yet.</td></tr>'
    }</table></div>`;
  if (S.tab === "customers")
    b = `<div class="box scroll"><table><tr><th>Name</th><th>Email</th><th>Orders</th><th></th></tr>${
      D.users
        .filter((x) => x.role !== "admin")
        .map(
          (x) =>
            `<tr><td>${esc(x.n)}</td><td>${esc(x.e)}</td><td>${D.orders.filter((o) => o.uid === x.id).length}</td><td><button class="btn alt sm" data-a="ublk" data-id="${x.id}">${x.on ? "Block" : "Unblock"}</button></td></tr>`,
        )
        .join("") || '<tr><td colspan="4">No customers yet.</td></tr>'
    }</table></div>`;
  return `<div class="pg"><section><h2>Admin dashboard</h2><div class="tabs">${T.map((t) => `<button class="chip ${S.tab === t ? "on" : ""}" data-a="tab" data-id="${t}">${t[0].toUpperCase() + t.slice(1)}</button>`).join("")}</div>${b}</section></div>`;
};

// Events: all forms (login, register, checkout, admin ...)
document.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = e.target,
    k = f.dataset.f,
    v = Object.fromEntries(new FormData(f)),
    m = (t) => {
      const x = $("#msg");
      if (x) x.textContent = t;
    };
  if (k === "hs") {
    S.q = $("#hq").value;
    S.cat = "all";
    location.hash = "menu";
  }
  if (k === "contact") {
    f.reset();
    toast("Message sent. We’ll reply within a day.");
  }
  if (k === "login") {
    const u = D.users.find((x) => x.e === v.e.trim().toLowerCase() && x.pw === v.p);
    if (!u) return m("Email or password is incorrect.");
    if (!u.on) return m("This account is blocked. Contact support.");
    D.me = u.id;
    save();
    location.hash = u.role === "admin" ? "admin" : D.cart && count() ? "cart" : "home";
    go();
  }
  if (k === "reg") {
    const em = v.e.trim().toLowerCase();
    if (D.users.some((x) => x.e === em)) return m("That email is already registered.");
    const u = { id: Date.now(), n: v.n.trim(), e: em, pw: v.p, role: "user", on: 1 };
    D.users.push(u);
    D.me = u.id;
    save();
    toast("Welcome, " + u.n + "!");
    location.hash = "menu";
    go();
  }
  if (k === "cp") {
    const c = v.c.trim().toUpperCase();
    D.coupon = c === "SAVE10" ? c : "";
    save();
    toast(D.coupon ? "Promo applied: 10% off" : "That code isn’t valid");
    go();
  }
  if (k === "co") {
    const u = user();
    if (v.pm === "card") {
      const n = v.cn.replace(/\s/g, "");
      if (!/^\d{13,19}$/.test(n) || !luhn(n)) return m("Enter a valid card number.");
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(v.ex)) return m("Expiry must look like 08/29.");
      if (!/^\d{3,4}$/.test(v.cv)) return m("Enter the 3 or 4 digit CVC.");
    }
    const T = totals(),
      o = {
        id: String(Date.now()).slice(-6),
        uid: u.id,
        cn: v.n,
        ad: v.ad,
        pm: v.pm,
        t: T.t,
        st: "Placed",
        date: new Date().toLocaleString(),
        it: Object.keys(D.cart)
          .filter((i) => item(i))
          .map((i) => ({ n: item(i).n, e: item(i).e, q: D.cart[i] })),
      };
    D.orders.push(o);
    D.cart = {};
    D.coupon = "";
    save();
    toast("Order placed. Thank you!");
    location.hash = "orders";
    go();
  }
  if (k === "rv") {
    D.reviews.push({ n: user().n, r: +v.r, t: v.t });
    D.orders.find((o) => o.id === f.dataset.id).rv = 1;
    save();
    toast("Thanks for your review!");
    go();
  }
  if (k === "item") {
    const d = { n: v.n, e: v.e, c: v.c, p: +v.p, o: +v.o > +v.p ? +v.o : 0, d: v.d };
    if (S.edit) Object.assign(item(S.edit), d);
    else D.items.push({ id: D.nid++, h: Math.floor(Math.random() * 360), r: 4.5, ...d });
    S.edit = 0;
    save();
    toast("Saved");
    go();
  }
  if (k === "cat") {
    D.cats.push({ id: v.n.toLowerCase().replace(/\W+/g, "-") || "c" + Date.now(), n: v.n, e: v.e });
    save();
    go();
  }
});

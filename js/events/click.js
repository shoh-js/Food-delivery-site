// Events: all button clicks (data-a="...")
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-a]");
  if (!b) return;
  const a = b.dataset.a,
    id = b.dataset.id,
    re = () => {
      save();
      go();
    };
  if (a === "nav") return $("#links").classList.toggle("open");
  if (a === "add") {
    D.cart[id] = (D.cart[id] || 0) + 1;
    save();
    head();
    toast("Added to cart");
  }
  if (a === "inc") {
    D.cart[id]++;
    re();
  }
  if (a === "dec") {
    if (--D.cart[id] < 1) delete D.cart[id];
    re();
  }
  if (a === "rm") {
    delete D.cart[id];
    re();
  }
  if (a === "cat") {
    S.cat = id;
    S.q = "";
    if (location.hash === "#menu") go();
    else location.hash = "menu";
  }
  if (a === "cat2") {
    S.cat = id;
    grid();
  }
  if (a === "out") {
    D.me = 0;
    save();
    location.hash = "home";
    go();
  }
  if (a === "cancel") {
    D.orders.find((o) => o.id === id).st = "Cancelled";
    re();
  }
  if (a === "tab") {
    S.tab = id;
    S.edit = 0;
    go();
  }
  if (a === "ecan") {
    S.edit = 0;
    go();
  }
  if (a === "iedit") {
    S.edit = +id;
    go();
  }
  if (a === "idel" && confirm("Delete this dish?")) {
    D.items = D.items.filter((i) => i.id != id);
    delete D.cart[id];
    re();
  }
  if (a === "cdel") {
    if (D.items.some((i) => i.c === id)) return toast("Move or delete its dishes first");
    D.cats = D.cats.filter((c) => c.id !== id);
    re();
  }
  if (a === "ublk") {
    const u = D.users.find((x) => x.id == id);
    u.on = u.on ? 0 : 1;
    re();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.dataset.a === "cat") e.target.click();
});

// Events: select, checkbox and search input
document.addEventListener("change", (e) => {
  const t = e.target;
  if (t.dataset.a === "ost") {
    D.orders.find((o) => o.id === t.dataset.id).st = t.value;
    save();
    toast("Order updated");
  }
  if (t.id === "ms") {
    S.sort = t.value;
    grid();
  }
  if (t.id === "mo") {
    S.off = t.checked;
    grid();
  }
});
document.addEventListener("input", (e) => {
  if (e.target.id === "mq") {
    S.q = e.target.value;
    grid();
  }
});

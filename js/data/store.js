// Store: starter data, saving to localStorage, cart totals
function seed() {
  return {
    cats: SEED_CATS, items: SEED_ITEMS, reviews: SEED_REVIEWS,
    users: [{ id: 1, n: "Admin", e: "admin@basil.co", pw: "admin123", role: "admin", on: 1 }],
    orders: [], cart: {}, me: 0, coupon: "", nid: 13,
  };
}
let D;
try {
  D = JSON.parse(localStorage.getItem(K));
} catch (e) {}
D = D || seed();
const save = () => {
  try {
    localStorage.setItem(K, JSON.stringify(D));
  } catch (e) {}
};
const S = { q: "", cat: "all", sort: "pop", off: false, tab: "overview", edit: 0, msg: "" };
const item = (id) => D.items.find((i) => i.id == id),
  user = () => D.users.find((u) => u.id == D.me && u.on),
  catn = (id) => (D.cats.find((c) => c.id == id) || { n: id }).n;
const toast = (m) => {
  const t = $("#toast");
  t.textContent = m;
  t.classList.add("on");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove("on"), 2200);
};
const count = () => Object.values(D.cart).reduce((a, b) => a + b, 0);
function totals() {
  let s = 0;
  for (const id in D.cart) {
    const i = item(id);
    if (i) s += i.p * D.cart[id];
  }
  const disc = D.coupon === "SAVE10" ? s * 0.1 : 0,
    ship = !s || s - disc >= 30 ? 0 : 3.5,
    tax = (s - disc) * 0.08;
  return { s, disc, ship, tax, t: s - disc + ship + tax };
}

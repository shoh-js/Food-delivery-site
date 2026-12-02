// Navbar: header markup (renderNavbar) and live updates (head)
function renderNavbar() {
  $("#site-header").innerHTML = `<div class="w nav">
    <a class="logo" href="#home">Basil &amp; Co.</a>
    <nav class="links" id="links">
      <a href="#home">Home</a><a href="#menu">Menu</a><a href="#categories">Categories</a>
      <a href="#offers">Offers</a><a href="#about">About Us</a><a href="#contact">Contact Us</a>
      <span id="mlinks" class="only-m"></span>
    </nav>
    <div class="side" id="side"></div>
    <button class="btn alt sm burger" data-a="nav" aria-label="Menu">☰</button>
  </div>`;
}
function head() {
  const u = user();
  $("#side").innerHTML =
    themeSwitch() +
    `<a class="btn alt sm cartb" href="#cart" aria-label="Cart">🛒${count() ? `<b>${count()}</b>` : ""}</a>` +
    (u
      ? `${u.role === "admin" ? '<a class="btn alt sm hide-m" href="#admin">Admin</a>' : ""}<a class="btn alt sm hide-m" href="#orders">My Orders</a><button class="btn sm" data-a="out">Log out</button>`
      : `<a class="btn alt sm hide-m" href="#login">Login</a><a class="btn sm" href="#register">Register</a>`);
  const r = location.hash.slice(1) || "home";
  document
    .querySelectorAll(".links a")
    .forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + r));
  $("#mlinks").innerHTML = u
    ? `${u.role === "admin" ? '<a href="#admin">Admin</a>' : ""}<a href="#orders">My Orders</a>`
    : '<a href="#login">Login</a>';
  $("#links").classList.remove("open");
}

// Home section: newsletter sign-up
const newsletter = () => `<section><div class="news"><div><h2>Get deals in your inbox</h2>
  <p>Join our list for weekly offers and new dishes.</p></div>
  <form data-f="news"><input type="email" placeholder="you@example.com" aria-label="Email" required>
  <button class="btn">Subscribe</button></form></div></section>`;
document.addEventListener("submit", (e) => {
  if (e.target.dataset.f !== "news") return;
  e.preventDefault();
  e.target.reset();
  toast("Thanks for subscribing!");
});

// Pages: About Us and Contact Us
V.about = function () {
  return `<div class="pg"><section class="narrow" style="max-width:700px;margin:0"><h2>About Basil &amp; Co.</h2><p>We started in 2021 with one kitchen and a simple promise: restaurant-quality food that arrives hot. Today we work with local chefs, cook to order, and deliver in about 30 minutes.</p><p>Every dish is made with fresh ingredients, packed in recyclable containers, and tracked from the kitchen to your door.</p></section></div>`;
};
V.contact = function () {
  return `<div class="pg"><section class="narrow"><h2>Contact us</h2><form class="f" data-f="contact"><label>Name<input required></label><label>Email<input type="email" required></label><label>Message<textarea rows="4" required></textarea></label><button class="btn">Send message</button></form><p class="mut">Phone: +998 71 000 00 00 · Support@basil.co</p></section></div>`;
};

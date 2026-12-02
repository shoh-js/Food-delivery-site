// Home section: frequently asked questions
const FAQ = [
  ["How long does delivery take?", "Usually around 30 minutes, depending on distance and how busy the kitchen is."],
  ["Is delivery free?", "Delivery is free on orders over $30. Otherwise it is $3.50."],
  ["How do I use a promo code?", "Enter SAVE10 in your cart and press Apply to get 10% off."],
  ["Can I cancel an order?", "Yes, while its status is Placed. Open My Orders and press Cancel."],
  ["Which payment methods do you accept?", "Credit or debit card, and cash on delivery."],
];
const faq = () => `<section><h2>Frequently asked questions</h2><div class="faq">${FAQ.map(
  (q) => `<details><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join("")}</div></section>`;

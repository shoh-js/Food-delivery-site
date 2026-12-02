// Menu data: categories, dishes and starter reviews
const SEED_CATS = [
  {id: "burgers", n: "Burgers", e: "🍔"},
  {id: "pizza", n: "Pizza", e: "🍕"},
  {id: "sushi", n: "Sushi", e: "🍣"},
  {id: "salads", n: "Salads", e: "🥗"},
  {id: "desserts", n: "Desserts", e: "🍰"},
  {id: "drinks", n: "Drinks", e: "🥤"},
];
const SEED_ITEMS = [
  {id: 1, n: "Smoky BBQ Burger", c: "burgers", p: 9.5, o: 11.5, e: "🍔", h: 25, d: "Beef patty, cheddar, onion rings, smoky BBQ sauce.", r: 4.8},
  {id: 2, n: "Crispy Chicken Burger", c: "burgers", p: 8.9, o: 0, e: "🍗", h: 35, d: "Buttermilk-fried chicken, slaw, pickles, garlic mayo.", r: 4.6},
  {id: 3, n: "Margherita Pizza", c: "pizza", p: 11, o: 0, e: "🍕", h: 8, d: "Tomato, fresh mozzarella and basil on a stone-baked base.", r: 4.7},
  {id: 4, n: "Pepperoni Feast", c: "pizza", p: 13.5, o: 15.5, e: "🍕", h: 10, d: "Double pepperoni, mozzarella, chili honey drizzle.", r: 4.9},
  {id: 5, n: "Salmon Nigiri Set", c: "sushi", p: 14, o: 0, e: "🍣", h: 12, d: "Eight pieces of fresh salmon nigiri with wasabi and ginger.", r: 4.8},
  {id: 6, n: "Dragon Roll", c: "sushi", p: 12.5, o: 14, e: "🍱", h: 150, d: "Shrimp tempura, avocado, eel sauce, sesame.", r: 4.5},
  {id: 7, n: "Greek Salad", c: "salads", p: 8, o: 0, e: "🥗", h: 120, d: "Tomato, cucumber, olives, feta, oregano dressing.", r: 4.4},
  {id: 8, n: "Chicken Caesar", c: "salads", p: 9.2, o: 0, e: "🥬", h: 100, d: "Grilled chicken, romaine, parmesan, croutons.", r: 4.3},
  {id: 9, n: "Chocolate Lava Cake", c: "desserts", p: 6.5, o: 0, e: "🍫", h: 20, d: "Warm dark chocolate cake with a molten center.", r: 4.9},
  {id: 10, n: "Tiramisu", c: "desserts", p: 6, o: 7.5, e: "🍮", h: 40, d: "Espresso-soaked sponge with mascarpone cream.", r: 4.7},
  {id: 11, n: "Fresh Lemonade", c: "drinks", p: 3.5, o: 0, e: "🍋", h: 55, d: "Pressed lemons, mint, a touch of cane sugar.", r: 4.2},
  {id: 12, n: "Mango Smoothie", c: "drinks", p: 4.5, o: 0, e: "🥭", h: 45, d: "Ripe mango, yogurt, and a squeeze of lime.", r: 4.6},
];
const SEED_REVIEWS = [
  {n: "Aziza K.", r: 5, t: "Hot, fast, and the burger was massive."},
  {n: "Timur R.", r: 5, t: "Best sushi set in town. Arrived in 25 minutes."},
  {n: "Dana M.", r: 4, t: "Great salads. I’d love even more desserts."},
];

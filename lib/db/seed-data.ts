export type SeedCategory = {
  slug: string;
  name: string;
  description: string;
  /** [name, price in INR, description] */
  products: [string, number, string][];
};

export const seedCategories: SeedCategory[] = [
  {
    slug: "electronics",
    name: "Electronics",
    description: "Audio, wearables and everyday gadgets.",
    products: [
      [
        "Wireless Earbuds Pro",
        4999,
        "Noise-cancelling earbuds with 30 hours of battery life.",
      ],
      [
        "Bluetooth Speaker Mini",
        2499,
        "Pocket-sized speaker with deep bass and a splash-proof body.",
      ],
      [
        "Smart Watch Active",
        7999,
        "Fitness tracking, heart-rate monitor and a 7-day battery.",
      ],
      [
        "USB-C Fast Charger 65W",
        1799,
        "Compact GaN charger for laptops, phones and tablets.",
      ],
      [
        "Mechanical Keyboard 75%",
        5999,
        "Hot-swappable switches with a compact 75% layout.",
      ],
      [
        "Wireless Mouse Silent",
        1299,
        "Silent-click ergonomic mouse with 18-month battery.",
      ],
      [
        "Portable Power Bank 20000mAh",
        2199,
        "Dual-port power bank with fast charging.",
      ],
      [
        "4K Webcam Streamer",
        6499,
        "Autofocus 4K webcam with a built-in noise-reducing mic.",
      ],
    ],
  },
  {
    slug: "home-kitchen",
    name: "Home & Kitchen",
    description: "Cookware, appliances and small upgrades for every room.",
    products: [
      [
        "Cast Iron Skillet 10 inch",
        2299,
        "Pre-seasoned skillet that works on any hob or oven.",
      ],
      [
        "Stainless Steel Water Bottle",
        899,
        "Double-walled bottle that keeps drinks cold for 24 hours.",
      ],
      [
        "Ceramic Dinner Set 16 pc",
        3499,
        "Matte-finish dinner set for four, dishwasher safe.",
      ],
      [
        "Electric Kettle 1.5L",
        1499,
        "Fast-boil kettle with auto shut-off and a keep-warm mode.",
      ],
      [
        "Bamboo Chopping Board",
        699,
        "Large, knife-friendly board with a juice groove.",
      ],
      [
        "French Press Coffee Maker",
        1199,
        "Borosilicate glass press that brews four cups.",
      ],
      [
        "Aroma Diffuser Lamp",
        1599,
        "Ultrasonic diffuser with a warm ambient light.",
      ],
      ["Memory Foam Pillow", 1899, "Contoured pillow with a washable cover."],
    ],
  },
  {
    slug: "fashion",
    name: "Fashion",
    description: "Everyday clothing and accessories.",
    products: [
      [
        "Classic Cotton T-Shirt",
        799,
        "Heavyweight cotton tee with a relaxed fit.",
      ],
      ["Slim Fit Denim Jeans", 2499, "Stretch denim in a dark indigo wash."],
      [
        "Leather Bifold Wallet",
        1299,
        "Full-grain leather wallet with RFID protection.",
      ],
      [
        "Canvas Everyday Backpack",
        2199,
        "20L backpack with a padded laptop sleeve.",
      ],
      ["Linen Summer Shirt", 1799, "Breathable linen shirt for warm days."],
      [
        "Running Sneakers Air",
        3999,
        "Lightweight sneakers with a responsive cushioned sole.",
      ],
      [
        "Polarized Sunglasses",
        1499,
        "UV400 polarized lenses in a lightweight frame.",
      ],
      ["Wool Blend Scarf", 999, "Soft, warm scarf in a herringbone weave."],
    ],
  },
  {
    slug: "fitness",
    name: "Fitness",
    description: "Gear for training at home or outdoors.",
    products: [
      [
        "Yoga Mat Non-Slip 6mm",
        1199,
        "Cushioned mat with a grippy, sweat-friendly surface.",
      ],
      [
        "Adjustable Dumbbell Set",
        5499,
        "Quick-change dumbbells from 2 to 20 kg.",
      ],
      [
        "Resistance Band Set",
        899,
        "Five bands from light to extra heavy, with a carry bag.",
      ],
      [
        "Jump Rope Speed",
        599,
        "Ball-bearing speed rope with an adjustable cable.",
      ],
      [
        "Foam Roller Deep Tissue",
        1099,
        "Textured roller for post-workout recovery.",
      ],
      [
        "Gym Duffel Bag 40L",
        1999,
        "Water-resistant duffel with a separate shoe compartment.",
      ],
      ["Protein Shaker 700ml", 399, "Leak-proof shaker with a mixing ball."],
      [
        "Fitness Tracker Band",
        2999,
        "Slim band with sleep, steps and SpO2 tracking.",
      ],
    ],
  },
  {
    slug: "books-stationery",
    name: "Books & Stationery",
    description: "Notebooks, pens and desk essentials.",
    products: [
      [
        "Hardcover Dotted Notebook A5",
        599,
        "192 pages of 120gsm paper that resists ghosting.",
      ],
      [
        "Fountain Pen Starter Set",
        1499,
        "Smooth steel-nib pen with five ink cartridges.",
      ],
      [
        "Gel Pen Pack of 12",
        349,
        "Quick-dry 0.5mm gel pens in assorted colours.",
      ],
      [
        "Desk Organizer Wood",
        1299,
        "Compartments for pens, notes and a phone stand.",
      ],
      [
        "Weekly Planner 2027",
        699,
        "Undated-friendly weekly layout with a goals section.",
      ],
      [
        "Sticky Notes Assorted 600",
        249,
        "Six colours, repositionable adhesive.",
      ],
      [
        "Hardbound Sketchbook A4",
        899,
        "Heavy 150gsm paper for pencil, ink and light wash.",
      ],
      [
        "LED Desk Lamp Dimmable",
        1999,
        "Three colour temperatures with a USB charging port.",
      ],
    ],
  },
];

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

/** Deterministic stock so repeated seeds look the same; a few items are out of stock on purpose. */
export const stockFor = (index: number) =>
  index % 9 === 4 ? 0 : 5 + ((index * 7) % 46);

/** Placeholder images (stable per slug). Swap for real assets later. */
export const imagesFor = (slug: string) =>
  [1, 2, 3].map((n) => `https://picsum.photos/seed/${slug}-${n}/1000/1000`);

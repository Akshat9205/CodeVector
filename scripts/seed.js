require("dotenv").config();
const mongoose = require("mongoose");
const Product = require("../models/Product");

const categories = [
  "Books",
  "Electronics",
  "Clothing",
  "Sports",
  "Grocery",
];

const adjectives = [
  "Premium", "Deluxe", "Compact", "Ultra", "Smart",
  "Pro", "Elite", "Classic", "Advanced", "Essential",
  "Portable", "Heavy Duty", "Wireless", "Eco", "Vintage",
];

const nouns = {
  Books:       ["Novel", "Encyclopedia", "Handbook", "Guide", "Textbook", "Journal", "Atlas", "Diary"],
  Electronics: ["Headphones", "Keyboard", "Mouse", "Monitor", "Speaker", "Charger", "Router", "Tablet"],
  Clothing:    ["T-Shirt", "Jeans", "Jacket", "Hoodie", "Shoes", "Cap", "Sneakers", "Sweater"],
  Sports:      ["Dumbbell", "Yoga Mat", "Cycle", "Gloves", "Racket", "Treadmill", "Jump Rope", "Helmet"],
  Grocery:     ["Olive Oil", "Pasta", "Granola", "Honey", "Spices Set", "Green Tea", "Protein Bar", "Instant Coffee"],
};

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("✅ Connected to MongoDB");

  // Drop existing products
  await Product.deleteMany({});
  console.log("🗑️  Cleared existing products");

  const TOTAL    = 200000;
  const BATCH_SZ = 5000;
  let   inserted = 0;

  console.log(`🌱 Seeding ${TOTAL.toLocaleString()} products in batches of ${BATCH_SZ}...`);

  for (let b = 0; b < TOTAL / BATCH_SZ; b++) {
    const batch = [];

    for (let i = 0; i < BATCH_SZ; i++) {
      const category = categories[Math.floor(Math.random() * categories.length)];
      const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
      const noun      = nouns[category][Math.floor(Math.random() * nouns[category].length)];
      const serial    = inserted + i + 1;

      batch.push({
        name:     `${adjective} ${noun} #${serial}`,
        category,
        price:    Math.floor(Math.random() * 49900) / 100 + 1, // ₹1 – ₹499
      });
    }

    await Product.insertMany(batch, { ordered: false });
    inserted += BATCH_SZ;

    if (inserted % 20000 === 0) {
      console.log(`   📦 Inserted ${inserted.toLocaleString()} / ${TOTAL.toLocaleString()}`);
    }
  }

  console.log(`✅ Done! ${inserted.toLocaleString()} products seeded.`);
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});

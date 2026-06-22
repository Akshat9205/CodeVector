const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: String,
    category: String,
    price: Number,
  },
  {
    timestamps: true,
  }
);

// Compound index for efficient cursor-based pagination (newest first)
productSchema.index({ createdAt: -1, _id: -1 });

const Product = mongoose.model("Product", productSchema);

module.exports = Product;

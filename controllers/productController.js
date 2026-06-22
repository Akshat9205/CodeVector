const mongoose = require("mongoose");
const Product  = require("../models/Product");

const PAGE_LIMIT = 20;

/**
 * GET /products
 * Query params:
 *   cursor   – base64-encoded JSON {createdAt, _id} from previous page's last item
 *   category – optional category filter
 */
exports.getProducts = async (req, res) => {
  try {
    const { cursor, category } = req.query;

    // ── Build the filter query ────────────────────────────────────────────────
    const filter = {};

    // Category filter
    if (category && category !== "All") {
      filter.category = category;
    }

    // Cursor filter — NEVER use skip()
    // We encode {createdAt, _id} as a base64 string so it's URL-safe.
    if (cursor) {
      const decoded   = JSON.parse(Buffer.from(cursor, "base64").toString("utf8"));
      const cursorId  = new mongoose.Types.ObjectId(decoded._id);
      const cursorTs  = new Date(decoded.createdAt);

      // Fetch items strictly "before" the last seen document
      // (same createdAt but smaller _id  OR  earlier createdAt)
      filter.$or = [
        { createdAt: cursorTs,  _id: { $lt: cursorId } },
        { createdAt: { $lt: cursorTs } },
      ];
    }

    // ── Query — sort by compound index, limit to PAGE_LIMIT + 1 ──────────────
    const products = await Product.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .limit(PAGE_LIMIT + 1)      // fetch one extra to know if a next page exists
      .lean();

    // ── Determine next cursor ─────────────────────────────────────────────────
    let nextCursor = null;
    if (products.length > PAGE_LIMIT) {
      products.pop();             // remove the extra item
      const last    = products[products.length - 1];
      nextCursor    = Buffer.from(
        JSON.stringify({ createdAt: last.createdAt, _id: last._id })
      ).toString("base64");
    }

    // ── Render ────────────────────────────────────────────────────────────────
    res.render("index", {
      products,
      nextCursor,
      currentCategory: category || "All",
    });
  } catch (err) {
    console.error("❌ getProducts error:", err);
    res.status(500).send("Server Error");
  }
};

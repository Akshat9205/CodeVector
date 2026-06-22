# 🚀 Product Browser – Scalable Product Listing Backend

A high-performance product browsing application built using **MongoDB, Express.js, EJS, and Node.js**, designed to efficiently handle **200,000+ products** with fast filtering and pagination while maintaining data consistency even when products are continuously added or updated.

---

## 📌 Overview

This project was developed for the **CodeVector Internship Take-Home Assignment**.

The goal was to design a backend capable of:

✅ Browsing large product datasets (~200,000 products)

✅ Displaying newest products first

✅ Filtering by category

✅ Fast pagination at scale

✅ Preventing duplicate or missing products while data changes

✅ Supporting real-world production scenarios

---

## ✨ Key Features

### 📦 Product Management

* 200,000+ generated products
* Unique product IDs
* Product categories
* Product pricing
* Created and updated timestamps

### ⚡ High Performance Pagination

Instead of traditional offset pagination (`skip()`), this application uses **Cursor-Based Pagination (Keyset Pagination)**.

Benefits:

* Faster queries on large datasets
* Stable pagination
* No duplicate records
* No missing records
* Better scalability

### 🔍 Category Filtering

Users can browse products by category:

* Electronics
* Fashion
* Books
* Sports
* Home
* Others

### 🌐 Simple Product Browser UI

Built using EJS for lightweight server-side rendering.

---

# 🏗️ Tech Stack

| Layer     | Technology    |
| --------- | ------------- |
| Database  | MongoDB Atlas |
| Backend   | Node.js       |
| Framework | Express.js    |
| Frontend  | EJS           |
| ODM       | Mongoose      |
| Hosting   | Render        |

---

# 📊 Architecture

```text
Client Browser
      │
      ▼
EJS Frontend
      │
      ▼
Express.js API
      │
      ▼
MongoDB Atlas
```

---

# ⚡ Why Cursor Pagination?

A common approach is:

```javascript
Product.find()
  .skip(100000)
  .limit(20);
```

However, this approach becomes inefficient as datasets grow.

### Problems with Offset Pagination

❌ Slower for large datasets

❌ Database scans skipped records

❌ Can show duplicate products

❌ Can miss products when new data arrives

---

### Solution: Cursor Pagination

This project uses:

```javascript
Product.find({
  _id: { $lt: cursor }
})
.sort({
  createdAt: -1,
  _id: -1
})
.limit(20);
```

### Advantages

✅ Consistent results

✅ Better scalability

✅ Index-friendly

✅ Handles changing data correctly

✅ Production-ready approach

---

# 🗄️ Database Schema

```javascript
{
  name: String,
  category: String,
  price: Number,
  createdAt: Date,
  updatedAt: Date
}
```

### Database Index

```javascript
productSchema.index({
  createdAt: -1,
  _id: -1
});
```

This index significantly improves query performance for sorting and pagination.

---

# 🔌 API Endpoints

### Get Products

```http
GET /products
```

Returns the first page of products.

---

### Filter Products

```http
GET /products?category=Electronics
```

Returns products from a specific category.

---

### Cursor Pagination

```http
GET /products?cursor=<cursor>
```

Returns the next set of products.

---

# 📄 Example Response

```json
{
  "products": [...],
  "nextCursor": "685f0b5d5af4c4dcb2b4d912"
}
```

---

# 📈 Product Seeder

The project includes a bulk seeding script that generates approximately **200,000 products**.

Generated Fields:

* Product Name
* Category
* Price
* Created Timestamp
* Updated Timestamp

Run Seeder:

```bash
node scripts/seed.js
```

Bulk insertion is used to avoid slow record-by-record database writes.

---

# 🚀 Local Setup

### Clone Repository

```bash
git clone <repository-url>
cd product-browser
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create `.env`

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### Run Application

```bash
npm run dev
```

Open:

```text
http://localhost:5000
```

---

# 🌍 Deployment

### Backend

Hosted on Render

### Database

Hosted on MongoDB Atlas

---

# 🔮 Future Improvements

With additional development time, I would add:

* Full-text product search
* Redis caching
* Infinite scrolling
* API rate limiting
* Unit and integration testing
* Docker support
* CI/CD pipeline

---

# 🤖 AI Usage

AI tools were used to accelerate development, validate architectural choices, and assist with documentation.

All generated code was reviewed, tested, and understood before integration.

The most important engineering decision was selecting **Cursor-Based Pagination** over **Offset Pagination** to ensure both performance and correctness on large, continuously changing datasets.

---

# 👨‍💻 Author

**Akshat Agarwal**

Built as part of the CodeVector Internship Assessment.

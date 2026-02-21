// seed.js
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");
const User = require("./models/User");
const Vendor = require("./models/Vendor");

dotenv.config();

const MONGO_URI =
  process.env.MONGO_URI || "mongodb://localhost:27017/multivendor";

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log("✅ DB Connected");

  await Product.deleteMany({});
  await Vendor.deleteMany({});
  await User.deleteMany({});

  // ================= USERS =================
  const vendorUser1 = await User.create({
    name: "Vendor One",
    email: "vendor1@example.com",
    password: "vendorpass",
    role: "vendor",
  });

  const vendorUser2 = await User.create({
    name: "Vendor Two",
    email: "vendor2@example.com",
    password: "vendorpass",
    role: "vendor",
  });

  await User.create([
    { name: "Alice", email: "alice@example.com", password: "test123", role: "buyer" },
    { name: "Bob", email: "bob@example.com", password: "test123", role: "buyer" },
    { name: "Admin", email: "admin@example.com", password: "admin123", role: "admin" },
  ]);

  // ================= VENDORS =================
  const vendor1 = await Vendor.create({
    name: "TechStore",
    description: "Electronics and gadgets",
    user: vendorUser1._id, // ✅ REQUIRED
  });

  const vendor2 = await Vendor.create({
    name: "FashionHub",
    description: "Trendy fashion and accessories",
    user: vendorUser2._id, // ✅ REQUIRED
  });

  // ================= PRODUCTS =================
  await Product.create([
    {
      name: "Smartphone",
      description: "Latest 5G smartphone",
      price: 499,
      stock: 20,
      vendor: vendor1._id,
      image: "https://via.placeholder.com/300x200?text=Smartphone",
    },
    {
      name: "Wireless Headphones",
      description: "Noise-cancelling headphones",
      price: 99,
      stock: 50,
      vendor: vendor1._id,
      image: "https://via.placeholder.com/300x200?text=Headphones",
    },
    {
      name: "Laptop",
      description: "Lightweight laptop",
      price: 899,
      stock: 15,
      vendor: vendor1._id,
      image: "https://via.placeholder.com/300x200?text=Laptop",
    },
    {
      name: "Sneakers",
      description: "Comfortable running shoes",
      price: 59,
      stock: 30,
      vendor: vendor2._id,
      image: "https://via.placeholder.com/300x200?text=Sneakers",
    },
    {
      name: "Jacket",
      description: "Warm and trendy jacket",
      price: 79,
      stock: 18,
      vendor: vendor2._id,
      image: "https://via.placeholder.com/300x200?text=Jacket",
    },
  ]);

  console.log("🔥 Demo data seeded successfully");
  process.exit();
}

seed();
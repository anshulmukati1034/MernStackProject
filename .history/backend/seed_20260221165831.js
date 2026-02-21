// Seed script to add demo users, vendors, and products
const mongoose = require('mongoose');
const Product = require('./models/Product');
const User = require('./models/User');
const Vendor = require('./models/Vendor');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/multivendor';

async function seed() {
  await mongoose.connect(MONGO_URI);
  await Product.deleteMany({});
  await User.deleteMany({});
  await Vendor.deleteMany({});

  // Create vendors
  const vendor1 = await Vendor.create({ name: 'TechStore', email: 'vendor1@example.com', password: 'vendorpass', description: 'Electronics and gadgets' });
  const vendor2 = await Vendor.create({ name: 'FashionHub', email: 'vendor2@example.com', password: 'vendorpass', description: 'Trendy fashion and accessories' });

  // Create products
  await Product.create([
    { name: 'Smartphone', description: 'Latest 5G smartphone', price: 499, stock: 20, vendor: vendor1._id, images: ['https://via.placeholder.com/300x200?text=Smartphone'] },
    { name: 'Wireless Headphones', description: 'Noise-cancelling headphones', price: 99, stock: 50, vendor: vendor1._id, images: ['https://via.placeholder.com/300x200?text=Headphones'] },
    { name: 'Laptop', description: 'Lightweight laptop for work and play', price: 899, stock: 15, vendor: vendor1._id, images: ['https://via.placeholder.com/300x200?text=Laptop'] },
    { name: 'Smartwatch', description: 'Track your fitness and notifications', price: 149, stock: 25, vendor: vendor1._id, images: ['https://via.placeholder.com/300x200?text=Smartwatch'] },
    { name: 'Sneakers', description: 'Comfortable running shoes', price: 59, stock: 30, vendor: vendor2._id, images: ['https://via.placeholder.com/300x200?text=Sneakers'] },
    { name: 'Backpack', description: 'Stylish and durable', price: 39, stock: 40, vendor: vendor2._id, images: ['https://via.placeholder.com/300x200?text=Backpack'] },
    { name: 'Jacket', description: 'Warm and trendy jacket', price: 79, stock: 18, vendor: vendor2._id, images: ['https://via.placeholder.com/300x200?text=Jacket'] },
    { name: 'Sunglasses', description: 'UV protection sunglasses', price: 25, stock: 60, vendor: vendor2._id, images: ['https://via.placeholder.com/300x200?text=Sunglasses'] }
  ]);

  // Create users
  await User.create([
    { name: 'Alice', email: 'alice@example.com', password: 'test123', role: 'buyer' },
    { name: 'Bob', email: 'bob@example.com', password: 'test123', role: 'buyer' },
    { name: 'Admin', email: 'admin@example.com', password: 'admin123', role: 'admin' }
  ]);

  console.log('Demo data seeded!');
  process.exit();
}

seed();

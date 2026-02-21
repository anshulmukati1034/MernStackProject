exports.getVendorAnalytics = async (req, res) => {
  try {
    const Vendor = require('../models/Vendor');
    const Product = require('../models/Product');
    const Order = require('../models/Order');
    const vendor = await Vendor.findOne({ user: req.user._id });
    if (!vendor) return res.status(404).json({ message: 'Vendor profile not found' });
    const products = await Product.find({ vendor: vendor._id });
    const orders = await Order.find({ 'items.vendor': vendor._id });
    const totalSales = products.reduce((sum,p)=>sum+p.sales,0);
    const totalRevenue = vendor.totalRevenue;
    const productStats = products.map(p=>({ name:p.name, sales:p.sales, stock:p.stock, revenue:p.sales*p.price }));
    res.json({ totalSales, totalRevenue, productStats });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
const Vendor = require('../models/Vendor');
const User = require('../models/User');

exports.getVendorProfile = async (req, res) => {
  const v = await Vendor.findById(req.params.id).populate('user', 'name email');
  if (!v) return res.status(404).json({ message: 'Not found' });
  res.json(v);
};

exports.updateVendor = async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.params.id);
    if (!vendor) return res.status(404).json({ message: 'Not found' });
    // allow admin or vendor owner
    if (req.user.role !== 'admin' && vendor.user.toString() !== req.user._id.toString()) return res.status(403).json({ message: 'Forbidden' });
    Object.assign(vendor, req.body);
    await vendor.save();
    res.json(vendor);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getMyProducts = async (req, res) => {
  try {
    const Vendor = require('../models/Vendor');
    const Product = require('../models/Product');
    const vendor = await Vendor.findOne({ user: req.user._id });
    if (!vendor) return res.status(404).json({ message: 'Vendor profile not found' });
    const products = await Product.find({ vendor: vendor._id });
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

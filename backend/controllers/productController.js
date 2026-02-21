const Product = require('../models/Product');
const Vendor = require('../models/Vendor');

exports.listProducts = async (req, res) => {
  const q = req.query.q || '';
  const products = await Product.find({ name: new RegExp(q, 'i') }).populate('vendor');
  res.json(products);
};

exports.getProduct = async (req, res) => {
  const p = await Product.findById(req.params.id).populate('vendor');
  if (!p) return res.status(404).json({ message: 'Not found' });
  res.json(p);
};

exports.createProduct = async (req, res) => {
  try {
    const vendor = await Vendor.findOne({ user: req.user._id });
    if (!vendor) return res.status(400).json({ message: 'Vendor profile not found' });
    const data = { ...req.body, vendor: vendor._id };
    const product = await Product.create(data);
    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ message: 'Not found' });
    // ensure vendor owns product
    const vendor = await Vendor.findOne({ user: req.user._id });
    if (p.vendor.toString() !== vendor._id.toString() && req.user.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
    Object.assign(p, req.body);
    await p.save();
    res.json(p);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ message: 'Not found' });
    await p.remove();
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

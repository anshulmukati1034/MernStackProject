const Order = require('../models/Order');
const Product = require('../models/Product');
const Vendor = require('../models/Vendor');

exports.createOrder = async (req, res) => {
  const { items } = req.body; // [{ product: id, qty }]
  if (!items || !items.length) return res.status(400).json({ message: 'No items' });
  try {
    let total = 0;
    const populatedItems = [];
    for (let it of items) {
      const p = await Product.findById(it.product).populate('vendor');
      if (!p) return res.status(400).json({ message: 'Product not found' });
      if (p.stock < it.qty) return res.status(400).json({ message: `Insufficient stock for ${p.name}` });
      const vendor = await Vendor.findById(p.vendor._id);
      const commissionPercent = vendor.commissionPercent || Number(process.env.DEFAULT_COMMISSION_PERCENT) || 10;
      const lineTotal = p.price * it.qty;
      const commission = (lineTotal * commissionPercent) / 100;
      total += lineTotal;
      populatedItems.push({ product: p._id, vendor: vendor._id, price: p.price, qty: it.qty, commission });
    }
    const order = await Order.create({ buyer: req.user._id, items: populatedItems, total });
    // deduct stock and add sales and vendor revenue
    for (let it of populatedItems) {
      const p = await Product.findById(it.product);
      p.stock -= it.qty;
      p.sales += it.qty;
      await p.save();
      const v = await Vendor.findById(it.vendor);
      v.totalRevenue += (it.price * it.qty) - it.commission;
      await v.save();
    }
    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getOrder = async (req, res) => {
  const order = await Order.findById(req.params.id).populate('items.product').populate('items.vendor').populate('buyer');
  if (!order) return res.status(404).json({ message: 'Not found' });
  // restrict: buyer or vendor of any item or admin
  const user = req.user;
  if (user.role === 'admin' || order.buyer._id.toString() === user._id.toString()) return res.json(order);
  // vendor access if vendor owns any item
  const Vendor = require('../models/Vendor');
  const vendor = await Vendor.findOne({ user: user._id });
  if (vendor && order.items.some(i => i.vendor._id.toString() === vendor._id.toString())) return res.json(order);
  return res.status(403).json({ message: 'Forbidden' });
};

exports.listOrders = async (req, res) => {
  const user = req.user;
  if (user.role === 'admin') {
    const all = await Order.find().populate('buyer');
    return res.json(all);
  }
  if (user.role === 'buyer') {
    const mine = await Order.find({ buyer: user._id });
    return res.json(mine);
  }
  if (user.role === 'vendor') {
    const vendor = await Vendor.findOne({ user: user._id });
    const vendorOrders = await Order.find({ 'items.vendor': vendor._id }).populate('buyer');
    return res.json(vendorOrders);
  }
  res.json([]);
};

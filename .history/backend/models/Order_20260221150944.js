const mongoose = require('mongoose');
const OrderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' , required: true},
  vendor: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor', required: true },
  price: { type: Number, required: true },
  qty: { type: Number, required: true },
  commission: { type: Number, default: 0 }
});
const OrderSchema = new mongoose.Schema({
  buyer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [OrderItemSchema],
  total: { type: Number, required: true },
  status: { type: String, enum: ['pending','paid','shipped','completed','cancelled'], default: 'pending' }
}, { timestamps: true });
module.exports = mongoose.model('Order', OrderSchema);

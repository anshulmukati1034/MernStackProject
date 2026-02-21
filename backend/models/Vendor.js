const mongoose = require('mongoose');
const VendorSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  bio: { type: String },
  rating: { type: Number, default: 0 },
  ratingCount: { type: Number, default: 0 },
  totalRevenue: { type: Number, default: 0 },
  commissionPercent: { type: Number, default: 10 }
}, { timestamps: true });
module.exports = mongoose.model('Vendor', VendorSchema);

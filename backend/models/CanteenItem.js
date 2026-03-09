
const mongoose = require('mongoose');

const canteenItemSchema = mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  category: { type: String, enum: ['food', 'drink', 'snack'], default: 'food' },
  available: { type: Boolean, default: true },
  imageUrl: { type: String },
  popular: { type: Boolean, default: false },
  calories: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('CanteenItem', canteenItemSchema);

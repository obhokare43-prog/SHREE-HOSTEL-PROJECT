
const mongoose = require('mongoose');

const projectSchema = mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  imageUrl: { type: String },
  version: { type: String, default: '1.0.0' },
  isActive: { type: Boolean, default: true },
  category: { type: String, default: 'General' },
  priority: { type: Number, default: 1 }
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);

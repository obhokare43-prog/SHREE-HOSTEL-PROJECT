
const mongoose = require('mongoose');

const complaintSchema = mongoose.Schema({
  residentId: { type: String, required: true },
  roomNumber: { type: String, required: true },
  subject: { type: String, required: true },
  narrative: { type: String, required: true },
  zone: { type: String, required: true },
  status: { type: String, enum: ['pending', 'resolving', 'resolved'], default: 'pending' }
}, { timestamps: true });

module.exports = mongoose.model('Complaint', complaintSchema);

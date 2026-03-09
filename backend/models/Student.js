
const mongoose = require('mongoose');

const studentSchema = mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  course: { type: String },
  semester: { type: Number },
  admissionDate: { type: Date, default: Date.now },
  status: { type: String, enum: ['active', 'inactive', 'graduated'], default: 'active' },
  hostelType: { type: String },
  fees: {
    paid: { type: Number, default: 0 },
    total: { type: Number, default: 50000 },
    due: { type: Number }
  }
}, { timestamps: true });

studentSchema.pre('save', function(next) {
  this.fees.due = this.fees.total - this.fees.paid;
  next();
});

module.exports = mongoose.model('Student', studentSchema);

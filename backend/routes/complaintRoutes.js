
const express = require('express');
const router = express.Router();
const Complaint = require('../models/Complaint');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, async (req, res) => {
  const complaints = await Complaint.find({}).sort({ createdAt: -1 });
  res.json(complaints);
});

router.post('/', async (req, res) => {
  const complaint = new Complaint(req.body);
  const createdComplaint = await complaint.save();
  res.status(201).json(createdComplaint);
});

router.put('/:id', protect, async (req, res) => {
  const complaint = await Complaint.findById(req.params.id);
  if (complaint) {
    complaint.status = req.body.status;
    const updated = await complaint.save();
    res.json(updated);
  } else {
    res.status(404).json({ message: 'Complaint not found' });
  }
});

module.exports = router;


const express = require('express');
const router = express.Router();
const CanteenItem = require('../models/CanteenItem');
const { protect } = require('../middleware/authMiddleware');

router.get('/', async (req, res) => {
  const items = await CanteenItem.find({});
  res.json(items);
});

router.post('/', protect, async (req, res) => {
  const item = new CanteenItem(req.body);
  const createdItem = await item.save();
  res.status(201).json(createdItem);
});

router.put('/:id', protect, async (req, res) => {
  const item = await CanteenItem.findById(req.params.id);
  if (item) {
    Object.assign(item, req.body);
    const updatedItem = await item.save();
    res.json(updatedItem);
  } else {
    res.status(404).json({ message: 'Item not found' });
  }
});

router.delete('/:id', protect, async (req, res) => {
  const item = await CanteenItem.findById(req.params.id);
  if (item) {
    await item.deleteOne();
    res.json({ message: 'Item removed' });
  } else {
    res.status(404).json({ message: 'Item not found' });
  }
});

module.exports = router;

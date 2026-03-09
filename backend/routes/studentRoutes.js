
const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const { protect } = require('../middleware/authMiddleware');

router.get('/', protect, async (req, res) => {
  const students = await Student.find({});
  res.json(students);
});

router.post('/', async (req, res) => {
  const student = new Student(req.body);
  const createdStudent = await student.save();
  res.status(201).json(createdStudent);
});

router.put('/:id', protect, async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (student) {
    Object.assign(student, req.body);
    const updatedStudent = await student.save();
    res.json(updatedStudent);
  } else {
    res.status(404).json({ message: 'Student not found' });
  }
});

router.delete('/:id', protect, async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (student) {
    await student.deleteOne();
    res.json({ message: 'Student removed' });
  } else {
    res.status(404).json({ message: 'Student not found' });
  }
});

module.exports = router;

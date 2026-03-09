
const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const { protect } = require('../middleware/authMiddleware');

router.get('/', async (req, res) => {
  const projects = await Project.find({}).sort({ priority: -1 });
  res.json(projects);
});

router.post('/', protect, async (req, res) => {
  const project = new Project(req.body);
  const createdProject = await project.save();
  res.status(201).json(createdProject);
});

router.put('/:id', protect, async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (project) {
    Object.assign(project, req.body);
    const updatedProject = await project.save();
    res.json(updatedProject);
  } else {
    res.status(404).json({ message: 'Project not found' });
  }
});

router.delete('/:id', protect, async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (project) {
    await project.deleteOne();
    res.json({ message: 'Project removed' });
  } else {
    res.status(404).json({ message: 'Project not found' });
  }
});

module.exports = router;

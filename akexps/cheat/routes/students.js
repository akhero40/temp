const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// GET /students - List students with pagination and optional filtering by marks
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    let query = {};
    if (req.query.marks) {
      query.marks = { $gte: parseInt(req.query.marks) };
    }

    const students = await Student.find(query).skip(skip).limit(limit);
    const total = await Student.countDocuments(query);
    const totalPages = Math.ceil(total / limit);

    res.render('dashboard', {
      students,
      currentPage: page,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1,
      filterMarks: req.query.marks || '',
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /students - Add a new student
router.post('/', async (req, res) => {
  try {
    const { name, section, marks } = req.body;
    const student = new Student({ name, section, marks: parseInt(marks) });
    await student.save();
    res.redirect('/students');
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PATCH /students/:id - Update a student
router.patch('/:id', async (req, res) => {
  try {
    const { name, section, marks } = req.body;
    await Student.findByIdAndUpdate(req.params.id, { name, section, marks: parseInt(marks) });
    res.redirect('/students');
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE /students/:id - Delete a student
router.delete('/:id', async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.redirect('/students');
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

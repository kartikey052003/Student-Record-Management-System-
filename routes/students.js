const express = require('express');
const router  = express.Router();
const Student = require('../models/Student');

// ── GET /api/students  →  Fetch all students ──────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── POST /api/students  →  Add a new student ─────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { name, rollNumber, branch, marks } = req.body;

    const student = await Student.create({ name, rollNumber, branch, marks });

    res.status(201).json({
      success: true,
      message: 'Student added successfully',
      data: student,
    });
  } catch (err) {
    // Duplicate roll number
    if (err.code === 11000) {
      return res.status(400).json({
        success: false,
        message: `Roll number '${req.body.rollNumber}' already exists`,
      });
    }
    // Validation errors
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── GET /api/students/:id  →  Get one student by ID ──────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    res.status(200).json({ success: true, data: student });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid student ID' });
    }
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── PUT /api/students/:id  →  Update student details ─────────────────────────
router.put('/:id', async (req, res) => {
  try {
    const { name, rollNumber, branch, marks } = req.body;

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { name, rollNumber, branch, marks },
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    res.status(200).json({
      success: true,
      message: 'Student updated successfully',
      data: student,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({
        success: false,
        message: `Roll number '${req.body.rollNumber}' already exists`,
      });
    }
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    if (err.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid student ID' });
    }
    res.status(500).json({ success: false, message: err.message });
  }
});

// ── DELETE /api/students/:id  →  Delete a student ────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    res.status(200).json({
      success: true,
      message: `Student '${student.name}' deleted successfully`,
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid student ID' });
    }
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;

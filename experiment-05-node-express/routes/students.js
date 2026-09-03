/**
 * Experiment 5 — Student Routes
 * In-memory array with CRUD operations
 */

const express = require('express');
const router = express.Router();

// In-memory student data
let students = [
    { id: 1, name: 'Vatsal', department: 'Computer Science', year: 3, email: 'vatsal@example.com' },
    { id: 2, name: 'Priya Sharma', department: 'Information Technology', year: 2, email: 'priya@example.com' },
    { id: 3, name: 'Rahul Patel', department: 'Computer Science', year: 4, email: 'rahul@example.com' }
];

let nextId = 4;

// Helper: validate email format
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// GET /students — Get all students
router.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        count: students.length,
        data: students,
        timestamp: req.requestTime
    });
});

// GET /students/:id — Get student by ID
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({ success: false, message: 'Invalid student ID' });
    }

    const student = students.find(s => s.id === id);
    if (!student) {
        return res.status(404).json({ success: false, message: `Student with ID ${id} not found` });
    }

    res.status(200).json({ success: true, data: student });
});

// POST /students — Create student
router.post('/', (req, res) => {
    const { name, department, year, email } = req.body;

    // Validation
    if (!name || !name.trim()) {
        return res.status(400).json({ success: false, message: 'Name is required' });
    }
    if (!department || !department.trim()) {
        return res.status(400).json({ success: false, message: 'Department is required' });
    }
    if (year && (year < 1 || year > 4)) {
        return res.status(400).json({ success: false, message: 'Year must be between 1 and 4' });
    }
    if (email && !isValidEmail(email)) {
        return res.status(400).json({ success: false, message: 'Invalid email format' });
    }

    const newStudent = {
        id: nextId++,
        name: name.trim(),
        department: department.trim(),
        year: year || 1,
        email: email || ''
    };

    students.push(newStudent);

    res.status(201).json({
        success: true,
        message: 'Student created successfully',
        data: newStudent
    });
});

// PUT /students/:id — Update student
router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({ success: false, message: 'Invalid student ID' });
    }

    const index = students.findIndex(s => s.id === id);
    if (index === -1) {
        return res.status(404).json({ success: false, message: `Student with ID ${id} not found` });
    }

    const { name, department, year, email } = req.body;

    if (year && (year < 1 || year > 4)) {
        return res.status(400).json({ success: false, message: 'Year must be between 1 and 4' });
    }
    if (email && !isValidEmail(email)) {
        return res.status(400).json({ success: false, message: 'Invalid email format' });
    }

    students[index] = {
        ...students[index],
        name: name || students[index].name,
        department: department || students[index].department,
        year: year !== undefined ? year : students[index].year,
        email: email !== undefined ? email : students[index].email
    };

    res.status(200).json({
        success: true,
        message: 'Student updated successfully',
        data: students[index]
    });
});

// DELETE /students/:id — Delete student
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({ success: false, message: 'Invalid student ID' });
    }

    const index = students.findIndex(s => s.id === id);
    if (index === -1) {
        return res.status(404).json({ success: false, message: `Student with ID ${id} not found` });
    }

    const deleted = students.splice(index, 1)[0];
    res.status(200).json({
        success: true,
        message: 'Student deleted successfully',
        data: deleted
    });
});

module.exports = router;

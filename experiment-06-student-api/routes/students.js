const express = require('express');
const router = express.Router();

let students = [
    { id: 1, name: 'Vatsal', department: 'Computer Science', year: 3, email: 'vatsal@example.com' },
    { id: 2, name: 'Priya Sharma', department: 'Information Technology', year: 2, email: 'priya@example.com' }
];
let nextId = 3;

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateStudent(body, isUpdate = false) {
    const { name, department, year, email } = body;
    const errors = [];

    if (!isUpdate) {
        if (!name || !name.trim()) errors.push('Name cannot be empty');
        if (!department || !department.trim()) errors.push('Department cannot be empty');
    } else {
        if (name !== undefined && !name.trim()) errors.push('Name cannot be empty');
        if (department !== undefined && !department.trim()) errors.push('Department cannot be empty');
    }

    if (year !== undefined && (typeof year !== 'number' || year < 1 || year > 4)) {
        errors.push('Year must be between 1 and 4');
    }
    if (email !== undefined && email !== '' && !isValidEmail(email)) {
        errors.push('Email must be valid (e.g., name@example.com)');
    }

    return errors;
}

// GET /students
router.get('/', (req, res) => {
    res.status(200).json({ success: true, count: students.length, data: students });
});

// GET /students/:id
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ success: false, message: 'Invalid student ID. Must be a number.' });

    const student = students.find(s => s.id === id);
    if (!student) return res.status(404).json({ success: false, message: 'Student not found' });

    res.status(200).json({ success: true, data: student });
});

// POST /students
router.post('/', (req, res) => {
    const errors = validateStudent(req.body);
    if (errors.length > 0) return res.status(400).json({ success: false, message: errors.join('. ') });

    const { name, department, year, email } = req.body;
    const newStudent = {
        id: nextId++,
        name: name.trim(),
        department: department.trim(),
        year: year || 1,
        email: email || ''
    };

    students.push(newStudent);
    res.status(201).json({ success: true, message: 'Student created successfully', data: newStudent });
});

// PUT /students/:id
router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ success: false, message: 'Invalid student ID' });

    const index = students.findIndex(s => s.id === id);
    if (index === -1) return res.status(404).json({ success: false, message: 'Student not found' });

    const errors = validateStudent(req.body, true);
    if (errors.length > 0) return res.status(400).json({ success: false, message: errors.join('. ') });

    const { name, department, year, email } = req.body;
    students[index] = {
        ...students[index],
        ...(name && { name: name.trim() }),
        ...(department && { department: department.trim() }),
        ...(year !== undefined && { year }),
        ...(email !== undefined && { email })
    };

    res.status(200).json({ success: true, message: 'Student updated successfully', data: students[index] });
});

// DELETE /students/:id
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ success: false, message: 'Invalid student ID' });

    const index = students.findIndex(s => s.id === id);
    if (index === -1) return res.status(404).json({ success: false, message: 'Student not found' });

    const deleted = students.splice(index, 1)[0];
    res.status(200).json({ success: true, message: 'Student deleted successfully', data: deleted });
});

module.exports = router;

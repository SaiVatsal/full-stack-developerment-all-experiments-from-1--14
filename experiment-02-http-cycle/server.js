/**
 * Experiment 2 — HTTP Request-Response Cycle
 * Express server demonstrating DNS, client-server, HTTP methods, status codes
 */

const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// ============================================
// MIDDLEWARE
// ============================================

// JSON parsing middleware
app.use(express.json());

// Serve static frontend
app.use(express.static(path.join(__dirname, 'public')));

// Request Logging Middleware
app.use((req, res, next) => {
    const start = Date.now();
    const timestamp = new Date().toISOString();

    const originalEnd = res.end;
    res.end = function (...args) {
        const responseTime = Date.now() - start;
        console.log(
            `[${timestamp}] ${req.method} ${req.url} — Status: ${res.statusCode} — ${responseTime}ms`
        );
        originalEnd.apply(this, args);
    };

    next();
});

// ============================================
// IN-MEMORY DATABASE
// ============================================
let students = [
    { id: 1, name: 'Vatsal', department: 'Computer Science', year: 3 },
    { id: 2, name: 'Priya Sharma', department: 'Information Technology', year: 2 },
    { id: 3, name: 'Rahul Patel', department: 'Computer Science', year: 4 }
];

let nextId = 4;

// ============================================
// REST API ROUTES
// ============================================

// GET /students — Retrieve all students (200)
app.get('/students', (req, res) => {
    res.status(200).json({
        success: true,
        count: students.length,
        data: students
    });
});

// GET /students/:id — Retrieve single student (200 or 404)
app.get('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: 'Invalid student ID'
        });
    }

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            success: false,
            message: `Student with ID ${id} not found`
        });
    }

    res.status(200).json({
        success: true,
        data: student
    });
});

// POST /students — Create new student (201 or 400)
app.post('/students', (req, res) => {
    const { name, department, year } = req.body;

    // Validation
    if (!name || !department) {
        return res.status(400).json({
            success: false,
            message: 'Name and department are required'
        });
    }

    if (year && (year < 1 || year > 4)) {
        return res.status(400).json({
            success: false,
            message: 'Year must be between 1 and 4'
        });
    }

    const newStudent = {
        id: nextId++,
        name,
        department,
        year: year || 1
    };

    students.push(newStudent);

    res.status(201).json({
        success: true,
        message: 'Student created successfully',
        data: newStudent
    });
});

// 404 handler for unknown routes
app.use('/students/*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// 500 error handler
app.use((err, req, res, next) => {
    console.error('Server Error:', err.message);
    res.status(500).json({
        success: false,
        message: 'Internal Server Error'
    });
});

// ============================================
// START SERVER
// ============================================
app.listen(PORT, () => {
    console.log(`\n📡 HTTP Request-Response Cycle Server`);
    console.log(`   Server running at: http://localhost:${PORT}`);
    console.log(`   API: http://localhost:${PORT}/students`);
    console.log(`\n   Press Ctrl+C to stop.\n`);
});

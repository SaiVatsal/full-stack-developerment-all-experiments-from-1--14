/**
 * Experiment 6 — Student Management REST API
 * Focus: CRUD, Validation, Error Handling, Postman Testing
 */

const express = require('express');
const studentsRouter = require('./routes/students');

const app = express();
const PORT = 3000;

app.use(express.json());

// Request logging
app.use((req, res, next) => {
    const start = Date.now();
    const originalEnd = res.end;
    res.end = function (...args) {
        console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} — ${res.statusCode} — ${Date.now() - start}ms`);
        originalEnd.apply(this, args);
    };
    next();
});

app.use('/students', studentsRouter);

app.get('/', (req, res) => {
    res.json({
        message: 'Student Management REST API',
        version: '1.0.0',
        endpoints: {
            'GET /students': 'Get all students',
            'GET /students/:id': 'Get student by ID',
            'POST /students': 'Create student',
            'PUT /students/:id': 'Update student',
            'DELETE /students/:id': 'Delete student'
        }
    });
});

// Invalid route handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.method} ${req.url} not found`
    });
});

// Server error handler
app.use((err, req, res, next) => {
    console.error('Error:', err.message);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
});

app.listen(PORT, () => {
    console.log(`\n🎓 Student Management API running at http://localhost:${PORT}\n`);
});

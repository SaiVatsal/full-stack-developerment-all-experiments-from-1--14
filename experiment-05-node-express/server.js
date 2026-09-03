/**
 * Experiment 5 — Node.js and Express REST API
 * Demonstrates: Node.js, Express, Middleware, Routing, REST API
 */

const express = require('express');
const studentsRouter = require('./routes/students');

const app = express();
const PORT = 3000;

// ============================================
// MIDDLEWARE 1: JSON Parsing
// ============================================
app.use(express.json());

// ============================================
// MIDDLEWARE 2: Request Logging
// Logs method, URL, timestamp for every request
// ============================================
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
// MIDDLEWARE 3: Timestamp — Add server timestamp to response
// ============================================
app.use((req, res, next) => {
    req.requestTime = new Date().toISOString();
    next();
});

// ============================================
// ROUTES
// ============================================
app.use('/students', studentsRouter);

// Root route
app.get('/', (req, res) => {
    res.json({
        message: 'Student Management Service API',
        version: '1.0.0',
        endpoints: {
            'GET /students': 'Get all students',
            'GET /students/:id': 'Get student by ID',
            'POST /students': 'Create student',
            'PUT /students/:id': 'Update student',
            'DELETE /students/:id': 'Delete student'
        },
        serverTime: req.requestTime
    });
});

// 404 — Unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: `Route ${req.method} ${req.url} not found`
    });
});

// 500 — Error handler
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
    console.log(`\n🎓 Student Management Service`);
    console.log(`   Running at: http://localhost:${PORT}`);
    console.log(`   API: http://localhost:${PORT}/students`);
    console.log(`\n   Press Ctrl+C to stop.\n`);
});

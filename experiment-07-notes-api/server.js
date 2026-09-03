const express = require('express');
const notesRouter = require('./routes/notes');

const app = express();
const PORT = 3000;

app.use(express.json());

// Request logging middleware
app.use((req, res, next) => {
    const start = Date.now();
    const originalEnd = res.end;
    res.end = function (...args) {
        console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} — ${res.statusCode} — ${Date.now() - start}ms`);
        originalEnd.apply(this, args);
    };
    next();
});

app.use('/notes', notesRouter);

app.get('/', (req, res) => {
    res.json({
        message: 'Notes Management REST API',
        endpoints: {
            'GET /notes': 'Get all notes',
            'GET /notes/:id': 'Get note by ID',
            'POST /notes': 'Create note',
            'PUT /notes/:id': 'Update note',
            'DELETE /notes/:id': 'Delete note'
        }
    });
});

app.use((req, res) => {
    res.status(404).json({ success: false, message: `Route ${req.method} ${req.url} not found` });
});

app.use((err, req, res, next) => {
    console.error('Error:', err.message);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
});

app.listen(PORT, () => {
    console.log(`\n📝 Notes Management API running at http://localhost:${PORT}\n`);
});

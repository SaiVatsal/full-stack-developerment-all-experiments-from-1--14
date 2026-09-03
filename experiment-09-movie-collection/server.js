require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const moviesRouter = require('./routes/movies');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use((req, res, next) => {
    const start = Date.now();
    const originalEnd = res.end;
    res.end = function (...args) {
        console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} — ${res.statusCode} — ${Date.now() - start}ms`);
        originalEnd.apply(this, args);
    };
    next();
});

app.use('/movies', moviesRouter);

app.get('/', (req, res) => {
    res.json({
        message: 'Movie Collection API',
        database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected',
        endpoints: {
            'GET /movies': 'Get all movies',
            'GET /movies/search?title=...&genre=...': 'Search movies',
            'GET /movies/:id': 'Get movie by ID',
            'POST /movies': 'Create movie',
            'PUT /movies/:id': 'Update movie',
            'DELETE /movies/:id': 'Delete movie'
        }
    });
});

app.use((req, res) => { res.status(404).json({ success: false, message: 'Route not found' }); });
app.use((err, req, res, next) => { res.status(500).json({ success: false, message: 'Internal Server Error' }); });

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('✅ Connected to MongoDB');
        app.listen(PORT, () => console.log(`\n🎬 Movie Collection API running at http://localhost:${PORT}\n`));
    })
    .catch(err => {
        console.error('❌ MongoDB connection error:', err.message);
        process.exit(1);
    });

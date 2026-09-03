const express = require('express');
const router = express.Router();
const Movie = require('../models/Movie');

router.get('/', async (req, res) => {
    try {
        const movies = await Movie.find();
        res.status(200).json({ success: true, count: movies.length, data: movies });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error', error: error.message });
    }
});

router.get('/search', async (req, res) => {
    try {
        const { title, genre } = req.query;
        const query = {};
        if (title) query.movieTitle = { $regex: title, $options: 'i' };
        if (genre) query.genre = { $regex: genre, $options: 'i' };

        if (Object.keys(query).length === 0) {
            return res.status(400).json({ success: false, message: 'Provide title or genre query' });
        }

        const movies = await Movie.find(query);
        res.status(200).json({ success: true, count: movies.length, data: movies });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error', error: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);
        if (!movie) return res.status(404).json({ success: false, message: 'Movie not found' });
        res.status(200).json({ success: true, data: movie });
    } catch (error) {
        if (error.kind === 'ObjectId') return res.status(400).json({ success: false, message: 'Invalid movie ID' });
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

router.post('/', async (req, res) => {
    try {
        const movie = new Movie(req.body);
        const saved = await movie.save();
        res.status(201).json({ success: true, message: 'Movie created', data: saved });
    } catch (error) {
        if (error.code === 11000) return res.status(400).json({ success: false, message: 'Duplicate Movie ID' });
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(e => e.message);
            return res.status(400).json({ success: false, message: messages.join('. ') });
        }
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const movie = await Movie.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!movie) return res.status(404).json({ success: false, message: 'Movie not found' });
        res.status(200).json({ success: true, message: 'Movie updated', data: movie });
    } catch (error) {
        if (error.kind === 'ObjectId') return res.status(400).json({ success: false, message: 'Invalid movie ID' });
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(e => e.message);
            return res.status(400).json({ success: false, message: messages.join('. ') });
        }
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const movie = await Movie.findByIdAndDelete(req.params.id);
        if (!movie) return res.status(404).json({ success: false, message: 'Movie not found' });
        res.status(200).json({ success: true, message: 'Movie deleted', data: movie });
    } catch (error) {
        if (error.kind === 'ObjectId') return res.status(400).json({ success: false, message: 'Invalid movie ID' });
        res.status(500).json({ success: false, message: 'Server error' });
    }
});

module.exports = router;

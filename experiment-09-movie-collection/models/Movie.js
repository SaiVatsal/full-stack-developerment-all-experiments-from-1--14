const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
    movieId: { type: String, required: [true, 'Movie ID is required'], unique: true, trim: true },
    movieTitle: { type: String, required: [true, 'Movie title is required'], trim: true },
    genre: { type: String, required: [true, 'Genre is required'], trim: true },
    releaseYear: {
        type: Number,
        required: [true, 'Release year is required'],
        min: [1888, 'Release year must be after 1888'],
        max: [2030, 'Release year cannot be in the far future']
    },
    language: { type: String, trim: true, default: 'English' },
    rating: {
        type: Number,
        required: [true, 'Rating is required'],
        min: [1, 'Rating must be at least 1'],
        max: [10, 'Rating must be at most 10']
    }
}, { timestamps: true });

module.exports = mongoose.model('Movie', movieSchema);

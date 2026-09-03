const express = require('express');
const router = express.Router();

let notes = [
    { id: 1, title: 'Meeting Notes', content: 'Discuss project milestones', createdAt: '2026-07-20' },
    { id: 2, title: 'Shopping List', content: 'Buy groceries and stationery', createdAt: '2026-07-21' }
];
let nextId = 3;

// GET /notes — Get all notes
router.get('/', (req, res) => {
    res.status(200).json({ success: true, count: notes.length, data: notes });
});

// GET /notes/:id — Get note by ID
router.get('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ success: false, message: 'Invalid note ID' });

    const note = notes.find(n => n.id === id);
    if (!note) return res.status(404).json({ success: false, message: 'Note not found' });

    res.status(200).json({ success: true, data: note });
});

// POST /notes — Create note
router.post('/', (req, res) => {
    const { title, content } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({ success: false, message: 'Title cannot be empty' });
    }
    if (!content || !content.trim()) {
        return res.status(400).json({ success: false, message: 'Content cannot be empty' });
    }

    const newNote = {
        id: nextId++,
        title: title.trim(),
        content: content.trim(),
        createdAt: new Date().toISOString().split('T')[0] // Auto-generate date
    };

    notes.push(newNote);
    res.status(201).json({ success: true, message: 'Note created successfully', data: newNote });
});

// PUT /notes/:id — Update note
router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ success: false, message: 'Invalid note ID' });

    const index = notes.findIndex(n => n.id === id);
    if (index === -1) return res.status(404).json({ success: false, message: 'Note not found' });

    const { title, content } = req.body;
    if (title !== undefined && !title.trim()) {
        return res.status(400).json({ success: false, message: 'Title cannot be empty' });
    }
    if (content !== undefined && !content.trim()) {
        return res.status(400).json({ success: false, message: 'Content cannot be empty' });
    }

    notes[index] = {
        ...notes[index],
        ...(title && { title: title.trim() }),
        ...(content && { content: content.trim() })
    };

    res.status(200).json({ success: true, message: 'Note updated successfully', data: notes[index] });
});

// DELETE /notes/:id — Delete note
router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ success: false, message: 'Invalid note ID' });

    const index = notes.findIndex(n => n.id === id);
    if (index === -1) return res.status(404).json({ success: false, message: 'Note not found' });

    const deleted = notes.splice(index, 1)[0];
    res.status(200).json({ success: true, message: 'Note deleted successfully', data: deleted });
});

module.exports = router;

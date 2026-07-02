const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());
mongoose.connect('mongodb://localhost:27017/simplenotes');
const Note = mongoose.model('Note', { content: String });
app.get('/notes', async (req, res) => {
    const notes = await Note.find();
    res.json(notes);
});
app.post('/notes', async (req, res) => {
    const newNote = new Note({ content: req.body.content });
    await newNote.save();
    res.json(newNote);
});
app.delete('/notes/:id', async (req, res) => {
    await Note.findByIdAndDelete(req.params.id);
    res.json({ success: true });
});

app.listen(5000, () => console.log('Server running on port 5000'));
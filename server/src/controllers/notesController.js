import Note from '../models/Note.js';

const controller = {
    async getAllNotes(req, res) {
        try {
            const notes = await Note.find().sort({ createdAt: -1 }); // newest first
            res.status(200).json(notes);
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: error.message });
        }
    },

    async getNoteById(req, res) {
        try {
            const note = await Note.findById(req.params.id);
            res.status(200).json(note);
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: error.message });
        }
    },

    async createNote(req, res) {
        try {
            const note = await Note.create(req.body);
            res.status(201).json(note);
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: error.message });
        }
    },

    async updateNote(req, res) {
        try {
            const updatedNote = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true });
            res.status(200).json(updatedNote);
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: error.message });
        }
    },

    async deleteNote(req, res) {
        try {
            const deletedNote = await Note.findByIdAndDelete(req.params.id);
            if (!deletedNote) return res.status(404).json({ message: "Note not found" });
            res.status(200).json({ message: "Note deleted successfully!" });
        } catch (error) {
            console.error("Error in deleteNote controller", error);
            res.status(500).json({ message: "Internal server error" });
        }
    }
};

export default controller;
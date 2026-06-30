const Note = require("../models/Note");

// Create Note
const createNote = async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

        const note = new Note({
            title,
            description,
            user: req.user.id
        });

        await note.save();

        res.status(201).json({
            message: "Note created successfully",
            note
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });
    }
};

// Get All Notes
const getNotes = async (req, res) => {
    try {

        const notes = await Note.find({
            user: req.user.id
        });

        res.status(200).json(notes);

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });
    }
};

// Get Single Note
const getSingleNote = async (req, res) => {
    try {

        const note = await Note.findOne({
        _id: req.params.id,
        user: req.user.id
        });

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json(note);

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });
    }
};

// Update Note
const updateNote = async (req, res) => {
    try {

        const { title, description } = req.body;

        const note = await Note.findOne({
        _id: req.params.id,
        user: req.user.id
        });

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        note.title = title || note.title;
        note.description = description || note.description;

        await note.save();

        res.status(200).json({
            message: "Note updated successfully",
            note
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });
    }
};

// Delete Note
const deleteNote = async (req, res) => {
    try {

        const note = await Note.findOne({
        _id: req.params.id,
        user: req.user.id
        });

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        await note.deleteOne();

        res.status(200).json({
            message: "Note deleted successfully"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });
    }
};

module.exports = {
    createNote,
    getNotes,
    getSingleNote,
    updateNote,
    deleteNote
};
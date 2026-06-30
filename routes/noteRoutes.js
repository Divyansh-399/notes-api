const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    createNote,
    getNotes,
    getSingleNote,
    updateNote,
    deleteNote
} = require("../controllers/noteController");

// Get all notes
router.get("/", authMiddleware, getNotes);

// Get single note
router.get("/:id", authMiddleware, getSingleNote);

// Create note
router.post("/", authMiddleware, createNote);

// Update note
router.put("/:id", authMiddleware, updateNote);

// Delete note
router.delete("/:id", authMiddleware, deleteNote);

module.exports = router;
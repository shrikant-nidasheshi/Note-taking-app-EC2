const express = require("express");
const router = express.Router();
const { body, validationResult, query } = require("express-validator");
const Note = require("../models/Note");

// Validation middleware
const validateNote = [
  body("title")
    .notEmpty().withMessage("Title is required")
    .isLength({ max: 100 }).withMessage("Title max 100 chars"),
  body("content")
    .notEmpty().withMessage("Content is required"),
  body("category")
    .optional()
    .isIn(["personal", "work", "ideas", "todo", "other"])
    .withMessage("Invalid category"),
];

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
};

// ─────────────────────────────────────────
// GET /api/notes  — Read All (with search & filter)
// ─────────────────────────────────────────
router.get("/", async (req, res) => {
  try {
    const { search, category, isPinned, page = 1, limit = 20 } = req.query;

    const filter = {};

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { content: { $regex: search, $options: "i" } },
      ];
    }
    if (category) filter.category = category;
    if (isPinned !== undefined) filter.isPinned = isPinned === "true";

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [notes, total] = await Promise.all([
      Note.find(filter)
        .sort({ isPinned: -1, updatedAt: -1 })
        .skip(skip)
        .limit(parseInt(limit)),
      Note.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: notes,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ─────────────────────────────────────────
// GET /api/notes/:id  — Read One
// ─────────────────────────────────────────
router.get("/:id", async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ success: false, message: "Note not found" });
    }
    res.json({ success: true, data: note });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ success: false, message: "Invalid note ID" });
    }
    res.status(500).json({ success: false, message: error.message });
  }
});

// ─────────────────────────────────────────
// POST /api/notes  — Create
// ─────────────────────────────────────────
router.post("/", validateNote, handleValidation, async (req, res) => {
  try {
    const { title, content, category, color, tags, isPinned } = req.body;
    const note = await Note.create({ title, content, category, color, tags, isPinned });
    res.status(201).json({ success: true, data: note, message: "Note created!" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ─────────────────────────────────────────
// PUT /api/notes/:id  — Update
// ─────────────────────────────────────────
router.put("/:id", validateNote, handleValidation, async (req, res) => {
  try {
    const { title, content, category, color, tags, isPinned } = req.body;
    const note = await Note.findByIdAndUpdate(
      req.params.id,
      { title, content, category, color, tags, isPinned },
      { new: true, runValidators: true }
    );
    if (!note) {
      return res.status(404).json({ success: false, message: "Note not found" });
    }
    res.json({ success: true, data: note, message: "Note updated!" });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ success: false, message: "Invalid note ID" });
    }
    res.status(500).json({ success: false, message: error.message });
  }
});

// ─────────────────────────────────────────
// PATCH /api/notes/:id/pin  — Toggle Pin
// ─────────────────────────────────────────
router.patch("/:id/pin", async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ success: false, message: "Note not found" });
    }
    note.isPinned = !note.isPinned;
    await note.save();
    res.json({ success: true, data: note, message: `Note ${note.isPinned ? "pinned" : "unpinned"}!` });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ─────────────────────────────────────────
// DELETE /api/notes/:id  — Delete One
// ─────────────────────────────────────────
router.delete("/:id", async (req, res) => {
  try {
    const note = await Note.findByIdAndDelete(req.params.id);
    if (!note) {
      return res.status(404).json({ success: false, message: "Note not found" });
    }
    res.json({ success: true, message: "Note deleted!" });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({ success: false, message: "Invalid note ID" });
    }
    res.status(500).json({ success: false, message: error.message });
  }
});

// ─────────────────────────────────────────
// DELETE /api/notes  — Delete All
// ─────────────────────────────────────────
router.delete("/", async (req, res) => {
  try {
    await Note.deleteMany({});
    res.json({ success: true, message: "All notes deleted!" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;

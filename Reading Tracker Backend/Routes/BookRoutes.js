const express = require("express");
const router = express.Router();
const Book = require("../models/Book");

// Add a new book
router.post("/", async (req, res) => {
  const { title, author, totalPages, pagesRead, genre, status, startDate, endDate, rating, notes } = req.body;

  if (!status) {
    return res.status(400).json({ error: "Reading status is required" });
  }

  try {
    const book = new Book({ title, author, totalPages, pagesRead, genre, status, startDate, endDate, rating, notes });
    await book.save();
    res.status(201).json({ message: "Book Added!", book });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all books
router.get("/all", async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

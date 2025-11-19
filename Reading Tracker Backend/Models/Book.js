// models/Book.js
const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  totalPages: Number,
  pagesRead: Number,
  genre: String,
  status: { type: String, enum: ["want-to-read", "currently-reading", "finished"], default: "want-to-read" },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Book", bookSchema);

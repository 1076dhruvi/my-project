const mongoose = require("mongoose");

const moodEntrySchema = new mongoose.Schema({
  mood: { type: String, required: true },
  entry: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("MoodEntry", moodEntrySchema);


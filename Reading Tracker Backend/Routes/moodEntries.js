const express = require("express");
const router = express.Router();
const MoodEntry = require("../models/MoodEntry");

// Add a new mood entry
router.post("/", async (req, res) => {
  const { mood, entry, date } = req.body; // destructure only the fields you want

  try {
    const moodEntry = new MoodEntry({ mood, entry, date });
    await moodEntry.save();
    return res.status(201).json({ message: "Mood Entry Added!" });
  } catch (err) {
    console.error("Error saving mood entry:", err);
    return res.status(500).json({ error: err.message });
  }
});


// Get all mood entries
router.get("/", async (req, res) => {
  try {
    const entries = await MoodEntry.find().sort({ date: -1 }); // newest first
    res.json(entries);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;


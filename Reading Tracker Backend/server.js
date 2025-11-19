const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// ROUTES
const moodRoutes = require("./Routes/moodEntries");
app.use("/api/moodEntries", moodRoutes);

const bookRoutes = require("./Routes/BookRoutes");
app.use("/api/books", bookRoutes); // this must exist


mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

app.listen(5000, () => console.log("Backend running on port 5000"));


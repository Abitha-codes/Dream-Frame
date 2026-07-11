require("dotenv").config();
const express = require("express");
const cors = require("cors");
const imageRoutes = require("./routes/imageRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://localhost:3000",
    "https://dream-frame-drab.vercel.app/"
  ],
  methods: ["GET", "POST"],
}));
app.use(express.json());

// Routes
app.use("/api", imageRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({ message: "Dream Frame API is running." });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Dream Frame server running on http://localhost:${PORT}`);
});

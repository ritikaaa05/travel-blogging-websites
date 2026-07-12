const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

// Load Environment Variables
dotenv.config();

// Connect MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Home Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "WanderWorld Backend is Running Successfully 🚀",
  });
});

// ==================== ROUTES ====================
// Uncomment after creating routes

// const authRoutes = require("./routes/authRoutes");
// const postRoutes = require("./routes/postRoutes");

// app.use("/api/auth", authRoutes);
// app.use("/api/posts", postRoutes);

// ================================================

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
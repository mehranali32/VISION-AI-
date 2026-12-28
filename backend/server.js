const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");

dotenv.config();

/* ==================== APP ==================== */

const app = express();

const PORT = process.env.PORT || 5000;

/* ==================== DATABASE ==================== */

connectDB();

/* ==================== MIDDLEWARE ==================== */

// Allow frontend to communicate with backend
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Parse JSON request bodies
app.use(express.json());

/* ==================== HEALTH CHECK ==================== */

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "VisionAI API is running 🚀",
  });
});

/* ==================== AUTH ROUTES ==================== */

// Public authentication routes
app.use("/api/auth", authRoutes);

/* ==================== USER ROUTES ==================== */

// Protected user routes
app.use("/api/user", userRoutes);

/* ==================== 404 API ROUTE ==================== */

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found.",
  });
});

/* ==================== ERROR HANDLER ==================== */

app.use((err, req, res, next) => {
  console.error("Server error:", err);

  res.status(500).json({
    success: false,
    message: "Internal server error.",
  });
});

/* ==================== START SERVER ==================== */

app.listen(PORT, () => {
  console.log(
    `VisionAI API running on http://localhost:${PORT}`
  );
});
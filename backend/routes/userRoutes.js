const express = require("express");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

/* ==================== PROTECTED USER ROUTES ==================== */

// Get currently logged-in user
router.get("/me", protect, async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      user: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        createdAt: req.user.createdAt,
        updatedAt: req.user.updatedAt,
      },
    });
  } catch (error) {
    console.error("Get user error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to get user information.",
    });
  }
});

module.exports = router;
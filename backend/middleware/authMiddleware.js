const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  try {
    // Get Authorization header
    const authHeader = req.headers.authorization;

    // Check if Bearer token exists
    if (
      !authHeader ||
      !authHeader.startsWith("Bearer ")
    ) {
      return res.status(401).json({
        message: "Not authorized. Please log in.",
      });
    }

    // Extract token
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Authentication token is missing.",
      });
    }

    // Verify JWT
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // Find the user from the token
    const user = await User.findById(
      decoded.userId
    ).select("-password");

    if (!user) {
      return res.status(401).json({
        message: "User account no longer exists.",
      });
    }

    // Attach user to request
    req.user = user;

    // Continue to protected route
    next();
  } catch (error) {
    console.error(
      "Authentication error:",
      error
    );

    // Expired token
    if (
      error.name === "TokenExpiredError"
    ) {
      return res.status(401).json({
        message:
          "Your session has expired. Please log in again.",
      });
    }

    // Invalid token
    if (
      error.name === "JsonWebTokenError"
    ) {
      return res.status(401).json({
        message:
          "Invalid authentication token.",
      });
    }

    return res.status(500).json({
      message: "Authentication failed.",
    });
  }
};

module.exports = protect;
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

/* ==================== CREATE JWT ==================== */

const createToken = (userId) => {
  return jwt.sign(
    {
      userId,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    }
  );
};

/* ==================== REGISTER ==================== */

const registerUser = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
    } = req.body;

    /* ---------- Validate fields ---------- */

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message:
          "Name, email and password are required.",
      });
    }

    const trimmedName = name.trim();
    const normalizedEmail = email
      .trim()
      .toLowerCase();

    /* ---------- Validate name ---------- */

    if (trimmedName.length < 2) {
      return res.status(400).json({
        success: false,
        message:
          "Name must contain at least 2 characters.",
      });
    }

    /* ---------- Validate password ---------- */

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message:
          "Password must contain at least 8 characters.",
      });
    }

    /* ---------- Check existing user ---------- */

    const existingUser = await User.findOne({
      email: normalizedEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message:
          "An account with this email already exists.",
      });
    }

    /* ---------- Hash password ---------- */

    const hashedPassword = await bcrypt.hash(
      password,
      12
    );

    /* ---------- Create user ---------- */

    const user = await User.create({
      name: trimmedName,
      email: normalizedEmail,
      password: hashedPassword,
    });

    /* ---------- Create JWT ---------- */

    const token = createToken(
      user._id.toString()
    );

    /* ---------- Response ---------- */

    return res.status(201).json({
      success: true,
      message:
        "Account created successfully.",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error(
      "Register error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Something went wrong while creating your account.",
    });
  }
};

/* ==================== LOGIN ==================== */

const loginUser = async (req, res) => {
  try {
    const {
      email,
      password,
    } = req.body;

    /* ---------- Validate fields ---------- */

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message:
          "Email and password are required.",
      });
    }

    const normalizedEmail = email
      .trim()
      .toLowerCase();

    /* ---------- Find user ---------- */

    const user = await User.findOne({
      email: normalizedEmail,
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message:
          "Invalid email or password.",
      });
    }

    /* ---------- Compare password ---------- */

    const passwordMatches =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message:
          "Invalid email or password.",
      });
    }

    /* ---------- Create JWT ---------- */

    const token = createToken(
      user._id.toString()
    );

    /* ---------- Response ---------- */

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error(
      "Login error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Something went wrong while logging in.",
    });
  }
};

/* ==================== EXPORT ==================== */

module.exports = {
  registerUser,
  loginUser,
};
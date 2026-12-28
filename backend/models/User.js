const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    /* ==================== NAME ==================== */

    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: 2,
      maxlength: 50,
    },

    /* ==================== EMAIL ==================== */

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    /* ==================== PASSWORD ==================== */

    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: 8,
      select: true,
    },
  },
  {
    timestamps: true,
  }
);

/* ==================== HIDE PASSWORD ==================== */

/*
  Password is normally available for login verification.
  Use .select("-password") when returning user data.
*/

module.exports =
  mongoose.model("User", userSchema);
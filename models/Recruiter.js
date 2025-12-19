const mongoose = require("mongoose");
const validator = require("validator");

const recruiterSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      validate: [validator.isEmail, "Please provide a valid email"],
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false,
    },

    company: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      default: "recruiter",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Recruiter", recruiterSchema);

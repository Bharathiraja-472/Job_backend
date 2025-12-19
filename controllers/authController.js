const bcrypt = require("bcrypt");
const User = require("../models/User");
const Recruiter = require("../models/Recruiter");
const generateToken = require("../utils/generateToken");

/* ================= USER REGISTER ================= */
exports.registerUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      _id: user._id,
      email: user.email,
      role: user.role,
      token: generateToken(user._id, user.role),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= USER LOGIN ================= */
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({
        message: "User not registered. Please register first.",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    res.json({
      _id: user._id,
      email: user.email,
      role: user.role,
      token: generateToken(user._id, user.role),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= RECRUITER REGISTER ================= */
exports.registerRecruiter = async (req, res) => {
  const { email, password, company } = req.body;

  try {
    const existingRecruiter = await Recruiter.findOne({ email });

    if (existingRecruiter) {
      return res.status(400).json({
        message: "Recruiter already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const recruiter = await Recruiter.create({
      email,
      password: hashedPassword,
      company,
    });

    res.status(201).json({
      _id: recruiter._id,
      email: recruiter.email,
      role: recruiter.role,
      token: generateToken(recruiter._id, recruiter.role),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= RECRUITER LOGIN (FIXED) ================= */
exports.loginRecruiter = async (req, res) => {
  const { email, password } = req.body;

  try {
    const recruiter = await Recruiter.findOne({ email }).select("+password");

    // ✅ recruiter must exist
    if (!recruiter) {
      return res.status(401).json({
        message: "Recruiter not registered. Please register first.",
      });
    }

    const isMatch = await bcrypt.compare(password, recruiter.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    res.json({
      _id: recruiter._id,
      email: recruiter.email,
      role: recruiter.role,
      token: generateToken(recruiter._id, recruiter.role),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

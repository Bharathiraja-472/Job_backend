const User = require("../models/User");

// UPLOAD RESUME
exports.uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.resume = `/uploads/resumes/${req.file.filename}`;
    await user.save();

    res.json({
      message: "Resume uploaded successfully",
      resume: user.resume,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET RESUME
exports.getResume = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user || !user.resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    res.json({ resume: user.resume });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

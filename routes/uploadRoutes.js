const express = require("express");
const upload = require("../middleware/uploadMiddleware");
const protect = require("../middleware/authMiddleware");
const {
  uploadResume,
  getResume,
} = require("../controllers/uploadControllers");

const router = express.Router();

// UPLOAD RESUME
router.post(
  "/resume",
  protect,
  upload.single("resume"),
  uploadResume
);

// GET RESUME
router.get("/resume", protect, getResume);

module.exports = router;

const express = require("express");
const protect = require("../middleware/authMiddleware");
const {
  applyJob,
  getUserApplications,
  getRecruiterApplications,
} = require("../controllers/applicationController");

const router = express.Router();

router.post("/apply", protect, applyJob);
router.get("/user", protect, getUserApplications);
router.get("/recruiter", protect, getRecruiterApplications);

module.exports = router;

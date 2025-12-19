const express = require("express");
const protect = require("../middleware/authMiddleware");
const {
  createJob,
  getJobs,
  getJobById,
  getRecruiterJobs,
  deleteJob,
} = require("../controllers/jobController");

const router = express.Router();

/* PUBLIC */
router.get("/", getJobs);

/* RECRUITER (⚠ MUST BE BEFORE :id) */
router.get("/recruiter/me", protect, getRecruiterJobs);
router.post("/", protect, createJob);
router.delete("/:id", protect, deleteJob);

/* SINGLE JOB (LAST) */
router.get("/:id", getJobById);

module.exports = router;

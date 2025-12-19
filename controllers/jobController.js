const Job = require("../models/Job");

/* ================= CREATE JOB (RECRUITER) ================= */
exports.createJob = async (req, res) => {
  if (req.user.role !== "recruiter") {
    return res.status(403).json({ message: "Access denied" });
  }

  try {
    const job = await Job.create({
      ...req.body,
      recruiter: req.user.id,
    });

    res.status(201).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= GET ALL JOBS (PUBLIC) ================= */
exports.getJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= GET SINGLE JOB ================= */
exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= GET RECRUITER JOBS ================= */
exports.getRecruiterJobs = async (req, res) => {
  if (req.user.role !== "recruiter") {
    return res.status(403).json({ message: "Access denied" });
  }

  try {
    const jobs = await Job.find({
      recruiter: req.user.id,
    }).sort({ createdAt: -1 });

    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ================= DELETE JOB ================= */
exports.deleteJob = async (req, res) => {
  if (req.user.role !== "recruiter") {
    return res.status(403).json({ message: "Access denied" });
  }

  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (job.recruiter.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not allowed" });
    }

    await job.deleteOne();
    res.json({ message: "Job deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const Application = require("../models/Application");
const Job = require("../models/Job");

// USER APPLY JOB
exports.applyJob = async (req, res) => {
  const userId = req.user.id;
  const { jobId } = req.body;

  const job = await Job.findById(jobId);
  if (!job) return res.status(404).json({ message: "Job not found" });

  const alreadyApplied = await Application.findOne({
    user: userId,
    job: jobId,
  });

  if (alreadyApplied) {
    return res.status(400).json({ message: "Already applied" });
  }

  const application = await Application.create({
    user: userId,
    job: jobId,
    recruiter: job.recruiter,
  });

  res.status(201).json(application);
};

// USER VIEW APPLICATIONS
exports.getUserApplications = async (req, res) => {
  const applications = await Application.find({
    user: req.user.id,
  })
    .populate("job")
    .populate("user", "email resume");

  res.json(applications);
};

// RECRUITER VIEW APPLICATIONS
exports.getRecruiterApplications = async (req, res) => {
  if (req.user.role !== "recruiter") {
    return res.status(403).json({ message: "Access denied" });
  }

  const applications = await Application.find({
    recruiter: req.user.id,
  })
    .populate("job")
    .populate("user", "email resume");

  res.json(applications);
};

const express = require("express");
const Application = require("../models/Application");
const Job = require("../models/Job");
const { protect, checkRole } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/my", protect, checkRole("candidate"), async function (req, res) {
  try {
    const applications = await Application.find({ candidate: req.user.id })
      .populate("job", "title company location jobType")
      .sort({ createdAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
});

router.get("/job/:jobId", protect, checkRole("employer"), async function (req, res) {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (job.postedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    const applications = await Application.find({ job: req.params.jobId })
      .populate("candidate", "name email")
      .sort({ createdAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
});

router.post("/:jobId", protect, checkRole("candidate"), async function (req, res) {
  const { resumeLink, message } = req.body;

  if (!resumeLink) {
    return res.status(400).json({ message: "Please add your resume link" });
  }

  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    const alreadyApplied = await Application.findOne({
      job: req.params.jobId,
      candidate: req.user.id,
    });
    if (alreadyApplied) {
      return res.status(400).json({ message: "You have already applied to this job" });
    }

    const newApplication = new Application({
      job: req.params.jobId,
      candidate: req.user.id,
      resumeLink: resumeLink,
      message: message,
    });
    await newApplication.save();

    res.status(201).json({ message: "Applied successfully" });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
});

router.put("/:id/status", protect, checkRole("employer"), async function (req, res) {
  const { status } = req.body;

  if (status !== "Pending" && status !== "Accepted" && status !== "Rejected") {
    return res.status(400).json({ message: "Invalid status" });
  }

  try {
    const application = await Application.findById(req.params.id);
    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    const job = await Job.findById(application.job);
    if (!job || job.postedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: "Access denied" });
    }

    application.status = status;
    await application.save();

    res.json({ message: "Status updated", status: application.status });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
});

module.exports = router;

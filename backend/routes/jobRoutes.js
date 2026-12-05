const express = require("express");
const Job = require("../models/Job");
const Application = require("../models/Application");
const { protect, checkRole } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", async function (req, res) {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
});

router.get("/my", protect, checkRole("employer"), async function (req, res) {
  try {
    const jobs = await Job.find({ postedBy: req.user.id }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
});

router.get("/:id", async function (req, res) {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
});

router.post("/", protect, checkRole("employer"), async function (req, res) {
  const { title, company, location, jobType, salary, description } = req.body;

  if (!title || !company || !location || !jobType || !description) {
    return res.status(400).json({ message: "Please fill all the required fields" });
  }

  try {
    const newJob = new Job({
      title: title,
      company: company,
      location: location,
      jobType: jobType,
      salary: salary || "Not disclosed",
      description: description,
      postedBy: req.user.id,
    });
    await newJob.save();
    res.status(201).json(newJob);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
});

router.put("/:id", protect, checkRole("employer"), async function (req, res) {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (job.postedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: "You can only edit your own jobs" });
    }

    job.title = req.body.title || job.title;
    job.company = req.body.company || job.company;
    job.location = req.body.location || job.location;
    job.jobType = req.body.jobType || job.jobType;
    job.salary = req.body.salary || job.salary;
    job.description = req.body.description || job.description;

    await job.save();
    res.json(job);
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
});

router.delete("/:id", protect, checkRole("employer"), async function (req, res) {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (job.postedBy.toString() !== req.user.id) {
      return res.status(403).json({ message: "You can only delete your own jobs" });
    }

    await Application.deleteMany({ job: req.params.id });
    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: "Job deleted" });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
});

module.exports = router;

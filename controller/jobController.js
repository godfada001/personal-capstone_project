import Job from "../model/jobModel.js";

// CREATE JOB
export const createJob = async (req, res) => {
  try {
    const {
      title,
      description,
      budget,
      skillsRequired,
      deadline,
    } = req.body;

    // CHECK REQUIRED FIELDS
    if (!title || !description || !budget) {
      return res.status(400).json({
        message: "Please provide all required fields",
      });
    }

    // CREATE JOB
    const job = await Job.create({
      title,
      description,
      budget,
      skillsRequired,
      deadline,
      client: req.user.id,
    });

    res.status(201).json({
      message: "Job created successfully",
      job,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL JOBS
export const getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find()
      .populate("client", "name email role")
      .sort({ createdAt: -1 });

    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE JOB
export const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    // CHECK IF JOB EXISTS
    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    // CHECK JOB OWNER
    if (job.client.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized to update this job",
      });
    }

    // UPDATE JOB
    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      message: "Job updated successfully",
      updatedJob,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE JOB
export const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    // CHECK IF JOB EXISTS
    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    // CHECK JOB OWNER
    if (job.client.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized to delete this job",
      });
    }

    // DELETE JOB
    await job.deleteOne();

    res.status(200).json({
      message: "Job deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
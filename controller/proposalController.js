import Proposal from "../model/proposalModel.js";
import Job from "../model/jobModel.js";

// CREATE PROPOSAL
export const createProposal = async (req, res) => {
  try {
    const {
      jobId,
      coverLetter,
      bidAmount,
      deliveryTime,
    } = req.body;

    // CHECK REQUIRED FIELDS
    if (
      !jobId ||
      !coverLetter ||
      !bidAmount ||
      !deliveryTime
    ) {
      return res.status(400).json({
        message: "Please provide all required fields",
      });
    }

    // CHECK IF JOB EXISTS
    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    // CHECK IF USER ALREADY APPLIED
    const existingProposal = await Proposal.findOne({
      freelancer: req.user.id,
      job: jobId,
    });

    if (existingProposal) {
      return res.status(400).json({
        message: "You already submitted a proposal for this job",
      });
    }

    // CREATE PROPOSAL
    const proposal = await Proposal.create({
      freelancer: req.user.id,
      job: jobId,
      coverLetter,
      bidAmount,
      deliveryTime,
    });

    res.status(201).json({
      message: "Proposal submitted successfully",
      proposal,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL PROPOSALS
export const getAllProposals = async (req, res) => {
  try {
    const proposals = await Proposal.find()
      .populate("freelancer", "name email role")
      .populate("job")
      .sort({ createdAt: -1 });

    res.status(200).json(proposals);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET SINGLE PROPOSAL
export const getSingleProposal = async (req, res) => {
  try {
    const proposal = await Proposal.findById(req.params.id)
      .populate("freelancer", "name email role")
      .populate("job");

    // CHECK IF PROPOSAL EXISTS
    if (!proposal) {
      return res.status(404).json({
        message: "Proposal not found",
      });
    }

    res.status(200).json(proposal);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// UPDATE PROPOSAL
export const updateProposal = async (req, res) => {
  try {
    const proposal = await Proposal.findById(req.params.id);

    // CHECK IF PROPOSAL EXISTS
    if (!proposal) {
      return res.status(404).json({
        message: "Proposal not found",
      });
    }

    // CHECK OWNER
    if (proposal.freelancer.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized to update this proposal",
      });
    }

    // UPDATE PROPOSAL
    const updatedProposal = await Proposal.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      message: "Proposal updated successfully",
      updatedProposal,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE PROPOSAL
export const deleteProposal = async (req, res) => {
  try {
    const proposal = await Proposal.findById(req.params.id);

    // CHECK IF PROPOSAL EXISTS
    if (!proposal) {
      return res.status(404).json({
        message: "Proposal not found",
      });
    }

    // CHECK OWNER
    if (proposal.freelancer.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized to delete this proposal",
      });
    }

    // DELETE PROPOSAL
    await proposal.deleteOne();

    res.status(200).json({
      message: "Proposal deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
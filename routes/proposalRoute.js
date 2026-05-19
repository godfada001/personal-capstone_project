import express from "express";

import {
  createProposal,
  getAllProposals,
  getSingleProposal,
  updateProposal,
  deleteProposal,
} from "../controller/proposalController.js";

import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// CREATE PROPOSAL
// Only freelancers can submit proposals
router.post(
  "/",
  protect,
  authorize("freelancer"),
  createProposal
);

// GET ALL PROPOSALS
router.get(
  "/",
  protect,
  getAllProposals
);

// GET SINGLE PROPOSAL
router.get(
  "/:id",
  protect,
  getSingleProposal
);

// UPDATE PROPOSAL
// Only proposal owner can update
router.put(
  "/:id",
  protect,
  authorize("freelancer"),
  updateProposal
);

// DELETE PROPOSAL
// Only proposal owner can delete
router.delete(
  "/:id",
  protect,
  authorize("freelancer"),
  deleteProposal
);

/**
 * @swagger
 * /api/proposals:
 *   post:
 *     summary: Submit proposal
 *     tags: [Proposals]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Proposal submitted
 */
router.post("/", protect, authorize("freelancer"), createProposal);

export default router;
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

/**
 * @swagger
 * tags:
 *   name: Proposals
 *   description: Proposal management endpoints
 */


/**
 * @swagger
 * /api/proposals:
 *   post:
 *     summary: Create a new proposal
 *     description: Only freelancers can submit proposals
 *     tags: [Proposals]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - job
 *               - coverLetter
 *               - bidAmount
 *             properties:
 *               job:
 *                 type: string
 *                 example: 6857fbbf9a3f0a0012345678
 *               coverLetter:
 *                 type: string
 *                 example: I am interested in this project and have 5 years experience.
 *               bidAmount:
 *                 type: number
 *                 example: 500
 *     responses:
 *       201:
 *         description: Proposal created successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Only freelancers can create proposals
 */
router.post(
  "/",
  protect,
  authorize("freelancer"),
  createProposal
);


/**
 * @swagger
 * /api/proposals:
 *   get:
 *     summary: Get all proposals
 *     description: Retrieve all proposals
 *     tags: [Proposals]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of proposals retrieved successfully
 *       401:
 *         description: Unauthorized
 */
router.get(
  "/",
  protect,
  getAllProposals
);


/**
 * @swagger
 * /api/proposals/{id}:
 *   get:
 *     summary: Get single proposal
 *     description: Retrieve a proposal by ID
 *     tags: [Proposals]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Proposal ID
 *     responses:
 *       200:
 *         description: Proposal retrieved successfully
 *       404:
 *         description: Proposal not found
 *       401:
 *         description: Unauthorized
 */
router.get(
  "/:id",
  protect,
  getSingleProposal
);


/**
 * @swagger
 * /api/proposals/{id}:
 *   put:
 *     summary: Update proposal
 *     description: Only the freelancer who created the proposal can update it
 *     tags: [Proposals]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Proposal ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               coverLetter:
 *                 type: string
 *                 example: Updated proposal message
 *               bidAmount:
 *                 type: number
 *                 example: 700
 *     responses:
 *       200:
 *         description: Proposal updated successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Access denied
 *       404:
 *         description: Proposal not found
 */
router.put(
  "/:id",
  protect,
  authorize("freelancer"),
  updateProposal
);


/**
 * @swagger
 * /api/proposals/{id}:
 *   delete:
 *     summary: Delete proposal
 *     description: Only the freelancer who created the proposal can delete it
 *     tags: [Proposals]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Proposal ID
 *     responses:
 *       200:
 *         description: Proposal deleted successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Access denied
 *       404:
 *         description: Proposal not found
 */
router.delete(
  "/:id",
  protect,
  authorize("freelancer"),
  deleteProposal
);

export default router;
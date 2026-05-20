import express from "express";
import {
  createJob,
  getAllJobs,
  updateJob,
  deleteJob,
} from "../controller/jobController.js";
import { protect,authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// Job routes
router.post("/", protect, createJob);
router.get("/", getAllJobs);
router.put("/:id", protect, updateJob);
router.delete("/:id", protect, deleteJob);

/**
 * @swagger
 * /api/jobs:
 *   post:
 *     summary: Create a job
 *     tags: [Jobs]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Job created successfully
 */
router.post("/", protect, authorize("client"), createJob);

/**
 * @swagger
 * tags:
 *   name: Jobs
 *   description: Job management endpoints
 */


/**
 * @swagger
 * /api/jobs:
 *   post:
 *     summary: Create a new job
 *     description: Authenticated users can create jobs
 *     tags: [Jobs]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *               - budget
 *             properties:
 *               title:
 *                 type: string
 *                 example: Backend Developer Needed
 *               description:
 *                 type: string
 *                 example: Looking for a Node.js developer to build APIs
 *               budget:
 *                 type: number
 *                 example: 1500
 *               deadline:
 *                 type: string
 *                 example: 2026-06-01
 *     responses:
 *       201:
 *         description: Job created successfully
 *       401:
 *         description: Unauthorized
 */
router.post("/", protect, createJob);


/**
 * @swagger
 * /api/jobs:
 *   get:
 *     summary: Get all jobs
 *     description: Retrieve all available jobs
 *     tags: [Jobs]
 *     responses:
 *       200:
 *         description: Jobs retrieved successfully
 */
router.get("/", getAllJobs);


/**
 * @swagger
 * /api/jobs/{id}:
 *   put:
 *     summary: Update a job
 *     description: Update a job by ID (authentication required)
 *     tags: [Jobs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Job ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: Senior Backend Developer Needed
 *               description:
 *                 type: string
 *                 example: Updated project description
 *               budget:
 *                 type: number
 *                 example: 2500
 *               deadline:
 *                 type: string
 *                 example: 2026-07-01
 *     responses:
 *       200:
 *         description: Job updated successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Job not found
 */
router.put("/:id", protect, updateJob);


/**
 * @swagger
 * /api/jobs/{id}:
 *   delete:
 *     summary: Delete a job
 *     description: Delete a job by ID (authentication required)
 *     tags: [Jobs]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Job ID
 *     responses:
 *       200:
 *         description: Job deleted successfully
 *       401:
 *         description: Unauthorized
 *       404:
 *         description: Job not found
 */
router.delete("/:id", protect, deleteJob);

export default router;
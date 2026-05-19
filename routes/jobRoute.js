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

export default router;
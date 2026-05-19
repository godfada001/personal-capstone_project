import express from "express";

import { initializePayment } from "../controller/paymentController.js";

import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// CLIENT MAKES PAYMENT
router.post(
  "/initialize",
  protect,
  authorize("client"),
  initializePayment
);
/**
 * @swagger
 * /api/payments/initialize:
 *   post:
 *     summary: Initialize payment
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Payment initialized
 */
router.post(
  "/initialize",
  protect,
  authorize("client"),
  initializePayment
);

export default router;
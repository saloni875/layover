import express from "express";
import {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updatePaymentStatus,
  updateOrderStatus,
  getPaymentDetails,
  submitPaymentProof,
  requestOrderCancellation,
  reviewCancellationRequest,

} from "../controllers/orderController-temp.js";

import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Customer creates an order
router.post("/", protect, createOrder);

router.get("/payment-details", getPaymentDetails);

// Customer submits payment screenshot and optional transaction ID
router.patch(
  "/:id/payment-proof",
  protect,
  submitPaymentProof
);

// Customer views their orders
router.get("/my-orders", protect, getMyOrders);

// Customer requests order cancellation
router.patch(
  "/:id/cancel-request",
  protect,
  requestOrderCancellation
);

router.get("/admin/all", protect,adminOnly ,getAllOrders);

// Customer views a single order
router.get("/:id", protect, getOrderById);

router.patch(
  "/admin/:id/payment",
  protect,
  adminOnly,
  updatePaymentStatus
);

router.patch(
  "/admin/:id/status",
  protect,
  adminOnly,
  updateOrderStatus
);

// Admin approves or rejects cancellation requests
router.patch(
  "/admin/:id/cancellation",
  protect,
  adminOnly,
  reviewCancellationRequest
);


export default router;
import express from "express";
import {
    uploadImages,
    uploadPaymentScreenshot
} from "../controllers/uploadController.js";

import upload from "../middleware/uploadMiddleware.js";
import uploadPayment from "../middleware/paymentUploadMiddleware.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";



const router = express.Router();

router.post(
  "/", protect, adminOnly, upload.array("images", 10), uploadImages
);

// Customer uploads payment screenshot
router.post(
    "/payment-screenshot",
    protect,
    uploadPayment.single("image"),
    uploadPaymentScreenshot
);

export default router;
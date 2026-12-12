import express from "express";

import { uploadImages } from "../controllers/uploadController.js";
import upload from "../middleware/uploadMiddleware.js";
import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/", protect, adminOnly, upload.array("images", 10), uploadImages
);

export default router;
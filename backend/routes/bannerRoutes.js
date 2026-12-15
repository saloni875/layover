import express from "express";
import {
    getBanner,
    updateBanner,
} from "../controllers/bannerController.js";

import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Anyone can view banner settings
router.get("/", getBanner);

// Only admin can update banner settings
router.put("/", protect, adminOnly, updateBanner);

export default router;
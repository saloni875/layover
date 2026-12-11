import express from "express";

import {
  createCollection,
  getCollections,
  getCollectionsByCategory,
  getCollectionById,
  updateCollection,
  deleteCollection,
} from "../controllers/collectionController.js";

import {
  protect,
  adminOnly,
} from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getCollections);
router.get("/category/:categoryId", getCollectionsByCategory);
router.get("/:id", getCollectionById);

// Admin-only routes
router.post("/", protect, adminOnly, createCollection);
router.put("/:id", protect, adminOnly, updateCollection);
router.delete("/:id", protect, adminOnly, deleteCollection);

export default router;
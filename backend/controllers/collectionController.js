import Collection from "../models/Collection.js";
import Category from "../models/Category.js";
import Product from "../models/Product.js";

// CREATE COLLECTION
export const createCollection = async (req, res) => {
  try {
    const { name, slug, description, category } = req.body;

    if (!name || !slug || !category) {
      return res.status(400).json({
        message: "Name, slug and category are required",
      });
    }

    const categoryExists = await Category.findById(category);

    if (!categoryExists) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    const collection = await Collection.create({
      name,
      slug,
      description,
      category,
    });

    res.status(201).json({
      message: "Collection created successfully",
      collection,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "This collection slug already exists in this category",
      });
    }

    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL COLLECTIONS
export const getCollections = async (req, res) => {
  try {
    const collections = await Collection.find()
      .populate("category", "name slug")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: collections.length,
      collections,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET COLLECTIONS BY CATEGORY
export const getCollectionsByCategory = async (req, res) => {
  try {
    const collections = await Collection.find({
      category: req.params.categoryId,
    })
      .populate("category", "name slug")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: collections.length,
      collections,
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid category ID",
    });
  }
};

// GET SINGLE COLLECTION
export const getCollectionById = async (req, res) => {
  try {
    const collection = await Collection.findById(req.params.id)
      .populate("category", "name slug");

    if (!collection) {
      return res.status(404).json({
        message: "Collection not found",
      });
    }

    res.status(200).json({ collection });
  } catch (error) {
    res.status(400).json({
      message: "Invalid collection ID",
    });
  }
};

// UPDATE COLLECTION
export const updateCollection = async (req, res) => {
  try {
    const { category } = req.body;

    if (category) {
      const categoryExists = await Category.findById(category);

      if (!categoryExists) {
        return res.status(404).json({
          message: "Category not found",
        });
      }
    }

    const allowedFields = ["name", "slug", "description", "category"];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const collection = await Collection.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,
        runValidators: true,
      }
    ).populate("category", "name slug");

    if (!collection) {
      return res.status(404).json({
        message: "Collection not found",
      });
    }

    res.status(200).json({
      message: "Collection updated successfully",
      collection,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "This collection slug already exists in this category",
      });
    }

    res.status(400).json({
      message: error.message,
    });
  }
};

// DELETE COLLECTION
export const deleteCollection = async (req, res) => {
  try {
    const collection = await Collection.findById(req.params.id);

    if (!collection) {
      return res.status(404).json({
        message: "Collection not found",
      });
    }

    // Check linked products
    const productCount = await Product.countDocuments({
      collection: collection._id,
    });

    if (productCount > 0) {
      return res.status(400).json({
        message: "Cannot delete collection. Products are linked to it.",
        linkedProducts: productCount,
      });
    }

    await Collection.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Collection deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid collection ID",
    });
  }
};
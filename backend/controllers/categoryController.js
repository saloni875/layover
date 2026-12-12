import Category from "../models/Category.js";
import Collection from "../models/Collection.js";
import Product from "../models/Product.js";

// CREATE CATEGORY
export const createCategory = async (req, res) => {
  try {
    const { name, slug, description, image } = req.body;

    if (!name || !slug) {
      return res.status(400).json({
        message: "Category name and slug are required",
      });
    }

    const category = await Category.create({
      name,
      slug,
      description,
      image,
    });

    res.status(201).json({
      message: "Category created successfully",
      category,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Category name or slug already exists",
      });
    }

    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL CATEGORIES
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ createdAt: -1 });

    res.status(200).json({
      count: categories.length,
      categories,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET SINGLE CATEGORY
export const getCategoryById = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    res.status(200).json({ category });
  } catch (error) {
    res.status(400).json({
      message: "Invalid category ID",
    });
  }
};

// UPDATE CATEGORY
export const updateCategory = async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!category) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    res.status(200).json({
      message: "Category updated successfully",
      category,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Category name or slug already exists",
      });
    }

    res.status(400).json({
      message: error.message,
    });
  }
};


 // DELETE CATEGORY
export const deleteCategory = async (req, res) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    // Check linked collections and products
    const [collectionCount, productCount] = await Promise.all([
      Collection.countDocuments({ category: category._id }),
      Product.countDocuments({ category: category._id }),
    ]);

    if (collectionCount > 0 || productCount > 0) {
      return res.status(400).json({
        message: "Cannot delete category. It has linked collections or products.",
        linkedCollections: collectionCount,
        linkedProducts: productCount,
      });
    }

    await Category.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Category deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid category ID",
    });
  }
};

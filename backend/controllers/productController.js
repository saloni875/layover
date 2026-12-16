
import Product from "../models/Product.js";
import Category from "../models/Category.js";
import Collection from "../models/Collection.js";
import mongoose from "mongoose";
import cloudinary from "../config/cloudinary.js";

// CREATE PRODUCT
export const createProduct = async (req, res) => {
  try {
    const {
      name,
      slug,
      description,
      details,
      price,
      discountType,
      discountValue,
      images,
      imagePublicIds,
      colors,
      stock,
      category,
      collection,
      isFeatured,
    } = req.body;

    // Check required fields
    if (
      !name ||
      !slug ||
      !description ||
      price === undefined ||
      !category ||
      !Array.isArray(images) ||
      images.length === 0
    ) {
      return res.status(400).json({
        message: "Please provide all required product fields and at least one image",
      });
    }

    // Validate price
    if (!Number.isFinite(Number(price)) || Number(price) < 0) {
      return res.status(400).json({
        message: "Price must be a valid non-negative number",
      });
    }

    // Validate discount
    const type = discountType || "none";
    const value = Number(discountValue ?? 0);

    if (!["none", "percentage", "fixed"].includes(type)) {
      return res.status(400).json({
        message: "Invalid discount type",
      });
    }

    if (!Number.isFinite(value) || value < 0) {
      return res.status(400).json({
        message: "Invalid discount value",
      });
    }

    if (type === "percentage" && value > 100) {
      return res.status(400).json({
        message: "Percentage discount cannot exceed 100",
      });
    }

    if (type === "fixed" && value > Number(price)) {
      return res.status(400).json({
        message: "Fixed discount cannot exceed product price",
      });
    }

    if (type === "none" && value !== 0) {
      return res.status(400).json({
        message: "Discount value must be 0 when discount type is none",
      });
    }

    // Check category
    const categoryExists = await Category.findById(category);

    if (!categoryExists) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    // Check collection
    // Check collection only if provided
    let collectionExists = null;

    if (collection) {
      if (!mongoose.Types.ObjectId.isValid(collection)) {
        return res.status(400).json({
          message: "Invalid collection ID",
        });
      }

      collectionExists = await Collection.findById(collection);

      if (!collectionExists) {
        return res.status(404).json({
          message: "Collection not found",
        });
      }

      // Ensure collection belongs to selected category
      if (collectionExists.category.toString() !== category) {
        return res.status(400).json({
          message: "Selected collection does not belong to this category",
        });
      }
    }

  

    const product = await Product.create({
      name,
      slug,
      description,
      details,
      price,
      discountType: type,
      discountValue: value,
      images,
      imagePublicIds: imagePublicIds || [],
      colors,
      stock,
      category,
      collection: collection || null, // Allow null for collection if not provided
      isFeatured:isFeatured === true || isFeatured || "true",
    });

    res.status(201).json({
      message: "Product created successfully",
      product,
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Product slug already exists",
      });
    }

    res.status(500).json({
      message: error.message,
    });
  }
};

// GET ALL PRODUCTS
export const getProducts = async (req, res) => {
  try {
    const { categoryId, collectionId } = req.query;

    const filter = { isActive: true };

    // Validate category ID
    if (categoryId) {
      if (!mongoose.Types.ObjectId.isValid(categoryId)) {
        return res.status(400).json({
          message: "Invalid category ID",
        });
      }

      filter.category = categoryId;
    }

    // Validate collection ID
    if (collectionId) {
      if (!mongoose.Types.ObjectId.isValid(collectionId)) {
        return res.status(400).json({
          message: "Invalid collection ID",
        });
      }

      filter.collection = collectionId;
    }

    const products = await Product.find(filter)
      .populate("category", "name slug")
      .populate("collection", "name slug")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch products",
      error: error.message,
    });
  }
};

// GET SINGLE PRODUCT
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: req.params.id,
      isActive: true,
    })
      .populate("category", "name slug")
      .populate("collection", "name slug");

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({ product });

  } catch (error) {
    res.status(400).json({
      message: "Invalid product ID",
    });
  }
};

// UPDATE PRODUCT
export const updateProduct = async (req, res) => {
  try {
    const allowedFields = [
      "name",
      "slug",
      "description",
      "details",
      "price",
      "discountType",
      "discountValue",
      "images",
      "colors",
      "stock",
      "category",
      "collection",
      "isActive",
      "isFeatured",
    ];

    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    const finalPrice = Number(updates.price ?? product.price);
    const finalDiscountType =
      updates.discountType ?? product.discountType;
    const finalDiscountValue = Number(
      updates.discountValue ?? product.discountValue
    );

    if (!Number.isFinite(finalPrice) || finalPrice < 0) {
      return res.status(400).json({
        message: "Price must be a valid non-negative number",
      });
    }

    if (!["none", "percentage", "fixed"].includes(finalDiscountType)) {
      return res.status(400).json({
        message: "Invalid discount type",
      });
    }

    if (
      !Number.isFinite(finalDiscountValue) ||
      finalDiscountValue < 0
    ) {
      return res.status(400).json({
        message: "Invalid discount value",
      });
    }

    if (finalDiscountType === "percentage" && finalDiscountValue > 100) {
      return res.status(400).json({
        message: "Percentage discount cannot exceed 100",
      });
    }

    if (
      finalDiscountType === "fixed" &&
      finalDiscountValue > finalPrice
    ) {
      return res.status(400).json({
        message: "Fixed discount cannot exceed product price",
      });
    }

    if (finalDiscountType === "none" && finalDiscountValue !== 0) {
      return res.status(400).json({
        message: "Discount value must be 0 when discount type is none",
      });
    }

    const finalCategory = updates.category ?? product.category;

    // Allow collection to be cleared by sending null or ""
    const finalCollection = Object.prototype.hasOwnProperty.call(
      updates,
      "collection"
    )
      ? updates.collection || null
      : product.collection || null;

    // Validate category
    if (!mongoose.Types.ObjectId.isValid(finalCategory)) {
      return res.status(400).json({
        message: "Invalid category ID",
      });
    }

    const categoryExists = await Category.findById(finalCategory);

    if (!categoryExists) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    // Validate collection only when provided
    if (finalCollection) {
      if (!mongoose.Types.ObjectId.isValid(finalCollection)) {
        return res.status(400).json({
          message: "Invalid collection ID",
        });
      }

      const collectionExists = await Collection.findById(finalCollection);

      if (!collectionExists) {
        return res.status(404).json({
          message: "Collection not found",
        });
      }

      if (
        collectionExists.category.toString() !==
        finalCategory.toString()
      ) {
        return res.status(400).json({
          message: "Selected collection does not belong to this category",
        });
      }
    }

    // Save normalized collection value
    updates.collection = finalCollection;

    Object.assign(product, updates);

    await product.save();

    await product.populate([
      { path: "category", select: "name slug" },
      { path: "collection", select: "name slug" },
    ]);

    res.status(200).json({
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Product slug already exists",
      });
    }

    res.status(400).json({
      message: error.message,
    });
  }
};

// PERMANENTLY DELETE PRODUCT
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    // Delete images from Cloudinary
    const imageResults = await Promise.all(
      (product.imagePublicIds || []).map((publicId) =>
        cloudinary.uploader.destroy(publicId, {
          resource_type: "image",
        })
      )
    );

    const failedImages = imageResults.filter(
      (result) => !["ok", "not found"].includes(result.result)
    );

    if (failedImages.length > 0) {
      return res.status(500).json({
        message: "Some product images could not be deleted. Product was not removed.",
      });
    }

    // Permanently delete from MongoDB
    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Product and its images permanently deleted",
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to delete product",
      error: error.message,
    });
  }
};

// GET FEATURED PRODUCTS
export const getFeaturedProducts = async (req, res) => {
  try {
    const products = await Product.find({
      isActive: true,
      isFeatured: true,
    })
      .populate("category", "name slug")
      .populate("collection", "name slug")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch featured products",
      error: error.message,
    });
  }
};
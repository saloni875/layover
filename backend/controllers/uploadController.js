import cloudinary from "../config/cloudinary.js";
import { Readable } from "stream";
import sharp from "sharp";

// Upload multiple images
export const uploadImages = async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        message: "Please select at least one image to upload.",
      });
    }

    // Maximum total upload size: 25 MB
    const totalSize = req.files.reduce(
      (total, file) => total + file.size,
      0
    );

    if (totalSize > 25 * 1024 * 1024) {
      return res.status(400).json({
        message: "Your selected images exceed 25 MB in total. Please select fewer or smaller images.",
      });
    }

    const uploadedImages = [];

    for (const file of req.files) {
      // Verify actual image format
      const metadata = await sharp(file.buffer).metadata();

      if (!["jpeg", "png"].includes(metadata.format)) {
        return res.status(400).json({
          message: `${file.originalname} is not a supported JPG, JPEG or PNG image.`,
        });
      }

      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            folder: "shopwithsamy/products",
            resource_type: "image",
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );

        Readable.from(file.buffer).pipe(stream);
      });

      uploadedImages.push({
        url: result.secure_url,
        publicId: result.public_id,
      });
    }

    return res.status(200).json({
      message: "All images uploaded successfully!",
      count: uploadedImages.length,
      images: uploadedImages,
    });
  } catch (error) {
    console.error("CLOUDINARY UPLOAD ERROR:", error);
    return res.status(500).json({
      message: "Image upload failed. Please try again.",
    });
  }
};

export const uploadPaymentScreenshot = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please select a payment screenshot.",
            });
        }

        const metadata = await sharp(req.file.buffer).metadata();

        if (!["jpeg", "png", "webp"].includes(metadata.format)) {
            return res.status(400).json({
                message: "Only JPG, PNG or WebP images are allowed.",
            });
        }

        const result = await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
                {
                    folder: "shopwithsamy/payment-screenshots",
                    resource_type: "image",
                },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                }
            );

            Readable.from(req.file.buffer).pipe(stream);
        });

        return res.status(200).json({
            message: "Payment screenshot uploaded successfully.",
            url: result.secure_url,
            publicId: result.public_id,
        });

    } catch (error) {
        console.error("Payment screenshot upload error:", error);

        return res.status(500).json({
            message: "Payment screenshot upload failed.",
        });
    }
};
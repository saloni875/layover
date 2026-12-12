import multer from "multer";

const storage = multer.memoryStorage();

const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

const fileFilter = (req, file, cb) => {
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(
            new Error("Please upload only JPG, JPEG or PNG images."),
            false
        );
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 25 * 1024 * 1024,
        files: 10,
    },
});

export const handleUploadError = (error, req, res, next) => {
    if (error instanceof multer.MulterError) {
        if (error.code === "LIMIT_FILE_SIZE") {
            return res.status(400).json({
                message: "Image is too large. Each image must be under 25 MB.",
            });
        }

        if (error.code === "LIMIT_FILE_COUNT" || error.code === "LIMIT_UNEXPECTED_FILE") {
            return res.status(400).json({
                message: "You can upload a maximum of 10 images at once.",
            });
        }

        return res.status(400).json({
            message: "Image upload failed. Please check your selected files.",
        });
    }

    if (error) {
        return res.status(400).json({
            message: error.message,
        });
    }

    next();
};

export default upload;



import multer from "multer";

const uploadPayment = multer({
    storage: multer.memoryStorage(),
    fileFilter: (req, file, cb) => {
        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (allowedTypes.includes(file.mimetype)) {
            cb(null, true);
        } else {
            cb(new Error("Only JPG, PNG or WebP images are allowed."));
        }
    },
    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 1,
    },
});

export default uploadPayment;
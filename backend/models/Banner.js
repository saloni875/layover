import mongoose from "mongoose";

const bannerSchema = new mongoose.Schema(
    {
        key: {
            type: String,
            default: "main",
            unique: true,
        },

        // Homepage hero carousel
        heroImages: {
            type: [String],
            default: [],
            validate: {
                validator: (images) => images.length === 0 || (images.length >= 2 && images.length <= 4),
                message: "Carousel must contain 2 to 4 images.",
            },
        },
        heroEnabled: {
            type: Boolean,
            default: true,
        },

        // Announcement bar
        announcementText: {
            type: String,
            default: "",
            trim: true,
        },
        announcementEnabled: {
            type: Boolean,
            default: false,
        },

        // Offer bar
        offerText: {
            type: String,
            default: "",
            trim: true,
        },
        offerEnabled: {
            type: Boolean,
            default: false,
        },
    },
    { timestamps: true }
);

const Banner = mongoose.model("Banner", bannerSchema);

export default Banner;
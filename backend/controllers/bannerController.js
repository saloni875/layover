import Banner from "../models/Banner.js";

// Get banner settings
export const getBanner = async (req, res) => {
    try {
        let banner = await Banner.findOne({ key: "main" });

        if (!banner) {
            banner = await Banner.create({ key: "main" });
        }

        res.status(200).json(banner);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch banner settings.",
        });
    }
};

// Update banner settings
export const updateBanner = async (req, res) => {
    try {
        const {
            heroImages,
            heroEnabled,
            announcementText,
            announcementEnabled,
            offerText,
            offerEnabled,
        } = req.body;

        if (heroImages !== undefined) {
            if (
                !Array.isArray(heroImages) ||
                (heroImages.length !== 0 &&
                    (heroImages.length < 2 || heroImages.length > 4))
            ) {
                return res.status(400).json({
                    message: "Please provide 2 to 4 carousel images.",
                });
            }
        }

        const updateData = {};

        if (heroImages !== undefined) updateData.heroImages = heroImages;
        if (heroEnabled !== undefined) updateData.heroEnabled = heroEnabled;
        if (announcementText !== undefined) updateData.announcementText = announcementText;
        if (announcementEnabled !== undefined) updateData.announcementEnabled = announcementEnabled;
        if (offerText !== undefined) updateData.offerText = offerText;
        if (offerEnabled !== undefined) updateData.offerEnabled = offerEnabled;

        const banner = await Banner.findOneAndUpdate(
            { key: "main" },
            { $set: updateData },
            {
                returnDocument: "after",
                upsert: true,
                runValidators: true,
                setDefaultsOnInsert: true,
            }
        );

        res.status(200).json({
            message: "Banner settings saved successfully.",
            banner,
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to update banner settings.",
        });
    }
};
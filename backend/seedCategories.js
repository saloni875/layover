import "dotenv/config";
import mongoose from "mongoose";
import Category from "./models/Category.js";

const categories = [
    {
        name: "Jewellery",
        slug: "jewelry",
        description: "Jewellery and accessories for everyday styling.",
    },
    {
        name: "Hair Accessories",
        slug: "hair-accessories",
        description: "Cute accessories for everyday hairstyles.",
    },
    {
        name: "Crochet",
        slug: "crochet",
        description: "Handmade crochet creations.",
    },
    {
        name: "Keychains",
        slug: "keychains",
        description: "Cute keychains for bags and keys.",
    },
    {
        name: "Photocards",
        slug: "photocards",
        description: "Aesthetic photocards and collectibles.",
    },
    {
        name: "Others",
        slug: "others",
        description: "More cute and useful finds.",
    },
];

const seedCategories = async () => {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI is missing from .env");
        }

        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected.");

        for (const category of categories) {
            await Category.updateOne(
                { slug: category.slug },
                { $set: category },
                { upsert: true }
            );
        }

        console.log("All six categories added successfully.");

        const savedCategories = await Category.find().sort({ createdAt: 1 });
        console.log(savedCategories.map(({ name, slug }) => ({ name, slug })));

    } catch (error) {
        console.error("Category seeding failed:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

seedCategories();
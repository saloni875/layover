import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDB from "./config/db.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import collectionRoutes from "./routes/collectionRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import { protect, adminOnly } from "./middleware/authMiddleware.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import customerRoutes from "./routes/customerRoutes.js";
import bannerRoutes from "./routes/bannerRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";


const app = express();

// Middleware
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/collections", collectionRoutes);
app.use("/api/products", productRoutes);
// app.use("/api/users", protect, userRoutes);
app.get("/api/auth/profile", protect, (req, res) => {
  res.status(200).json({
    message: "Protected route accessed successfully",
    user: req.user,
  });
});
app.get("/api/auth/admin-test", protect, adminOnly, (req, res) => {
  res.status(200).json({
    message: "Admin access granted!",
    user: req.user,
  });
});
app.use("/api/wishlist", protect, wishlistRoutes);
app.use("/api/cart", protect, cartRoutes);
app.use("/api/uploads", protect, adminOnly, uploadRoutes);
app.use("/api/orders", protect, orderRoutes);
app.use("/api/customers", protect, adminOnly, customerRoutes);
app.use("/api/analytics", protect, adminOnly, analyticsRoutes);
app.use("/api/banners",  bannerRoutes);
// Test route
app.get("/", (req, res) => {
  res.send("ShopWithSamy API is running!");
});

// Start server after database connection
const startServer = async () => {
  await connectDB();

  app.listen(process.env.PORT || 5000, () => {
    console.log(`Server running on port ${process.env.PORT || 5000}`);
  });
};

startServer();
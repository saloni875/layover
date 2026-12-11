import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Not authorized. Please login.",
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({
        message: "User no longer exists.",
      });
    }

    req.user = user;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token.",
    });
  }
};

export const adminOnly = (req, res, next) => {
  const role = req.user?.role;

  console.log("ROLE VALUE:", JSON.stringify(role));
  console.log("ROLE TYPE:", typeof role);
  console.log("IS ADMIN:", role === "admin");

  if (role === "admin") {
    console.log("ADMIN ACCESS GRANTED");
    return next();
  }

  return res.status(403).json({
    message: "Access denied. Admin only.",
    receivedRole: role,
  });
};
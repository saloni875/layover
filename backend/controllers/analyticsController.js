import Order from "../models/Order.js";
import User from "../models/User.js";
import Product from "../models/Product.js";

export const getAnalytics = async (req, res) => {
    try {
        const [
            revenueResult,
            totalOrders,
            totalCustomers,
            totalProducts,
            weeklyRevenue,
        ] = await Promise.all([
            Order.aggregate([
                { $match: { paymentStatus: "paid" } },
                {
                    $group: {
                        _id: null,
                        totalRevenue: { $sum: "$totalAmount" },
                    },
                },
            ]),

            Order.countDocuments(),

            User.countDocuments({ role: "customer" }),

            Product.countDocuments(),

            Order.aggregate([
                {
                    $match: {
                        paymentStatus: "paid",
                        createdAt: {
                            $gte: new Date(
                                Date.now() - 12 * 7 * 24 * 60 * 60 * 1000
                            ),
                        },
                    },
                },
                {
                    $group: {
                        _id: {
                            $dateTrunc: {
                                date: "$createdAt",
                                unit: "week",
                                startOfWeek: "monday",
                                timezone: "Asia/Kolkata",
                            },
                        },
                        revenue: { $sum: "$totalAmount" },
                    },
                },
                { $sort: { _id: 1 } },
            ]),
        ]);

        res.status(200).json({
            totalRevenue: revenueResult[0]?.totalRevenue || 0,
            totalOrders,
            totalCustomers,
            totalProducts,
            weeklyRevenue,
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch analytics",
            error: error.message,
        });
    }
};
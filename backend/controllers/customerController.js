import User from "../models/User.js";
import Order from "../models/Order.js";

export const getAllCustomers = async (req, res) => {
    try {
        const customers = await User.find({ role: "customer" })
            .select("name email phone createdAt")
            .sort({ createdAt: -1 })
            .lean();

        const customerIds = customers.map(customer => customer._id);

        const orderStats = await Order.aggregate([
            {
                $match: {
                    user: { $in: customerIds }
                }
            },
            {
                $group: {
                    _id: "$user",
                    totalOrders: { $sum: 1 },
                    totalSpent: {
                        $sum: {
                            $cond: [
                                { $eq: ["$paymentStatus", "paid"] },
                                "$totalAmount",
                                0
                            ]
                        }
                    }
                }
            }
        ]);

        const statsMap = new Map(
            orderStats.map(stat => [String(stat._id), stat])
        );

        const result = customers.map(customer => {
            const stats = statsMap.get(String(customer._id));

            return {
                ...customer,
                totalOrders: stats?.totalOrders || 0,
                totalSpent: stats?.totalSpent || 0
            };
        });

        res.status(200).json({
            count: result.length,
            customers: result
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch customers.",
            error: error.message
        });
    }
};
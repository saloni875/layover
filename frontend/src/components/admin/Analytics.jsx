import { useEffect, useState } from "react";
import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";
import api from "../../api";

function Analytics() {
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get("/analytics");
                setAnalytics(response.data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Failed to load analytics."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchAnalytics();
    }, []);

    const cards = [
        {
            title: "Total Revenue",
            value: `₹${Number(analytics?.totalRevenue || 0).toFixed(2)}`,
        },
        {
            title: "Total Orders",
            value: analytics?.totalOrders ?? 0,
        },
        {
            title: "Total Customers",
            value: analytics?.totalCustomers ?? 0,
        },
        {
            title: "Total Products",
            value: analytics?.totalProducts ?? 0,
        },
    ];

    // Prepare the last 12 weeks, including weeks with zero revenue.
    const getDateKey = (date) =>
        new Intl.DateTimeFormat("en-CA", {
            timeZone: "Asia/Kolkata",
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
        }).format(date);

    const currentWeek = new Date();
    currentWeek.setHours(0, 0, 0, 0);
    currentWeek.setDate(
        currentWeek.getDate() - ((currentWeek.getDay() + 6) % 7)
    );

    const revenueMap = Object.fromEntries(
        (analytics?.weeklyRevenue || [])
            .filter((item) => item._id && !isNaN(new Date(item._id).getTime()))
            .map((item) => [
                getDateKey(new Date(item._id)),
                Number(item.revenue || 0),
            ])
    );

    const weeklyChartData = Array.from({ length: 12 }, (_, index) => {
        const weekStart = new Date(currentWeek);
        weekStart.setDate(
            weekStart.getDate() - (11 - index) * 7
        );

        return {
            week: weekStart.toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
            }),
            revenue: revenueMap[getDateKey(weekStart)] || 0,
        };
    });

    if (loading) {
        return (
            <p className="text-center text-pink-500 py-10">
                Loading analytics...
            </p>
        );
    }

    if (error) {
        return (
            <p className="text-center text-red-500 py-10">
                {error}
            </p>
        );
    }

    return (
        <div className="w-full">
            <h2 className="text-2xl font-bold text-pink-500 font-['Playfair_Display'] mb-6">
                Store Analytics
            </h2>

            {/* Analytics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
                {cards.map((card) => (
                    <div
                        key={card.title}
                        className="rounded-2xl border border-pink-200 bg-pink-50 p-6 shadow-sm"
                    >
                        <p className="text-gray-600 text-sm font-medium mb-3">
                            {card.title}
                        </p>

                        <p className="text-2xl md:text-3xl font-bold text-pink-600">
                            {card.value}
                        </p>
                    </div>
                ))}
            </div>

            {/* Weekly Revenue Graph */}
            <div className="rounded-2xl border border-pink-200 bg-white p-4 md:p-6 shadow-sm">
                <h3 className="text-lg font-bold text-gray-800 mb-1">
                    Weekly Revenue
                </h3>

                <p className="text-sm text-gray-500 mb-6">
                    Revenue from paid orders over the last 12 weeks
                </p>

                <div className="w-full h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={weeklyChartData}>
                            <CartesianGrid
                                strokeDasharray="3 3"
                                vertical={false}
                            />

                            <XAxis
                                dataKey="week"
                                tick={{ fontSize: 11 }}
                                interval={1}
                            />

                            <YAxis
                                tick={{ fontSize: 11 }}
                                tickFormatter={(value) => `₹${value}`}
                            />

                            <Tooltip
                                formatter={(value) => [
                                    `₹${Number(value).toFixed(2)}`,
                                    "Revenue",
                                ]}
                            />

                            <Line
                                type="monotone"
                                dataKey="revenue"
                                stroke="#ec4899"
                                strokeWidth={3}
                                dot={{ r: 4, fill: "#ec4899" }}
                                activeDot={{ r: 7 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}

export default Analytics;
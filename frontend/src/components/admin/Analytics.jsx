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
            description: "Revenue from paid orders",
            icon: "₹",
        },
        {
            title: "Total Orders",
            value: analytics?.totalOrders ?? 0,
            description: "Orders received",
            icon: "O",
        },
        {
            title: "Total Customers",
            value: analytics?.totalCustomers ?? 0,
            description: "Registered customers",
            icon: "C",
        },
        {
            title: "Total Products",
            value: analytics?.totalProducts ?? 0,
            description: "Products in your store",
            icon: "P",
        },
    ];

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
            .filter(
                (item) =>
                    item._id &&
                    !isNaN(new Date(item._id).getTime())
            )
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
            <div className="min-h-[300px] flex flex-col items-center justify-center gap-3">
                <div className="w-9 h-9 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
                <p className="text-sm text-gray-500">
                    Loading analytics...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-50 border border-red-100 rounded-xl p-6 text-center">
                <p className="text-red-600 font-medium">{error}</p>
                <p className="text-sm text-red-400 mt-1">
                    Please try refreshing the page.
                </p>
            </div>
        );
    }

    return (
        <div className="w-full space-y-8">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                        Store Analytics
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        Monitor your store's performance and revenue.
                    </p>
                </div>

                <span className="inline-flex items-center gap-2 text-xs font-medium text-blue-700 bg-blue-50 border border-blue-100 rounded-full px-3 py-2 w-fit">
                    <span className="w-2 h-2 bg-blue-600 rounded-full" />
                    Store Overview
                </span>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

                {cards.map((card, index) => (
                    <div
                        key={card.title}
                        className="bg-white border border-gray-200 rounded-xl p-5 hover:border-blue-200 hover:shadow-md transition duration-200"
                    >
                        <div className="flex items-start justify-between gap-3">
                            <div>
                                <p className="text-sm font-medium text-gray-500">
                                    {card.title}
                                </p>

                                <p className="text-2xl md:text-3xl font-bold text-gray-900 mt-3 break-words">
                                    {card.value}
                                </p>
                            </div>

                            <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-lg font-bold shrink-0 ${
                                index === 0
                                    ? "bg-blue-100 text-blue-700"
                                    : "bg-slate-100 text-slate-700"
                            }`}>
                                {card.icon}
                            </div>
                        </div>

                        <p className="text-xs text-gray-400 mt-4">
                            {card.description}
                        </p>
                    </div>
                ))}

            </div>

            {/* Revenue Chart */}
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">

                <div className="px-5 md:px-6 py-5 border-b border-gray-100">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">
                                Weekly Revenue
                            </h3>

                            <p className="text-sm text-gray-500 mt-1">
                                Revenue from paid orders over the last 12 weeks.
                            </p>
                        </div>

                        <span className="text-xs font-medium text-blue-700 bg-blue-50 px-3 py-1.5 rounded-lg w-fit">
                            Last 12 weeks
                        </span>
                    </div>
                </div>

                <div className="p-4 md:p-6">
                    <div className="w-full h-[280px] md:h-[340px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart
                                data={weeklyChartData}
                                margin={{
                                    top: 10,
                                    right: 12,
                                    left: 5,
                                    bottom: 5,
                                }}
                            >
                                <CartesianGrid
                                    strokeDasharray="4 4"
                                    vertical={false}
                                    stroke="#E5E7EB"
                                />

                                <XAxis
                                    dataKey="week"
                                    tick={{
                                        fontSize: 11,
                                        fill: "#6B7280",
                                    }}
                                    axisLine={false}
                                    tickLine={false}
                                    interval="preserveStartEnd"
                                    minTickGap={15}
                                />

                                <YAxis
                                    tick={{
                                        fontSize: 11,
                                        fill: "#6B7280",
                                    }}
                                    tickFormatter={(value) => `₹${value}`}
                                    axisLine={false}
                                    tickLine={false}
                                    width={65}
                                />

                                <Tooltip
                                    contentStyle={{
                                        borderRadius: "10px",
                                        border: "1px solid #DBEAFE",
                                        boxShadow: "0 4px 15px rgba(0,0,0,0.06)",
                                    }}
                                    formatter={(value) => [
                                        `₹${Number(value).toFixed(2)}`,
                                        "Revenue",
                                    ]}
                                    labelStyle={{
                                        color: "#111827",
                                        fontWeight: 600,
                                        marginBottom: "4px",
                                    }}
                                />

                                <Line
                                    type="monotone"
                                    dataKey="revenue"
                                    stroke="#2563EB"
                                    strokeWidth={3}
                                    dot={{
                                        r: 3,
                                        fill: "#2563EB",
                                        strokeWidth: 2,
                                        stroke: "#FFFFFF",
                                    }}
                                    activeDot={{
                                        r: 6,
                                        fill: "#1D4ED8",
                                        stroke: "#FFFFFF",
                                        strokeWidth: 2,
                                    }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </div>

        </div>
    );
}

export default Analytics;
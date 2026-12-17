
import { useEffect, useState } from "react";
import {
    Users,
    Mail,
    CalendarDays,
    ShoppingBag,
    IndianRupee,
    UserRound,
    Phone,
    UserCircle2,
} from "lucide-react";
import api from "../../api";

function ManageCustomers() {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchCustomers = async () => {
            try {
                const response = await api.get("/customers");
                setCustomers(response.data.customers || []);
            } catch (err) {
                setError(
                    err.response?.data?.message || "Failed to load customers."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchCustomers();
    }, []);

    const formatDate = (date) => {
        if (!date) return "Not available";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Not available";
        }

        return parsedDate.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    const formatPrice = (amount) => {
        return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
    };

    const totalOrders = customers.reduce(
        (total, customer) => total + Number(customer.totalOrders || 0),
        0
    );

    const totalRevenue = customers.reduce(
        (total, customer) => total + Number(customer.totalSpent || 0),
        0
    );

    const averageSpent = customers.length
        ? totalRevenue / customers.length
        : 0;

    if (loading) {
        return (
            <div className="flex min-h-64 items-center justify-center">
                <div className="text-center">
                    <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
                    <p className="mt-4 text-sm font-medium text-gray-500">
                        Loading customers...
                    </p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm font-medium text-red-600">
                {error}
            </div>
        );
    }

    const statistics = [
        {
            label: "Total Customers",
            value: customers.length.toLocaleString("en-IN"),
            icon: Users,
            color: "bg-blue-50 text-blue-600",
        },
        {
            label: "Total Orders",
            value: totalOrders.toLocaleString("en-IN"),
            icon: ShoppingBag,
            color: "bg-indigo-50 text-indigo-600",
        },
        {
            label: "Total Customer Spend",
            value: formatPrice(totalRevenue),
            icon: IndianRupee,
            color: "bg-sky-50 text-sky-600",
        },
        {
            label: "Average Spend",
            value: formatPrice(averageSpent),
            icon: UserRound,
            color: "bg-violet-50 text-violet-600",
        },
    ];

    return (
        <div className="mx-auto w-full max-w-7xl space-y-7">

            {/* HEADER */}
            <div className="flex flex-col justify-between gap-4 border-b border-gray-100 pb-6 sm:flex-row sm:items-center">
                <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-600">
                        Customer Management
                    </p>

                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                        Customers
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        View customer profiles, orders and purchase activity.
                    </p>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3">
                    <Users size={20} className="text-blue-600" />
                    <div>
                        <p className="text-lg font-bold leading-tight text-gray-900">
                            {customers.length}
                        </p>
                        <p className="text-xs text-gray-500">
                            Registered customers
                        </p>
                    </div>
                </div>
            </div>

            {/* STATISTICS */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {statistics.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.label}
                            className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-sm"
                        >
                            <div className="flex items-center justify-between gap-3">
                                <p className="text-sm font-medium text-gray-500">
                                    {stat.label}
                                </p>

                                <div className={`rounded-xl p-3 ${stat.color}`}>
                                    <Icon size={20} />
                                </div>
                            </div>

                            <p className="mt-4 break-words text-2xl font-bold text-gray-900">
                                {stat.value}
                            </p>
                        </div>
                    );
                })}
            </div>

            {/* CUSTOMER LIST */}
            <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">

                <div className="flex flex-col justify-between gap-2 border-b border-gray-100 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900">
                            Customer Directory
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                            All registered customer accounts.
                        </p>
                    </div>

                    <span className="w-fit rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-600">
                        {customers.length} Customers
                    </span>
                </div>

                {customers.length === 0 ? (
                    <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
                        <div className="rounded-2xl bg-blue-50 p-5 text-blue-500">
                            <Users size={34} />
                        </div>

                        <h4 className="mt-4 font-semibold text-gray-800">
                            No customers yet
                        </h4>

                        <p className="mt-1 text-sm text-gray-500">
                            Registered customers will appear here.
                        </p>
                    </div>
                ) : (
                    <>
                        {/* DESKTOP TABLE */}
                        <div className="hidden overflow-x-auto md:block">
                            <table className="w-full min-w-[850px] text-left">
                                <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                    <tr>
                                        <th className="px-6 py-4">Customer</th>
                                        <th className="px-6 py-4">Contact</th>
                                        <th className="px-6 py-4">Joined</th>
                                        <th className="px-6 py-4">Orders</th>
                                        <th className="px-6 py-4">Total Spent</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {customers.map((customer) => (
                                        <tr
                                            key={customer._id}
                                            className="border-t border-gray-100 transition hover:bg-blue-50/40"
                                        >
                                            <td className="px-6 py-5">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                                                        <UserCircle2 size={22} />
                                                    </div>

                                                    <div className="min-w-0">
                                                        <p className="truncate font-semibold text-gray-900">
                                                            {customer.name || "Unnamed customer"}
                                                        </p>
                                                        <p className="mt-1 text-xs text-gray-400">
                                                            Customer account
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-6 py-5">
                                                <p className="flex items-center gap-2 text-sm text-gray-600">
                                                    <Mail size={14} className="shrink-0 text-gray-400" />
                                                    {customer.email || "Not provided"}
                                                </p>

                                                <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                                                    <Phone size={14} className="shrink-0 text-gray-400" />
                                                    {customer.phone || "Not provided"}
                                                </p>
                                            </td>

                                            <td className="px-6 py-5">
                                                <span className="flex items-center gap-2 text-sm text-gray-600">
                                                    <CalendarDays size={15} className="text-gray-400" />
                                                    {formatDate(customer.createdAt)}
                                                </span>
                                            </td>

                                            <td className="px-6 py-5">
                                                <span className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700">
                                                    <ShoppingBag size={15} />
                                                    {customer.totalOrders || 0}
                                                </span>
                                            </td>

                                            <td className="px-6 py-5">
                                                <p className="font-bold text-gray-900">
                                                    {formatPrice(customer.totalSpent)}
                                                </p>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* MOBILE CUSTOMER CARDS */}
                        <div className="divide-y divide-gray-100 md:hidden">
                            {customers.map((customer) => (
                                <div
                                    key={customer._id}
                                    className="space-y-4 p-5"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                                            <UserCircle2 size={25} />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <h4 className="truncate font-bold text-gray-900">
                                                {customer.name || "Unnamed customer"}
                                            </h4>
                                            <p className="mt-1 truncate text-xs text-gray-500">
                                                {customer.email || "No email provided"}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="rounded-xl bg-gray-50 p-3">
                                            <p className="text-xs text-gray-500">
                                                Total Orders
                                            </p>
                                            <p className="mt-1 font-bold text-gray-900">
                                                {customer.totalOrders || 0}
                                            </p>
                                        </div>

                                        <div className="rounded-xl bg-blue-50 p-3">
                                            <p className="text-xs text-blue-600">
                                                Total Spent
                                            </p>
                                            <p className="mt-1 font-bold text-gray-900">
                                                {formatPrice(customer.totalSpent)}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-2 text-xs text-gray-500">
                                        <p className="flex items-center gap-2">
                                            <Phone size={14} />
                                            {customer.phone || "Phone not provided"}
                                        </p>

                                        <p className="flex items-center gap-2">
                                            <CalendarDays size={14} />
                                            Joined {formatDate(customer.createdAt)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </section>
        </div>
    );
}

export default ManageCustomers;

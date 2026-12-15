import { useEffect, useState } from "react";
import { Users, Mail, CalendarDays, ShoppingBag } from "lucide-react";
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
        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    const formatPrice = (amount) => {
        return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
    };

    if (loading) {
        return (
            <div className="py-12 text-center text-pink-500">
                Loading customers...
            </div>
        );
    }

    if (error) {
        return (
            <div className="rounded-lg bg-red-50 p-4 text-center text-red-600">
                {error}
            </div>
        );
    }

    return (
        <div>
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-gray-800">
                        Customers
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        View your registered customers and their activity.
                    </p>
                </div>

                <div className="flex items-center gap-2 rounded-lg bg-pink-100 px-4 py-3 text-pink-600">
                    <Users size={20} />
                    <span className="font-semibold">
                        {customers.length}
                    </span>
                </div>
            </div>

            {customers.length === 0 ? (
                <div className="rounded-xl border border-pink-100 bg-pink-50 py-12 text-center">
                    <Users size={40} className="mx-auto mb-3 text-pink-300" />
                    <p className="font-medium text-gray-600">
                        No customers registered yet.
                    </p>
                </div>
            ) : (
                <div className="overflow-x-auto rounded-xl border border-pink-100">
                    <table className="w-full min-w-[750px] text-left">
                        <thead className="bg-pink-100 text-sm text-pink-700">
                            <tr>
                                <th className="px-5 py-4">Customer</th>
                                <th className="px-5 py-4">Joined</th>
                                <th className="px-5 py-4">Orders</th>
                                <th className="px-5 py-4">Total Spent</th>
                            </tr>
                        </thead>

                        <tbody>
                            {customers.map((customer) => (
                                <tr
                                    key={customer._id}
                                    className="border-t border-pink-50 hover:bg-pink-50/50"
                                >
                                    <td className="px-5 py-4">
                                        <p className="font-semibold text-gray-800">
                                            {customer.name}
                                        </p>

                                        <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
                                            <Mail size={13} />
                                            {customer.email}
                                        </p>

                                        <p className="mt-1 text-sm text-gray-500">
                                            Phone: {customer.phone || "Not provided"}
                                        </p>
                                    </td>

                                    <td className="px-5 py-4 text-sm text-gray-600">
                                        <span className="flex items-center gap-2">
                                            <CalendarDays size={15} />
                                            {formatDate(customer.createdAt)}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4">
                                        <span className="flex items-center gap-2 text-gray-700">
                                            <ShoppingBag
                                                size={16}
                                                className="text-pink-500"
                                            />
                                            {customer.totalOrders || 0}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4 font-semibold text-gray-800">
                                        {formatPrice(customer.totalSpent)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default ManageCustomers;
import { useEffect, useState } from "react";
import api from "../../api";

function ManageOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchOrders = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/orders/admin/all");
            setOrders(response.data.orders || []);
        } catch (error) {
            setError(
                error.response?.data?.message || "Failed to load orders"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    if (loading) {
        return <p className="text-center py-10">Loading orders...</p>;
    }

    if (error) {
        return (
            <div className="text-center py-10">
                <p className="text-red-500 mb-4">{error}</p>
                <button
                    onClick={fetchOrders}
                    className="bg-pink-600 text-white px-4 py-2 rounded-lg"
                >
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-pink-600">
                    Manage Orders
                </h2>

                <button
                    onClick={fetchOrders}
                    className="text-sm bg-pink-100 text-pink-700 px-4 py-2 rounded-lg"
                >
                    Refresh
                </button>
            </div>

            {orders.length === 0 ? (
                <p className="text-center text-gray-500 py-12">
                    No orders found.
                </p>
            ) : (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <div
                            key={order._id}
                            className="border border-pink-100 rounded-xl p-4"
                        >
                            <div className="flex flex-wrap justify-between gap-3 mb-4">
                                <div>
                                    <h3 className="font-semibold">
                                        {order.orderNumber}
                                    </h3>
                                    <p className="text-sm text-gray-500">
                                        {new Date(order.createdAt).toLocaleString()}
                                    </p>
                                </div>

                                <div className="text-sm">
                                    <p>
                                        Payment: <strong>{order.paymentStatus}</strong>
                                    </p>
                                    <p>
                                        Order: <strong>{order.status}</strong>
                                    </p>
                                </div>
                            </div>

                            <div className="mb-4">
                                <h4 className="font-medium mb-1">
                                    {order.shippingAddress.fullName}
                                </h4>
                                <p className="text-sm text-gray-600">
                                    {order.shippingAddress.phone}
                                </p>
                                <p className="text-sm text-gray-600">
                                    {[
                                        order.shippingAddress.houseNumber,
                                        order.shippingAddress.buildingName,
                                        order.shippingAddress.street,
                                        order.shippingAddress.landmark,
                                        order.shippingAddress.locality,
                                        order.shippingAddress.city,
                                        order.shippingAddress.state,
                                        order.shippingAddress.pincode,
                                    ].filter(Boolean).join(", ")}
                                </p>
                            </div>

                            <div className="space-y-3 mb-4">
                                {order.items.map((item, index) => (
                                    <div
                                        key={`${item.product}-${index}`}
                                        className="flex items-center gap-3"
                                    >
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-16 h-16 object-cover rounded-lg"
                                        />

                                        <div className="text-sm">
                                            <p className="font-medium">
                                                {item.name}
                                            </p>
                                            <p className="text-gray-500">
                                                Qty: {item.quantity}
                                                {item.selectedColor &&
                                                    ` | Color: ${item.selectedColor}`}
                                            </p>
                                            <p>
                                                ₹{item.price} × {item.quantity}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t pt-3 flex justify-between font-semibold">
                                <span>Total</span>
                                <span>₹{order.totalAmount}</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default ManageOrders;
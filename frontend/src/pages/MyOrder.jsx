import { useEffect, useState } from "react";
import {
    Package,
    CalendarDays,
    ShoppingBag,
    ChevronDown,
    ChevronUp,
    MapPin,
    CreditCard,
    CheckCircle2,
    Circle,
    Truck,
    Clock,
    MessageCircle
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const WHATSAPP_NUMBER = "916392772210";

const trackingSteps = [
    { status: "pending", label: "Order Placed", icon: ShoppingBag },
    { status: "confirmed", label: "Confirmed", icon: CheckCircle2 },
    { status: "processing", label: "Processing", icon: Package },
    { status: "shipped", label: "Shipped", icon: Truck },
    { status: "delivered", label: "Delivered", icon: CheckCircle2 },
];

function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [expandedOrder, setExpandedOrder] = useState(null);

    const navigate = useNavigate();

    const fetchOrders = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/orders/my-orders");
            setOrders(response.data.orders || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to load your orders."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const formatDate = (date) =>
        new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });

    const paymentColors = {
        pending: "bg-yellow-100 text-yellow-700",
        submitted: "bg-blue-100 text-blue-700",
        paid: "bg-green-100 text-green-700",
        failed: "bg-red-100 text-red-700",
        refunded: "bg-purple-100 text-purple-700",
    };

    const statusColors = {
        pending: "bg-yellow-100 text-yellow-700",
        confirmed: "bg-blue-100 text-blue-700",
        processing: "bg-indigo-100 text-indigo-700",
        shipped: "bg-purple-100 text-purple-700",
        delivered: "bg-green-100 text-green-700",
        cancelled: "bg-red-100 text-red-700",
    };

    const handleCancelWhatsApp = (order) => {
        const message =
            `Hello ShopWithSamy,\n\nI want to request cancellation of my order.\n\nOrder Number: ${order.orderNumber}\n\nReason for cancellation: [Please enter your exact reason here]\n\nPlease let me know the next steps.`;

        window.open(
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
            "_blank"
        );
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-pink-50 pt-32 text-center">
                <p className="text-pink-600">Loading your orders...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-pink-50 pt-32 px-4 text-center">
                <p className="text-red-500 mb-4">{error}</p>
                <button
                    onClick={fetchOrders}
                    className="bg-pink-500 text-white px-5 py-2 rounded-lg"
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-pink-50 pt-28 pb-24 px-4">
            <div className="max-w-5xl mx-auto">

                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-pink-600">
                        My Orders
                    </h1>
                    <p className="text-gray-500 mt-2">
                        View your purchases and track your orders.
                    </p>
                </div>

                {orders.length === 0 ? (
                    <div className="bg-white rounded-2xl p-10 text-center shadow-sm border border-pink-100">
                        <Package size={55} className="mx-auto text-pink-300 mb-4" />

                        <h2 className="text-xl font-semibold text-gray-700">
                            No orders yet
                        </h2>

                        <p className="text-gray-500 mt-2 mb-6">
                            Your orders will appear here after checkout.
                        </p>

                        <button
                            onClick={() => navigate("/")}
                            className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-lg"
                        >
                            Start Shopping
                        </button>
                    </div>
                ) : (
                    <div className="space-y-5">
                        {orders.map((order) => {
                            const currentStep = trackingSteps.findIndex(
                                step => step.status === order.status
                            );

                            const isExpanded = expandedOrder === order._id;

                            return (
                                <div
                                    key={order._id}
                                    className="bg-white rounded-2xl border border-pink-100 shadow-sm overflow-hidden"
                                >
                                    <div className="p-5 sm:p-6">

                                        {/* Order Header */}
                                        <div className="flex flex-wrap justify-between gap-4 mb-5">
                                            <div>
                                                <p className="text-xs text-gray-400">
                                                    ORDER NUMBER
                                                </p>

                                                <h2 className="font-semibold text-gray-800 mt-1">
                                                    {order.orderNumber}
                                                </h2>

                                                <p className="text-sm text-gray-500 flex items-center gap-2 mt-2">
                                                    <CalendarDays size={15} />
                                                    {formatDate(order.createdAt)}
                                                </p>
                                            </div>

                                            <div className="text-right">
                                                <p className="text-xs text-gray-400">
                                                    TOTAL AMOUNT
                                                </p>

                                                <p className="text-xl font-bold text-pink-600 mt-1">
                                                    ₹{Number(order.totalAmount).toFixed(2)}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Products */}
                                        <div className="space-y-4">
                                            {order.items.map((item, index) => (
                                                <div
                                                    key={item._id || index}
                                                    className="flex items-center gap-4"
                                                >
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="w-16 h-16 rounded-xl object-cover bg-pink-50"
                                                    />

                                                    <div className="flex-1 min-w-0">
                                                        <h3 className="font-medium text-gray-800">
                                                            {item.name}
                                                        </h3>

                                                        <p className="text-sm text-gray-500 mt-1">
                                                            Qty: {item.quantity}
                                                            {item.selectedColor &&
                                                                ` • ${item.selectedColor}`}
                                                        </p>
                                                    </div>

                                                    <p className="font-medium text-gray-700">
                                                        ₹{Number(item.price).toFixed(2)}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Status Badges */}
                                        <div className="border-t border-pink-100 mt-5 pt-5 flex flex-wrap gap-3 justify-between">
                                            <div className="flex flex-wrap gap-2">
                                                <span className={`text-xs font-medium px-3 py-2 rounded-full capitalize ${paymentColors[order.paymentStatus] || "bg-gray-100 text-gray-600"}`}>
                                                    Payment: {order.paymentStatus}
                                                </span>

                                                <span className={`text-xs font-medium px-3 py-2 rounded-full capitalize ${statusColors[order.status] || "bg-gray-100 text-gray-600"}`}>
                                                    Order: {order.status}
                                                </span>
                                            </div>

                                            {order.paymentStatus === "pending" &&
                                                order.status !== "cancelled" && (
                                                    <button
                                                        onClick={() => navigate(`/payment/${order._id}`)}
                                                        className="text-sm bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg"
                                                    >
                                                        Complete Payment
                                                    </button>
                                                )}
                                        </div>

                                        {/* View Details Button */}
                                        <button
                                            onClick={() =>
                                                setExpandedOrder(isExpanded ? null : order._id)
                                            }
                                            className="w-full mt-5 pt-4 border-t border-pink-100 flex items-center justify-center gap-2 text-pink-600 font-medium hover:text-pink-700"
                                        >
                                            {isExpanded ? "Hide Order Details" : "View Order Details"}
                                            {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                                        </button>

                                        {/* Expanded Details */}
                                        {isExpanded && (
                                            <div className="mt-5 space-y-6">

                                                {/* Tracking */}
                                                <div className="bg-pink-50 rounded-xl p-5">
                                                    <h3 className="font-semibold text-gray-800 mb-5 flex items-center gap-2">
                                                        <Truck size={19} className="text-pink-600" />
                                                        Order Tracking
                                                    </h3>

                                                    {order.status === "cancelled" ? (
                                                        <p className="text-red-600 font-medium">
                                                            This order has been cancelled.
                                                        </p>
                                                    ) : (
                                                        <div className="space-y-5">
                                                            {trackingSteps.map((step, index) => {
                                                                const Icon = step.icon;
                                                                const completed = index <= currentStep;

                                                                return (
                                                                    <div
                                                                        key={step.status}
                                                                        className="flex items-center gap-3"
                                                                    >
                                                                        <div className={`w-9 h-9 rounded-full flex items-center justify-center ${completed ? "bg-pink-500 text-white" : "bg-white text-gray-400 border border-gray-200"}`}>
                                                                            {completed ? (
                                                                                <Icon size={18} />
                                                                            ) : (
                                                                                <Circle size={17} />
                                                                            )}
                                                                        </div>

                                                                        <div>
                                                                            <p className={`text-sm font-medium ${completed ? "text-pink-700" : "text-gray-400"}`}>
                                                                                {step.label}
                                                                            </p>
                                                                            {index === currentStep && (
                                                                                <p className="text-xs text-pink-500">
                                                                                    Current status
                                                                                </p>
                                                                            )}
                                                                        </div>
                                                                    </div>
                                                                );
                                                            })}
                                                        </div>
                                                    )}
                                                </div>

                                                {/* Shipping Address */}
                                                <div className="border border-pink-100 rounded-xl p-5">
                                                    <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                                                        <MapPin size={19} className="text-pink-600" />
                                                        Shipping Address
                                                    </h3>

                                                    {order.shippingAddress ? (
                                                        <div className="text-sm text-gray-600 space-y-1">
                                                            <p className="font-medium text-gray-800">
                                                                {order.shippingAddress.fullName}
                                                            </p>
                                                            <p>{order.shippingAddress.phone}</p>
                                                            <p>
                                                                {[
                                                                    order.shippingAddress.houseNumber,
                                                                    order.shippingAddress.buildingName,
                                                                    order.shippingAddress.street,
                                                                    order.shippingAddress.landmark,
                                                                    order.shippingAddress.locality
                                                                ].filter(Boolean).join(", ")}
                                                            </p>
                                                            <p>
                                                                {[
                                                                    order.shippingAddress.city,
                                                                    order.shippingAddress.state,
                                                                    order.shippingAddress.pincode
                                                                ].filter(Boolean).join(", ")}
                                                            </p>
                                                        </div>
                                                    ) : (
                                                        <p className="text-sm text-gray-500">
                                                            Address details unavailable.
                                                        </p>
                                                    )}
                                                </div>

                                                {/* Payment Details */}
                                                <div className="border border-pink-100 rounded-xl p-5">
                                                    <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                                                        <CreditCard size={19} className="text-pink-600" />
                                                        Payment Details
                                                    </h3>

                                                    <div className="text-sm text-gray-600 space-y-2">
                                                        <p>
                                                            Payment Method: <span className="font-medium">{order.paymentMethod || "UPI Manual"}</span>
                                                        </p>
                                                        <p>
                                                            Payment Status: <span className="font-medium capitalize">{order.paymentStatus}</span>
                                                        </p>
                                                        {order.transactionId && (
                                                            <p>
                                                                Transaction ID: <span className="font-medium">{order.transactionId}</span>
                                                            </p>
                                                        )}
                                                        <p>
                                                            Total Paid / Order Amount: <span className="font-semibold text-pink-600">₹{Number(order.totalAmount).toFixed(2)}</span>
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* WhatsApp Cancellation */}
                                                {order.status !== "cancelled" &&
                                                    order.status !== "delivered" && (
                                                        <button
                                                            onClick={() => handleCancelWhatsApp(order)}
                                                            className="w-full flex items-center justify-center gap-2 border border-green-300 text-green-700 hover:bg-green-50 rounded-xl py-3 text-sm font-medium"
                                                        >
                                                            <MessageCircle size={19} />
                                                            Request Cancellation on WhatsApp
                                                        </button>
                                                    )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}
export default MyOrders;
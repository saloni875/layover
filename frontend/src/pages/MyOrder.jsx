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
        pending: "bg-amber-50 text-amber-700",
        submitted: "bg-blue-50 text-blue-700",
        paid: "bg-green-50 text-green-700",
        failed: "bg-red-50 text-red-700",
        refunded: "bg-purple-50 text-purple-700",
    };

    const statusColors = {
        pending: "bg-amber-50 text-amber-700",
        confirmed: "bg-blue-50 text-blue-700",
        processing: "bg-indigo-50 text-indigo-700",
        shipped: "bg-purple-50 text-purple-700",
        delivered: "bg-green-50 text-green-700",
        cancelled: "bg-red-50 text-red-700",
    };

    const handleCancelWhatsApp = (order) => {
        const message =
            `Hello,\n\nI want to request cancellation of my order.\n\nOrder Number: ${order.orderNumber}\n\nReason for cancellation: [Please enter your exact reason here]\n\nPlease let me know the next steps.`;

        window.open(
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
            "_blank"
        );
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#F8FAFF] pt-20">
                <div className="text-center">
                    <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
                    <p className="text-sm font-medium text-blue-600">
                        Loading your orders...
                    </p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFF] px-4 pt-20 text-center">
                <p className="mb-5 text-sm text-red-600">{error}</p>

                <button
                    onClick={fetchOrders}
                    className="bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-[#F8FAFF] px-4 pb-20 pt-28 sm:px-6">
            <div className="mx-auto max-w-5xl">

                {/* Page Heading */}
                <div className="mb-9 border-b border-blue-100 pb-6">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-blue-600">
                        Your Account
                    </p>

                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        My Orders
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        View your purchases and track your orders.
                    </p>
                </div>

                {orders.length === 0 ? (
                    <div className="border border-blue-100 bg-white px-6 py-14 text-center shadow-sm">
                        <Package
                            size={48}
                            className="mx-auto mb-5 text-blue-300"
                        />

                        <h2 className="text-xl font-bold text-gray-900">
                            No Orders Yet
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Your orders will appear here after checkout.
                        </p>

                        <button
                            onClick={() => navigate("/")}
                            className="mt-7 bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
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
                                    className="overflow-hidden border border-blue-100 bg-white shadow-sm"
                                >
                                    <div className="p-5 sm:p-7">

                                        {/* Order Header */}
                                        <div className="mb-6 flex flex-wrap justify-between gap-4">
                                            <div>
                                                <p className="text-[11px] font-semibold tracking-wider text-gray-400">
                                                    ORDER NUMBER
                                                </p>

                                                <h2 className="mt-1 font-bold text-gray-900">
                                                    {order.orderNumber}
                                                </h2>

                                                <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                                                    <CalendarDays size={15} />
                                                    {formatDate(order.createdAt)}
                                                </p>
                                            </div>

                                            <div className="text-right">
                                                <p className="text-[11px] font-semibold tracking-wider text-gray-400">
                                                    TOTAL AMOUNT
                                                </p>

                                                <p className="mt-1 text-xl font-bold text-blue-700">
                                                    ₹{Number(order.totalAmount).toFixed(2)}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Products */}
                                        <div className="space-y-4">
                                            {order.items.map((item, index) => (
                                                <div
                                                    key={item._id || index}
                                                    className="flex items-center gap-4 border-t border-gray-100 pt-4 first:border-0 first:pt-0"
                                                >
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="h-16 w-16 flex-none bg-[#F3F6FB] object-cover sm:h-20 sm:w-20"
                                                    />

                                                    <div className="min-w-0 flex-1">
                                                        <h3 className="truncate text-sm font-semibold text-gray-900">
                                                            {item.name}
                                                        </h3>

                                                        <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                                                            Qty: {item.quantity}
                                                            {item.selectedColor &&
                                                                ` • ${item.selectedColor}`}
                                                        </p>
                                                    </div>

                                                    <p className="text-sm font-semibold text-gray-800">
                                                        ₹{Number(item.price).toFixed(2)}
                                                    </p>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Status Badges */}
                                        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-blue-100 pt-5">
                                            <div className="flex flex-wrap gap-2">
                                                <span className={`rounded-full px-3 py-2 text-xs font-semibold capitalize ${paymentColors[order.paymentStatus] || "bg-gray-100 text-gray-600"}`}>
                                                    Payment: {order.paymentStatus}
                                                </span>

                                                <span className={`rounded-full px-3 py-2 text-xs font-semibold capitalize ${statusColors[order.status] || "bg-gray-100 text-gray-600"}`}>
                                                    Order: {order.status}
                                                </span>
                                            </div>

                                            {order.paymentStatus === "pending" &&
                                                order.status !== "cancelled" && (
                                                    <button
                                                        onClick={() => navigate(`/payment/${order._id}`)}
                                                        className="bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700 sm:text-sm"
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
                                            className="mt-5 flex w-full items-center justify-center gap-2 border-t border-blue-100 pt-4 text-sm font-semibold text-blue-600 transition hover:text-blue-800"
                                        >
                                            {isExpanded ? "Hide Order Details" : "View Order Details"}

                                            {isExpanded ? (
                                                <ChevronUp size={18} />
                                            ) : (
                                                <ChevronDown size={18} />
                                            )}
                                        </button>

                                        {/* Expanded Details */}
                                        {isExpanded && (
                                            <div className="mt-6 space-y-5">

                                                {/* Tracking */}
                                                <div className="bg-[#EFF6FF] p-5 sm:p-6">
                                                    <h3 className="mb-6 flex items-center gap-2 font-bold text-gray-900">
                                                        <Truck size={19} className="text-blue-600" />
                                                        Order Tracking
                                                    </h3>

                                                    {order.status === "cancelled" ? (
                                                        <p className="text-sm font-medium text-red-600">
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
                                                                        <div className={`flex h-9 w-9 items-center justify-center rounded-full ${completed ? "bg-blue-600 text-white" : "border border-blue-100 bg-white text-gray-400"}`}>
                                                                            {completed ? (
                                                                                <Icon size={18} />
                                                                            ) : (
                                                                                <Circle size={17} />
                                                                            )}
                                                                        </div>

                                                                        <div>
                                                                            <p className={`text-sm font-semibold ${completed ? "text-blue-700" : "text-gray-400"}`}>
                                                                                {step.label}
                                                                            </p>

                                                                            {index === currentStep && (
                                                                                <p className="mt-1 text-xs text-blue-600">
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
                                                <div className="border border-blue-100 p-5 sm:p-6">
                                                    <h3 className="mb-4 flex items-center gap-2 font-bold text-gray-900">
                                                        <MapPin size={19} className="text-blue-600" />
                                                        Shipping Address
                                                    </h3>

                                                    {order.shippingAddress ? (
                                                        <div className="space-y-1 text-sm text-gray-600">
                                                            <p className="font-semibold text-gray-900">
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
                                                <div className="border border-blue-100 p-5 sm:p-6">
                                                    <h3 className="mb-4 flex items-center gap-2 font-bold text-gray-900">
                                                        <CreditCard size={19} className="text-blue-600" />
                                                        Payment Details
                                                    </h3>

                                                    <div className="space-y-3 text-sm text-gray-600">
                                                        <p>
                                                            Payment Method:{" "}
                                                            <span className="font-semibold text-gray-800">
                                                                {order.paymentMethod || "UPI Manual"}
                                                            </span>
                                                        </p>

                                                        <p>
                                                            Payment Status:{" "}
                                                            <span className="font-semibold capitalize text-gray-800">
                                                                {order.paymentStatus}
                                                            </span>
                                                        </p>

                                                        {order.transactionId && (
                                                            <p>
                                                                Transaction ID:{" "}
                                                                <span className="font-semibold text-gray-800">
                                                                    {order.transactionId}
                                                                </span>
                                                            </p>
                                                        )}

                                                        <p>
                                                            Total Paid / Order Amount:{" "}
                                                            <span className="font-bold text-blue-700">
                                                                ₹{Number(order.totalAmount).toFixed(2)}
                                                            </span>
                                                        </p>
                                                    </div>
                                                </div>

                                                {/* WhatsApp Cancellation */}
                                                {order.status !== "cancelled" &&
                                                    order.status !== "delivered" && (
                                                        <button
                                                            onClick={() => handleCancelWhatsApp(order)}
                                                            className="flex w-full items-center justify-center gap-2 border border-blue-200 px-4 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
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
        </main>
    );
}

export default MyOrders;

import { useEffect, useState } from "react";
import {
    ShoppingBag,
    RefreshCw,
    Package,
    CreditCard,
    Clock,
    MapPin,
    Phone,
    UserRound,
    CheckCircle2,
    XCircle,
    Truck,
    ExternalLink,
    CalendarDays,
    IndianRupee,
} from "lucide-react";
import api from "../../api";

function ManageOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [actionError, setActionError] = useState("");
    const [actionLoading, setActionLoading] = useState("");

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

    const handlePaymentDecision = async (orderId, paymentStatus) => {
        const message =
            paymentStatus === "paid"
                ? "Verify this payment?"
                : "Reject this payment?";

        if (!window.confirm(message)) return;

        try {
            setActionLoading(orderId);
            setActionError("");

            await api.patch(`/orders/admin/${orderId}/payment`, {
                paymentStatus,
            });

            await fetchOrders();
        } catch (error) {
            setActionError(
                error.response?.data?.message ||
                "Failed to update payment status"
            );
        } finally {
            setActionLoading("");
        }
    };

    const handleOrderStatus = async (orderId, status) => {
        try {
            setActionLoading(orderId);
            setActionError("");

            await api.patch(`/orders/admin/${orderId}/status`, {
                status,
            });

            await fetchOrders();
        } catch (error) {
            setActionError(
                error.response?.data?.message ||
                "Failed to update order status"
            );
        } finally {
            setActionLoading("");
        }
    };

    const formatPrice = (amount) => {
        return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
    };

    const formatDate = (date) => {
        if (!date) return "Date unavailable";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Date unavailable";
        }

        return parsedDate.toLocaleString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "numeric",
            minute: "2-digit",
        });
    };

    const getPaymentStyle = (status) => {
        const styles = {
            paid: "bg-green-50 text-green-700 border-green-200",
            submitted: "bg-amber-50 text-amber-700 border-amber-200",
            pending: "bg-gray-100 text-gray-600 border-gray-200",
            failed: "bg-red-50 text-red-600 border-red-200",
            refunded: "bg-purple-50 text-purple-700 border-purple-200",
        };

        return styles[status] || "bg-gray-100 text-gray-600 border-gray-200";
    };

    const getOrderStyle = (status) => {
        const styles = {
            pending: "bg-amber-50 text-amber-700 border-amber-200",
            confirmed: "bg-blue-50 text-blue-700 border-blue-200",
            processing: "bg-indigo-50 text-indigo-700 border-indigo-200",
            shipped: "bg-violet-50 text-violet-700 border-violet-200",
            delivered: "bg-green-50 text-green-700 border-green-200",
            cancelled: "bg-red-50 text-red-600 border-red-200",
        };

        return styles[status] || "bg-gray-100 text-gray-600 border-gray-200";
    };

    const pendingPayments = orders.filter(
        (order) => order.paymentStatus === "submitted"
    ).length;

    const paidOrders = orders.filter(
        (order) => order.paymentStatus === "paid"
    ).length;

    const activeOrders = orders.filter(
        (order) =>
            !["delivered", "cancelled"].includes(order.status)
    ).length;

    const totalValue = orders.reduce(
        (total, order) => total + Number(order.totalAmount || 0),
        0
    );

    const statistics = [
        {
            label: "Total Orders",
            value: orders.length,
            icon: ShoppingBag,
            color: "bg-blue-50 text-blue-600",
        },
        {
            label: "Pending Payments",
            value: pendingPayments,
            icon: Clock,
            color: "bg-amber-50 text-amber-600",
        },
        {
            label: "Paid Orders",
            value: paidOrders,
            icon: CheckCircle2,
            color: "bg-green-50 text-green-600",
        },
        {
            label: "Active Orders",
            value: activeOrders,
            icon: Package,
            color: "bg-indigo-50 text-indigo-600",
        },
    ];

    if (loading) {
        return (
            <div className="flex min-h-64 items-center justify-center">
                <div className="text-center">
                    <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
                    <p className="mt-4 text-sm font-medium text-gray-500">
                        Loading orders...
                    </p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-red-100 bg-red-50 p-6 text-center">
                <XCircle size={35} className="text-red-500" />
                <p className="mt-3 font-semibold text-red-700">
                    Unable to load orders
                </p>
                <p className="mt-1 text-sm text-red-600">{error}</p>

                <button
                    type="button"
                    onClick={fetchOrders}
                    className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="mx-auto w-full max-w-7xl space-y-7">

            {/* HEADER */}
            <div className="flex flex-col justify-between gap-4 border-b border-gray-100 pb-6 sm:flex-row sm:items-center">
                <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-600">
                        Store Management
                    </p>

                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                        Manage Orders
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Review purchases, verify payments and manage deliveries.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={fetchOrders}
                    disabled={loading}
                    className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 disabled:opacity-50"
                >
                    <RefreshCw size={16} />
                    Refresh Orders
                </button>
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

                            <p className="mt-4 text-2xl font-bold text-gray-900">
                                {stat.value.toLocaleString("en-IN")}
                            </p>
                        </div>
                    );
                })}
            </div>

            {/* ORDER VALUE SUMMARY */}
            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-blue-100 bg-blue-50 p-5 sm:flex-row sm:items-center sm:px-6">
                <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-white p-3 text-blue-600 shadow-sm">
                        <IndianRupee size={22} />
                    </div>

                    <div>
                        <p className="text-sm font-medium text-blue-700">
                            Total Order Value
                        </p>
                        <p className="mt-1 text-xs text-blue-600">
                            Combined value of all orders listed below
                        </p>
                    </div>
                </div>

                <p className="text-2xl font-bold text-gray-900">
                    {formatPrice(totalValue)}
                </p>
            </div>

            {/* ACTION ERROR */}
            {actionError && (
                <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-600">
                    <XCircle size={18} className="mt-0.5 shrink-0" />
                    {actionError}
                </div>
            )}

            {/* ORDERS LIST */}
            <section>
                <div className="mb-5 flex items-center justify-between gap-3">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900">
                            Recent Orders
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                            All orders received by your store.
                        </p>
                    </div>

                    <span className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-600">
                        {orders.length} Orders
                    </span>
                </div>

                {orders.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white px-5 py-16 text-center">
                        <div className="rounded-2xl bg-blue-50 p-5 text-blue-500">
                            <ShoppingBag size={35} />
                        </div>

                        <h4 className="mt-4 font-semibold text-gray-800">
                            No orders found
                        </h4>

                        <p className="mt-1 text-sm text-gray-500">
                            Customer orders will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => {
                            const address = order.shippingAddress || {};
                            const isActionLoading = actionLoading === order._id;

                            const fullAddress = [
                                address.houseNumber,
                                address.buildingName,
                                address.street,
                                address.landmark,
                                address.locality,
                                address.city,
                                address.state,
                                address.pincode,
                            ].filter(Boolean).join(", ");

                            return (
                                <article
                                    key={order._id}
                                    className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
                                >
                                    {/* ORDER HEADER */}
                                    <div className="flex flex-col justify-between gap-4 border-b border-gray-100 bg-gray-50/70 p-5 sm:flex-row sm:items-center sm:px-6">
                                        <div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h3 className="text-base font-bold text-gray-900">
                                                    {order.orderNumber || "Order"}
                                                </h3>

                                                <span className="rounded-md bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-700">
                                                    Order
                                                </span>
                                            </div>

                                            <p className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                                                <CalendarDays size={14} />
                                                {formatDate(order.createdAt)}
                                            </p>
                                        </div>

                                        <div className="flex flex-wrap gap-2">
                                            <span className={`rounded-lg border px-3 py-2 text-xs font-semibold capitalize ${getPaymentStyle(order.paymentStatus)}`}>
                                                Payment: {order.paymentStatus || "Unknown"}
                                            </span>

                                            <span className={`rounded-lg border px-3 py-2 text-xs font-semibold capitalize ${getOrderStyle(order.status)}`}>
                                                Order: {order.status || "Unknown"}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="space-y-6 p-5 sm:p-6">

                                        {/* CUSTOMER AND ADDRESS */}
                                        <div className="grid gap-5 lg:grid-cols-2">

                                            <div>
                                                <div className="mb-3 flex items-center gap-2">
                                                    <UserRound size={17} className="text-blue-600" />
                                                    <h4 className="text-sm font-bold text-gray-800">
                                                        Customer Details
                                                    </h4>
                                                </div>

                                                <div className="rounded-xl bg-gray-50 p-4">
                                                    <p className="font-semibold text-gray-900">
                                                        {address.fullName || "Name not available"}
                                                    </p>

                                                    <p className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                                                        <Phone size={14} className="text-gray-400" />
                                                        {address.phone || "Phone not available"}
                                                    </p>
                                                </div>
                                            </div>

                                            <div>
                                                <div className="mb-3 flex items-center gap-2">
                                                    <MapPin size={17} className="text-blue-600" />
                                                    <h4 className="text-sm font-bold text-gray-800">
                                                        Delivery Address
                                                    </h4>
                                                </div>

                                                <div className="rounded-xl bg-gray-50 p-4">
                                                    <p className="text-sm leading-6 text-gray-600">
                                                        {fullAddress || "Address not available"}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* ORDER ITEMS */}
                                        <div>
                                            <div className="mb-3 flex items-center justify-between">
                                                <h4 className="flex items-center gap-2 text-sm font-bold text-gray-800">
                                                    <Package size={17} className="text-blue-600" />
                                                    Order Items
                                                </h4>

                                                <span className="text-xs text-gray-500">
                                                    {order.items?.length || 0} Items
                                                </span>
                                            </div>

                                            <div className="divide-y divide-gray-100 rounded-xl border border-gray-100">
                                                {(order.items || []).map((item, index) => (
                                                    <div
                                                        key={`${item.product || item.name}-${index}`}
                                                        className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center"
                                                    >
                                                        <div className="flex min-w-0 flex-1 items-center gap-3">
                                                            <img
                                                                src={item.image}
                                                                alt={item.name || "Product"}
                                                                className="h-16 w-16 shrink-0 rounded-xl border border-gray-100 bg-gray-50 object-cover"
                                                            />

                                                            <div className="min-w-0">
                                                                <p className="truncate text-sm font-semibold text-gray-900">
                                                                    {item.name || "Product"}
                                                                </p>

                                                                <p className="mt-1 text-xs text-gray-500">
                                                                    Qty: {item.quantity}
                                                                    {item.selectedColor &&
                                                                        ` · Color: ${item.selectedColor}`}
                                                                </p>
                                                            </div>
                                                        </div>

                                                        <div className="sm:text-right">
                                                            <p className="text-sm font-semibold text-gray-900">
                                                                {formatPrice(
                                                                    Number(item.price || 0) *
                                                                    Number(item.quantity || 0)
                                                                )}
                                                            </p>
                                                            <p className="mt-1 text-xs text-gray-500">
                                                                {formatPrice(item.price)} × {item.quantity}
                                                            </p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* TOTAL */}
                                        <div className="flex items-center justify-between rounded-xl bg-blue-50 px-4 py-4">
                                            <span className="text-sm font-semibold text-gray-700">
                                                Order Total
                                            </span>

                                            <span className="text-xl font-bold text-blue-700">
                                                {formatPrice(order.totalAmount)}
                                            </span>
                                        </div>

                                        {/* PAYMENT VERIFICATION */}
                                        <div className="rounded-xl border border-gray-200 p-4 sm:p-5">
                                            <div className="mb-4 flex items-center gap-2">
                                                <CreditCard size={18} className="text-blue-600" />
                                                <h4 className="text-sm font-bold text-gray-900">
                                                    Payment Verification
                                                </h4>
                                            </div>

                                            <div className="space-y-3">
                                                {order.paymentScreenshot ? (
                                                    <a
                                                        href={order.paymentScreenshot}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex w-fit items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
                                                    >
                                                        View Payment Screenshot
                                                        <ExternalLink size={14} />
                                                    </a>
                                                ) : (
                                                    <p className="text-sm text-gray-500">
                                                        No payment screenshot submitted.
                                                    </p>
                                                )}

                                                {order.transactionId && (
                                                    <div className="rounded-lg bg-gray-50 p-3">
                                                        <p className="text-xs text-gray-500">
                                                            Transaction ID / UTR
                                                        </p>
                                                        <p className="mt-1 break-all text-sm font-medium text-gray-800">
                                                            {order.transactionId}
                                                        </p>
                                                    </div>
                                                )}
                                            </div>

                                            {order.paymentStatus === "submitted" && (
                                                <div className="mt-5 flex flex-col gap-3 border-t border-gray-100 pt-4 sm:flex-row">
                                                    <button
                                                        type="button"
                                                        disabled={isActionLoading}
                                                        onClick={() =>
                                                            handlePaymentDecision(
                                                                order._id,
                                                                "paid"
                                                            )
                                                        }
                                                        className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:opacity-50"
                                                    >
                                                        <CheckCircle2 size={17} />
                                                        {isActionLoading ? "Updating..." : "Verify Payment"}
                                                    </button>

                                                    <button
                                                        type="button"
                                                        disabled={isActionLoading}
                                                        onClick={() =>
                                                            handlePaymentDecision(
                                                                order._id,
                                                                "failed"
                                                            )
                                                        }
                                                        className="flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                                                    >
                                                        <XCircle size={17} />
                                                        Reject Payment
                                                    </button>
                                                </div>
                                            )}

                                            {order.paymentStatus === "paid" && (
                                                <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-green-700">
                                                    <CheckCircle2 size={17} />
                                                    Payment successfully verified.
                                                </p>
                                            )}

                                            {order.paymentStatus === "failed" && (
                                                <p className="mt-4 flex items-center gap-2 text-sm font-semibold text-red-600">
                                                    <XCircle size={17} />
                                                    Payment was rejected.
                                                </p>
                                            )}
                                        </div>

                                        {/* ORDER STATUS */}
                                        {order.paymentStatus === "paid" &&
                                            !["delivered", "cancelled"].includes(order.status) && (
                                                <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4 sm:p-5">
                                                    <div className="mb-4 flex items-center gap-2">
                                                        <Truck size={18} className="text-blue-600" />
                                                        <div>
                                                            <h4 className="text-sm font-bold text-gray-900">
                                                                Delivery Management
                                                            </h4>
                                                            <p className="mt-1 text-xs text-gray-500">
                                                                Update the order as it moves through fulfilment.
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-gray-500">
                                                        Update Order Status
                                                    </label>

                                                    <select
                                                        value={order.status}
                                                        disabled={isActionLoading}
                                                        onChange={(e) =>
                                                            handleOrderStatus(
                                                                order._id,
                                                                e.target.value
                                                            )
                                                        }
                                                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:max-w-sm"
                                                    >
                                                        <option value="pending" disabled>
                                                            Pending
                                                        </option>
                                                        <option value="confirmed">
                                                            Confirmed
                                                        </option>
                                                        <option value="processing">
                                                            Processing
                                                        </option>
                                                        <option value="shipped">
                                                            Shipped
                                                        </option>
                                                        <option value="delivered">
                                                            Delivered
                                                        </option>
                                                    </select>

                                                    {isActionLoading && (
                                                        <p className="mt-2 text-xs text-blue-600">
                                                            Updating order status...
                                                        </p>
                                                    )}
                                                </div>
                                            )}

                                        {order.status === "delivered" && (
                                            <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-semibold text-green-700">
                                                <CheckCircle2 size={18} />
                                                Order delivered.
                                            </div>
                                        )}

                                        {order.status === "cancelled" && (
                                            <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-600">
                                                <XCircle size={18} />
                                                Order cancelled.
                                            </div>
                                        )}
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </section>
        </div>
    );
}

export default ManageOrders;

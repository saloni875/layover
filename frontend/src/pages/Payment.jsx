import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
    Copy,
    Upload,
    CheckCircle,
    ArrowLeft,
    ShieldCheck,
    CreditCard
} from "lucide-react";
import api from "../api";

function Payment() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [order, setOrder] = useState(null);
    const [paymentDetails, setPaymentDetails] = useState(null);
    const [screenshot, setScreenshot] = useState(null);
    const [transactionId, setTransactionId] = useState("");
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        const fetchPaymentData = async () => {
            try {
                const [orderResponse, paymentResponse] = await Promise.all([
                    api.get(`/orders/${id}`),
                    api.get("/orders/payment-details"),
                ]);

                setOrder(orderResponse.data.order);
                setPaymentDetails(paymentResponse.data);
            } catch (error) {
                console.error("Payment data error:", error);
                alert(
                    error.response?.data?.message ||
                    "Unable to load payment details."
                );
                navigate("/cart");
            } finally {
                setLoading(false);
            }
        };

        fetchPaymentData();
    }, [id, navigate]);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(paymentDetails.upiId);
            alert("UPI ID copied!");
        } catch {
            alert("Unable to copy UPI ID.");
        }
    };

    const handleSubmitPayment = async (e) => {
        e.preventDefault();

        if (!screenshot) {
            alert("Please upload your payment screenshot.");
            return;
        }

        setSubmitting(true);

        try {
            const formData = new FormData();
            formData.append("image", screenshot);

            const uploadResponse = await api.post(
                "/uploads/payment-screenshot",
                formData
            );

            const screenshotUrl = uploadResponse.data.url;

            await api.patch(`/orders/${id}/payment-proof`, {
                paymentScreenshot: screenshotUrl,
                transactionId: transactionId.trim(),
            });

            setSuccess(true);
        } catch (error) {
            console.error("Payment submission error:", error);
            alert(
                error.response?.data?.message ||
                "Unable to submit payment proof. Please try again."
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#F8FAFF] px-4">
                <div className="text-center">
                    <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
                    <p className="text-sm font-medium text-blue-600">
                        Loading payment details...
                    </p>
                </div>
            </div>
        );
    }

    if (!order || !paymentDetails) return null;

    if (success || order.paymentStatus === "submitted") {
        return (
            <main className="flex min-h-screen items-center justify-center bg-[#F8FAFF] px-4 py-16">
                <div className="w-full max-w-lg border border-blue-100 bg-white p-8 text-center shadow-sm sm:p-10">

                    <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
                        <CheckCircle size={36} className="text-green-600" />
                    </div>

                    <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-blue-600">
                        Payment Verification
                    </p>

                    <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                        Payment Submitted!
                    </h1>

                    <p className="mt-4 text-sm leading-7 text-gray-500">
                        Your payment screenshot has been submitted.
                        Our team will verify your payment.
                    </p>

                    <div className="mt-7 border border-blue-100 bg-[#F8FAFF] p-5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                            Order Number
                        </p>

                        <p className="mt-2 font-bold text-gray-900">
                            {order.orderNumber}
                        </p>
                    </div>

                    <button
                        onClick={() => navigate("/")}
                        className="mt-8 w-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                        Continue Shopping
                    </button>

                    <button
                        onClick={() => navigate("/my-orders")}
                        className="mt-3 w-full border border-blue-200 px-6 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
                    >
                        View My Orders
                    </button>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[#F8FAFF] px-4 pb-16 pt-28 sm:px-6">
            <div className="mx-auto max-w-2xl">

                {/* Back Button */}
                <button
                    onClick={() => navigate("/")}
                    className="mb-7 flex items-center gap-2 text-sm font-medium text-gray-500 transition hover:text-blue-600"
                >
                    <ArrowLeft size={18} />
                    Back to Shopping
                </button>

                <div className="border border-blue-100 bg-white shadow-sm">

                    {/* Header */}
                    <div className="border-b border-blue-100 px-6 py-7 text-center sm:px-9">
                        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center bg-blue-50 text-blue-600">
                            <CreditCard size={23} />
                        </div>

                        <p className="text-xs font-semibold uppercase tracking-[2px] text-blue-600">
                            Secure Checkout
                        </p>

                        <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                            Complete Your Payment
                        </h1>

                        <p className="mt-2 text-sm text-gray-500">
                            Order {order.orderNumber}
                        </p>
                    </div>

                    <div className="p-6 sm:p-9">

                        {/* Amount */}
                        <div className="bg-[#EFF6FF] p-6 text-center">
                            <p className="text-sm font-medium text-gray-600">
                                Amount to Pay
                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-blue-700">
                                ₹{Number(order.totalAmount).toFixed(2)}
                            </h2>
                        </div>

                        {/* UPI Payment */}
                        <div className="mt-9 text-center">
                            <h2 className="text-lg font-bold text-gray-900">
                                Pay Using UPI
                            </h2>

                            <p className="mt-2 text-sm text-gray-500">
                                Scan the QR code using your UPI app.
                            </p>

                            {paymentDetails.qrCodeUrl ? (
                                <div className="mx-auto mt-5 flex h-60 w-60 items-center justify-center border border-blue-100 bg-white p-3">
                                    <img
                                        src={paymentDetails.qrCodeUrl}
                                        alt="UPI QR Code"
                                        className="h-full w-full object-contain"
                                    />
                                </div>
                            ) : (
                                <p className="mt-5 border border-red-100 bg-red-50 p-4 text-sm text-red-600">
                                    QR code is not configured yet.
                                </p>
                            )}

                            <p className="mt-5 text-sm text-gray-500">
                                Receiver:{" "}
                                <span className="font-semibold text-gray-800">
                                    {paymentDetails.receiverName}
                                </span>
                            </p>

                            {/* UPI ID */}
                            <div className="mt-4 flex items-center justify-between gap-3 border border-blue-100 bg-[#F8FAFF] p-3">
                                <span className="break-all text-left text-sm text-gray-700">
                                    {paymentDetails.upiId || "UPI ID not configured"}
                                </span>

                                <button
                                    type="button"
                                    onClick={handleCopy}
                                    disabled={!paymentDetails.upiId}
                                    className="flex flex-none items-center gap-1.5 text-sm font-semibold text-blue-600 transition hover:text-blue-800 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    <Copy size={16} />
                                    Copy
                                </button>
                            </div>
                        </div>

                        {/* Payment Proof Form */}
                        <form
                            onSubmit={handleSubmitPayment}
                            className="mt-9 space-y-6 border-t border-gray-100 pt-8"
                        >
                            <div>
                                <h2 className="text-lg font-bold text-gray-900">
                                    Submit Payment Proof
                                </h2>

                                <p className="mt-2 text-sm text-gray-500">
                                    Upload a screenshot of your successful payment.
                                </p>
                            </div>

                            {/* Screenshot */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Payment Screenshot *
                                </label>

                                <label className="flex cursor-pointer flex-col items-center border-2 border-dashed border-blue-200 bg-[#F8FAFF] px-5 py-8 transition hover:border-blue-400 hover:bg-blue-50">
                                    <div className="mb-3 flex h-12 w-12 items-center justify-center bg-blue-100 text-blue-600">
                                        <Upload size={23} />
                                    </div>

                                    <span className="text-center text-sm font-medium text-gray-700">
                                        {screenshot
                                            ? screenshot.name
                                            : "Choose your payment screenshot"}
                                    </span>

                                    <span className="mt-2 text-xs text-gray-400">
                                        JPG, PNG or WebP · Maximum 5 MB
                                    </span>

                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        className="hidden"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];

                                            if (!file) return;

                                            if (file.size > 5 * 1024 * 1024) {
                                                alert("Image must be under 5 MB.");
                                                e.target.value = "";
                                                return;
                                            }

                                            setScreenshot(file);
                                        }}
                                    />
                                </label>
                            </div>

                            {/* Transaction ID */}
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Transaction ID / UTR
                                    <span className="ml-1 font-normal text-gray-400">
                                        (Optional)
                                    </span>
                                </label>

                                <input
                                    type="text"
                                    value={transactionId}
                                    onChange={(e) =>
                                        setTransactionId(e.target.value)
                                    }
                                    placeholder="Enter your UPI transaction ID"
                                    className="w-full border border-gray-200 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={submitting || !screenshot}
                                className="flex w-full items-center justify-center bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {submitting
                                    ? "Submitting Payment..."
                                    : "Submit Payment Proof"}
                            </button>

                            <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                                <ShieldCheck size={15} className="text-blue-600" />
                                Your payment proof will be sent for verification.
                            </div>
                        </form>

                    </div>
                </div>
            </div>
        </main>
    );
}

export default Payment;
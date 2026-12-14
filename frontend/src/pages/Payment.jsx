import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Copy, Upload, CheckCircle, ArrowLeft } from "lucide-react";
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
            <div className="min-h-screen flex items-center justify-center">
                Loading payment details...
            </div>
        );
    }

    if (!order || !paymentDetails) return null;

    if (success || order.paymentStatus === "submitted") {
        return (
            <div className="min-h-screen bg-pink-50/40 px-4 py-16">
                <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-sm p-8 text-center">
                    <CheckCircle
                        size={55}
                        className="mx-auto text-green-600 mb-4"
                    />

                    <h1 className="text-2xl font-semibold text-gray-800">
                        Payment Submitted!
                    </h1>

                    <p className="text-gray-500 mt-3">
                        Your payment screenshot has been submitted.
                        Our team will verify your payment.
                    </p>

                    <p className="mt-5 text-sm text-gray-500">
                        Order Number
                    </p>

                    <p className="font-semibold text-gray-800">
                        {order.orderNumber}
                    </p>

                    <button
                        onClick={() => navigate("/")}
                        className="mt-7 bg-pink-500 hover:bg-pink-600 text-white px-7 py-3 m-4 p-4 rounded-lg font-medium"
                    >
                        Continue Shopping
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-pink-50/40 px-4 py-12 mt-8">
            <div className="max-w-2xl mx-auto">

                <button
                    onClick={() => navigate("/")}
                    className="flex items-center gap-2 text-gray-600 mb-6 hover:text-pink-600"
                >
                    <ArrowLeft size={18} />
                    Back to Shopping
                </button>

                <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8">

                    <h1 className="text-2xl font-semibold text-gray-800 text-center">
                        Complete Your Payment
                    </h1>

                    <p className="text-gray-500 text-center mt-2 text-sm">
                        Order {order.orderNumber}
                    </p>

                    <div className="bg-pink-50 rounded-xl p-5 text-center mt-7">
                        <p className="text-gray-600 text-sm">
                            Amount to Pay
                        </p>

                        <h2 className="text-3xl font-bold text-pink-600 mt-2">
                            ₹{Number(order.totalAmount).toFixed(2)}
                        </h2>
                    </div>

                    <div className="mt-7 text-center">
                        <h2 className="font-semibold text-gray-800">
                            Pay using UPI
                        </h2>

                        {paymentDetails.qrCodeUrl ? (
                            <img
                                src={paymentDetails.qrCodeUrl}
                                alt="ShopWithSamy UPI QR Code"
                                className="w-56 h-56 object-contain mx-auto mt-4 border rounded-xl p-2"
                            />
                        ) : (
                            <p className="text-red-500 text-sm mt-4">
                                QR code is not configured yet.
                            </p>
                        )}

                        <p className="text-gray-500 text-sm mt-4">
                            Receiver: {paymentDetails.receiverName}
                        </p>

                        <div className="flex items-center justify-between gap-3 border rounded-lg p-3 mt-4">
                            <span className="text-sm text-gray-700 break-all">
                                {paymentDetails.upiId || "UPI ID not configured"}
                            </span>

                            <button
                                type="button"
                                onClick={handleCopy}
                                disabled={!paymentDetails.upiId}
                                className="text-pink-600 flex items-center gap-1 text-sm shrink-0"
                            >
                                <Copy size={16} />
                                Copy
                            </button>
                        </div>
                    </div>

                    <form
                        onSubmit={handleSubmitPayment}
                        className="mt-8 space-y-5"
                    >
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Payment Screenshot *
                            </label>

                            <label className="border-2 border-dashed border-pink-200 rounded-xl p-6 flex flex-col items-center cursor-pointer hover:bg-pink-50">
                                <Upload className="text-pink-500 mb-2" size={28} />

                                <span className="text-sm text-gray-600 text-center">
                                    {screenshot
                                        ? screenshot.name
                                        : "Choose your payment screenshot"}
                                </span>

                                <span className="text-xs text-gray-400 mt-2">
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

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Transaction ID / UTR (Optional)
                            </label>

                            <input
                                type="text"
                                value={transactionId}
                                onChange={(e) =>
                                    setTransactionId(e.target.value)
                                }
                                placeholder="Enter your UPI transaction ID"
                                className="w-full border rounded-lg px-4 py-3 outline-none focus:border-pink-400"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={submitting}
                            className="w-full bg-pink-500 hover:bg-pink-600 disabled:opacity-60 text-white font-medium py-3 rounded-full"
                        >
                            {submitting
                                ? "Submitting..."
                                : "Submit Payment Proof"}
                        </button>

                    </form>
                </div>
            </div>
        </div>
    );
}

export default Payment;
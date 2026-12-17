import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
    ArrowRight,
    ArrowLeft,
    MapPin,
    Package,
    ShoppingBag,
    ShieldCheck,
    Truck,
} from "lucide-react";
import api from "../api";

const WHATSAPP_NUMBER = "916392772210";

function Checkout() {
    const navigate = useNavigate();
    const location = useLocation();

    const buyNow = location.state?.buyNow || null;
    const buyNowItem = location.state?.items?.[0] || null;
    const formRef = useRef(null);

    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [createdOrder, setCreatedOrder] = useState(null);

    const [formData, setFormData] = useState({
        fullName: "",
        phone: "",
        addressLine1: "",
        houseNo: "",
        locality: "",
        city: "",
        state: "",
        pincode: "",
    });

    const [deliveryMethod, setDeliveryMethod] = useState("standard");

    useEffect(() => {
        if (buyNow && buyNowItem) {
            setItems([
                {
                    product: buyNowItem,
                    quantity: buyNow.quantity,
                    selectedColor: buyNow.selectedColor,
                },
            ]);

            setLoading(false);
            return;
        }

        const fetchCart = async () => {
            try {
                const response = await api.get("/cart/");
                setItems(response.data.items || []);
            } catch (error) {
                console.error("Checkout cart error:", error);
                alert(
                    error.response?.data?.message ||
                    "Unable to load your cart."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchCart();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const getProductPrice = (item) => {
        return Number(
            item.product?.sellingPrice ??
            item.product?.price ??
            0
        );
    };

    const subtotal = items.reduce((total, item) => {
        return total + getProductPrice(item) * Number(item.quantity || 1);
    }, 0);

    const getShippingAddress = () => ({
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
        pincode: formData.pincode.trim(),
        houseNumber: formData.houseNo.trim(),
        buildingName: "",
        street: formData.addressLine1.trim(),
        landmark: "",
        locality: formData.locality.trim(),
        city: formData.city.trim(),
        state: formData.state.trim(),
    });

    const handlePlaceOrder = async (e) => {
        e.preventDefault();

        if (items.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        setSubmitting(true);

        try {
            const orderData = {
                shippingAddress: getShippingAddress(),
            };

            if (buyNow) {
                orderData.buyNow = buyNow;
            }

            const response = await api.post("/orders", orderData);
            const order = response.data.order || response.data;

            navigate(`/payment/${order._id}`);
        } catch (error) {
            console.error("Place order error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to place your order."
            );
        } finally {
            setSubmitting(false);
        }
    };

    const handleWhatsAppOrder = () => {
        if (!formRef.current.reportValidity()) return;

        if (items.length === 0) {
            alert("Your cart is empty.");
            return;
        }

        const address = getShippingAddress();

        const productDetails = items.map((item, index) => {
            const product = item.product;

            return `${index + 1}. ${product?.name}
Colour: ${item.selectedColor || "Not selected"}
Quantity: ${item.quantity}
Price: ₹${(getProductPrice(item) * Number(item.quantity || 1)).toFixed(2)}`;
        }).join("\n\n");

        const message = `Hello ʟᴀʏᴏ(ꪜ)ᴇʀ⁷!

I would like to place an order.

ORDER DETAILS
${productDetails}

Product Total: ₹${subtotal.toFixed(2)}

DELIVERY INFORMATION
Name: ${address.fullName}
Phone: ${address.phone}
House / Flat: ${address.houseNumber}
Address: ${address.street}
Locality: ${address.locality}
City: ${address.city}
State: ${address.state}
Pincode: ${address.pincode}

Delivery Method: ${deliveryMethod === "standard" ? "Standard Shipping" : "Speed Post"}

Please confirm my order.`;

        const whatsappURL =
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    };

    const inputClass =
        "w-full rounded-md border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

    const labelClass =
        "mb-2 block text-sm font-semibold text-gray-700";

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-white">
                <p className="text-sm font-medium text-blue-600">
                    Loading checkout...
                </p>
            </div>
        );
    }

    if (createdOrder) {
        return (
            <div className="flex min-h-[75vh] items-center justify-center bg-white px-4 pt-20">
                <div className="w-full max-w-md border border-blue-100 bg-white p-8 text-center shadow-sm">
                    <h2 className="text-3xl font-bold text-gray-900">
                        Order Placed!
                    </h2>

                    <p className="mt-4 text-sm leading-6 text-gray-600">
                        Your order has been saved successfully.
                    </p>

                    <p className="mt-4 font-semibold text-gray-900">
                        Order Number: {createdOrder.orderNumber}
                    </p>

                    <p className="mt-3 text-sm text-gray-500">
                        Your next step is to complete the UPI payment.
                    </p>

                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="mt-6 w-full bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
                    >
                        Continue Shopping
                    </button>
                </div>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-[#F7F9FC] px-4 pb-16 pt-24 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-9 border-b border-gray-200 pb-6">
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                        ʟᴀʏᴏ(ꪜ)ᴇʀ⁷
                    </p>

                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Checkout
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Complete your delivery details to continue.
                    </p>
                </div>

                <form
                    ref={formRef}
                    onSubmit={handlePlaceOrder}
                    className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3 lg:gap-10"
                >
                    {/* Left: Delivery Details */}
                    <div className="space-y-7 lg:col-span-2">

                        <section className="border border-gray-200 bg-white p-5 sm:p-7">
                            <div className="mb-7 flex items-center gap-3 border-b border-gray-100 pb-5">
                                <div className="flex h-10 w-10 items-center justify-center bg-blue-50 text-blue-600">
                                    <MapPin size={20} />
                                </div>

                                <div>
                                    <h2 className="text-lg font-bold text-gray-900">
                                        Delivery Information
                                    </h2>

                                    <p className="mt-1 text-xs text-gray-500">
                                        Where should we deliver your order?
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                <div className="sm:col-span-2">
                                    <label className={labelClass}>
                                        Full Name <span className="text-red-500">*</span>
                                    </label>

                                    <input
                                        type="text"
                                        name="fullName"
                                        value={formData.fullName}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        required
                                        className={inputClass}
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <label className={labelClass}>
                                        Phone Number <span className="text-red-500">*</span>
                                    </label>

                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="10-digit mobile number"
                                        required
                                        pattern="[0-9]{10}"
                                        maxLength={10}
                                        className={inputClass}
                                    />
                                </div>

                                <div>
                                    <label className={labelClass}>
                                        House / Flat Number <span className="text-red-500">*</span>
                                    </label>

                                    <input
                                        type="text"
                                        name="houseNo"
                                        value={formData.houseNo}
                                        onChange={handleChange}
                                        placeholder="House or flat number"
                                        required
                                        className={inputClass}
                                    />
                                </div>

                                <div>
                                    <label className={labelClass}>
                                        Locality / Area <span className="text-red-500">*</span>
                                    </label>

                                    <input
                                        type="text"
                                        name="locality"
                                        value={formData.locality}
                                        onChange={handleChange}
                                        placeholder="Enter locality"
                                        required
                                        className={inputClass}
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <label className={labelClass}>
                                        Address / Street <span className="text-red-500">*</span>
                                    </label>

                                    <input
                                        type="text"
                                        name="addressLine1"
                                        value={formData.addressLine1}
                                        onChange={handleChange}
                                        placeholder="Street, road or building"
                                        required
                                        className={inputClass}
                                    />
                                </div>

                                <div>
                                    <label className={labelClass}>
                                        City <span className="text-red-500">*</span>
                                    </label>

                                    <input
                                        type="text"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleChange}
                                        placeholder="Enter city"
                                        required
                                        className={inputClass}
                                    />
                                </div>

                                <div>
                                    <label className={labelClass}>
                                        State <span className="text-red-500">*</span>
                                    </label>

                                    <input
                                        type="text"
                                        name="state"
                                        value={formData.state}
                                        onChange={handleChange}
                                        placeholder="Enter state"
                                        required
                                        className={inputClass}
                                    />
                                </div>

                                <div className="sm:col-span-2">
                                    <label className={labelClass}>
                                        Pincode <span className="text-red-500">*</span>
                                    </label>

                                    <input
                                        type="text"
                                        name="pincode"
                                        value={formData.pincode}
                                        onChange={handleChange}
                                        placeholder="6-digit pincode"
                                        required
                                        pattern="[0-9]{6}"
                                        maxLength={6}
                                        className={inputClass}
                                    />
                                </div>
                            </div>
                        </section>

                        {/* Delivery Method */}
                        <section className="border border-gray-200 bg-white p-5 sm:p-7">
                            <div className="mb-6 flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center bg-blue-50 text-blue-600">
                                    <Truck size={20} />
                                </div>

                                <div>
                                    <h2 className="text-lg font-bold text-gray-900">
                                        Delivery Method
                                    </h2>

                                    <p className="mt-1 text-xs text-gray-500">
                                        Select your preferred delivery option.
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <label
                                    className={`flex cursor-pointer items-start gap-3 border p-4 transition ${deliveryMethod === "standard"
                                            ? "border-blue-500 bg-blue-50"
                                            : "border-gray-200 hover:border-blue-200"
                                        }`}
                                >
                                    <input
                                        type="radio"
                                        name="delivery"
                                        value="standard"
                                        checked={deliveryMethod === "standard"}
                                        onChange={(e) => setDeliveryMethod(e.target.value)}
                                        className="mt-1 accent-blue-600"
                                    />

                                    <div>
                                        <p className="text-sm font-bold text-gray-900">
                                            Standard Shipping
                                        </p>

                                        <p className="mt-1 text-xs leading-5 text-gray-500">
                                            Regular delivery
                                        </p>
                                    </div>
                                </label>

                                <label
                                    className={`flex cursor-pointer items-start gap-3 border p-4 transition ${deliveryMethod === "speed"
                                            ? "border-blue-500 bg-blue-50"
                                            : "border-gray-200 hover:border-blue-200"
                                        }`}
                                >
                                    <input
                                        type="radio"
                                        name="delivery"
                                        value="speed"
                                        checked={deliveryMethod === "speed"}
                                        onChange={(e) => setDeliveryMethod(e.target.value)}
                                        className="mt-1 accent-blue-600"
                                    />

                                    <div>
                                        <p className="text-sm font-bold text-gray-900">
                                            Speed Post
                                        </p>

                                        <p className="mt-1 text-xs leading-5 text-gray-500">
                                            Faster delivery
                                        </p>
                                    </div>
                                </label>
                            </div>
                        </section>
                    </div>
                    {/* Right: Order Summary */}
                    <aside className="h-fit border border-blue-100 bg-white p-5 shadow-sm sm:p-7 lg:sticky lg:top-24">

                        <div className="mb-6 flex items-center gap-3 border-b border-gray-100 pb-5">
                            <div className="flex h-10 w-10 items-center justify-center bg-blue-50 text-blue-600">
                                <ShoppingBag size={20} />
                            </div>

                            <div>
                                <h2 className="text-lg font-bold text-gray-900">
                                    Order Summary
                                </h2>
                                <p className="mt-1 text-xs text-gray-500">
                                    {items.length} {items.length === 1 ? "product" : "products"}
                                </p>
                            </div>
                        </div>

                        {items.length > 0 ? (
                            <div className="max-h-[400px] space-y-5 overflow-y-auto pr-1">
                                {items.map((item) => {
                                    const product = item.product;
                                    const price = getProductPrice(item);
                                    const quantity = Number(item.quantity || 1);

                                    return (
                                        <div
                                            key={`${product?._id}-${item.selectedColor || ""}`}
                                            className="flex gap-4 border-b border-gray-100 pb-5"
                                        >
                                            <div className="h-20 w-20 flex-none overflow-hidden bg-[#F3F6FB]">
                                                {product?.images?.[0] && (
                                                    <img
                                                        src={product.images[0]}
                                                        alt={product?.name || "Product"}
                                                        className="h-full w-full object-cover"
                                                    />
                                                )}
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <h3 className="text-sm font-semibold text-gray-900">
                                                    {product?.name}
                                                </h3>

                                                {item.selectedColor && (
                                                    <p className="mt-1 text-xs text-gray-500">
                                                        Colour: {item.selectedColor}
                                                    </p>
                                                )}

                                                <p className="mt-1 text-xs text-gray-500">
                                                    Quantity: {quantity}
                                                </p>

                                                <p className="mt-2 text-sm font-bold text-blue-700">
                                                    ₹{(price * quantity).toFixed(2)}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <p className="py-5 text-sm text-gray-500">
                                Your cart is empty.
                            </p>
                        )}

                        {/* Price Details */}
                        <div className="mt-6 space-y-4">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Product Total</span>
                                <span className="font-semibold text-gray-900">
                                    ₹{subtotal.toFixed(2)}
                                </span>
                            </div>

                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Shipping</span>
                                <span className="font-medium text-gray-700">₹0.00</span>
                            </div>

                            <div className="border-t border-blue-100 pt-5">
                                <div className="flex items-center justify-between gap-3">
                                    <span className="font-bold text-gray-900">Total</span>
                                    <span className="text-xl font-bold text-blue-700">
                                        ₹{subtotal.toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <button
                            type="submit"
                            disabled={submitting || items.length === 0}
                            className="mt-7 flex w-full items-center justify-center gap-2 bg-blue-600 px-5 py-4 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {submitting ? "Placing Order..." : "Place Order"}
                            {!submitting && <ArrowRight size={17} />}
                        </button>

                        <button
                            type="button"
                            onClick={handleWhatsAppOrder}
                            disabled={items.length === 0}
                            className="mt-3 w-full border border-blue-200 bg-white px-5 py-3.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Place Order via WhatsApp
                        </button>

                        <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-500">
                            <ShieldCheck size={16} className="text-blue-600" />
                            Your order details are securely submitted.
                        </div>

                        <button
                            type="button"
                            onClick={() => navigate("/")}
                            className="mt-5 flex w-full items-center justify-center gap-2 text-sm font-medium text-gray-500 transition hover:text-blue-600"
                        >
                            <ArrowLeft size={15} />
                            Continue Shopping
                        </button>
                    </aside>
                </form>
            </div>
        </main>
    );
}       
export default Checkout;
import { useEffect, useRef, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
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
        return total + getProductPrice(item) * item.quantity;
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
Price: ₹${(getProductPrice(item) * item.quantity).toFixed(2)}`;
        }).join("\n\n");

        const message = `Hello ShopWithSamy!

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

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-pink-600">Loading checkout...</p>
            </div>
        );
    }

    if (createdOrder) {
        return (
            <div className="min-h-[75vh] flex items-center justify-center px-4 pt-20">
                <div className="w-full max-w-md bg-white border border-pink-100 rounded-2xl p-8 text-center shadow-sm">
                    <h2 className="text-3xl font-bold text-pink-600 font-['Playfair_Display']">
                        Order Placed!
                    </h2>

                    <p className="text-gray-600 mt-4">
                        Your order has been saved successfully.
                    </p>

                    <p className="font-semibold mt-4">
                        Order Number: {createdOrder.orderNumber}
                    </p>

                    <p className="text-sm text-gray-500 mt-3">
                        Your next step is to complete the UPI payment.
                    </p>

                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="w-full mt-6 bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-xl font-semibold transition"
                    >
                        Continue Shopping
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full min-h-screen bg-white px-4 py-8 mt-16">
            <div className="max-w-xl mx-auto">

                <h2 className="text-4xl font-bold text-center font-['Playfair_Display'] text-pink-600">
                    ShopWithSamy
                </h2>

                <h3 className="text-3xl font-bold text-center font-['Playfair_Display'] mb-8">
                    Checkout
                </h3>

                <form
                    ref={formRef}
                    onSubmit={handlePlaceOrder}
                    className="space-y-5"
                >
                    {/* DELIVERY INFORMATION */}

                    <div>
                        <h2
                            className="text-2xl font-bold mb-5 text-pink-600"
                            style={{ fontFamily: "Dancing Script, cursive" }}
                        >
                            Delivery Information
                        </h2>

                        <div className="mb-4">
                            <label className="block text-sm font-semibold mb-2">
                                Full Name <span className="text-pink-500">*</span>
                            </label>

                            <input
                                type="text"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-pink-400"
                            />
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-semibold mb-2">
                                Phone Number <span className="text-pink-500">*</span>
                            </label>

                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Enter your phone number"
                                required
                                pattern="[0-9]{10}"
                                maxLength={10}
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-pink-400"
                            />
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-semibold mb-2">
                                House Number / Flat No. <span className="text-pink-500">*</span>
                            </label>

                            <input
                                type="text"
                                name="houseNo"
                                value={formData.houseNo}
                                onChange={handleChange}
                                placeholder="House number or flat number"
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-pink-400"
                            />
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-semibold mb-2">
                                Address / Street <span className="text-pink-500">*</span>
                            </label>

                            <input
                                type="text"
                                name="addressLine1"
                                value={formData.addressLine1}
                                onChange={handleChange}
                                placeholder="Street, road, building"
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-pink-400"
                            />
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-semibold mb-2">
                                Locality / Area <span className="text-pink-500">*</span>
                            </label>

                            <input
                                type="text"
                                name="locality"
                                value={formData.locality}
                                onChange={handleChange}
                                placeholder="Enter your locality"
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-pink-400"
                            />
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-semibold mb-2">
                                City <span className="text-pink-500">*</span>
                            </label>

                            <input
                                type="text"
                                name="city"
                                value={formData.city}
                                onChange={handleChange}
                                placeholder="Enter your city"
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-pink-400"
                            />
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-semibold mb-2">
                                State <span className="text-pink-500">*</span>
                            </label>

                            <input
                                type="text"
                                name="state"
                                value={formData.state}
                                onChange={handleChange}
                                placeholder="Enter your state"
                                required
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-pink-400"
                            />
                        </div>

                        <div className="mb-4">
                            <label className="block text-sm font-semibold mb-2">
                                Pincode <span className="text-pink-500">*</span>
                            </label>

                            <input
                                type="text"
                                name="pincode"
                                value={formData.pincode}
                                onChange={handleChange}
                                placeholder="Enter your pincode"
                                required
                                pattern="[0-9]{6}"
                                maxLength={6}
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-pink-400"
                            />
                        </div>
                    </div>

                    {/* DELIVERY METHOD */}

                    <div className="pt-4">
                        <h2 className="text-xl font-bold mb-4">
                            Choose Delivery Method
                        </h2>

                        <div className="space-y-3">
                            <label className="flex items-center gap-3 border border-gray-300 rounded-xl p-4 cursor-pointer">
                                <input
                                    type="radio"
                                    name="delivery"
                                    value="standard"
                                    checked={deliveryMethod === "standard"}
                                    onChange={(e) => setDeliveryMethod(e.target.value)}
                                />

                                <div>
                                    <p className="font-semibold">Standard Shipping</p>
                                    <p className="text-sm text-gray-500">
                                        Regular delivery
                                    </p>
                                </div>
                            </label>

                            <label className="flex items-center gap-3 border border-gray-300 rounded-xl p-4 cursor-pointer">
                                <input
                                    type="radio"
                                    name="delivery"
                                    value="speed"
                                    checked={deliveryMethod === "speed"}
                                    onChange={(e) => setDeliveryMethod(e.target.value)}
                                />

                                <div>
                                    <p className="font-semibold">Speed Post</p>
                                    <p className="text-sm text-gray-500">
                                        Faster delivery
                                    </p>
                                </div>
                            </label>
                        </div>
                    </div>

                    {/* ORDER SUMMARY */}

                    <div className="border-t border-gray-200 pt-6">
                        <h2 className="text-xl font-bold mb-5">
                            Order Summary
                        </h2>

                        {items.length > 0 ? (
                            <div className="space-y-4">
                                {items.map((item) => {
                                    const product = item.product;
                                    const price = getProductPrice(item);

                                    return (
                                        <div
                                            key={`${product?._id}-${item.selectedColor || ""}`}
                                            className="flex gap-3 border-b border-gray-100 pb-4"
                                        >
                                            <img
                                                src={product?.images?.[0]}
                                                alt={product?.name}
                                                className="w-20 h-20 rounded-lg object-cover"
                                            />

                                            <div className="flex-1">
                                                <h3 className="font-semibold">
                                                    {product?.name}
                                                </h3>

                                                {item.selectedColor && (
                                                    <p className="text-sm text-gray-500">
                                                        Colour: {item.selectedColor}
                                                    </p>
                                                )}

                                                <p className="text-sm text-gray-500">
                                                    Quantity: {item.quantity}
                                                </p>

                                                <p className="font-semibold text-pink-500 mt-1">
                                                    ₹{(price * item.quantity).toFixed(2)}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <p className="text-gray-500 text-sm">
                                Your cart is empty.
                            </p>
                        )}
                    </div>

                    {/* PRICE SUMMARY */}

                    <div className="border-t border-gray-200 pt-5 space-y-3">
                        <div className="flex justify-between">
                            <span>Product Total</span>
                            <span>₹{subtotal.toFixed(2)}</span>
                        </div>

                        <div className="flex justify-between">
                            <span>Shipping</span>
                            <span>₹0.00</span>
                        </div>

                        <div className="border-t pt-3 flex justify-between text-lg font-bold">
                            <span>Total</span>
                            <span className="text-pink-500">
                                ₹{subtotal.toFixed(2)}
                            </span>
                        </div>
                    </div>

                    {/* ORDER BUTTONS */}

                    <button
                        type="submit"
                        disabled={submitting || items.length === 0}
                        className="w-full bg-pink-500 hover:bg-pink-600 disabled:opacity-60 text-white py-3 rounded-xl font-semibold transition"
                    >
                        {submitting ? "Placing Order..." : "Place Order"}
                    </button>

                    <button
                        type="button"
                        onClick={handleWhatsAppOrder}
                        disabled={items.length === 0}
                        className="w-full border-2 border-pink-500 text-pink-600 hover:bg-pink-50 disabled:opacity-60 py-3 rounded-xl font-semibold transition"
                    >
                        Place Order via WhatsApp
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Checkout;
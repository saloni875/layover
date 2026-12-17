import { useEffect, useState } from "react";
import CartItem from "../components/CartItem";
import { ShoppingCart, ArrowRight, ArrowLeft, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import useCartStore from "../store/cartStore";

function Cart() {
    const navigate = useNavigate();

    const cartItems = useCartStore((state) => state.cartItems);
    const setCartItems = useCartStore((state) => state.setCartItems);
    const removeFromCart = useCartStore((state) => state.removeFromCart);

    const [loading, setLoading] = useState(true);

    const fetchCart = async () => {
        try {
            const response = await api.get("/cart/");

            const databaseItems = (response.data.items || []).map((item) => ({
                ...item.product,
                id: item.product._id,
                quantity: item.quantity,
                selectedColor: item.selectedColor,
            }));

            setCartItems(databaseItems);
        } catch (error) {
            console.error("Fetch cart error:", error);
            alert(
                error.response?.data?.message ||
                "Failed to load cart."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const handleRemove = async (productId, selectedColor) => {
        try {
            await api.delete(`/cart/${productId}`, {
                data: {
                    selectedColor: selectedColor || "",
                },
            });

            removeFromCart(productId, selectedColor);
        } catch (error) {
            console.error("Remove cart item error:", error);

            alert(
                error.response?.data?.message ||
                "Failed to remove product."
            );
        }
    };

    const subtotal = cartItems.reduce((total, item) => {
        const price = Number(
            item.sellingPrice ?? item.price ?? 0
        );

        return total + price * Number(item.quantity || 1);
    }, 0);

    if (loading) {
        return (
            <div className="min-h-[75vh] flex items-center justify-center">
                <p className="text-sm font-medium text-blue-600">
                    Loading your cart...
                </p>
            </div>
        );
    }

    if (cartItems.length === 0) {
        return (
            <div className="min-h-[75vh] bg-white px-4 pt-24 pb-12 flex items-center justify-center">
                <div className="w-full max-w-lg text-center">
                    <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
                        <ShoppingCart className="h-9 w-9 text-blue-600" strokeWidth={1.5} />
                    </div>

                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                        Your Shopping Bag
                    </p>

                    <h2 className="text-3xl font-bold tracking-tight text-gray-900">
                        Your cart is empty
                    </h2>

                    <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-gray-500">
                        You haven't added any products yet.
                        Explore our collections and find something
                        that belongs in your everyday style.
                    </p>

                    <Link
                        to="/category"
                        className="mt-8 inline-flex items-center justify-center gap-2 rounded-md bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                        Explore Products
                        <ArrowRight size={17} />
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-white px-4 pb-16 pt-24 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">

                {/* Page Heading */}
                <div className="mb-9 border-b border-gray-200 pb-6">
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                        Your Selection
                    </p>

                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                        <div>
                            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                                Shopping Cart
                            </h1>

                            <p className="mt-2 text-sm text-gray-500">
                                Review your items before proceeding to checkout.
                            </p>
                        </div>

                        <p className="text-sm font-semibold text-gray-700">
                            {cartItems.length} {cartItems.length === 1 ? "item" : "items"}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-3 lg:gap-12">

                    {/* Cart Items */}
                    <section className="lg:col-span-2">
                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="text-lg font-bold text-gray-900">
                                Cart Items
                            </h2>

                            <span className="text-xs font-medium uppercase tracking-wider text-gray-400">
                                {cartItems.length} Products
                            </span>
                        </div>

                        <div className="space-y-4">
                            {cartItems.map((item) => (
                                <CartItem
                                    key={`${item._id || item.id}-${item.selectedColor || ""}`}
                                    item={item}
                                    removeFromCart={handleRemove}
                                />
                            ))}
                        </div>

                        <Link
                            to="/category"
                            className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-800"
                        >
                            <ArrowLeft size={16} />
                            Continue Shopping
                        </Link>
                    </section>

                    {/* Order Summary */}
                    <aside className="h-fit border border-blue-100 bg-[#F3F7FF] p-5 sm:p-7">
                        <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
                            Payment Details
                        </p>

                        <h2 className="text-xl font-bold text-gray-900">
                            Order Summary
                        </h2>

                        <div className="mt-7 space-y-5">
                            <div className="flex justify-between gap-4 text-sm">
                                <span className="text-gray-600">
                                    Subtotal
                                </span>

                                <span className="font-semibold text-gray-900">
                                    ₹{subtotal.toFixed(2)}
                                </span>
                            </div>

                            <div className="flex justify-between gap-4 text-sm">
                                <span className="text-gray-600">
                                    Delivery
                                </span>

                                <span className="text-right text-xs font-medium text-blue-700">
                                    Calculated at checkout
                                </span>
                            </div>
                        </div>

                        <div className="my-6 border-t border-blue-200" />

                        <div className="flex items-center justify-between gap-3">
                            <span className="text-base font-bold text-gray-900">
                                Estimated Total
                            </span>

                            <span className="text-xl font-bold text-blue-700">
                                ₹{subtotal.toFixed(2)}
                            </span>
                        </div>

                        <button
                            onClick={() => navigate("/checkout")}
                            className="mt-7 flex w-full items-center justify-center gap-2 bg-blue-600 px-5 py-4 text-sm font-semibold text-white transition hover:bg-blue-700"
                        >
                            Proceed to Checkout
                            <ArrowRight size={17} />
                        </button>

                        <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-500">
                            <ShieldCheck size={16} className="text-blue-600" />
                            Secure checkout
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    );
}

export default Cart;
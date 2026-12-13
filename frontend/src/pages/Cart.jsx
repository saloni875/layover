import CartItem from "../components/CartItem";
import { ShoppingCart, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

function Cart({ cartItems = [], removeFromCart }) {
    const navigate = useNavigate();

    const subtotal = cartItems.reduce((total, item) => {
        const price = Number(item.sellingPrice ?? item.price ?? 0);
        const quantity = Number(item.quantity || 1);

        return total + price * quantity;
    }, 0);

    if (cartItems.length === 0) {
        return (
            <div className="min-h-[75vh] flex items-center justify-center px-4 pt-20">
                <div className="w-full max-w-md text-center bg-white border border-pink-100 rounded-2xl p-8 shadow-sm">
                    <div className="flex justify-center mb-4">
                        <div className="bg-pink-50 rounded-full p-5">
                            <ShoppingCart className="w-10 h-10 text-pink-500" />
                        </div>
                    </div>

                    <h2 className="text-2xl font-semibold text-gray-800 font-['Playfair_Display']">
                        Your Cart is Empty
                    </h2>

                    <p className="text-sm text-gray-500 mt-3 leading-6">
                        Looks like you haven't added anything to your cart yet.
                        Discover something lovely for yourself!
                    </p>

                    <Link
                        to="/"
                        className="inline-flex items-center gap-2 mt-6 bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-full font-medium transition"
                    >
                        Start Shopping <ArrowRight size={17} />
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#fffdfd] pt-24 pb-12 px-4 sm:px-6">
            <div className="max-w-6xl mx-auto">

                <div className="mb-8">
                    <h1 className="text-3xl font-semibold text-gray-800 font-['Playfair_Display']">
                        Shopping Cart
                    </h1>
                    <p className="text-sm text-gray-500 mt-2">
                        {cartItems.length} {cartItems.length === 1 ? "item" : "items"} in your cart
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* CART ITEMS */}
                    <div className="lg:col-span-2 space-y-4">
                        {cartItems.map((item) => (
                            <CartItem
                                key={`${item._id || item.id}-${item.selectedColor || ""}`}
                                item={item}
                                removeFromCart={removeFromCart}
                            />
                        ))}
                    </div>

                    {/* ORDER SUMMARY */}
                    <div className="h-fit border border-pink-100 rounded-2xl bg-white p-6 shadow-sm">
                        <h2 className="text-xl font-semibold text-gray-800 font-['Playfair_Display'] mb-5">
                            Order Summary
                        </h2>

                        <div className="flex justify-between text-sm text-gray-600 mb-4">
                            <span>Subtotal</span>
                            <span>₹{subtotal.toFixed(2)}</span>
                        </div>

                        <div className="flex justify-between text-sm text-gray-600 mb-4">
                            <span>Delivery</span>
                            <span className="text-green-600 font-medium">
                                Calculated at checkout
                            </span>
                        </div>

                        <div className="border-t border-pink-100 pt-4 mt-4">
                            <div className="flex justify-between items-center">
                                <span className="font-semibold text-gray-800">
                                    Total
                                </span>
                                <span className="text-xl font-bold text-pink-600">
                                    ₹{subtotal.toFixed(2)}
                                </span>
                            </div>
                        </div>

                        <button
                            onClick={() =>
                                navigate("/checkout", {
                                    state: { items: cartItems }
                                })
                            }
                            className="w-full mt-6 flex items-center justify-center gap-2 bg-pink-500 hover:bg-pink-600 text-white py-3.5 rounded-full font-semibold transition"
                        >
                            Proceed to Checkout
                            <ArrowRight size={18} />
                        </button>

                        <Link
                            to="/"
                            className="block text-center text-sm text-pink-600 hover:text-pink-700 mt-5"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Cart;
import { Trash2 } from "lucide-react";

function CartItem({ item, removeFromCart }) {
    const productId = item._id || item.id;
    const image = item.images?.[0] || item.image;

    const originalPrice = Number(item.price ?? 0);
    const sellingPrice = Number(item.sellingPrice ?? item.price ?? 0);
    const quantity = Number(item.quantity || 1);

    const hasDiscount = sellingPrice < originalPrice;

    const discountPercentage = hasDiscount
        ? Math.round(
            ((originalPrice - sellingPrice) / originalPrice) * 100
        )
        : 0;

    return (
        <div className="flex gap-4 sm:gap-6 bg-white border border-pink-100 rounded-2xl p-3 sm:p-5 shadow-sm">

            {/* PRODUCT IMAGE */}
            <div className="w-28 h-28 sm:w-36 sm:h-36 shrink-0 bg-pink-50 rounded-xl overflow-hidden">
                {image && (
                    <img
                        src={image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                    />
                )}
            </div>

            {/* PRODUCT INFORMATION */}
            <div className="flex-1 min-w-0 flex flex-col justify-between">

                <div>
                    <h3 className="text-base sm:text-lg font-semibold text-gray-800 line-clamp-2">
                        {item.name}
                    </h3>

                    {item.selectedColor && (
                        <p className="text-sm text-gray-500 mt-2">
                            Colour: <span className="capitalize">{item.selectedColor}</span>
                        </p>
                    )}

                    <div className="flex flex-wrap items-center gap-2 mt-2">
                        <span className="text-lg font-bold text-gray-900">
                            ₹{sellingPrice.toFixed(2)}
                        </span>

                        {hasDiscount && (
                            <>
                                <span className="text-sm text-gray-400 line-through">
                                    ₹{originalPrice.toFixed(2)}
                                </span>

                                <span className="text-xs font-semibold text-green-600">
                                    {discountPercentage}% OFF
                                </span>
                            </>
                        )}
                    </div>

                    <p className="text-sm text-gray-500 mt-2">
                        Quantity: {quantity}
                    </p>
                </div>

                <div className="flex justify-between items-center gap-2 mt-4">
                    <div>
                        <p className="text-xs text-gray-500">
                            Item total
                        </p>
                        <p className="text-lg font-bold text-pink-600">
                            ₹{(sellingPrice * quantity).toFixed(2)}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() =>
                            removeFromCart(productId, item.selectedColor)
                        }
                        aria-label="Remove product from cart"
                        className="flex items-center gap-1.5 text-sm text-red-500 hover:text-red-700 transition"
                    >
                        <Trash2 size={17} />
                        <span className="hidden sm:inline">Remove</span>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default CartItem;
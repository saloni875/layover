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
        <div className="flex gap-4 rounded-2xl border border-[#DBEAFE] bg-white p-3 shadow-sm sm:gap-6 sm:p-5">

            {/* PRODUCT IMAGE */}
            <div className="h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-[#EFF6FF] sm:h-36 sm:w-36">
                {image && (
                    <img
                        src={image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                    />
                )}
            </div>

            {/* PRODUCT INFORMATION */}
            <div className="flex min-w-0 flex-1 flex-col justify-between">

                <div>
                    <h3 className="line-clamp-2 text-base font-semibold text-[#111827] sm:text-lg">
                        {item.name}
                    </h3>

                    {item.selectedColor && (
                        <p className="mt-2 text-sm text-gray-500">
                            Colour: <span className="capitalize">{item.selectedColor}</span>
                        </p>
                    )}

                    <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span className="text-lg font-bold text-[#111827]">
                            ₹{sellingPrice.toFixed(2)}
                        </span>

                        {hasDiscount && (
                            <>
                                <span className="text-sm text-gray-400 line-through">
                                    ₹{originalPrice.toFixed(2)}
                                </span>

                                <span className="text-xs font-semibold text-[#16A34A]">
                                    {discountPercentage}% OFF
                                </span>
                            </>
                        )}
                    </div>

                    <p className="mt-2 text-sm text-gray-500">
                        Quantity: {quantity}
                    </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2">
                    <div>
                        <p className="text-xs text-gray-500">
                            Item total
                        </p>

                        <p className="text-lg font-bold text-[#2563EB]">
                            ₹{(sellingPrice * quantity).toFixed(2)}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() =>
                            removeFromCart(productId, item.selectedColor)
                        }
                        aria-label="Remove product from cart"
                        className="flex items-center gap-1.5 text-sm text-red-500 transition hover:text-red-700"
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
import { Link } from "react-router-dom";
import { Heart, ArrowUpRight } from "lucide-react";

function WishlistItem({ item, toggleWishlist }) {
    const productId = item._id || item.id;
    const image = item.images?.[0] || item.image;

    return (
        <article className="group flex h-full flex-col">

            {/* Product Image */}
            <div className="relative aspect-square w-full overflow-hidden bg-[#F3F6FB]">
                <Link
                    to={`/product/${productId}`}
                    className="block h-full w-full"
                >
                    <img
                        src={image}
                        alt={item.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                </Link>

                {/* Remove Wishlist */}
                <button
                    type="button"
                    onClick={() => toggleWishlist(item)}
                    className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition-transform hover:scale-110"
                    aria-label="Remove from wishlist"
                >
                    <Heart
                        size={20}
                        fill="currentColor"
                        className="text-[#2563EB]"
                    />
                </button>

                <Link
                    to={`/product/${productId}`}
                    aria-label={`View ${item.name}`}
                    className="absolute bottom-3 right-3 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white text-[#111827] opacity-0 shadow-md transition-all duration-300 hover:bg-[#2563EB] hover:text-white group-hover:translate-y-0 group-hover:opacity-100"
                >
                    <ArrowUpRight size={20} />
                </Link>
            </div>

            {/* Product Details */}
            <div className="flex flex-1 flex-col pt-4">
                <Link to={`/product/${productId}`}>
                    <h3 className="line-clamp-2 min-h-12 text-left text-sm font-semibold leading-6 text-[#111827] transition-colors hover:text-[#2563EB] sm:text-base">
                        {item.name}
                    </h3>
                </Link>

                <p className="mt-1 text-left text-base font-bold text-[#111827]">
                    ₹{Number(item.price || 0).toFixed(2)}
                </p>

                <Link
                    to={`/product/${productId}`}
                    className="mt-4 flex w-full items-center justify-center rounded-md bg-[#2563EB] px-3 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#1D4ED8]"
                >
                    View Product
                </Link>
            </div>

        </article>
    );
}

export default WishlistItem;
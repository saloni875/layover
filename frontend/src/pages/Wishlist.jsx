import { Link } from "react-router-dom";
import { Heart, ArrowRight } from "lucide-react";
import WishlistItem from "../components/WishlistItem";

function Wishlist({ wishlistItems = [], toggleWishlist }) {
    return (
        <main className="min-h-[60vh] w-full bg-white px-4 py-12 sm:px-6 sm:py-16">

            {wishlistItems.length === 0 ? (

                <div className="mx-auto flex max-w-md flex-col items-center justify-center py-16 text-center">

                    <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-blue-50">
                        <Heart size={34} strokeWidth={1.5} className="text-blue-600" />
                    </div>

                    <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
                        Your Collection
                    </p>

                    <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                        Your Wishlist is Empty
                    </h1>

                    <p className="mt-3 max-w-xs text-sm leading-6 text-gray-500">
                        Save the products you love and keep all your favourites in one place.
                    </p>

                    <Link
                        to="/category"
                        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                        Explore Products
                        <ArrowRight size={17} />
                    </Link>

                </div>

            ) : (

                <div className="mx-auto w-full max-w-7xl">

                    <div className="mb-8 border-b border-blue-100 pb-6 sm:mb-10">

                        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
                            Saved for Later
                        </p>

                        <div className="flex flex-wrap items-end justify-between gap-3">

                            <div>
                                <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                                    My Wishlist
                                </h1>

                                <p className="mt-2 text-sm text-gray-500">
                                    Your favourite finds, all in one place.
                                </p>
                            </div>

                            <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                                {wishlistItems.length} {wishlistItems.length === 1 ? "Item" : "Items"}
                            </span>

                        </div>

                    </div>

                    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4">

                        {wishlistItems.map((item) => (
                            <WishlistItem
                                key={item._id || item.id}
                                item={item}
                                toggleWishlist={toggleWishlist}
                            />
                        ))}

                    </div>

                </div>

            )}

        </main>
    );
}

export default Wishlist;
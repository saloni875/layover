import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import api from "../api";

function FeaturedProducts({ wishlistItems = [], toggleWishlist }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchFeaturedProducts = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get("/products/featured");
                setProducts(response.data.products || []);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Failed to load featured products."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchFeaturedProducts();
    }, []);

    if (loading) {
        return (
            <p className="my-12 text-center text-sm font-medium text-gray-500">
                Loading featured products...
            </p>
        );
    }

    if (error) {
        return (
            <p className="my-12 text-center text-sm font-medium text-red-600">
                {error}
            </p>
        );
    }

    if (products.length === 0) {
        return null;
    }

    return (
        <section className="mt-14 w-full px-4 sm:px-6 lg:mt-20 lg:px-8">
            {/* Section Heading */}
            <div className="mb-7 text-center">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
                    Selected for You
                </p>

                <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                    Featured Products
                </h2>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                    Explore some of our highlighted picks and find
                    something you love.
                </p>
            </div>

            {/* Products */}
            <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-5 scrollbar-hide">
                {products.map((product) => (
                    <div
                        key={product._id}
                        className="w-[calc((100%-16px)/2)] flex-none snap-start sm:w-[calc((100%-32px)/3)] lg:w-[calc((100%-80px)/6)]"
                    >
                        <ProductCard
                            id={product._id}
                            name={product.name}
                            price={product.sellingPrice ?? product.price}
                            image={product.images?.[0]}
                            wishlistItems={wishlistItems}
                            toggleWishlist={toggleWishlist}
                        />
                    </div>
                ))}
            </div>
        </section>
    );
}

export default FeaturedProducts;
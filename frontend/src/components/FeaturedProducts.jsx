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
            <p className="text-center text-pink-500 my-8">
                Loading featured products...
            </p>
        );
    }

    if (error) {
        return (
            <p className="text-center text-red-500 my-8">
                {error}
            </p>
        );
    }

    if (products.length === 0) {
        return null;
    }

    return (
        <section className="w-full mt-8 px-2">
            <p
                className="text-2xl font-bold text-center text-pink-400"
                style={{ fontFamily: "Dancing Script, cursive" }}
            >
                Handpicked with love
            </p>

            <h2 className="text-3xl font-bold text-center font-['Playfair_Display'] mb-5">
                Featured Products
            </h2>

            <div className="flex gap-3 overflow-x-auto pb-4 snap-x snap-mandatory">
                {products.map((product) => (
                    <div
                        key={product._id}
                        className="flex-none w-[calc((100%-12px)/2)] lg:w-[calc((100%-60px)/6)] snap-start"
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
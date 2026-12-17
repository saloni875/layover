import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import api from "../api";

function CategoryProduct({ wishlistItems = [], toggleWishlist }) {
    const { categoryName } = useParams();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const categoryLabels = {
        jewelry: "Jewellery",
        "hair-accessories": "Hair Accessories",
        crochet: "Crochet",
        keychains: "Keychains",
        photocards: "Photocards",
        others: "Others",
        handmade: "Handmade",
        clutches: "Clutches",
        "phone-charm": "Phone Charm",
        gifts: "Gifts",
    };

    const currentCategory =
        categoryLabels[categoryName?.toLowerCase()] || categoryName;

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get("/products");

                const data = response.data;
                const fetchedProducts = data.products || data;

                setProducts(fetchedProducts);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Failed to load products."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const normalizeCategory = (value = "") =>
        value.toLowerCase().trim().replace(/[\s_]+/g, "-");

    const categoryProducts = products.filter((product) => {
        const productCategory =
            typeof product.category === "object"
                ? product.category?.slug || product.category?.name
                : product.category;

        return (
            normalizeCategory(productCategory) ===
            normalizeCategory(categoryName)
        );
    });

    return (
        <div className="mt-16 min-h-screen w-full bg-white px-3 sm:px-5">

            {/* Heading */}
            <section className="py-8 text-center">
                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                    Explore Our Collection
                </p>

                <h1 className="text-3xl font-bold text-[#111827] sm:text-4xl">
                    {currentCategory}
                </h1>

                <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-[#2563EB]" />
            </section>

            {/* Loading */}
            {loading && (
                <p className="my-12 text-center text-[#2563EB]">
                    Loading products...
                </p>
            )}

            {/* Error */}
            {error && (
                <p className="my-12 text-center text-red-500">
                    {error}
                </p>
            )}

            {/* Empty State */}
            {!loading && !error && categoryProducts.length === 0 && (
                <div className="my-16 text-center">
                    <h2 className="text-xl font-semibold text-[#111827]">
                        No products found
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        There are no products available in this category yet.
                    </p>
                </div>
            )}

            {/* Products */}
            {!loading && !error && categoryProducts.length > 0 && (
                <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6">
                    {categoryProducts.map((product) => (
                        <ProductCard
                            key={product._id}
                            id={product._id}
                            name={product.name}
                            price={product.price}
                            image={product.images?.[0]}
                            wishlistItems={wishlistItems}
                            toggleWishlist={toggleWishlist}
                        />
                    ))}
                </div>
            )}

            {/* Back Button */}
            <Link to="/" className="block">
                <div className="mx-auto my-10 flex min-h-[65px] w-full max-w-7xl items-center justify-center rounded-xl bg-[#2563EB] transition-colors hover:bg-[#1D4ED8]">
                    <p className="text-base font-semibold text-white sm:text-lg">
                        ← Back to Home
                    </p>
                </div>
            </Link>

        </div>
    );
}

export default CategoryProduct;
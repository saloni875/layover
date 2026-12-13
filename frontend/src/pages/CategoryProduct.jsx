import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import api from "../api";

function CategoryProduct({ wishlistItems = [], toggleWishlist }) {
    const { categoryName } = useParams();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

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

    const categoryProducts = products.filter((product) => {
        const productCategory = product.category?.name;

        return (
            productCategory?.toLowerCase() === categoryName?.toLowerCase()
        );
    });

    return (
        <div className="w-full bg-white mt-16">
            <h1 className="text-4xl font-bold text-center font-['Playfair_Display']">
                {categoryName}
            </h1>

            {loading && (
                <p className="text-center text-pink-500 my-8">
                    Loading products...
                </p>
            )}

            {error && (
                <p className="text-center text-red-500 my-8">
                    {error}
                </p>
            )}

            {!loading && !error && categoryProducts.length === 0 && (
                <p className="text-2xl font-bold text-center text-pink-400 m-4"
                    style={{ fontFamily: "Dancing Script, cursive" }}>
                    No products available in this category yet.
                </p>
            )}

            {!loading && !error && (
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-6 gap-4">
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

            <Link to="/category">
                <div className="w-full h-[70px] lg:h-[90px] items-center bg-pink-500 my-4 mt-4 flex justify-center">
                    <p className="text-[1rem] lg:text-2xl text-center text-white font-['Playfair_Display'] cursor-pointer m-4">
                        ← Back To Category
                    </p>
                </div>
            </Link>
        </div>
    );
}

export default CategoryProduct;
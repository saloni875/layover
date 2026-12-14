import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { ChevronDown, Check, Package, ShoppingBag } from "lucide-react";
import api from "../api";

function ProductDetails({ addToCart }) {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [selectImage, setSelectImage] = useState("");
    const [selectedColor, setSelectedColor] = useState("");
    const [openSection, setOpenSection] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);
                setError("");
                setProduct(null);

                const response = await api.get(`/products/${id}`);
                const fetchedProduct =
                    response.data.product || response.data;

                setProduct(fetchedProduct);
                setSelectImage(fetchedProduct.images?.[0] || "");
                setSelectedColor(fetchedProduct.colors?.[0] || "");
            } catch (err) {
                console.error("Product fetching error:", err);

                setError(
                    err.response?.data?.message ||
                    "Failed to load product."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-pink-500">
                Loading product...
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="min-h-screen flex items-center justify-center text-gray-600">
                {error || "Product not found"}
            </div>
        );
    }

    const displayPrice = Number(
        product.sellingPrice ?? product.price ?? 0
    );

    const originalPrice = Number(product.price ?? 0);
    const hasDiscount = displayPrice < originalPrice;
    const inStock = Number(product.stock) > 0;

    const handleAddToCart = () => {
        addToCart(product, selectedColor);
    };

    const handleBuyNow = () => {
    navigate("/checkout", {
        state: {
            buyNow: {
                productId: product._id || product.id,
                quantity: 1,
                selectedColor: selectedColor || "",
            },
            items: [
                {
                    ...product,
                    selectedColor,
                    quantity: 1,
                },
            ],
        },
    });
};

    const toggleSection = (section) => {
        setOpenSection((current) =>
            current === section ? null : section
        );
    };

    return (
        <div className="bg-[#fffdfd] min-h-screen pt-24 pb-10 px-4 sm:px-6">

            <div className="max-w-6xl mx-auto">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14">

                    {/* LEFT: PRODUCT IMAGES */}
                    <div className="w-full">

                        <div className="bg-[#fff5f7] rounded-2xl overflow-hidden border border-pink-100">
                            {selectImage ? (
                                <img
                                    src={selectImage}
                                    alt={product.name}
                                    className="w-full aspect-square object-cover"
                                />
                            ) : (
                                <div className="w-full aspect-square flex items-center justify-center text-gray-400">
                                    No image available
                                </div>
                            )}
                        </div>

                        {/* IMAGE THUMBNAILS */}
                        {product.images?.length > 1 && (
                            <div className="flex gap-3 overflow-x-auto mt-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                                {product.images.map((image, index) => (
                                    <button
                                        key={index}
                                        type="button"
                                        onClick={() => setSelectImage(image)}
                                        className={`shrink-0 rounded-xl overflow-hidden border-2 transition-all
                                            ${selectImage === image
                                                ? "border-pink-500 opacity-100"
                                                : "border-transparent opacity-65 hover:opacity-100"
                                            }`}
                                    >
                                        <img
                                            src={image}
                                            alt={`${product.name} ${index + 1}`}
                                            className="w-16 h-16 sm:w-20 sm:h-20 object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* RIGHT: PRODUCT INFORMATION */}
                    <div className="flex flex-col pt-2 lg:pt-5">

                        <p className="text-xs uppercase tracking-[0.2em] text-pink-500 font-semibold mb-3">
                            ShopWithSamy
                        </p>

                        {/* PRODUCT NAME */}
                        <h1 className="text-lg sm:text-xl font-medium text-gray-800 leading-7">
                            {product.name}
                        </h1>

                        {/* PRICE */}
                        <div className="flex items-center flex-wrap gap-x-2.5 gap-y-1 mt-3">
                            <span className="text-2xl font-bold text-gray-900">
                                ₹{displayPrice.toFixed(0)}
                            </span>

                            {hasDiscount && (
                                <>
                                    <span className="text-sm text-gray-400 line-through">
                                        ₹{originalPrice.toFixed(0)}
                                    </span>

                                    <span className="text-sm font-semibold text-green-600">
                                        {product.discountType === "percentage"
                                            ? `${product.discountValue}% off`
                                            : `₹${(originalPrice - displayPrice).toFixed(0)} off`}
                                    </span>
                                </>
                            )}
                        </div>

                        <div className="border-t border-pink-100 my-6" />

                        {/* COLOUR OPTIONS */}
                        {product.colors?.length > 0 && (
                            <div>
                                <div className="flex items-center gap-2 mb-3">
                                    <span className="text-sm font-semibold text-gray-800">
                                        Colour
                                    </span>

                                    <span className="text-sm text-pink-500">
                                        {selectedColor}
                                    </span>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {product.colors.map((color) => (
                                        <button
                                            key={color}
                                            type="button"
                                            onClick={() => setSelectedColor(color)}
                                            className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm capitalize transition-all duration-200
                                                ${selectedColor === color
                                                    ? "bg-pink-500 text-white border-pink-500 shadow-sm shadow-pink-200"
                                                    : "bg-white text-gray-600 border-pink-200 hover:border-pink-400 hover:bg-pink-50"
                                                }`}
                                        >
                                            {selectedColor === color && (
                                                <Check size={14} />
                                            )}
                                            {color}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* STOCK */}
                        <div className="mt-6 flex items-center gap-2">
                            <Package size={17} className="text-pink-500" />

                            <span className={`text-sm font-medium ${inStock ? "text-green-700" : "text-red-500"
                                }`}>
                                {inStock
                                    ? `${product.stock} items available`
                                    : "Currently out of stock"}
                            </span>
                        </div>



                        {/* DESCRIPTION ACCORDION */}
                        <div className="border-b border-pink-100">
                            <button
                                type="button"
                                onClick={() => toggleSection("description")}
                                className="w-full flex items-center justify-between py-5 text-left"
                            >
                                <span className="text-base font-semibold text-gray-800 font-['Playfair_Display']">
                                    Product Description
                                </span>

                                <ChevronDown
                                    size={20}
                                    className={`text-pink-500 transition-transform duration-200 ${openSection === "description" ? "rotate-180" : ""
                                        }`}
                                />
                            </button>

                            {openSection === "description" && (
                                <div className="pb-5 text-sm leading-7 text-gray-600">
                                    {product.description || "No description available."}
                                </div>
                            )}
                        </div>

                        {/* PRODUCT DETAILS ACCORDION */}
                        <div className="border-b border-pink-100">
                            <button
                                type="button"
                                onClick={() => toggleSection("details")}
                                className="w-full flex items-center justify-between py-5 text-left"
                            >
                                <span className="text-base font-semibold text-gray-800 font-['Playfair_Display']">
                                    Product Details
                                </span>

                                <ChevronDown
                                    size={20}
                                    className={`text-pink-500 transition-transform duration-200 ${openSection === "details" ? "rotate-180" : ""
                                        }`}
                                />
                            </button>

                            {openSection === "details" && (
                                <div className="pb-5 text-sm leading-7 text-gray-600">
                                    {product.details?.length > 0 ? (
                                        <ul className="space-y-2">
                                            {product.details.map((detail, index) => (
                                                <li
                                                    key={index}
                                                    className="flex items-start gap-2"
                                                >
                                                    <span className="text-pink-400">•</span>
                                                    <span>{detail}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        "No additional details available."
                                    )}
                                </div>
                            )}
                        </div>

                        {/* ACTION BUTTONS */}
                        <div className="grid grid-cols-2 gap-3 mt-7">
                            <button
                                onClick={handleAddToCart}
                                disabled={!inStock}
                                className="flex items-center justify-center gap-2 rounded-full bg-pink-500 text-white py-3.5 px-3 text-sm sm:text-base font-semibold hover:bg-pink-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <ShoppingBag size={18} />
                                Add to Cart
                            </button>

                            <button
                                onClick={handleBuyNow}
                                disabled={!inStock}
                                className="rounded-full border border-pink-500 text-pink-600 py-3.5 px-3 text-sm sm:text-base font-semibold hover:bg-pink-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Buy Now
                            </button>
                        </div>
                        <p className="text-xs text-gray-400 text-center mt-3">
                            Handmade with care, just for you.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductDetails;
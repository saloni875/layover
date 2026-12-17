import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
    Check,
    ChevronRight,
    Package,
    ShoppingBag,
    Truck,
    ShieldCheck,
    ArrowLeft,
} from "lucide-react";
import api from "../api";

function ProductDetails({ addToCart }) {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [selectImage, setSelectImage] = useState("");
    const [selectedColor, setSelectedColor] = useState("");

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
            <div className="min-h-[70vh] flex items-center justify-center bg-white">
                <div className="text-center">
                    <div className="mx-auto mb-4 h-9 w-9 animate-spin rounded-full border-2 border-blue-100 border-t-blue-600" />
                    <p className="text-sm text-gray-500">
                        Loading product...
                    </p>
                </div>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center bg-white px-4 text-center">
                <h2 className="text-2xl font-bold text-gray-900">
                    Product unavailable
                </h2>
                <p className="mt-2 text-sm text-gray-500">
                    {error || "This product could not be found."}
                </p>
                <button
                    onClick={() => navigate("/category")}
                    className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                    Browse Products
                </button>
            </div>
        );
    }

    const displayPrice = Number(
        product.sellingPrice ?? product.price ?? 0
    );

    const originalPrice = Number(product.price ?? 0);
    const hasDiscount = displayPrice < originalPrice;
    const inStock = Number(product.stock) > 0;

    const discountPercentage = hasDiscount && originalPrice > 0
        ? Math.round(((originalPrice - displayPrice) / originalPrice) * 100)
        : 0;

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

    return (
        <main className="min-h-screen bg-white pb-16 pt-24">

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* BREADCRUMB */}
                <div className="mb-7 flex flex-wrap items-center gap-2 text-xs text-gray-500 sm:text-sm">
                    <button
                        onClick={() => navigate("/")}
                        className="transition hover:text-blue-600"
                    >
                        Home
                    </button>

                    <ChevronRight size={14} />

                    <button
                        onClick={() => navigate("/category")}
                        className="transition hover:text-blue-600"
                    >
                        Shop
                    </button>

                    <ChevronRight size={14} />

                    <span className="max-w-[180px] truncate font-medium text-gray-900">
                        {product.name}
                    </span>
                </div>

                {/* PRODUCT SECTION */}
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">

                    {/* LEFT - IMAGE GALLERY */}
                    <section className="min-w-0">

                        <div className="relative overflow-hidden rounded-2xl bg-[#F3F6FB]">

                            {selectImage ? (
                                <img
                                    src={selectImage}
                                    alt={product.name}
                                    className="aspect-square w-full object-cover transition duration-500 hover:scale-[1.02]"
                                />
                            ) : (
                                <div className="flex aspect-square items-center justify-center text-sm text-gray-400">
                                    No image available
                                </div>
                            )}

                            {hasDiscount && (
                                <span className="absolute left-4 top-4 rounded-md bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white">
                                    {discountPercentage}% OFF
                                </span>
                            )}
                        </div>

                        {/* THUMBNAILS */}
                        {product.images?.length > 1 && (
                            <div className="mt-4 flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                                {product.images.map((image, index) => (
                                    <button
                                        key={index}
                                        type="button"
                                        onClick={() => setSelectImage(image)}
                                        aria-label={`View product image ${index + 1}`}
                                        aria-pressed={selectImage === image}
                                        className={`shrink-0 overflow-hidden rounded-xl border-2 transition ${
                                            selectImage === image
                                                ? "border-blue-600"
                                                : "border-transparent hover:border-blue-200"
                                        }`}
                                    >
                                        <img
                                            src={image}
                                            alt={`${product.name} ${index + 1}`}
                                            className="h-16 w-16 object-cover sm:h-20 sm:w-20"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* IMAGE FOOTER */}
                        <div className="mt-6 hidden grid-cols-2 gap-4 sm:grid">

                            <div className="flex items-center gap-3 border border-gray-100 p-4">
                                <Package size={21} className="shrink-0 text-blue-600" />
                                <div>
                                    <p className="text-sm font-semibold text-gray-800">
                                        Quality Products
                                    </p>
                                    <p className="mt-1 text-xs text-gray-500">
                                        Carefully selected items
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 border border-gray-100 p-4">
                                <ShieldCheck size={21} className="shrink-0 text-blue-600" />
                                <div>
                                    <p className="text-sm font-semibold text-gray-800">
                                        Secure Shopping
                                    </p>
                                    <p className="mt-1 text-xs text-gray-500">
                                        Shop with confidence
                                    </p>
                                </div>
                            </div>

                        </div>
                    </section>

                    {/* RIGHT - PRODUCT INFORMATION */}
                    <section className="flex min-w-0 flex-col lg:pt-3">

                        <div className="border-b border-gray-100 pb-6">

                            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
                                Product Details
                            </p>

                            <h1 className="text-2xl font-bold leading-tight tracking-tight text-gray-900 sm:text-3xl lg:text-4xl">
                                {product.name}
                            </h1>

                            {/* PRICE */}
                            <div className="mt-5 flex flex-wrap items-center gap-3">

                                <span className="text-3xl font-bold tracking-tight text-gray-900">
                                    ₹{displayPrice.toFixed(0)}
                                </span>

                                {hasDiscount && (
                                    <>
                                        <span className="text-lg text-gray-400 line-through">
                                            ₹{originalPrice.toFixed(0)}
                                        </span>

                                        <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">
                                            Save {discountPercentage}%
                                        </span>
                                    </>
                                )}
                            </div>

                            <p className="mt-2 text-xs text-gray-400">
                                Inclusive of all prices.
                            </p>
                        </div>

                        {/* STOCK STATUS */}
                        <div className="flex items-center justify-between border-b border-gray-100 py-5">

                            <div className="flex items-center gap-2">
                                <span className={`h-2.5 w-2.5 rounded-full ${
                                    inStock ? "bg-green-500" : "bg-red-500"
                                }`} />

                                <span className={`text-sm font-semibold ${
                                    inStock ? "text-green-700" : "text-red-600"
                                }`}>
                                    {inStock
                                        ? "In Stock"
                                        : "Currently Out of Stock"}
                                </span>
                            </div>

                            {inStock && (
                                <span className="text-xs text-gray-500">
                                    {product.stock} available
                                </span>
                            )}

                        </div>

                        {/* COLOUR SELECTION */}
                        {product.colors?.length > 0 && (
                            <div className="border-b border-gray-100 py-6">

                                <div className="mb-4 flex items-center justify-between gap-3">
                                    <h3 className="text-sm font-bold text-gray-900">
                                        Select Colour
                                    </h3>

                                    <span className="text-sm capitalize text-blue-600">
                                        {selectedColor}
                                    </span>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {product.colors.map((color) => (
                                        <button
                                            key={color}
                                            type="button"
                                            onClick={() => setSelectedColor(color)}
                                            aria-pressed={selectedColor === color}
                                            className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm capitalize transition ${
                                                selectedColor === color
                                                    ? "border-blue-600 bg-blue-50 font-semibold text-blue-700"
                                                    : "border-gray-200 bg-white text-gray-600 hover:border-blue-300"
                                            }`}
                                        >
                                            {selectedColor === color && (
                                                <Check size={15} />
                                            )}
                                            {color}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* PRODUCT DESCRIPTION */}
                        <div className="border-b border-gray-100 py-6">

                            <h2 className="text-base font-bold text-gray-900">
                                About This Product
                            </h2>

                            <p className="mt-3 whitespace-pre-line text-sm leading-7 text-gray-600">
                                {product.description || "Product description will be updated soon."}
                            </p>

                        </div>

                        {/* ADDITIONAL DETAILS */}
                        <div className="border-b border-gray-100 py-6">

                            <h2 className="text-base font-bold text-gray-900">
                                Product Information
                            </h2>

                            {product.details?.length > 0 ? (
                                <div className="mt-4 divide-y divide-gray-100">
                                    {product.details.map((detail, index) => (
                                        <div
                                            key={index}
                                            className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
                                        >
                                            <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                                                <Check size={12} />
                                            </span>

                                            <p className="text-sm leading-6 text-gray-600">
                                                {detail}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="mt-3 text-sm text-gray-500">
                                    Additional product information is not available.
                                </p>
                            )}

                        </div>

                        {/* DELIVERY INFORMATION */}
                        <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#F3F6FB] p-4">
                            <Truck size={21} className="mt-0.5 shrink-0 text-blue-600" />

                            <div>
                                <p className="text-sm font-semibold text-gray-800">
                                    Delivery Information
                                </p>
                                <p className="mt-1 text-xs leading-5 text-gray-500">
                                    Delivery details and availability will be shown during checkout.
                                </p>
                            </div>
                        </div>

                        {/* ACTION BUTTONS */}
                        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">

                            <button
                                type="button"
                                onClick={handleAddToCart}
                                disabled={!inStock}
                                className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-4 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <ShoppingBag size={18} />
                                Add to Cart
                            </button>

                            <button
                                type="button"
                                onClick={handleBuyNow}
                                disabled={!inStock}
                                className="rounded-lg border border-blue-600 bg-white px-5 py-4 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Buy Now
                            </button>

                        </div>

                        <button
                            type="button"
                            onClick={() => navigate(-1)}
                            className="mt-5 flex items-center justify-center gap-2 text-sm font-medium text-gray-500 transition hover:text-blue-600"
                        >
                            <ArrowLeft size={16} />
                            Continue Shopping
                        </button>

                    </section>
                </div>
            </div>
        </main>
    );
}

export default ProductDetails;
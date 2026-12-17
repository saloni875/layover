
import { useEffect, useState } from "react";
import api from "../../api";
import {
    Trash2,
    Package,
    Pencil,
    X,
    Star,
    Search,
    Boxes,
    IndianRupee,
    AlertTriangle,
    CheckCircle2,
    Tag,
} from "lucide-react";

function ManageProducts() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [success, setSuccess] = useState("");

    const [editingProduct, setEditingProduct] = useState(null);
    const [categories, setCategories] = useState([]);
    const [collections, setCollections] = useState([]);
    const [saving, setSaving] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");

    const [editForm, setEditForm] = useState({
        name: "",
        slug: "",
        description: "",
        details: "",
        price: "",
        discountType: "none",
        discountValue: "0",
        colors: "",
        stock: "",
        category: "",
        collection: "",
    });

    const fetchProducts = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/products");
            setProducts(response.data.products || []);
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to load products."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    useEffect(() => {
        if (!editingProduct || !editForm.category) {
            setCollections([]);
            return;
        }

        const fetchCollections = async () => {
            try {
                const response = await api.get(
                    `/collections/category/${editForm.category}`
                );

                const data = response.data;
                setCollections(data.collections || data);
            } catch (err) {
                setCollections([]);
                console.error("Failed to load collections:", err);
            }
        };

        fetchCollections();
    }, [editingProduct, editForm.category]);

    const handleDelete = async () => {
        if (!selectedProduct) return;

        try {
            setDeleting(true);
            setError("");

            await api.delete(`/products/${selectedProduct._id}`);

            setProducts((prev) =>
                prev.filter((product) => product._id !== selectedProduct._id)
            );

            setSuccess(`${selectedProduct.name} was permanently deleted.`);
            setSelectedProduct(null);
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to delete product."
            );
        } finally {
            setDeleting(false);
        }
    };

    const handleFeaturedToggle = async (product) => {
        try {
            setError("");
            setSuccess("");

            const newFeaturedStatus = !product.isFeatured;

            const response = await api.put(`/products/${product._id}`, {
                isFeatured: newFeaturedStatus,
            });

            setProducts((prev) =>
                prev.map((item) =>
                    item._id === product._id
                        ? response.data.product
                        : item
                )
            );

            setSuccess(
                `${product.name} ${newFeaturedStatus ? "added to" : "removed from"} Featured Products.`
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to update featured status."
            );
        }
    };

    const openEditModal = async (product) => {
        try {
            setError("");
            setSuccess("");

            const response = await api.get("/categories");
            const data = response.data;

            setCategories(data.categories || data);

            setEditForm({
                name: product.name || "",
                slug: product.slug || "",
                description: product.description || "",
                details: (product.details || []).join("\n"),
                price: product.price ?? "",
                discountType: product.discountType || "none",
                discountValue: product.discountValue ?? "0",
                colors: (product.colors || []).join(", "),
                stock: product.stock ?? 0,
                category: product.category?._id || product.category || "",
                collection: product.collection?._id || product.collection || "",
            });

            setEditingProduct(product);
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to load categories."
            );
        }
    };

    const handleEditChange = (e) => {
        const { name, value } = e.target;

        setEditForm((prev) => ({
            ...prev,
            [name]: value,
            ...(name === "category" ? { collection: "" } : {}),
            ...(name === "discountType" && value === "none"
                ? { discountValue: "0" }
                : {}),
        }));
    };

    const handleUpdateProduct = async (e) => {
        e.preventDefault();

        if (!editingProduct) return;

        try {
            setSaving(true);
            setError("");
            setSuccess("");

            const updatedData = {
                ...editForm,
                price: Number(editForm.price),
                stock: Number(editForm.stock),
                discountValue: Number(editForm.discountValue),
                colors: editForm.colors
                    .split(",")
                    .map((color) => color.trim())
                    .filter(Boolean),
                details: editForm.details
                    .split("\n")
                    .map((detail) => detail.trim())
                    .filter(Boolean),
                collection: editForm.collection || null,
            };

            const response = await api.put(
                `/products/${editingProduct._id}`,
                updatedData
            );

            setProducts((prev) =>
                prev.map((product) =>
                    product._id === editingProduct._id
                        ? response.data.product
                        : product
                )
            );

            setSuccess("Product updated successfully.");
            setEditingProduct(null);
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to update product."
            );
        } finally {
            setSaving(false);
        }
    };

    const formatPrice = (price) =>
        `₹${Number(price || 0).toLocaleString("en-IN", {
            maximumFractionDigits: 2,
        })}`;

    const filteredProducts = products.filter((product) =>
        `${product.name || ""} ${product.category?.name || ""}`
            .toLowerCase()
            .includes(searchTerm.toLowerCase())
    );

    const totalStock = products.reduce(
        (total, product) => total + Number(product.stock || 0),
        0
    );

    const featuredCount = products.filter(
        (product) => product.isFeatured
    ).length;

    const lowStockCount = products.filter(
        (product) => Number(product.stock || 0) <= 5
    ).length;

    const inputClass =
        "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

    const labelClass =
        "mb-2 block text-sm font-semibold text-gray-700";

    if (loading) {
        return (
            <div className="flex min-h-64 items-center justify-center">
                <div className="text-center">
                    <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
                    <p className="mt-4 text-sm font-medium text-gray-500">
                        Loading products...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="mx-auto w-full max-w-7xl space-y-7">

            {/* HEADER */}
            <div className="flex flex-col justify-between gap-4 border-b border-gray-100 pb-6 sm:flex-row sm:items-center">
                <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-600">
                        Inventory Management
                    </p>

                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                        Manage Products
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Manage your catalogue, pricing, stock and featured products.
                    </p>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3">
                    <Package size={20} className="text-blue-600" />
                    <div>
                        <p className="text-lg font-bold leading-tight text-gray-900">
                            {products.length}
                        </p>
                        <p className="text-xs text-gray-500">
                            Total Products
                        </p>
                    </div>
                </div>
            </div>

            {/* FEEDBACK */}
            {error && (
                <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-600">
                    <AlertTriangle size={18} className="mt-0.5 shrink-0" />
                    {error}
                </div>
            )}

            {success && (
                <div className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                    {success}
                </div>
            )}

            {/* STATISTICS */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[
                    {
                        label: "Total Products",
                        value: products.length,
                        icon: Package,
                        color: "bg-blue-50 text-blue-600",
                    },
                    {
                        label: "Total Stock",
                        value: totalStock.toLocaleString("en-IN"),
                        icon: Boxes,
                        color: "bg-indigo-50 text-indigo-600",
                    },
                    {
                        label: "Featured Products",
                        value: featuredCount,
                        icon: Star,
                        color: "bg-amber-50 text-amber-600",
                    },
                    {
                        label: "Low Stock Items",
                        value: lowStockCount,
                        icon: AlertTriangle,
                        color: "bg-red-50 text-red-600",
                    },
                ].map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.label}
                            className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-sm"
                        >
                            <div className="flex items-center justify-between gap-3">
                                <p className="text-sm font-medium text-gray-500">
                                    {stat.label}
                                </p>

                                <div className={`rounded-xl p-3 ${stat.color}`}>
                                    <Icon size={20} />
                                </div>
                            </div>

                            <p className="mt-4 text-2xl font-bold text-gray-900">
                                {stat.value}
                            </p>
                        </div>
                    );
                })}
            </div>

            {/* PRODUCT DIRECTORY */}
            <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">

                <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:px-6">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900">
                            Product Catalogue
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                            View and update products in your store.
                        </p>
                    </div>

                    <div className="relative w-full sm:max-w-xs">
                        <Search
                            size={17}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                            type="search"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search products or categories..."
                            className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>
                </div>

                {products.length === 0 ? (
                    <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
                        <div className="rounded-2xl bg-blue-50 p-5 text-blue-500">
                            <Package size={36} />
                        </div>
                        <h4 className="mt-4 font-semibold text-gray-800">
                            No products found
                        </h4>
                        <p className="mt-1 text-sm text-gray-500">
                            Products you create will appear here.
                        </p>
                    </div>
                ) : filteredProducts.length === 0 ? (
                    <div className="px-5 py-16 text-center">
                        <Search size={30} className="mx-auto text-gray-300" />
                        <p className="mt-3 font-semibold text-gray-700">
                            No matching products
                        </p>
                        <p className="mt-1 text-sm text-gray-500">
                            Try a different product name or category.
                        </p>
                    </div>
                ) : (
                    <>
                        {/* DESKTOP TABLE */}
                        <div className="hidden overflow-x-auto md:block">
                            <table className="w-full min-w-[850px] text-left">
                                <thead className="bg-gray-50 text-xs font-semibold uppercase tracking-wider text-gray-500">
                                    <tr>
                                        <th className="px-6 py-4">Product</th>
                                        <th className="px-6 py-4">Price</th>
                                        <th className="px-6 py-4">Category</th>
                                        <th className="px-6 py-4">Stock</th>
                                        <th className="px-6 py-4 text-center">Featured</th>
                                        <th className="px-6 py-4 text-center">Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {filteredProducts.map((product) => (
                                        <tr
                                            key={product._id}
                                            className="transition hover:bg-blue-50/40"
                                        >
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    {product.images?.[0] ? (
                                                        <img
                                                            src={product.images[0]}
                                                            alt={product.name}
                                                            className="h-14 w-14 shrink-0 rounded-xl border border-gray-100 bg-gray-50 object-cover"
                                                        />
                                                    ) : (
                                                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-400">
                                                            <Package size={22} />
                                                        </div>
                                                    )}

                                                    <div className="min-w-0">
                                                        <p className="max-w-52 truncate text-sm font-semibold text-gray-900">
                                                            {product.name}
                                                        </p>
                                                        <p className="mt-1 text-xs text-gray-400">
                                                            {product.slug}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="px-6 py-4">
                                                <p className="text-sm font-bold text-gray-900">
                                                    {formatPrice(
                                                        product.sellingPrice ?? product.price
                                                    )}
                                                </p>

                                                {Number(product.sellingPrice) < Number(product.price) && (
                                                    <p className="mt-1 text-xs text-gray-400 line-through">
                                                        {formatPrice(product.price)}
                                                    </p>
                                                )}
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center gap-1.5 rounded-lg bg-gray-100 px-3 py-2 text-xs font-medium text-gray-600">
                                                    <Tag size={13} />
                                                    {product.category?.name || "—"}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className={`text-sm font-semibold ${
                                                    Number(product.stock) <= 5
                                                        ? "text-red-600"
                                                        : "text-gray-700"
                                                }`}>
                                                    {product.stock ?? 0}
                                                </span>
                                                {Number(product.stock) <= 5 && (
                                                    <p className="mt-1 text-xs text-red-500">
                                                        Low stock
                                                    </p>
                                                )}
                                            </td>

                                            <td className="px-6 py-4 text-center">
                                                <button
                                                    type="button"
                                                    onClick={() => handleFeaturedToggle(product)}
                                                    title={
                                                        product.isFeatured
                                                            ? "Remove from Featured Products"
                                                            : "Add to Featured Products"
                                                    }
                                                    className={`rounded-full p-2 transition ${
                                                        product.isFeatured
                                                            ? "bg-amber-50 text-amber-500"
                                                            : "text-gray-400 hover:bg-amber-50 hover:text-amber-500"
                                                    }`}
                                                >
                                                    <Star
                                                        size={20}
                                                        fill={product.isFeatured ? "currentColor" : "none"}
                                                    />
                                                </button>
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-center gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => openEditModal(product)}
                                                        className="flex items-center gap-1.5 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                                                    >
                                                        <Pencil size={14} />
                                                        Edit
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setError("");
                                                            setSuccess("");
                                                            setSelectedProduct(product);
                                                        }}
                                                        className="flex items-center gap-1.5 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-100"
                                                    >
                                                        <Trash2 size={14} />
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* MOBILE PRODUCT LIST */}
                        <div className="divide-y divide-gray-100 md:hidden">
                            {filteredProducts.map((product) => (
                                <div key={product._id} className="space-y-4 p-5">
                                    <div className="flex items-center gap-3">
                                        {product.images?.[0] ? (
                                            <img
                                                src={product.images[0]}
                                                alt={product.name}
                                                className="h-16 w-16 shrink-0 rounded-xl border border-gray-100 object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-400">
                                                <Package size={24} />
                                            </div>
                                        )}

                                        <div className="min-w-0 flex-1">
                                            <h4 className="truncate font-semibold text-gray-900">
                                                {product.name}
                                            </h4>
                                            <p className="mt-1 text-xs text-gray-500">
                                                {product.category?.name || "Uncategorised"}
                                            </p>
                                            <p className="mt-1 font-bold text-gray-900">
                                                {formatPrice(
                                                    product.sellingPrice ?? product.price
                                                )}
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => handleFeaturedToggle(product)}
                                            className={`rounded-full p-2 ${
                                                product.isFeatured
                                                    ? "bg-amber-50 text-amber-500"
                                                    : "text-gray-400"
                                            }`}
                                            title="Toggle featured status"
                                        >
                                            <Star
                                                size={20}
                                                fill={product.isFeatured ? "currentColor" : "none"}
                                            />
                                        </button>
                                    </div>

                                    <div className="flex items-center justify-between rounded-xl bg-gray-50 p-3">
                                        <div>
                                            <p className="text-xs text-gray-500">
                                                Available Stock
                                            </p>
                                            <p className={`mt-1 text-sm font-bold ${
                                                Number(product.stock) <= 5
                                                    ? "text-red-600"
                                                    : "text-gray-800"
                                            }`}>
                                                {product.stock ?? 0} units
                                            </p>
                                        </div>

                                        {Number(product.stock) <= 5 && (
                                            <span className="rounded-lg bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-600">
                                                Low Stock
                                            </span>
                                        )}

                                        {product.isFeatured && (
                                            <span className="rounded-lg bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-700">
                                                Featured
                                            </span>
                                        )}
                                    </div>

                                    <div className="flex gap-2">
                                        <button
                                            type="button"
                                            onClick={() => openEditModal(product)}
                                            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-50 px-3 py-3 text-sm font-semibold text-blue-700 hover:bg-blue-100"
                                        >
                                            <Pencil size={16} />
                                            Edit Product
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => {
                                                setError("");
                                                setSuccess("");
                                                setSelectedProduct(product);
                                            }}
                                            className="flex items-center justify-center gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-100"
                                        >
                                            <Trash2 size={16} />
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </section>

            {/* EDIT PRODUCT MODAL */}
            {editingProduct && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/50 p-3 sm:p-5">
                    <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">

                        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white px-5 py-5 sm:px-7">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                                    Product Catalogue
                                </p>
                                <h3 className="mt-1 text-xl font-bold text-gray-900">
                                    Edit Product
                                </h3>
                                <p className="mt-1 text-xs text-gray-500">
                                    Update your product information.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setEditingProduct(null)}
                                disabled={saving}
                                className="rounded-xl p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900 disabled:opacity-50"
                            >
                                <X size={21} />
                            </button>
                        </div>

                        <form
                            onSubmit={handleUpdateProduct}
                            className="space-y-6 p-5 sm:p-7"
                        >
                            {/* BASIC INFORMATION */}
                            <div>
                                <div className="mb-4 border-b border-gray-100 pb-3">
                                    <h4 className="font-bold text-gray-900">
                                        Basic Information
                                    </h4>
                                    <p className="mt-1 text-xs text-gray-500">
                                        Product name, URL and description.
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label className={labelClass}>
                                            Product Name *
                                        </label>
                                        <input
                                            name="name"
                                            value={editForm.name}
                                            onChange={handleEditChange}
                                            required
                                            className={inputClass}
                                        />
                                    </div>

                                    <div>
                                        <label className={labelClass}>
                                            Product Slug *
                                        </label>
                                        <input
                                            name="slug"
                                            value={editForm.slug}
                                            onChange={handleEditChange}
                                            required
                                            className={inputClass}
                                        />
                                    </div>

                                    <div>
                                        <label className={labelClass}>
                                            Description *
                                        </label>
                                        <textarea
                                            name="description"
                                            value={editForm.description}
                                            onChange={handleEditChange}
                                            required
                                            rows={4}
                                            className={inputClass + " resize-y"}
                                        />
                                    </div>

                                    <div>
                                        <label className={labelClass}>
                                            Additional Details
                                        </label>
                                        <textarea
                                            name="details"
                                            value={editForm.details}
                                            onChange={handleEditChange}
                                            rows={4}
                                            placeholder={"Handmade product\nMaterial: Alloy"}
                                            className={inputClass + " resize-y"}
                                        />
                                        <p className="mt-2 text-xs text-gray-400">
                                            Enter one detail per line.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* PRICING AND STOCK */}
                            <div>
                                <div className="mb-4 border-b border-gray-100 pb-3">
                                    <h4 className="font-bold text-gray-900">
                                        Pricing and Inventory
                                    </h4>
                                    <p className="mt-1 text-xs text-gray-500">
                                        Set product price, discount and available stock.
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className={labelClass}>
                                            Price (₹) *
                                        </label>
                                        <input
                                            type="number"
                                            name="price"
                                            value={editForm.price}
                                            onChange={handleEditChange}
                                            min="0"
                                            step="0.01"
                                            required
                                            className={inputClass}
                                        />
                                    </div>

                                    <div>
                                        <label className={labelClass}>
                                            Available Stock *
                                        </label>
                                        <input
                                            type="number"
                                            name="stock"
                                            value={editForm.stock}
                                            onChange={handleEditChange}
                                            min="0"
                                            required
                                            className={inputClass}
                                        />
                                    </div>

                                    <div>
                                        <label className={labelClass}>
                                            Discount Type
                                        </label>
                                        <select
                                            name="discountType"
                                            value={editForm.discountType}
                                            onChange={handleEditChange}
                                            className={inputClass}
                                        >
                                            <option value="none">No Discount</option>
                                            <option value="percentage">Percentage (%)</option>
                                            <option value="fixed">Fixed Amount (₹)</option>
                                        </select>
                                    </div>

                                    {editForm.discountType !== "none" && (
                                        <div>
                                            <label className={labelClass}>
                                                Discount Value
                                            </label>
                                            <input
                                                type="number"
                                                name="discountValue"
                                                value={editForm.discountValue}
                                                onChange={handleEditChange}
                                                min="0"
                                                step="0.01"
                                                required
                                                className={inputClass}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* PRODUCT OPTIONS */}
                            <div>
                                <div className="mb-4 border-b border-gray-100 pb-3">
                                    <h4 className="font-bold text-gray-900">
                                        Product Options
                                    </h4>
                                    <p className="mt-1 text-xs text-gray-500">
                                        Manage available colour options.
                                    </p>
                                </div>

                                <label className={labelClass}>
                                    Colour Options
                                </label>
                                <input
                                    name="colors"
                                    value={editForm.colors}
                                    onChange={handleEditChange}
                                    placeholder="Blue, Purple, White"
                                    className={inputClass}
                                />
                                <p className="mt-2 text-xs text-gray-400">
                                    Separate colours with commas.
                                </p>
                            </div>

                            {/* CLASSIFICATION */}
                            <div>
                                <div className="mb-4 border-b border-gray-100 pb-3">
                                    <h4 className="font-bold text-gray-900">
                                        Product Classification
                                    </h4>
                                    <p className="mt-1 text-xs text-gray-500">
                                        Choose the category and optional collection.
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label className={labelClass}>
                                            Category *
                                        </label>
                                        <select
                                            name="category"
                                            value={editForm.category}
                                            onChange={handleEditChange}
                                            required
                                            className={inputClass}
                                        >
                                            <option value="">
                                                Select category
                                            </option>

                                            {categories.map((category) => (
                                                <option
                                                    key={category._id}
                                                    value={category._id}
                                                >
                                                    {category.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className={labelClass}>
                                            Collection (Optional)
                                        </label>
                                        <select
                                            name="collection"
                                            value={editForm.collection}
                                            onChange={handleEditChange}
                                            disabled={!editForm.category}
                                            className={inputClass + " disabled:bg-gray-100"}
                                        >
                                            <option value="">
                                                No collection
                                            </option>

                                            {collections.map((collection) => (
                                                <option
                                                    key={collection._id}
                                                    value={collection._id}
                                                >
                                                    {collection.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
                                <p className="text-xs leading-5 text-blue-700">
                                    Existing product images will remain unchanged.
                                    Image management is not modified by this form.
                                </p>
                            </div>

                            {/* FORM ACTIONS */}
                            <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
                                <button
                                    type="button"
                                    disabled={saving}
                                    onClick={() => setEditingProduct(null)}
                                    className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {saving ? "Saving Changes..." : "Save Changes"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* DELETE CONFIRMATION */}
            {selectedProduct && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/50 p-4">
                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-7">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-500">
                            <Trash2 size={23} />
                        </div>

                        <h3 className="mt-5 text-lg font-bold text-gray-900">
                            Delete Product?
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-gray-500">
                            Are you sure you want to permanently delete{" "}
                            <strong className="text-gray-800">
                                {selectedProduct.name}
                            </strong>
                            ? This action cannot be undone.
                        </p>

                        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                disabled={deleting}
                                onClick={() => setSelectedProduct(null)}
                                className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                disabled={deleting}
                                onClick={handleDelete}
                                className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
                            >
                                {deleting ? "Deleting..." : "Delete Product"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ManageProducts;

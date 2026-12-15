import { useEffect, useState } from "react";
import api from "../../api";
import { Trash2, Package, Pencil, X, Star } from "lucide-react";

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
            setError(err.response?.data?.message || "Failed to load categories.");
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

    if (loading) {
        return (
            <div className="py-16 text-center text-gray-500">
                Loading products...
            </div>
        );
    }

    return (
        <div className="w-full">
            <div className="mb-6">
                <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-gray-800">
                    Manage Products
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    View and manage your store products.
                </p>
            </div>

            {error && (
                <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                    {error}
                </div>
            )}

            {success && (
                <div className="mb-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                    {success}
                </div>
            )}

            {products.length === 0 ? (
                <div className="rounded-xl border border-pink-100 py-16 text-center">
                    <Package className="mx-auto mb-3 h-10 w-10 text-pink-300" />
                    <p className="font-medium font-bold text-pink-700">
                        No products found.
                    </p>
                </div>
            ) : (
                <div className="overflow-x-auto rounded-xl border border-pink-300">
                    <table className="w-full min-w-[750px] text-left text-sm">
                        <thead className="bg-pink-300 text-gray-900">
                            <tr>
                                <th className="px-4 py-4">Product</th>
                                <th className="px-4 py-4">Price</th>
                                <th className="px-4 py-4">Category</th>
                                <th className="px-4 py-4">Stock</th>
                                <th className="px-4 py-4 text-center">Featured</th>
                                <th className="px-4 py-4 text-center">Action</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-pink-300">
                            {products.map((product) => (
                                <tr key={product._id} className="hover:bg-pink-50/40">
                                    <td className="px-4 py-4">
                                        <div className="flex items-center gap-3">
                                            {product.images?.[0] ? (
                                                <img
                                                    src={product.images[0]}
                                                    alt={product.name}
                                                    className="h-14 w-14 rounded-lg border border-pink-100 object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-pink-50">
                                                    <Package className="text-pink-300" />
                                                </div>
                                            )}

                                            <span className="font-medium text-gray-800">
                                                {product.name}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="px-4 py-4 font-medium text-gray-700">
                                        ₹{Number(
                                            product.sellingPrice ?? product.price
                                        ).toFixed(0)}
                                    </td>

                                    <td className="px-4 py-4 text-gray-600">
                                        {product.category?.name || "—"}
                                    </td>

                                    <td className="px-4 py-4 text-gray-600">
                                        {product.stock}
                                    </td>

                                    <td className="px-4 py-4 text-center">
                                        <button
                                            type="button"
                                            onClick={() => handleFeaturedToggle(product)}
                                            title={
                                                product.isFeatured
                                                    ? "Remove from Featured Products"
                                                    : "Add to Featured Products"
                                            }
                                            className="rounded-full p-2 transition hover:bg-pink-50"
                                        >
                                            <Star
                                                size={21}
                                                fill={product.isFeatured ? "currentColor" : "none"}
                                                className={
                                                    product.isFeatured
                                                        ? "text-pink-500"
                                                        : "text-gray-400 hover:text-pink-500"
                                                }
                                            />
                                        </button>
                                    </td>

                                    <td className="px-4 py-4 text-gray-600">
                                        <div className="flex items-center justify-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() => openEditModal(product)}
                                                className="inline-flex items-center gap-2 rounded-lg bg-pink-50 px-3 py-2 text-pink-600 transition hover:bg-pink-100"
                                            >
                                                <Pencil size={16} />
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setError("");
                                                    setSuccess("");
                                                    setSelectedProduct(product);
                                                }}
                                                className="inline-flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-red-600 transition hover:bg-red-100"
                                            >
                                                <Trash2 size={16} />
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Edit Product Modal */}
            {editingProduct && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl sm:p-8">

                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h3 className="font-['Playfair_Display'] text-2xl font-semibold text-gray-800">
                                    Edit Product
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Update your product information.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setEditingProduct(null)}
                                disabled={saving}
                                className="rounded-full p-2 text-gray-500 hover:bg-pink-50 hover:text-pink-500"
                            >
                                <X size={22} />
                            </button>
                        </div>

                        <form onSubmit={handleUpdateProduct} className="space-y-5">

                            {/* Product Name */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Product Name *
                                </label>
                                <input
                                    name="name"
                                    value={editForm.name}
                                    onChange={handleEditChange}
                                    required
                                    className="w-full rounded-lg border border-pink-200 px-4 py-3 text-sm outline-none focus:border-pink-400"
                                />
                            </div>

                            {/* Slug */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Product Slug *
                                </label>
                                <input
                                    name="slug"
                                    value={editForm.slug}
                                    onChange={handleEditChange}
                                    required
                                    className="w-full rounded-lg border border-pink-200 px-4 py-3 text-sm outline-none focus:border-pink-400"
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Description *
                                </label>
                                <textarea
                                    name="description"
                                    value={editForm.description}
                                    onChange={handleEditChange}
                                    required
                                    rows={4}
                                    className="w-full rounded-lg border border-pink-200 px-4 py-3 text-sm outline-none focus:border-pink-400"
                                />
                            </div>

                            {/* Additional Details */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Additional Details
                                </label>
                                <textarea
                                    name="details"
                                    value={editForm.details}
                                    onChange={handleEditChange}
                                    rows={4}
                                    placeholder={"Handmade jewellery\nMaterial: Alloy"}
                                    className="w-full rounded-lg border border-pink-200 px-4 py-3 text-sm outline-none focus:border-pink-400"
                                />
                                <p className="mt-1 text-xs text-gray-400">
                                    Enter one detail per line.
                                </p>
                            </div>

                            {/* Price and Stock */}
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700">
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
                                        className="w-full rounded-lg border border-pink-200 px-4 py-3 text-sm outline-none focus:border-pink-400"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700">
                                        Stock *
                                    </label>
                                    <input
                                        type="number"
                                        name="stock"
                                        value={editForm.stock}
                                        onChange={handleEditChange}
                                        min="0"
                                        required
                                        className="w-full rounded-lg border border-pink-200 px-4 py-3 text-sm outline-none focus:border-pink-400"
                                    />
                                </div>
                            </div>

                            {/* Discount */}
                            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-gray-700">
                                        Discount Type
                                    </label>
                                    <select
                                        name="discountType"
                                        value={editForm.discountType}
                                        onChange={handleEditChange}
                                        className="w-full rounded-lg border border-pink-200 px-4 py-3 text-sm outline-none focus:border-pink-400"
                                    >
                                        <option value="none">No Discount</option>
                                        <option value="percentage">Percentage (%)</option>
                                        <option value="fixed">Fixed Amount (₹)</option>
                                    </select>
                                </div>

                                {editForm.discountType !== "none" && (
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-gray-700">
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
                                            className="w-full rounded-lg border border-pink-200 px-4 py-3 text-sm outline-none focus:border-pink-400"
                                        />
                                    </div>
                                )}
                            </div>

                            {/* Colours */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Colour Options
                                </label>
                                <input
                                    name="colors"
                                    value={editForm.colors}
                                    onChange={handleEditChange}
                                    placeholder="Pink, Purple, White"
                                    className="w-full rounded-lg border border-pink-200 px-4 py-3 text-sm outline-none focus:border-pink-400"
                                />
                                <p className="mt-1 text-xs text-gray-400">
                                    Separate colours with commas.
                                </p>
                            </div>

                            {/* Category */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Category *
                                </label>
                                <select
                                    name="category"
                                    value={editForm.category}
                                    onChange={handleEditChange}
                                    required
                                    className="w-full rounded-lg border border-pink-200 px-4 py-3 text-sm outline-none focus:border-pink-400"
                                >
                                    <option value="">Select category</option>

                                    {categories.map((category) => (
                                        <option key={category._id} value={category._id}>
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Collection */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                    Collection (Optional)
                                </label>
                                <select
                                    name="collection"
                                    value={editForm.collection}
                                    onChange={handleEditChange}
                                    disabled={!editForm.category}
                                    className="w-full rounded-lg border border-pink-200 px-4 py-3 text-sm outline-none focus:border-pink-400 disabled:bg-gray-100"
                                >
                                    <option value="">No collection</option>

                                    {collections.map((collection) => (
                                        <option key={collection._id} value={collection._id}>
                                            {collection.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <p className="text-xs text-gray-400">
                                Existing product images will remain unchanged.
                            </p>

                            {/* Actions */}
                            <div className="flex justify-end gap-3 border-t border-pink-100 pt-5">
                                <button
                                    type="button"
                                    disabled={saving}
                                    onClick={() => setEditingProduct(null)}
                                    className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="rounded-lg bg-pink-500 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-pink-600 disabled:opacity-50"
                                >
                                    {saving ? "Saving..." : "Save Changes"}
                                </button>
                            </div>

                        </form>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Dialog */}
            {selectedProduct && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
                            <Trash2 className="text-red-500" size={23} />
                        </div>

                        <h3 className="text-lg font-semibold text-gray-800">
                            Permanently delete product?
                        </h3>

                        <p className="mt-2 text-sm leading-6 text-gray-600">
                            Are you sure you want to permanently delete{" "}
                            <strong>{selectedProduct.name}</strong>?
                            This will remove the product from MongoDB and
                            delete its Cloudinary images. This action cannot
                            be undone.
                        </p>

                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                type="button"
                                disabled={deleting}
                                onClick={() => setSelectedProduct(null)}
                                className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                disabled={deleting}
                                onClick={handleDelete}
                                className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600 disabled:opacity-50"
                            >
                                {deleting ? "Deleting..." : "Yes, Delete"}
                            </button>
                        </div>
                    </div>
                </div>
            )}


        </div>
    );
}

export default ManageProducts;
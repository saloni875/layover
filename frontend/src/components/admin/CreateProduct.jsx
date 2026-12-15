import { useEffect, useState } from "react";
import api from "../../api";
import { ImagePlus, X } from "lucide-react";

function CreateProduct() {
    const [categories, setCategories] = useState([]);
    const [collections, setCollections] = useState([]);
    const [selectedImages, setSelectedImages] = useState([]);
    const [imagePreviews, setImagePreviews] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        slug: "",
        description: "",
        colors: "",
        stock: "",
        details: "",
        price: "",
        category: "",
        collection: "",
        discountType: "none",
        discountValue: "0",
        isFeatured: false,
    });

    const [loadingCategories, setLoadingCategories] = useState(true);
    const [loadingCollections, setLoadingCollections] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await api.get("/categories");
                const data = response.data;
                const allCategories = data.categories || data;

                const categoryOrder = [
                    "phone-charm",
                    "hair-accessories",
                    "jewelry",
                    "clutches",
                    "handmade",
                    "gifts",
                ];

                const storefrontCategories = allCategories
                    .filter((category) => categoryOrder.includes(category.slug))
                    .sort(
                        (a, b) =>
                            categoryOrder.indexOf(a.slug) -
                            categoryOrder.indexOf(b.slug)
                    );

                setCategories(storefrontCategories);
            } catch (err) {
                setError(err.response?.data?.message || "Failed to load categories.");
            } finally {
                setLoadingCategories(false);
            }
        };

        fetchCategories();
    }, []);

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files || []);

        if (selectedImages.length + files.length > 10) {
            setError("You can upload a maximum of 10 images.");
            e.target.value = "";
            return;
        }

        const invalidFile = files.find(
            (file) => !["image/jpeg", "image/png"].includes(file.type)
        );

        if (invalidFile) {
            setError("Only JPG and PNG images are allowed.");
            e.target.value = "";
            return;
        }

        const totalSize = [...selectedImages, ...files].reduce(
            (total, file) => total + file.size,
            0
        );

        if (totalSize > 25 * 1024 * 1024) {
            setError("Total image size must not exceed 25 MB.");
            e.target.value = "";
            return;
        }

        setError("");
        setSelectedImages((prev) => [...prev, ...files]);
        setImagePreviews((prev) => [
            ...prev,
            ...files.map((file) => URL.createObjectURL(file)),
        ]);

        e.target.value = "";
    };

    const handleCreateProduct = async () => {
        try {
            setError("");
            setSuccess("");
            setIsSubmitting(true);

            if (selectedImages.length === 0) {
                setError("Please select at least one product image.");
                return;
            }

            // Upload images to Cloudinary
            const imageFormData = new FormData();

            selectedImages.forEach((image) => {
                imageFormData.append("images", image);
            });

            const uploadResponse = await api.post(
                "/uploads",
                imageFormData
            );

            const uploadedImages = uploadResponse.data.images;

            const imageUrls = uploadedImages.map((image) => image.url);
            const imagePublicIds = uploadedImages.map((image) => image.publicId);

            // Prepare product data
            const productData = {
                ...formData,
                price: Number(formData.price),
                stock: Number(formData.stock),
                discountValue: Number(formData.discountValue),
                colors: formData.colors
                    .split(",")
                    .map((color) => color.trim())
                    .filter(Boolean),
                details: formData.details
                    .split("\n")
                    .map((detail) => detail.trim())
                    .filter(Boolean),
                images: imageUrls,
                imagePublicIds,
                collection: formData.collection || null,
            };

            // Save product in MongoDB
            const response = await api.post(
                "/products",
                productData
            );

            setSuccess(response.data.message || "Product created successfully!");

            console.log("Created product:", response.data.product);

        } catch (err) {
            console.error("Product creation error:", err.response?.data || err);

            setError(
                err.response?.data?.message ||
                "Failed to create product. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    useEffect(() => {
        if (!formData.category) {
            setCollections([]);
            return;
        }

        const fetchCollections = async () => {
            try {
                setLoadingCollections(true);
                setError("");

                const response = await api.get(
                    `/collections/category/${formData.category}`
                );

                const data = response.data;
                setCollections(data.collections || data);
            } catch (err) {
                console.error("Category loading error:", err.response?.data || err);

                setError(
                    err.response?.data?.message ||
                    `Failed to load categories. Status: ${err.response?.status || "Network error"}`
                );
            } finally {
                setLoadingCollections(false);
            }
        };

        fetchCollections();
    }, [formData.category]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
            ...(name === "category" ? { collection: "" } : {}),
        }));
    };

    const handleNameChange = (e) => {
        const name = e.target.value;

        const slug = name
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)/g, "");

        setFormData((prev) => ({
            ...prev,
            name,
            slug,
        }));
    };

    const inputClass =
        "w-full rounded-lg border border-pink-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none transition focus:border-pink-400 focus:ring-2 focus:ring-pink-100";

    const labelClass = "mb-2 block text-sm font-medium text-gray-700";

    const removeImage = (index) => {
        URL.revokeObjectURL(imagePreviews[index]);

        setSelectedImages((prev) => prev.filter((_, i) => i !== index));
        setImagePreviews((prev) => prev.filter((_, i) => i !== index));
    };

    return (
        <div className="mx-auto w-full max-w-4xl rounded-2xl border border-pink-100 bg-[#fffdfd] p-5 shadow-md sm:p-7 lg:p-8">
            <div className="mb-7">
                <h2 className="font-['Playfair_Display'] text-2xl font-semibold text-gray-800">
                    Create Product
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Add a new product to your ShopWithSamy store.
                </p>
            </div>

            {error && (
                <div className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                    {error}
                </div>
            )}

            {success && (
                <div className="mb-5 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                    {success}
                </div>
            )}

            <div className="space-y-7">
                {/* Basic Information */}
                <section>
                    <h3 className="mb-4 font-['Playfair_Display'] text-lg font-semibold text-gray-800">
                        Basic Information
                    </h3>

                    <div className="space-y-5">
                        <div>
                            <label className={labelClass}>Product Name *</label>
                            <input
                                name="name"
                                value={formData.name}
                                onChange={handleNameChange}
                                placeholder="Enter product name"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Product Slug</label>
                            <input
                                name="slug"
                                value={formData.slug}
                                onChange={handleChange}
                                placeholder="product-url-name"
                                className={inputClass}
                            />
                            <p className="mt-1 text-xs text-gray-400">
                                Automatically generated from product name. You can edit it.
                            </p>
                        </div>

                        <div>
                            <label className={labelClass}>Description *</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                rows={4}
                                placeholder="Write a description for your product..."
                                className={inputClass}
                            />
                        </div>
                    </div>
                </section>

                <div className="border-t border-pink-100" />

                {/* Product Options */}
                <section>
                    <h3 className="mb-4 font-['Playfair_Display'] text-lg font-semibold text-gray-800">
                        Product Options
                    </h3>

                    <div className="space-y-5">
                        <div>
                            <label className={labelClass}>Colour Options</label>
                            <input
                                name="colors"
                                value={formData.colors}
                                onChange={handleChange}
                                placeholder="Pink, Purple, White"
                                className={inputClass}
                            />
                            <p className="mt-1 text-xs text-gray-400">
                                Separate multiple colours with commas.
                            </p>
                        </div>

                        <div>
                            <label className={labelClass}>Product Stock *</label>
                            <input
                                type="number"
                                name="stock"
                                min="0"
                                value={formData.stock}
                                onChange={handleChange}
                                placeholder="Enter available quantity"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Additional Details</label>
                            <textarea
                                name="details"
                                value={formData.details}
                                onChange={handleChange}
                                rows={4}
                                placeholder={"Handmade jewellery\nMaterial: Alloy\nCare: Keep away from water"}
                                className={inputClass}
                            />
                            <p className="mt-1 text-xs text-gray-400">
                                Enter one detail per line.
                            </p>
                        </div>
                    </div>
                </section>

                <div className="border-t border-pink-100" />

                {/* Pricing */}
                <section>
                    <h3 className="mb-4 font-['Playfair_Display'] text-lg font-semibold text-gray-800">
                        Pricing
                    </h3>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div>
                            <label className={labelClass}>Price (₹) *</label>
                            <input
                                type="number"
                                name="price"
                                min="0"
                                step="0.01"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="Enter product price"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Discount Type</label>
                            <select
                                name="discountType"
                                value={formData.discountType}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option value="none">No Discount</option>
                                <option value="percentage">Percentage (%)</option>
                                <option value="fixed">Fixed Amount (₹)</option>
                            </select>
                        </div>

                        {formData.discountType !== "none" && (
                            <div>
                                <label className={labelClass}>Discount Value</label>
                                <input
                                    type="number"
                                    name="discountValue"
                                    min="0"
                                    step="0.01"
                                    value={formData.discountValue}
                                    onChange={handleChange}
                                    placeholder="Enter discount"
                                    className={inputClass}
                                />
                            </div>
                        )}
                    </div>
                </section>

                <div className="border-t border-pink-100" />

                {/* Category and Collection */}
                <section>
                    <h3 className="mb-4 font-['Playfair_Display'] text-lg font-semibold text-gray-800">
                        Product Classification
                    </h3>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div>
                            <label className={labelClass}>Category *</label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                disabled={loadingCategories}
                                className={inputClass}
                            >
                                <option value="">
                                    {loadingCategories ? "Loading..." : "Select category"}
                                </option>

                                {categories.map((category) => (
                                    <option key={category._id} value={category._id}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className={labelClass}>Collection(Optional)</label>
                            <select
                                name="collection"
                                value={formData.collection}
                                onChange={handleChange}
                                disabled={!formData.category || loadingCollections}
                                className={inputClass}
                            >
                                <option value="">
                                    {!formData.category
                                        ? "No collection (optional)"
                                        : loadingCollections
                                            ? "Loading collections..."
                                            : "No collection (optional)"}
                                </option>

                                {collections.map((collection) => (
                                    <option key={collection._id} value={collection._id}>
                                        {collection.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                </section>

                <div className="border-t border-pink-100" />

                {/* Image Upload - next step */}
                <section>
                    <h3 className="mb-4 font-['Playfair_Display'] text-lg font-semibold text-gray-800">
                        Product Images
                    </h3>

                    <div className="rounded-xl border-2 border-dashed border-pink-200 bg-pink-50/40 p-6 text-center sm:p-9">
                        <input
                            id="productImages"
                            type="file"
                            accept="image/jpeg,image/png"
                            multiple
                            onChange={handleImageChange}
                            className="hidden"
                        />

                        <label
                            htmlFor="productImages"
                            className="flex cursor-pointer flex-col items-center"
                        >
                            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-pink-100">
                                <ImagePlus className="h-7 w-7 text-pink-500" />
                            </div>

                            <h4 className="mt-4 font-medium text-gray-800">
                                Upload Product Images
                            </h4>

                            <p className="mt-1 text-sm text-gray-500">
                                Click to choose product images
                            </p>

                            <p className="mt-2 text-xs text-gray-400">
                                JPG or PNG · Maximum 10 images · 25 MB total
                            </p>

                            <span className="mt-5 rounded-lg bg-pink-500 px-6 py-2.5 text-sm font-medium text-white hover:bg-pink-600">
                                Choose Images
                            </span>
                        </label>
                    </div>

                    {imagePreviews.length > 0 && (
                        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                            {imagePreviews.map((preview, index) => (
                                <div key={preview} className="relative">
                                    <img
                                        src={preview}
                                        alt={`Product preview ${index + 1}`}
                                        className="h-32 w-full rounded-xl border border-pink-100 object-cover"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => removeImage(index)}
                                        className="absolute right-2 top-2 rounded-full bg-white p-1.5 text-red-500 shadow hover:bg-red-50"
                                        aria-label="Remove image"
                                    >
                                        <X size={16} />
                                    </button>

                                    {index === 0 && (
                                        <span className="absolute bottom-2 left-2 rounded-md bg-pink-500 px-2 py-1 text-xs text-white">
                                            Main image
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </section>


                <div className="border-t border-pink-100" />

                {/* Featured Product */}
                <section>
                    <h3 className="mb-4 font-['Playfair_Display'] text-lg font-semibold text-gray-800">
                        Homepage Display
                    </h3>

                    <label className="flex cursor-pointer items-center justify-between rounded-xl border border-pink-200 bg-pink-50/40 p-4">
                        <div>
                            <p className="text-sm font-medium text-gray-800">
                                Featured Product
                            </p>
                            <p className="mt-1 text-xs text-gray-500">
                                Show this product in the Featured Products section on the homepage.
                            </p>
                        </div>

                        <input
                            type="checkbox"
                            checked={formData.isFeatured}
                            onChange={(e) =>
                                setFormData((prev) => ({
                                    ...prev,
                                    isFeatured: e.target.checked,
                                }))
                            }
                            className="h-5 w-5 cursor-pointer accent-pink-500"
                        />
                    </label>
                </section>

                <div className="border-t border-pink-100" />

                <button
                    type="button"
                    onClick={handleCreateProduct}
                    disabled={
                        isSubmitting ||
                        !formData.name.trim() ||
                        !formData.slug.trim() ||
                        !formData.description.trim() ||
                        formData.price === "" ||
                        Number(formData.price) < 0 ||
                        formData.stock === "" ||
                        Number(formData.stock) < 0 ||
                        !formData.category ||
                        selectedImages.length === 0
                    }
                    className="w-full rounded-lg bg-pink-500 px-5 py-3 font-medium text-white transition hover:bg-pink-600 disabled:cursor-not-allowed disabled:bg-pink-300"
                >
                    {isSubmitting ? "Creating Product..." : "Create Product"}
                </button>
            </div>
        </div>
    );
}

export default CreateProduct;
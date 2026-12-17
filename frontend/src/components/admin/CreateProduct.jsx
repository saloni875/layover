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
                    "jewelry",
                    "hair-accessories",
                    "crochet",
                    "keychains",
                    "photocards",
                    "others",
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
                setError(
                    err.response?.data?.message ||
                    "Failed to load categories."
                );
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
            const imagePublicIds = uploadedImages.map(
                (image) => image.publicId
            );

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
            const response = await api.post("/products", productData);

            setSuccess(
                response.data.message || "Product created successfully!"
            );

            console.log("Created product:", response.data.product);

        } catch (err) {
            console.error(
                "Product creation error:",
                err.response?.data || err
            );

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
                console.error(
                    "Category loading error:",
                    err.response?.data || err
                );

                setError(
                    err.response?.data?.message ||
                    `Failed to load categories. Status: ${err.response?.status || "Network error"
                    }`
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

    const removeImage = (index) => {
        URL.revokeObjectURL(imagePreviews[index]);

        setSelectedImages((prev) =>
            prev.filter((_, i) => i !== index)
        );

        setImagePreviews((prev) =>
            prev.filter((_, i) => i !== index)
        );
    };

    const inputClass =
        "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

    const labelClass =
        "mb-2 block text-sm font-medium text-gray-700";

    const sectionClass =
        "rounded-xl border border-gray-200 bg-white p-5 sm:p-6";

    const headingClass =
        "mb-5 text-base font-semibold text-gray-900";

    return (
        <div className="mx-auto w-full max-w-6xl space-y-6">

            {/* Page Header */}
            <div className="flex flex-col gap-2 border-b border-gray-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-blue-600">
                        Product Management
                    </p>

                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                        Create Product
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Add product information, pricing and images to your store.
                    </p>
                </div>

                <div className="rounded-lg bg-blue-50 px-4 py-3 text-sm text-blue-700">
                    <span className="font-semibold">
                        {selectedImages.length}/10
                    </span>{" "}
                    images selected
                </div>
            </div>

            {/* Feedback */}
            {error && (
                <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                </div>
            )}

            {success && (
                <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                    {success}
                </div>
            )}

            <div className="space-y-6">

                {/* Basic Information */}
                <section className={sectionClass}>
                    <div className="mb-5">
                        <h3 className={headingClass}>
                            Basic Information
                        </h3>
                        <p className="-mt-3 text-sm text-gray-500">
                            Enter the main details customers will see.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div>
                            <label className={labelClass}>
                                Product Name *
                            </label>
                            <input
                                name="name"
                                value={formData.name}
                                onChange={handleNameChange}
                                placeholder="Enter product name"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className={labelClass}>
                                Product Slug
                            </label>
                            <input
                                name="slug"
                                value={formData.slug}
                                onChange={handleChange}
                                placeholder="product-url-name"
                                className={inputClass}
                            />
                            <p className="mt-1.5 text-xs text-gray-400">
                                Automatically generated from the product name.
                            </p>
                        </div>

                        <div className="md:col-span-2">
                            <label className={labelClass}>
                                Description *
                            </label>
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

                {/* Product Options */}
                <section className={sectionClass}>
                    <h3 className={headingClass}>
                        Product Options
                    </h3>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div>
                            <label className={labelClass}>
                                Colour Options
                            </label>
                            <input
                                name="colors"
                                value={formData.colors}
                                onChange={handleChange}
                                placeholder="Pink, Purple, White"
                                className={inputClass}
                            />
                            <p className="mt-1.5 text-xs text-gray-400">
                                Separate multiple colours with commas.
                            </p>
                        </div>

                        <div>
                            <label className={labelClass}>
                                Product Stock *
                            </label>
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

                        <div className="md:col-span-2">
                            <label className={labelClass}>
                                Additional Details
                            </label>
                            <textarea
                                name="details"
                                value={formData.details}
                                onChange={handleChange}
                                rows={4}
                                placeholder={"Handmade jewellery\nMaterial: Alloy\nCare: Keep away from water"}
                                className={inputClass}
                            />
                            <p className="mt-1.5 text-xs text-gray-400">
                                Enter one detail per line.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Pricing */}
                <section className={sectionClass}>
                    <h3 className={headingClass}>
                        Pricing
                    </h3>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div>
                            <label className={labelClass}>
                                Price (₹) *
                            </label>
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
                            <label className={labelClass}>
                                Discount Type
                            </label>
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
                                <label className={labelClass}>
                                    Discount Value
                                </label>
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
                {/* Product Classification */}
                <section className={sectionClass}>
                    <h3 className={headingClass}>
                        Product Classification
                    </h3>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div>
                            <label className={labelClass}>
                                Category *
                            </label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                disabled={loadingCategories}
                                className={inputClass}
                            >
                                <option value="">
                                    {loadingCategories
                                        ? "Loading..."
                                        : "Select category"}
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
                                value={formData.collection}
                                onChange={handleChange}
                                disabled={
                                    !formData.category ||
                                    loadingCollections
                                }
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
                </section>

                {/* Product Images */}
                <section className={sectionClass}>
                    <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h3 className={headingClass}>
                                Product Images
                            </h3>
                            <p className="-mt-3 text-sm text-gray-500">
                                Upload clear images of your product.
                            </p>
                        </div>

                        <span className="text-sm font-medium text-gray-500">
                            {selectedImages.length} / 10 images
                        </span>
                    </div>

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
                        className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-blue-200 bg-blue-50/50 px-5 py-10 text-center transition hover:border-blue-400 hover:bg-blue-50"
                    >
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100">
                            <ImagePlus className="h-7 w-7 text-blue-600" />
                        </div>

                        <h4 className="mt-4 font-semibold text-gray-800">
                            Click to upload images
                        </h4>

                        <p className="mt-1 text-sm text-gray-500">
                            Choose JPG or PNG files from your device
                        </p>

                        <p className="mt-2 text-xs text-gray-400">
                            Maximum 10 images · 25 MB total
                        </p>

                        <span className="mt-5 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700">
                            Choose Images
                        </span>
                    </label>

                    {imagePreviews.length > 0 && (
                        <div className="mt-6">
                            <h4 className="mb-3 text-sm font-semibold text-gray-800">
                                Selected Images
                            </h4>

                            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                                {imagePreviews.map((preview, index) => (
                                    <div
                                        key={preview}
                                        className="group relative"
                                    >
                                        <img
                                            src={preview}
                                            alt={`Product preview ${index + 1}`}
                                            className="h-36 w-full rounded-xl border border-gray-200 object-cover"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => removeImage(index)}
                                            className="absolute right-2 top-2 rounded-full bg-white p-1.5 text-gray-600 shadow transition hover:bg-red-50 hover:text-red-600"
                                            aria-label="Remove image"
                                        >
                                            <X size={16} />
                                        </button>

                                        {index === 0 && (
                                            <span className="absolute bottom-2 left-2 rounded-md bg-blue-600 px-2.5 py-1 text-xs font-medium text-white">
                                                Main Image
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </section>

                {/* Homepage Display */}
                <section className={sectionClass}>
                    <h3 className={headingClass}>
                        Homepage Display
                    </h3>

                    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-gray-200 p-4 transition hover:border-blue-200 hover:bg-blue-50/40">
                        <div>
                            <p className="text-sm font-semibold text-gray-800">
                                Featured Product
                            </p>
                            <p className="mt-1 text-xs leading-5 text-gray-500">
                                Show this product in the Featured Products
                                section on the homepage.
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
                            className="h-5 w-5 shrink-0 cursor-pointer accent-blue-600"
                        />
                    </label>
                </section>

                {/* Submit */}
                <div className="flex flex-col-reverse gap-3 border-t border-gray-200 pt-6 sm:flex-row sm:items-center sm:justify-end">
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
                        className="w-full rounded-lg bg-blue-600 px-8 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300 sm:w-auto"
                    >
                        {isSubmitting
                            ? "Creating Product..."
                            : "Create Product"}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default CreateProduct;

import { useEffect, useState } from "react";
import { ImagePlus, Trash2, Save, Image, Megaphone, Tag, CheckCircle2 } from "lucide-react";
import api from "../../api";

function ManageBanner() {
    const [activeSection, setActiveSection] = useState("hero");

    const [banner, setBanner] = useState({
        heroImages: [],
        heroEnabled: false,
        announcementText: "",
        announcementEnabled: false,
        offerText: "",
        offerEnabled: false,
    });

    const [selectedImages, setSelectedImages] = useState([]);
    const [previews, setPreviews] = useState([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchBanner = async () => {
            try {
                const response = await api.get("/banners");
                setBanner(response.data);
            } catch (error) {
                setMessage("Failed to load banner settings.");
            } finally {
                setLoading(false);
            }
        };

        fetchBanner();

        return () => {
            previews.forEach((url) => URL.revokeObjectURL(url));
        };
    }, []);

    const handleChange = (field, value) => {
        setBanner((prev) => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);

        if (files.length < 2 || files.length > 4) {
            setMessage("Please select 2 to 4 images.");
            e.target.value = "";
            return;
        }

        previews.forEach((url) => URL.revokeObjectURL(url));

        setSelectedImages(files);
        setPreviews(files.map((file) => URL.createObjectURL(file)));
        setMessage("");
        e.target.value = "";
    };

    const removeSelectedImages = () => {
        previews.forEach((url) => URL.revokeObjectURL(url));
        setSelectedImages([]);
        setPreviews([]);
    };

    const saveHero = async () => {
        try {
            setSaving(true);
            setMessage("");

            let heroImages = banner.heroImages || [];

            if (selectedImages.length > 0) {
                const formData = new FormData();

                selectedImages.forEach((image) => {
                    formData.append("images", image);
                });

                const uploadResponse = await api.post("/uploads", formData);

                heroImages = uploadResponse.data.images.map(
                    (image) => image.url
                );
            }

            if (banner.heroEnabled && heroImages.length < 2) {
                setMessage("Upload at least 2 images before enabling the carousel.");
                return;
            }

            const response = await api.put("/banners", {
                heroImages,
                heroEnabled: banner.heroEnabled,
            });

            setBanner((prev) => ({
                ...prev,
                heroImages: response.data.banner.heroImages,
                heroEnabled: response.data.banner.heroEnabled,
            }));

            removeSelectedImages();
            setMessage("Hero carousel saved successfully.");
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Failed to save hero carousel."
            );
        } finally {
            setSaving(false);
        }
    };

    const saveAnnouncement = async () => {
        try {
            setSaving(true);
            setMessage("");

            const response = await api.put("/banners", {
                announcementText: banner.announcementText,
                announcementEnabled: banner.announcementEnabled,
            });

            setBanner((prev) => ({
                ...prev,
                announcementText: response.data.banner.announcementText,
                announcementEnabled: response.data.banner.announcementEnabled,
            }));

            setMessage("Announcement saved successfully.");
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Failed to save announcement."
            );
        } finally {
            setSaving(false);
        }
    };

    const saveOffer = async () => {
        try {
            setSaving(true);
            setMessage("");

            const response = await api.put("/banners", {
                offerText: banner.offerText,
                offerEnabled: banner.offerEnabled,
            });

            setBanner((prev) => ({
                ...prev,
                offerText: response.data.banner.offerText,
                offerEnabled: response.data.banner.offerEnabled,
            }));

            setMessage("Offer bar saved successfully.");
        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Failed to save offer bar."
            );
        } finally {
            setSaving(false);
        }
    };

    const sections = [
        {
            id: "hero",
            title: "Hero Carousel",
            subtitle: "Homepage images",
            icon: Image,
        },
        {
            id: "announcement",
            title: "Announcement",
            subtitle: "Store updates",
            icon: Megaphone,
        },
        {
            id: "offer",
            title: "Offer Bar",
            subtitle: "Promotions",
            icon: Tag,
        },
    ];

    const inputClass =
        "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

    const buttonClass =
        "flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60";

    if (loading) {
        return (
            <div className="flex min-h-64 items-center justify-center">
                <p className="text-sm font-medium text-blue-600">
                    Loading banner settings...
                </p>
            </div>
        );
    }

    return (
        <div className="mx-auto w-full max-w-7xl space-y-7">

            {/* HEADER */}
            <div className="flex flex-col justify-between gap-4 border-b border-gray-100 pb-6 sm:flex-row sm:items-center">
                <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-600">
                        Storefront Controls
                    </p>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                        Banner Management
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Control the visual messages displayed across your store.
                    </p>
                </div>

                <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3">
                    <CheckCircle2 size={18} className="text-blue-600" />
                    <span className="text-sm font-medium text-blue-700">
                        3 Banner Sections
                    </span>
                </div>
            </div>

            {/* SECTION SELECTOR */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {sections.map((section) => {
                    const Icon = section.icon;
                    const isActive = activeSection === section.id;

                    return (
                        <button
                            key={section.id}
                            type="button"
                            onClick={() => {
                                setActiveSection(section.id);
                                setMessage("");
                            }}
                            className={`flex items-center gap-4 rounded-2xl border p-4 text-left transition ${
                                isActive
                                    ? "border-blue-500 bg-blue-50 shadow-sm"
                                    : "border-gray-200 bg-white hover:border-blue-200 hover:bg-gray-50"
                            }`}
                        >
                            <div
                                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
                                    isActive
                                        ? "bg-blue-600 text-white"
                                        : "bg-gray-100 text-gray-500"
                                }`}
                            >
                                <Icon size={21} />
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className={`text-sm font-bold ${
                                    isActive ? "text-blue-700" : "text-gray-800"
                                }`}>
                                    {section.title}
                                </p>
                                <p className="mt-1 text-xs text-gray-500">
                                    {section.subtitle}
                                </p>
                            </div>

                            {isActive && (
                                <div className="h-2 w-2 rounded-full bg-blue-600" />
                            )}
                        </button>
                    );
                })}
            </div>

            {/* HERO CAROUSEL */}
            {activeSection === "hero" && (
                <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">

                    <div className="border-b border-gray-100 px-5 py-5 sm:px-7">
                        <div className="flex items-center gap-3">
                            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                                <Image size={22} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-gray-900">
                                    Homepage Hero Carousel
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Manage the main visual section of your homepage.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="grid gap-7 p-5 sm:p-7 lg:grid-cols-[0.8fr_1.2fr]">

                        {/* SETTINGS */}
                        <div className="space-y-6">
                            <div className="rounded-xl bg-gray-50 p-5">
                                <p className="text-sm font-semibold text-gray-800">
                                    Display Settings
                                </p>

                                <label className="mt-4 flex cursor-pointer items-center justify-between gap-4">
                                    <div>
                                        <p className="text-sm font-medium text-gray-700">
                                            Enable hero carousel
                                        </p>
                                        <p className="mt-1 text-xs text-gray-500">
                                            Show the image slider on your homepage.
                                        </p>
                                    </div>

                                    <input
                                        type="checkbox"
                                        checked={banner.heroEnabled}
                                        onChange={(e) =>
                                            handleChange("heroEnabled", e.target.checked)
                                        }
                                        className="h-5 w-5 shrink-0 accent-blue-600"
                                    />
                                </label>
                            </div>

                            <div>
                                <p className="text-sm font-semibold text-gray-800">
                                    Image Requirements
                                </p>
                                <ul className="mt-3 space-y-2 text-sm text-gray-500">
                                    <li>• Select between 2 and 4 images.</li>
                                    <li>• New images replace the existing carousel.</li>
                                    <li>• Use high-quality landscape images.</li>
                                </ul>
                            </div>

                            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/50 px-5 py-8 text-center transition hover:border-blue-400 hover:bg-blue-50">
                                <div className="mb-3 rounded-full bg-white p-3 text-blue-600 shadow-sm">
                                    <ImagePlus size={25} />
                                </div>
                                <span className="text-sm font-semibold text-gray-800">
                                    Choose carousel images
                                </span>
                                <span className="mt-1 text-xs text-gray-500">
                                    Select 2–4 images from your device
                                </span>

                                <input
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    onChange={handleImageChange}
                                    className="hidden"
                                />
                            </label>
                        </div>

                        {/* IMAGE PREVIEW */}
                        <div className="min-w-0">
                            <div className="mb-4 flex items-center justify-between gap-3">
                                <div>
                                    <h4 className="text-sm font-bold text-gray-800">
                                        Image Preview
                                    </h4>
                                    <p className="mt-1 text-xs text-gray-500">
                                        {previews.length > 0
                                            ? `${previews.length} new images selected`
                                            : `${banner.heroImages?.length || 0} current images`}
                                    </p>
                                </div>

                                {previews.length > 0 && (
                                    <button
                                        type="button"
                                        onClick={removeSelectedImages}
                                        className="flex items-center gap-1.5 text-xs font-semibold text-red-500 hover:text-red-600"
                                    >
                                        <Trash2 size={15} />
                                        Remove selection
                                    </button>
                                )}
                            </div>

                            {previews.length > 0 ? (
                                <div className="grid grid-cols-2 gap-3">
                                    {previews.map((image, index) => (
                                        <div
                                            key={index}
                                            className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50"
                                        >
                                            <img
                                                src={image}
                                                alt={`Selected hero ${index + 1}`}
                                                className="aspect-video w-full object-cover"
                                            />
                                            <p className="px-3 py-2 text-xs font-medium text-gray-600">
                                                New image {index + 1}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            ) : banner.heroImages?.length > 0 ? (
                                <div className="grid grid-cols-2 gap-3">
                                    {banner.heroImages.map((image, index) => (
                                        <div
                                            key={index}
                                            className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50"
                                        >
                                            <img
                                                src={image}
                                                alt={`Current hero ${index + 1}`}
                                                className="aspect-video w-full object-cover"
                                            />
                                            <p className="px-3 py-2 text-xs font-medium text-gray-600">
                                                Current image {index + 1}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-5 text-center">
                                    <Image size={35} className="text-gray-300" />
                                    <p className="mt-3 text-sm font-semibold text-gray-600">
                                        No images available
                                    </p>
                                    <p className="mt-1 text-xs text-gray-400">
                                        Upload images to preview your carousel.
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex flex-col gap-3 border-t border-gray-100 bg-gray-50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                        <p className="text-xs text-gray-500">
                            Save your changes to update the homepage.
                        </p>

                        <button
                            type="button"
                            onClick={saveHero}
                            disabled={saving}
                            className={buttonClass}
                        >
                            <Save size={17} />
                            {saving ? "Saving..." : "Save Hero Carousel"}
                        </button>
                    </div>
                </section>
            )}

            {/* ANNOUNCEMENT */}
            {activeSection === "announcement" && (
                <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">

                    {/* EDITOR */}
                    <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-7">
                        <div className="mb-6 flex items-center gap-3">
                            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                                <Megaphone size={22} />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-gray-900">
                                    Announcement Bar
                                </h3>
                                <p className="mt-1 text-sm text-gray-500">
                                    Share important store updates.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-5">
                            <label className="flex items-center justify-between gap-4 rounded-xl bg-gray-50 p-4">
                                <div>
                                    <p className="text-sm font-semibold text-gray-800">
                                        Display announcement
                                    </p>
                                    <p className="mt-1 text-xs text-gray-500">
                                        Show this message on your storefront.
                                    </p>
                                </div>

                                <input
                                    type="checkbox"
                                    checked={banner.announcementEnabled}
                                    onChange={(e) =>
                                        handleChange("announcementEnabled", e.target.checked)
                                    }
                                    className="h-5 w-5 accent-blue-600"
                                />
                            </label>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Announcement message
                                </label>
                                <textarea
                                    value={banner.announcementText}
                                    onChange={(e) =>
                                        handleChange("announcementText", e.target.value)
                                    }
                                    placeholder="Enter your announcement..."
                                    rows={5}
                                    className={inputClass + " resize-y"}
                                />
                                <p className="mt-2 text-right text-xs text-gray-400">
                                    {banner.announcementText.length} characters
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={saveAnnouncement}
                                disabled={saving}
                                className={buttonClass + " w-full"}
                            >
                                <Save size={17} />
                                {saving ? "Saving..." : "Save Announcement"}
                            </button>
                        </div>
                    </div>

                    {/* PREVIEW */}
                    <div className="flex flex-col justify-center rounded-2xl border border-blue-100 bg-blue-50 p-5 sm:p-7">
                        <p className="mb-6 text-xs font-bold uppercase tracking-widest text-blue-600">
                            Live Preview
                        </p>

                        <div className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm">
                            <div className="mb-4 flex items-center justify-between">
                                <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                                    Announcement
                                </span>
                                <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                                    banner.announcementEnabled
                                        ? "bg-green-50 text-green-700"
                                        : "bg-gray-100 text-gray-500"
                                }`}>
                                    {banner.announcementEnabled ? "Enabled" : "Disabled"}
                                </span>
                            </div>

                            <div className="rounded-lg bg-blue-600 px-4 py-5 text-center text-sm font-semibold text-white">
                                {banner.announcementText || "Your announcement will appear here."}
                            </div>

                            <p className="mt-4 text-center text-xs text-gray-400">
                                Store announcement preview
                            </p>
                        </div>

                        <p className="mt-5 text-xs leading-5 text-gray-500">
                            This preview helps you check the message before saving it.
                        </p>
                    </div>
                </section>
            )}

            {/* OFFER BAR */}
            {activeSection === "offer" && (
                <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">

                    <div className="grid lg:grid-cols-2">

                        {/* OFFER EDITOR */}
                        <div className="space-y-6 p-5 sm:p-7">
                            <div className="flex items-center gap-3">
                                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                                    <Tag size={22} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900">
                                        Promotional Offer Bar
                                    </h3>
                                    <p className="mt-1 text-sm text-gray-500">
                                        Highlight your latest store promotion.
                                    </p>
                                </div>
                            </div>

                            <div className="rounded-xl border border-gray-100 p-4">
                                <label className="flex cursor-pointer items-center justify-between gap-4">
                                    <div>
                                        <p className="text-sm font-semibold text-gray-800">
                                            Enable offer bar
                                        </p>
                                        <p className="mt-1 text-xs text-gray-500">
                                            Display your promotional message.
                                        </p>
                                    </div>

                                    <input
                                        type="checkbox"
                                        checked={banner.offerEnabled}
                                        onChange={(e) =>
                                            handleChange("offerEnabled", e.target.checked)
                                        }
                                        className="h-5 w-5 accent-blue-600"
                                    />
                                </label>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Offer message
                                </label>
                                <textarea
                                    value={banner.offerText}
                                    onChange={(e) =>
                                        handleChange("offerText", e.target.value)
                                    }
                                    placeholder="Example: Special offers available now!"
                                    rows={4}
                                    className={inputClass + " resize-y"}
                                />
                                <p className="mt-2 text-xs text-gray-400">
                                    Keep your promotional message short and clear.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={saveOffer}
                                disabled={saving}
                                className={buttonClass + " w-full"}
                            >
                                <Save size={17} />
                                {saving ? "Saving..." : "Save Offer Bar"}
                            </button>
                        </div>

                        {/* OFFER PREVIEW */}
                        <div className="flex flex-col justify-center bg-gray-50 p-5 sm:p-7">
                            <p className="mb-5 text-xs font-bold uppercase tracking-widest text-gray-500">
                                Promotional Preview
                            </p>

                            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                                <div className="mb-5 flex items-center justify-between">
                                    <span className="text-xs font-semibold text-gray-500">
                                        OFFER BAR
                                    </span>
                                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                                        banner.offerEnabled
                                            ? "bg-green-50 text-green-700"
                                            : "bg-gray-100 text-gray-500"
                                    }`}>
                                        {banner.offerEnabled ? "Enabled" : "Disabled"}
                                    </span>
                                </div>

                                <div className="overflow-hidden rounded-xl bg-blue-600 px-4 py-7 text-center text-white">
                                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-blue-100">
                                        Special Promotion
                                    </p>
                                    <p className="text-base font-bold leading-relaxed">
                                        {banner.offerText || "Your promotional message will appear here."}
                                    </p>
                                </div>

                                <p className="mt-4 text-center text-xs text-gray-400">
                                    Store offer preview
                                </p>
                            </div>

                            <p className="mt-5 text-xs leading-5 text-gray-500">
                                Use this section to communicate genuine discounts,
                                seasonal promotions, or special offers.
                            </p>
                        </div>
                    </div>
                </section>
            )}

            {/* FEEDBACK MESSAGE */}
            {message && (
                <div className={`flex items-start gap-3 rounded-xl border p-4 text-sm font-medium ${
                    message.toLowerCase().includes("successfully")
                        ? "border-green-200 bg-green-50 text-green-700"
                        : "border-red-200 bg-red-50 text-red-600"
                }`}>
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                    <p>{message}</p>
                </div>
            )}

        </div>
    );
}

export default ManageBanner;

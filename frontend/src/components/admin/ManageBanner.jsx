import { useEffect, useState } from "react";
import { ImagePlus, Trash2, Save } from "lucide-react";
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
    };

    const removeSelectedImages = () => {
        previews.forEach((url) => URL.revokeObjectURL(url));
        setSelectedImages([]);
        setPreviews([]);
    };

    // SAVE HERO CAROUSEL ONLY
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

                const uploadResponse = await api.post(
                    "/uploads",
                    formData
                );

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

    // SAVE ANNOUNCEMENT ONLY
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

    // SAVE OFFER ONLY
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

    if (loading) {
        return (
            <p className="py-10 text-center text-pink-500">
                Loading banner settings...
            </p>
        );
    }

    return (
        <div className="space-y-6">

            {/* HEADING */}
            <div>
                <h2 className="text-2xl font-bold text-gray-800">
                    Banner Management
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Manage each homepage banner separately.
                </p>
            </div>

            {/* INTERNAL TABS */}
            <div className="grid grid-cols-3 gap-2 border-b border-pink-100 pb-4">

                <button
                    type="button"
                    onClick={() => {
                        setActiveSection("hero");
                        setMessage("");
                    }}
                    className={`rounded-lg px-2 py-3 text-sm font-semibold ${
                        activeSection === "hero"
                            ? "bg-pink-600 text-white"
                            : "bg-pink-50 text-pink-600"
                    }`}
                >
                    Hero Carousel
                </button>

                <button
                    type="button"
                    onClick={() => {
                        setActiveSection("announcement");
                        setMessage("");
                    }}
                    className={`rounded-lg px-2 py-3 text-sm font-semibold ${
                        activeSection === "announcement"
                            ? "bg-pink-600 text-white"
                            : "bg-pink-50 text-pink-600"
                    }`}
                >
                    Announcement
                </button>

                <button
                    type="button"
                    onClick={() => {
                        setActiveSection("offer");
                        setMessage("");
                    }}
                    className={`rounded-lg px-2 py-3 text-sm font-semibold ${
                        activeSection === "offer"
                            ? "bg-pink-600 text-white"
                            : "bg-pink-50 text-pink-600"
                    }`}
                >
                    Offer Bar
                </button>

            </div>

            {/* HERO CAROUSEL */}
            {activeSection === "hero" && (
                <section className="space-y-5 rounded-xl border border-pink-100 p-5">

                    <h3 className="text-lg font-bold text-gray-800">
                        Homepage Hero Carousel
                    </h3>

                    <label className="flex items-center gap-3 text-sm font-medium text-gray-700">
                        <input
                            type="checkbox"
                            checked={banner.heroEnabled}
                            onChange={(e) =>
                                handleChange("heroEnabled", e.target.checked)
                            }
                            className="h-4 w-4 accent-pink-600"
                        />
                        Enable hero carousel
                    </label>

                    <p className="text-sm text-gray-500">
                        Upload 2 to 4 images. New images replace the current images.
                    </p>

                    <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed border-pink-300 p-6 text-pink-600 hover:bg-pink-50">
                        <ImagePlus size={22} />
                        Choose 2–4 images

                        <input
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={handleImageChange}
                            className="hidden"
                        />
                    </label>

                    {previews.length > 0 ? (
                        <div>
                            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                                {previews.map((image, index) => (
                                    <img
                                        key={index}
                                        src={image}
                                        alt={`Selected hero ${index + 1}`}
                                        className="h-28 w-full rounded-lg object-cover"
                                    />
                                ))}
                            </div>

                            <button
                                type="button"
                                onClick={removeSelectedImages}
                                className="mt-3 flex items-center gap-2 text-sm text-red-500"
                            >
                                <Trash2 size={16} />
                                Cancel selected images
                            </button>
                        </div>
                    ) : banner.heroImages?.length > 0 ? (
                        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                            {banner.heroImages.map((image, index) => (
                                <img
                                    key={index}
                                    src={image}
                                    alt={`Current hero ${index + 1}`}
                                    className="h-28 w-full rounded-lg object-cover"
                                />
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-gray-400">
                            No hero images uploaded yet.
                        </p>
                    )}

                    <button
                        type="button"
                        onClick={saveHero}
                        disabled={saving}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-pink-600 px-5 py-3 font-bold text-white hover:bg-pink-700 disabled:opacity-60"
                    >
                        <Save size={18} />
                        {saving ? "Saving..." : "Save Hero Carousel"}
                    </button>

                </section>
            )}

            {/* ANNOUNCEMENT */}
            {activeSection === "announcement" && (
                <section className="space-y-5 rounded-xl border border-pink-100 p-5">

                    <h3 className="text-lg font-bold text-gray-800">
                        Announcement Bar
                    </h3>

                    <label className="flex items-center gap-3 text-sm font-medium text-gray-700">
                        <input
                            type="checkbox"
                            checked={banner.announcementEnabled}
                            onChange={(e) =>
                                handleChange(
                                    "announcementEnabled",
                                    e.target.checked
                                )
                            }
                            className="h-4 w-4 accent-pink-600"
                        />
                        Enable announcement bar
                    </label>

                    <textarea
                        value={banner.announcementText}
                        onChange={(e) =>
                            handleChange("announcementText", e.target.value)
                        }
                        placeholder="Enter announcement text..."
                        rows={3}
                        className="w-full rounded-lg border border-pink-200 p-3 outline-none focus:border-pink-500"
                    />

                    <div className="rounded-lg bg-pink-600 p-3 text-center font-bold text-white">
                        {banner.announcementText || "Announcement preview"}
                    </div>

                    <button
                        type="button"
                        onClick={saveAnnouncement}
                        disabled={saving}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-pink-600 px-5 py-3 font-bold text-white hover:bg-pink-700 disabled:opacity-60"
                    >
                        <Save size={18} />
                        {saving ? "Saving..." : "Save Announcement"}
                    </button>

                </section>
            )}

            {/* OFFER BAR */}
            {activeSection === "offer" && (
                <section className="space-y-5 rounded-xl border border-pink-100 p-5">

                    <h3 className="text-lg font-bold text-gray-800">
                        Offer Bar
                    </h3>

                    <label className="flex items-center gap-3 text-sm font-medium text-gray-700">
                        <input
                            type="checkbox"
                            checked={banner.offerEnabled}
                            onChange={(e) =>
                                handleChange("offerEnabled", e.target.checked)
                            }
                            className="h-4 w-4 accent-pink-600"
                        />
                        Enable offer bar
                    </label>

                    <textarea
                        value={banner.offerText}
                        onChange={(e) =>
                            handleChange("offerText", e.target.value)
                        }
                        placeholder="Enter offer text..."
                        rows={3}
                        className="w-full rounded-lg border border-pink-200 p-3 outline-none focus:border-pink-500"
                    />

                    <div className="rounded-lg bg-pink-600 p-3 text-center font-bold text-white">
                        {banner.offerText || "Offer preview"}
                    </div>

                    <button
                        type="button"
                        onClick={saveOffer}
                        disabled={saving}
                        className="flex w-full items-center justify-center gap-2 rounded-lg bg-pink-600 px-5 py-3 font-bold text-white hover:bg-pink-700 disabled:opacity-60"
                    >
                        <Save size={18} />
                        {saving ? "Saving..." : "Save Offer Bar"}
                    </button>

                </section>
            )}

            {/* MESSAGE */}
            {message && (
                <p className="rounded-lg bg-pink-50 p-3 text-sm font-medium text-pink-600">
                    {message}
                </p>
            )}

        </div>
    );
}

export default ManageBanner;
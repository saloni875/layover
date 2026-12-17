import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import api from "../api";

function AnnouncementBar() {
    const [announcement, setAnnouncement] = useState("");
    const [enabled, setEnabled] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnnouncement = async () => {
            try {
                const response = await api.get("/banners");

                setAnnouncement(response.data.announcementText || "");
                setEnabled(response.data.announcementEnabled);
            } catch (error) {
                console.error("Failed to load announcement:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchAnnouncement();
    }, []);

    if (loading || !enabled || !announcement.trim()) {
        return null;
    }

    return (
        <div className="mt-[76px] w-full ">
            <div className="mx-auto flex w-full mt-22 items-center justify-center gap-2 border-b border-[#1D4ED8] bg-[#2563EB] px-4 py-3 text-center text-sm font-medium tracking-wide text-white shadow-sm sm:text-base lg:w-[85%] lg:rounded-b-lg">
                <Heart
                    size={17}
                    strokeWidth={2}
                    className="shrink-0 fill-white text-white"
                />

                <span>{announcement}</span>

                <Heart
                    size={17}
                    strokeWidth={2}
                    className="shrink-0 fill-white text-white"
                />
            </div>
        </div>
    );
}

export default AnnouncementBar;
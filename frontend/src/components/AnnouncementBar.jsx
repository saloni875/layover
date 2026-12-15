import { useEffect, useState } from "react";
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
        <>
            <div className=" block lg:hidden w-full mx-auto bg-gradient-to-r from-pink-300 via-pink-50 to-pink-300 px-4 py-3 text-center font-bold text-gray-800 mt-20 ">
                {announcement}
            </div>

            <div className=" hidden lg:block w-[80%] mx-auto bg-gradient-to-r from-pink-200 via-pink-50 to-pink-200 px-4 py-3 text-center font-bold font-serif text-gray-900 mt-20 ">
                {announcement}
        </div>
        </>
    );
}

export default AnnouncementBar;
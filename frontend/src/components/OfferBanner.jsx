import { useEffect, useState } from "react";
import api from "../api";

function OfferBanner() {
    const [offerText, setOfferText] = useState("");
    const [enabled, setEnabled] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOffer = async () => {
            try {
                const response = await api.get("/banners");

                setOfferText(response.data.offerText || "");
                setEnabled(response.data.offerEnabled);
            } catch (error) {
                console.error("Failed to load offer banner:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchOffer();
    }, []);

    if (loading || !enabled || !offerText.trim()) {
        return null;
    }

    return (
        <div className="mt-6 w-full overflow-hidden bg-[#2563EB] py-3 text-white">
            <div className="flex w-max animate-marquee">
                {Array.from({ length: 10 }).map((_, index) => (
                    <span
                        key={index}
                        className="mx-8 whitespace-nowrap font-medium tracking-wide"
                    >
                         {offerText} 
                    </span>
                ))}
            </div>
        </div>
    );
}

export default OfferBanner;
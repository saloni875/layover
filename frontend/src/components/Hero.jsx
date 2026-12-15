import { useState, useEffect } from "react";
import api from "../api";

function Hero() {
    const defaultImages = [
        "https://images.unsplash.com/photo-1707222611241-f82551eba008?auto=format&fit=crop&w=1920&h=700&q=80",
        "https://images.unsplash.com/photo-1749027886921-606b713795a1?auto=format&fit=crop&w=1920&h=700&q=80",
        "https://images.unsplash.com/photo-1668365179846-3333fe14f552?auto=format&fit=crop&w=1920&h=700&q=80",
        "https://images.unsplash.com/photo-1720159840331-572c324d87e5?auto=format&fit=crop&w=1920&h=700&q=80",
        "https://images.unsplash.com/photo-1769116416517-594639a769a7?auto=format&fit=crop&w=1920&h=700&q=80",
    ];

    const [images, setImages] = useState(defaultImages);
    const [enabled, setEnabled] = useState(true);
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const fetchBanner = async () => {
            try {
                const response = await api.get("/banners");
                const data = response.data;

                setEnabled(data.heroEnabled);

                if (data.heroImages?.length >= 2) {
                    setImages(data.heroImages);
                }
            } catch (error) {
                console.error("Failed to load hero carousel:", error);
            }
        };

        fetchBanner();
    }, []);

    useEffect(() => {
        if (!enabled || images.length === 0) return;

        const timer = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % images.length);
        }, 6000);

        return () => clearInterval(timer);
    }, [images, enabled]);

    useEffect(() => {
        setCurrentImage(0);
    }, [images]);

    if (!enabled) return null;

    return (
        <div className="hero-img mt-2 overflow-hidden">
            <div
                className="flex transition-transform duration-1000 ease-in-out"
                style={{
                    transform: `translateX(-${currentImage * 100}%)`,
                }}
            >
                {images.map((image, index) => (
                    <img
                        src={image}
                        key={index}
                        alt={`ShopWithSamy hero ${index + 1}`}
                        className="w-full shrink-0 object-cover"
                    />
                ))}
            </div>
        </div>
    );
}

export default Hero;
import { useState, useEffect } from "react";
import api from "../api";

function Hero() {
    const defaultImages = [
        "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1920&h=750&q=85",
        "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1920&h=750&q=85",
        "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1920&h=750&q=85",
        "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1920&h=750&q=85",
        "https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=1920&h=750&q=85",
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
        <section className="relative mt-2 w-full overflow-hidden">
            <div
                className="flex transition-transform duration-1000 ease-in-out"
                style={{
                    transform: `translateX(-${currentImage * 100}%)`,
                }}
            >
                {images.map((image, index) => (
                    <div
                        key={index}
                        className="relative h-[360px] w-full shrink-0 sm:h-[440px] md:h-[520px] lg:h-[600px]"
                    >
                        <img
                            src={image}
                            alt={`ʟᴀʏᴏ(ꪜ)ᴇʀ⁷ collection ${index + 1}`}
                            className="h-full w-full object-cover object-center"
                        />

                        <div className="absolute inset-0 bg-gradient-to-r from-[#111827]/75 via-[#111827]/35 to-transparent" />
                    </div>
                ))}
            </div>

            {/* Hero Text */}
            <div className="absolute inset-0 flex items-center">
                <div className="w-full px-7 sm:px-12 md:px-20 lg:px-28">
                    <div className="max-w-xl text-white">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#BFDBFE] sm:text-base">
                            Style Your Everyday
                        </p>

                        <h1 className="text-4xl font-bold leading-tight sm:text-5xl md:text-6xl">
                            Find Your
                            <br />
                            Everyday Favourites.
                        </h1>

                        <p className="mt-4 max-w-md text-sm leading-7 text-white/90 sm:text-base">
                            Discover something you love. Explore our collection
                            and find the little details that make it yours.
                        </p>

                        <a
                            href="/"
                            className="mt-7 inline-block rounded-full bg-[#2563EB] px-8 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#1D4ED8]"
                        >
                            Explore Collection
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
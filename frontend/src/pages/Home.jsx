import AboutShop from "../components/AboutShop";
import Category from "../components/Category";
import Hero from "../components/Hero";
import LitteleThings from "../components/LittleThings";
import OfferBanner from "../components/OfferBanner";
import Review from "../components/Review";
import AnnouncementBar from "../components/AnnouncementBar";
import FeaturedProducts from "../components/FeaturedProducts";

function Home({ wishlistItems = [], toggleWishlist }) {
    return (
        <>
            <AnnouncementBar />

            <main className="home-container mt-2 flex flex-col items-center justify-center bg-white">

                {/* Brand Introduction */}
                <section className="w-full px-5 pb-7 pt-8 text-center mt-10">
                    <p className="mb-3 font-['Playfair_Display'] text-2xl font-medium text-[#2563EB] md:text-3xl">
                        Style Your Everyday
                    </p>

                    <h1 className="font-['Playfair_Display'] text-4xl font-bold text-[#111827]  md:text-5xl">
                        Welcome to ʟᴀʏᴏ(ꪜ)ᴇʀ⁷
                    </h1>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#4B5563] md:text-base">
                        Discover something you love. Explore beautiful finds
                        and everyday favourites chosen just for you.
                    </p>

                    <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#2563EB]" />
                </section>

                {/* Main Banner */}
                <Hero />

                {/* Current Offers */}
                <OfferBanner />

                {/* Shop Categories */}
                <Category />

                {/* Featured Products */}
                <FeaturedProducts
                    wishlistItems={wishlistItems}
                    toggleWishlist={toggleWishlist}
                />

                {/* Little Details */}
                <LitteleThings />

                {/* About */}
                <AboutShop />

                {/* Customer Reviews */}
                <Review />

                {/* Instagram Section */}
                <section className="relative my-12 w-[92%] max-w-3xl overflow-hidden rounded-3xl border border-[#BFDBFE] bg-gradient-to-br from-[#DBEAFE] via-white to-[#EFF6FF] px-6 py-12 text-center shadow-md md:px-12">

                    <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#93C5FD]/30" />
                    <div className="absolute -bottom-14 -left-10 h-40 w-40 rounded-full bg-[#60A5FA]/20" />

                    <div className="relative z-10">
                        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                            Let's stay connected
                        </p>

                        <h2 className="font-['Playfair_Display']  text-3xl font-bold text-[#111827] md:text-4xl">
                            A Little More in Your Feed
                        </h2>

                        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#4B5563] md:text-base">
                            Follow us for new arrivals, special updates
                            and a little everyday inspiration.
                        </p>

                        <a
                            href="https://www.instagram.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-7 inline-block rounded-full bg-[#2563EB] px-8 py-3 text-sm font-semibold tracking-wide text-white shadow-md transition-colors hover:bg-[#1D4ED8]"
                        >
                            Follow Along
                        </a>
                    </div>
                </section>

            </main>
        </>
    );
}

export default Home;
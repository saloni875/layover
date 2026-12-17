import { Link } from "react-router-dom";

function About() {
    return (
        <main className="mx-auto mt-16 w-[94%] max-w-6xl px-3 py-6 sm:w-[90%] sm:px-4 lg:w-[85%] lg:px-8">

            <div className="mx-auto w-full max-w-4xl">
                <p className="mb-3 text-center text-sm font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                    About Us
                </p>

                <h1 className="mb-5 text-center text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
                    Our Story
                </h1>

                <p className="text-center text-base leading-8 text-[#4B5563] sm:text-lg">
                    ʟᴀʏᴏ(ꪜ)ᴇʀ⁷ is a place to discover collections that
                    reflect your style and interests. We bring together
                    different finds in one place, making it easier to
                    explore, discover and shop for things you love.
                </p>
            </div>

            <div className="mx-auto mt-12 w-full max-w-3xl text-center">
                <h2 className="text-2xl font-bold text-[#111827] sm:text-3xl">
                    Curated Collections
                </h2>

                <p className="mt-4 text-base leading-8 text-[#6B7280]">
                    Explore a variety of collections, thoughtfully
                    presented to help you find products that match
                    your personal style.
                </p>
            </div>

            <div className="mx-auto mt-10 w-full max-w-3xl text-center">
                <h2 className="text-2xl font-bold text-[#111827] sm:text-3xl">
                    A Simple Shopping Experience
                </h2>

                <p className="mt-4 text-base leading-8 text-[#6B7280]">
                    From discovering products to placing your order,
                    enjoy a straightforward and convenient shopping
                    experience.
                </p>
            </div>

            <div className="mx-auto mt-14 w-full max-w-3xl text-center">
                <h2 className="text-2xl font-bold text-[#111827] sm:text-3xl">
                    Thank You for Being Here
                </h2>

                <p className="mt-4 text-base leading-8 text-[#6B7280]">
                    Take your time, explore our collections and find
                    something that feels right for you.
                </p>

                <Link
                    to="/category"
                    className="mt-7 inline-flex items-center justify-center rounded-lg bg-[#2563EB] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                    Shop Now
                </Link>
            </div>

        </main>
    );
}

export default About;
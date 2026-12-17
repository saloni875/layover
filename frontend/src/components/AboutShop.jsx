import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

function AboutShop() {
    return (
        <section className="w-full bg-white px-5 py-16 sm:py-20">
            <div className="mx-auto max-w-4xl text-center">

                <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#2563EB]">
                    Get to Know Us
                </p>

                <h2 className="font-['Playfair_Display']  text-3xl font-semibold leading-tight tracking-tight text-[#111827] sm:text-4xl md:text-5xl">
                    Every Detail Has
                    <span className="block mt-2 text-[#2563EB]">
                        A Story to Tell.
                    </span>
                </h2>

                <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-[#6B7280] sm:text-base">
                    We believe the right finds can make everyday moments
                    more special. Explore our world of thoughtfully selected
                    collections, where personal style meets
                    <span className="font-semibold text-[#2563EB]">
                        {" "}individual expression.
                    </span>
                </p>

                <Link
                    to="/about"
                    className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#2563EB] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#1D4ED8] hover:shadow-md"
                >
                    Discover Our Story

                    <ArrowRight
                        size={17}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                </Link>

            </div>
        </section>
    );
}

export default AboutShop;
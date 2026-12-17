import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

function Footer() {
    const faqs = [
        {
            question: "How do I place an order?",
            answer: "Browse the collections, select your favourite product, add it to your cart and complete checkout.",
        },
        {
            question: "How can I track my order?",
            answer: "You can check your order status through your account after placing an order.",
        },
        {
            question: "What payment methods are available?",
            answer: "The available payment options are displayed during checkout.",
        },
        {
            question: "How can I contact customer support?",
            answer: "Visit our Contact Us page to find the available support options.",
        },
    ];

    const informationLinks = [
        { label: "Privacy Policy", to: "/privacy-policy" },
        { label: "Terms & Conditions", to: "/terms-and-conditions" },
        { label: "Return & Shipping Policy", to: "/return-shipping-policy" },
    ];

    const exploreLinks = [
        { label: "Home", to: "/" },
        { label: "All Products", to: "/category" },
        { label: "About Us", to: "/about" },
        { label: "Contact Us", to: "/contact" },
    ];

    return (
        <footer className="mt-auto bg-[#EFF6FF] text-[#111827]">

            <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16 border-b border-[#BFDBFE]">

                {/* FAQ */}
                <div className="mt-14 border-t border-[#BFDBFE] pt-10">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB]">
                        Help Centre
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-[#111827] sm:text-3xl">
                        Frequently Asked Questions
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-[#374151]">
                        Quick answers to some common questions.
                    </p>

                    <div className="mt-7 grid grid-cols-1 gap-x-12 gap-y-7 sm:grid-cols-2">
                        {faqs.map((faq) => (
                            <div key={faq.question}>
                                <h4 className="text-sm font-bold leading-6 text-[#111827]">
                                    {faq.question}
                                </h4>

                                <p className="mt-2 text-sm leading-7 text-[#374151]">
                                    {faq.answer}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">

                {/* Main Footer */}
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-12">

                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <Link
                            to="/"
                            className="text-2xl font-extrabold tracking-tight text-[#111827]"
                        >
                            ʟᴀʏᴏ(ꪜ)ᴇʀ⁷<span className="text-[#2563EB]">.</span>
                        </Link>

                        <p className="mt-5 max-w-sm text-sm leading-7 text-[#374151]">
                            Discover collections, explore new finds and
                            enjoy a simple shopping experience. Find
                            something that matches your style.
                        </p>

                        <Link
                            to="/category"
                            className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                        >
                            Explore Collections
                            <ArrowUpRight size={17} />
                        </Link>
                    </div>

                    {/* Explore */}
                    <div>
                        <h3 className="mb-5 text-base font-bold text-[#111827]">
                            Explore
                        </h3>

                        <div className="space-y-4">
                            {exploreLinks.map((link) => (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    className="block w-fit text-sm font-medium text-[#374151] hover:text-[#2563EB]"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Information */}
                    <div>
                        <h3 className="mb-5 text-base font-bold text-[#111827]">
                            Information
                        </h3>

                        <div className="space-y-4">
                            {informationLinks.map((link) => (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    className="block w-fit text-sm font-medium text-[#374151] hover:text-[#2563EB]"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Get in Touch */}
                    <div>
                        <h3 className="mb-5 text-base font-bold text-[#111827]">
                            Get in Touch
                        </h3>

                        <p className="max-w-sm text-sm leading-7 text-[#374151]">
                            Have a question or need assistance?
                            We're here to help.
                        </p>

                        <Link
                            to="/contact"
                            className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#2563EB] hover:text-[#1D4ED8]"
                        >
                            Contact Us
                            <ArrowUpRight size={16} />
                        </Link>
                    </div>

                </div>



            </div>

            {/* Copyright */}
            <div className="border-t border-[#BFDBFE] bg-[#E2EEFF] mb-5">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-5 text-center sm:px-8 md:flex-row md:text-left">
                    <p className="text-sm font-medium text-[#111827]">
                        © {new Date().getFullYear()} ʟᴀʏᴏ(ꪜ)ᴇʀ⁷. All rights reserved.
                    </p>

                    <p className="text-sm font-medium text-[#374151]">
                        Style Your Everyday.
                    </p>
                </div>
            </div>

        </footer>
    );
}

export default Footer;
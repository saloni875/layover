import { useState } from "react";
import { Mail, MessageCircle, Clock } from "lucide-react";

function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("Contact form submitted:", formData);

        alert("Thank you for contacting us!");

        setFormData({
            name: "",
            email: "",
            subject: "",
            message: ""
        });
    };

    return (
        <div className="min-h-screen w-full bg-white">

            {/* Hero */}
            <section className="mt-16 bg-[#EFF6FF] px-5 py-16 text-center sm:py-20">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[3px] text-blue-600 sm:text-sm">
                    We're Here to Help
                </p>

                <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                    Contact Us
                </h1>

                <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
                    Have a question about your order or need assistance?
                    Send us a message and we'll be happy to help.
                </p>
            </section>

            {/* Contact Content */}
            <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">

                <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

                    {/* Contact Information */}
                    <div className="pt-2">
                        <p className="text-sm font-semibold uppercase tracking-[2px] text-blue-600">
                            Get in Touch
                        </p>

                        <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                            Let's Start a Conversation.
                        </h2>

                        <p className="mt-5 max-w-md text-sm leading-7 text-gray-500 sm:text-base">
                            Whether you have a question, need help with
                            an order, or want to share feedback, we're
                            always open to hearing from you.
                        </p>

                        <div className="mt-10 space-y-8">

                            <div className="flex items-start gap-5">
                                <div className="flex h-12 w-12 flex-none items-center justify-center bg-blue-50 text-blue-600">
                                    <Mail size={21} />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        Email Support
                                    </h3>
                                    <p className="mt-2 text-sm text-gray-500">
                                        support@example.com
                                    </p>
                                    <p className="mt-1 text-xs text-gray-400">
                                        Send us your questions anytime.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-5">
                                <div className="flex h-12 w-12 flex-none items-center justify-center bg-blue-50 text-blue-600">
                                    <MessageCircle size={21} />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        Customer Support
                                    </h3>
                                    <p className="mt-2 text-sm text-gray-500">
                                        We're here to assist you.
                                    </p>
                                    <p className="mt-1 text-xs text-gray-400">
                                        Share your concerns through the form.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-5">
                                <div className="flex h-12 w-12 flex-none items-center justify-center bg-blue-50 text-blue-600">
                                    <Clock size={21} />
                                </div>

                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        Support Hours
                                    </h3>
                                    <p className="mt-2 text-sm text-gray-500">
                                        Monday - Saturday
                                    </p>
                                    <p className="mt-1 text-xs text-gray-400">
                                        We'll respond as soon as possible.
                                    </p>
                                </div>
                            </div>

                        </div>

                        <div className="mt-12 border-l-2 border-blue-500 bg-[#F8FAFF] px-5 py-4">
                            <p className="text-sm leading-6 text-gray-600">
                                Your feedback helps us improve. Every
                                message matters to us.
                            </p>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="border border-blue-100 bg-white p-6 shadow-sm sm:p-9 lg:p-10">

                        <div className="mb-8 border-b border-gray-100 pb-6">
                            <h2 className="text-2xl font-bold text-gray-900">
                                Send a Message
                            </h2>

                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                Complete the form below with your details
                                and message.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Your Name
                                </label>

                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Enter your name"
                                    required
                                    className="w-full border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="Enter your email"
                                    required
                                    className="w-full border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Subject
                                </label>

                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="What is this about?"
                                    required
                                    className="w-full border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-gray-700">
                                    Your Message
                                </label>

                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Write your message here..."
                                    rows={5}
                                    required
                                    className="w-full resize-none border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                />
                            </div>

                            <button
                                type="submit"
                                className="flex w-full items-center justify-center gap-2 bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                            >
                                Send Message
                                <span aria-hidden="true">→</span>
                            </button>

                        </form>
                    </div>

                </div>
            </section>

            {/* Bottom Section */}
            <section className="bg-[#EFF6FF] px-5 py-14 text-center sm:py-16">

                <p className="text-xs font-semibold uppercase tracking-[2px] text-blue-600">
                    Need Quick Answers?
                </p>

                <h2 className="mt-3 text-2xl font-bold text-gray-900 sm:text-3xl">
                    We've Got You Covered.
                </h2>

                <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-gray-600">
                    Find answers to common questions about orders,
                    shipping, payments, and more.
                </p>

                <a
                    href="/"
                    className="mt-6 inline-flex items-center gap-2 bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                    Explore Our Store
                    <span aria-hidden="true">→</span>
                </a>

            </section>

        </div>
    );
}

export default Contact;
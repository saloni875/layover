function ReturnShippingPolicy() {
    const sections = [
        {
            id: "processing",
            title: "Order Processing",
            content: (
                <p>
                    Orders are generally processed within 7–8 business days.
                    Processing time may vary depending on product availability
                    and order volume. Customers will be informed of significant
                    delays where possible.
                </p>
            ),
        },
        {
            id: "shipping",
            title: "Shipping and Delivery",
            content: (
                <>
                    <p>
                        Delivery timelines depend on the delivery location and
                        courier service. Delays may occur due to weather,
                        holidays, operational issues or other circumstances
                        beyond our control.
                    </p>
                    <p className="mt-3">
                        Customers should provide a complete and accurate
                        delivery address and contact number when placing
                        an order.
                    </p>
                </>
            ),
        },
        {
            id: "cancellation",
            title: "Cancellation Policy",
            content: (
                <>
                    <p>
                        Cancellation requests can generally be submitted within
                        24 hours of placing an order. Requests will be reviewed
                        based on the order's processing and dispatch status.
                    </p>
                    <p className="mt-3">
                        Once an order has been dispatched, cancellation may no
                        longer be possible. This does not affect any
                        cancellation or other rights available under applicable
                        law.
                    </p>
                </>
            ),
        },
        {
            id: "damaged-products",
            title: "Damaged, Defective or Incorrect Products",
            content: (
                <>
                    <p>
                        If a product arrives damaged, defective, incorrect or
                        incomplete, please contact us as soon as possible after
                        delivery.
                    </p>
                    <p className="mt-3">
                        Please share your order details and clear photographs
                        or an unboxing video, if available, to help us
                        investigate the issue. An unboxing video is recommended
                        but is not the only basis for reviewing a claim.
                    </p>
                </>
            ),
        },
        {
            id: "returns-refunds",
            title: "Return and Refund Process",
            content: (
                <>
                    <p>
                        Each return or refund request will be reviewed
                        individually. Depending on the circumstances and
                        applicable consumer rights, an eligible request may be
                        resolved through a replacement, refund or another
                        appropriate solution.
                    </p>
                    <p className="mt-3">
                        Approved refunds will generally be processed through
                        the original payment method or another mutually agreed
                        method. Processing time may depend on the payment
                        provider or bank.
                    </p>
                </>
            ),
        },
        {
            id: "non-returnable",
            title: "Non-Returnable Situations",
            content: (
                <p>
                    Change-of-mind returns may not be accepted for every
                    product. However, this does not exclude remedies for
                    defective, damaged, incorrect or misrepresented products,
                    or any rights available under applicable law.
                </p>
            ),
        },
        {
            id: "delivery-issues",
            title: "Delivery Issues",
            content: (
                <p>
                    If a package appears damaged at the time of delivery,
                    customers are encouraged to photograph the package and
                    contact us promptly. We will coordinate with the delivery
                    partner where necessary and review the matter fairly.
                </p>
            ),
        },
        {
            id: "support",
            title: "Contact for Support",
            content: (
                <p>
                    For cancellation, return, refund or shipping-related
                    questions, please contact us through the Contact Us page
                    on our website with your order details.
                </p>
            ),
        },
    ];

    return (
        <div className="min-h-screen bg-white">
            <div className="bg-gradient-to-b from-blue-50 to-white border-b border-blue-100">
                <div className="max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-20">
                    <p className="text-sm font-semibold tracking-widest uppercase text-blue-600 mb-4">
                        Customer Information
                    </p>

                    <h1 className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tight max-w-3xl">
                        Return, Refund & Shipping Policy
                    </h1>

                    <p className="mt-5 text-gray-500 text-sm">
                        Last updated: December 2026
                    </p>

                    <div className="mt-7 w-16 h-1 bg-blue-600 rounded-full" />
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-16">
                <div className="grid grid-cols-1 lg:grid-cols-[250px_1fr] gap-12 lg:gap-20">

                    {/* Table of Contents */}
                    <aside className="lg:sticky lg:top-24 lg:self-start">
                        <h2 className="text-sm font-bold uppercase tracking-wider text-gray-900 mb-5">
                            On This Page
                        </h2>

                        <nav className="border-l-2 border-blue-100 space-y-1">
                            {sections.map((section, index) => (
                                <a
                                    key={section.id}
                                    href={`#${section.id}`}
                                    className="block py-2 pl-4 text-sm text-gray-500 hover:text-blue-600 hover:border-l-2 hover:border-blue-600 -ml-0.5 transition-colors"
                                >
                                    {String(index + 1).padStart(2, "0")}. {section.title}
                                </a>
                            ))}
                        </nav>
                    </aside>

                    {/* Policy Content */}
                    <main>
                        <div className="mb-10 p-5 md:p-6 bg-blue-50 border border-blue-100 rounded-xl">
                            <p className="text-gray-700 leading-7">
                                Please review our return, refund and shipping
                                guidelines before placing an order. These
                                guidelines explain how orders are processed,
                                how delivery works and how we handle
                                cancellation or product-related concerns.
                            </p>
                        </div>

                        <div className="divide-y divide-gray-200">
                            {sections.map((section, index) => (
                                <section
                                    key={section.id}
                                    id={section.id}
                                    className="py-8 first:pt-0 scroll-mt-24"
                                >
                                    <div className="flex items-start gap-4">
                                        <span className="flex-shrink-0 w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-sm font-bold">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <div className="min-w-0 flex-1">
                                            <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-4">
                                                {section.title}
                                            </h2>

                                            <div className="text-gray-600 leading-7 text-[15px]">
                                                {section.content}
                                            </div>
                                        </div>
                                    </div>
                                </section>
                            ))}
                        </div>

                        <div className="mt-8 pt-8 border-t border-gray-200">
                            <p className="text-sm text-gray-500 leading-6">
                                Thank you for shopping with ʟᴀʏᴏ(ꪜ)ᴇʀ⁷.
                                We appreciate your understanding and cooperation.
                            </p>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}

export default ReturnShippingPolicy;
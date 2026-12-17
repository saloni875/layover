function TermsConditions() {
    const sections = [
        {
            id: "general",
            title: "General",
            content: (
                <p>
                    Welcome to ʟᴀʏᴏ(ꪜ)ᴇʀ⁷. By accessing or using our
                    website, you agree to these Terms & Conditions.
                    Please read them carefully before placing an order.
                </p>
            ),
        },
        {
            id: "products",
            title: "Products and Availability",
            content: (
                <p>
                    We aim to display accurate product descriptions,
                    photographs, colours and prices. However, slight
                    variations may occur due to lighting, screen settings
                    or the handmade nature of certain products. Product
                    availability may change without prior notice.
                </p>
            ),
        },
        {
            id: "pricing",
            title: "Pricing and Payments",
            content: (
                <p>
                    All prices are displayed in Indian Rupees (INR).
                    Applicable shipping charges will be displayed during
                    checkout. Orders are processed subject to successful
                    payment verification.
                </p>
            ),
        },
        {
            id: "orders",
            title: "Orders and Cancellations",
            content: (
                <p>
                    Customers may request cancellation within 24 hours
                    of placing an order. Cancellation depends on the
                    order's processing and dispatch status. Refunds for
                    eligible cancellations will be handled according to
                    our Return, Refund & Shipping Policy and applicable law.
                </p>
            ),
        },
        {
            id: "shipping",
            title: "Shipping and Delivery",
            content: (
                <p>
                    Delivery timelines are estimates and may vary depending
                    on the destination, courier service, weather conditions
                    and other circumstances beyond our control. Customers
                    should provide accurate delivery details when placing
                    orders.
                </p>
            ),
        },
        {
            id: "returns",
            title: "Returns and Refunds",
            content: (
                <p>
                    Requests involving damaged, defective, incorrect or
                    missing products will be reviewed according to our
                    Return, Refund & Shipping Policy. Applicable consumer
                    rights remain unaffected by these terms.
                </p>
            ),
        },
        {
            id: "responsibilities",
            title: "Customer Responsibilities",
            content: (
                <p>
                    Customers are responsible for providing accurate
                    account, contact and delivery information. Customers
                    should keep their account credentials confidential
                    and notify us if they suspect unauthorised account access.
                </p>
            ),
        },
        {
            id: "website-use",
            title: "Website Use",
            content: (
                <p>
                    Users must not misuse the website, attempt unauthorised
                    access, interfere with its operation or use it for
                    unlawful activities.
                </p>
            ),
        },
        {
            id: "intellectual-property",
            title: "Intellectual Property",
            content: (
                <p>
                    Website content, branding, photographs, designs and
                    other materials belong to ʟᴀʏᴏ(ꪜ)ᴇʀ⁷ or their
                    respective owners. They may not be copied or used
                    commercially without permission.
                </p>
            ),
        },
        {
            id: "changes",
            title: "Changes to These Terms",
            content: (
                <p>
                    We may update these Terms & Conditions when necessary.
                    The latest version will be published on this page.
                </p>
            ),
        },
        {
            id: "contact",
            title: "Contact Us",
            content: (
                <p>
                    For questions about these terms, please contact us
                    through the Contact Us page on our website.
                </p>
            ),
        },
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Page Header */}
            <div className="bg-gradient-to-b from-blue-50 to-white border-b border-blue-100">
                <div className="max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-20">
                    <p className="text-sm font-semibold tracking-widest uppercase text-blue-600 mb-4">
                        Legal Information
                    </p>

                    <h1 className="text-3xl md:text-5xl font-bold text-gray-900 tracking-tight max-w-3xl">
                        Terms & Conditions
                    </h1>

                    <p className="mt-5 text-sm text-gray-500">
                        Last updated: December 2026
                    </p>

                    <div className="mt-7 w-16 h-1 bg-blue-600 rounded-full" />
                </div>
            </div>

            {/* Main Content */}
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

                    {/* Terms Content */}
                    <main>
                        <div className="mb-10 p-5 md:p-6 bg-blue-50 border border-blue-100 rounded-xl">
                            <p className="text-gray-700 leading-7">
                                These Terms & Conditions explain the rules
                                and guidelines for using our website,
                                purchasing products and interacting with
                                our services. By using our website, you
                                acknowledge these terms.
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
                                Thank you for choosing ʟᴀʏᴏ(ꪜ)ᴇʀ⁷.
                                We appreciate your trust and support.
                            </p>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}

export default TermsConditions;
function PrivacyPolicy() {
    const sections = [
        {
            title: "Introduction",
            content: (
                <p>
                    ʟᴀʏᴏ(ꪜ)ᴇʀ⁷ respects your privacy and is committed
                    to protecting the personal information you share
                    while using our website. This policy explains what
                    information we collect, how we use it and how we
                    handle it.
                </p>
            ),
        },
        {
            title: "Information We Collect",
            content: (
                <>
                    <p>We may collect the following information:</p>
                    <ul className="mt-3 list-disc space-y-2 pl-6 marker:text-blue-500">
                        <li>Name, email address and phone number.</li>
                        <li>Billing and delivery address.</li>
                        <li>Order details and purchase history.</li>
                        <li>Payment confirmation and transaction details.</li>
                        <li>Payment screenshots submitted for verification.</li>
                        <li>Information shared when contacting customer support.</li>
                    </ul>
                </>
            ),
        },
        {
            title: "How We Use Your Information",
            content: (
                <p>
                    Your information is used to process orders,
                    arrange deliveries, verify payments, provide
                    customer support, manage your account and improve
                    our services.
                </p>
            ),
        },
        {
            title: "Information Sharing",
            content: (
                <p>
                    We do not sell your personal information.
                    Information may be shared with delivery partners,
                    payment service providers and other service
                    providers only when necessary to fulfil your order
                    or operate the website. Information may also be
                    disclosed where required by law.
                </p>
            ),
        },
        {
            title: "Data Protection and Access",
            content: (
                <p>
                    We take reasonable steps to protect customer
                    information. Access to customer and order
                    information is restricted to authorised people
                    who need it to manage store operations and
                    customer requests.
                </p>
            ),
        },
        {
            title: "Payment Information",
            content: (
                <p>
                    Payments and payment confirmations are handled
                    through the payment methods made available by
                    the store. For manual payment verification,
                    customers may be asked to submit a payment
                    screenshot. Such information is used only for
                    verification and related order records.
                </p>
            ),
        },
        {
            title: "Data Retention",
            content: (
                <>
                    <p>
                        Personal information is retained only for as long
                        as reasonably necessary for order fulfilment,
                        customer support, business records and legal
                        obligations. Information that is no longer
                        required will be deleted or securely disposed of
                        according to the store's data-retention practices.
                    </p>
                    <p className="mt-3">
                        Customer screenshots and conversations received
                        through WhatsApp are reviewed and deleted
                        periodically where they are no longer required.
                    </p>
                </>
            ),
        },
        {
            title: "Your Privacy Rights",
            content: (
                <p>
                    You may contact us to request access to, correction
                    of or deletion of your personal information, subject
                    to applicable legal and record-keeping requirements.
                </p>
            ),
        },
        {
            title: "Changes to This Policy",
            content: (
                <p>
                    We may update this Privacy Policy when our
                    practices or legal requirements change. Updated
                    versions will be published on this page.
                </p>
            ),
        },
        {
            title: "Contact Us",
            content: (
                <p>
                    For questions or requests relating to your
                    personal information, please contact us through
                    the Contact Us page on our website.
                </p>
            ),
        },
    ];

    return (
        <main className="min-h-screen bg-white px-4 pb-20 pt-28 sm:px-6">

            <div className="mx-auto max-w-5xl">

                {/* HEADER */}
                <header className="border-b border-blue-100 pb-10 sm:pb-12">

                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-blue-600">
                        Legal Information
                    </p>

                    <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                        Privacy Policy
                    </h1>

                    <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
                        Your privacy matters. Learn how we collect,
                        use and protect your personal information
                        when you use our website.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-gray-400">
                        <span>Last updated: December 2026</span>
                        <span>•</span>
                        <span>ʟᴀʏᴏ(ꪜ)ᴇʀ⁷</span>
                    </div>

                </header>

                {/* POLICY CONTENT */}
                <div className="grid grid-cols-1 gap-12 pt-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">

                    {/* CONTENT GUIDE */}
                    <aside className="hidden lg:block">
                        <div className="sticky top-28">
                            <p className="mb-5 text-xs font-bold uppercase tracking-widest text-gray-400">
                                On This Page
                            </p>

                            <nav className="space-y-3">
                                {sections.map((section, index) => (
                                    <a
                                        key={section.title}
                                        href={`#policy-${index + 1}`}
                                        className="block text-sm text-gray-500 transition hover:text-blue-600"
                                    >
                                        {String(index + 1).padStart(2, "0")}. {section.title}
                                    </a>
                                ))}
                            </nav>
                        </div>
                    </aside>

                    {/* POLICY SECTIONS */}
                    <div className="min-w-0 max-w-3xl">

                        <div className="mb-9 border-l-2 border-blue-600 bg-[#F3F6FB] px-5 py-4">
                            <p className="text-sm leading-7 text-gray-600">
                                Please read this policy carefully to
                                understand how your personal information
                                is handled when shopping with us.
                            </p>
                        </div>

                        <div className="divide-y divide-gray-100">

                            {sections.map((section, index) => (
                                <section
                                    key={section.title}
                                    id={`policy-${index + 1}`}
                                    className="scroll-mt-28 py-7 first:pt-0"
                                >
                                    <div className="flex items-start gap-4">

                                        <span className="mt-0.5 text-sm font-semibold tabular-nums text-blue-600">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>

                                        <div className="min-w-0 flex-1">
                                            <h2 className="mb-3 text-lg font-bold tracking-tight text-gray-900 sm:text-xl">
                                                {section.title}
                                            </h2>

                                            <div className="text-sm leading-7 text-gray-600 sm:text-[15px]">
                                                {section.content}
                                            </div>
                                        </div>

                                    </div>
                                </section>
                            ))}

                        </div>

                        {/* FOOTER NOTE */}
                        <div className="mt-8 border-t border-blue-100 pt-7">
                            <p className="text-sm leading-7 text-gray-500">
                                Thank you for trusting ʟᴀʏᴏ(ꪜ)ᴇʀ⁷.
                                We value your privacy and appreciate
                                your confidence in our store.
                            </p>
                        </div>

                    </div>
                </div>

            </div>
        </main>
    );
}

export default PrivacyPolicy;
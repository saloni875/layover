function LittleThings() {
    const features = [
        {
            number: "01",
            title: "Thoughtfully Selected",
            text: "Discover products selected with attention to detail, quality and everyday style.",
        },
        {
            number: "02",
            title: "Something for Everyone",
            text: "Explore different collections and find little things that match your personality.",
        },
        {
            number: "03",
            title: "Easy Shopping",
            text: "A simple and convenient shopping experience from browsing to checkout.",
        },
        {
            number: "04",
            title: "Made to Delight",
            text: "Every order is an opportunity to bring something special to your day.",
        },
    ];

    return (
        <section className="my-12 w-[92%] max-w-7xl rounded-3xl bg-[#EFF6FF] px-6 py-12 sm:px-10 md:py-16">

            <div className="mx-auto mb-10 max-w-2xl text-center">
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#2563EB]">
                    The Difference
                </p>

                <h2 className="font-['Playfair_Display']  text-3xl font-bold text-[#111827] sm:text-4xl">
                    More Than Just Shopping
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#6B7280] sm:text-base">
                    We believe a great shopping experience is about
                    thoughtful choices, convenience and little details
                    that make a difference.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
                {features.map((feature, index) => (
                    <div
                        key={feature.number}
                        className={`px-3 ${
                            index !== 0
                                ? "lg:border-l lg:border-[#BFDBFE]"
                                : ""
                        }`}
                    >
                        <span className="text-sm font-bold tracking-widest text-[#2563EB]">
                            {feature.number}
                        </span>

                        <h3 className="mt-4 text-xl font-bold text-[#111827]">
                            {feature.title}
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-[#6B7280]">
                            {feature.text}
                        </p>

                        <div className="mt-5 h-1 w-10 rounded-full bg-[#2563EB]" />
                    </div>
                ))}
            </div>

        </section>
    );
}

export default LittleThings;
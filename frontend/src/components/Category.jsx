import CategoryItem from "./CategoryItem";

function Category() {
    const categories = [
        {
            href: "jewelry",
            name: "Jewellery",
            imageUrl: "https://www.romanosjewellers.com.au/cdn/shop/collections/gold-jewellery-4899175.jpg?v=1778839374",
        },
        {
            href: "hair-accessories",
            name: "Hair Accessories",
            imageUrl: "https://millo.com/cdn/shop/collections/Screenshot_2024-08-07_at_11.18.29_AM.png?v=1723043937",
        },
        {
            href: "crochet",
            name: "Crochet",
            imageUrl: "https://files.azoo.co/generate/1345/2500x1800%3Ajpg/67fe100a815e6/gehaekeltes-kuscheltier-bluemchen-bluemi-3.webp",
        },
        {
            href: "keychains",
            name: "Keychains",
            imageUrl: "https://i.etsystatic.com/64689730/r/il/82328f/7733593274/il_1140xN.7733593274_odbs.jpg",
        },
        {
            href: "photocards",
            name: "Photocards",
            imageUrl: "https://lilakshop.com/cdn/shop/files/IMG_4571.jpg?v=1692695722",
        },
        {
            href: "others",
            name: "Others",
            imageUrl: "https://paperwrld.com/cdn/shop/articles/ChatGPT_Image_13_mag_2025_13_06_53.png?v=1747134452&width=1500",
        },
    ];

    return (
        <section className="w-full bg-white px-3 py-10 sm:px-6">
            {/* Section Heading */}
            <div className="mb-7 text-center">
                <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
                    Find Your Favourites
                </p>

                <h2 className="text-3xl font-['Playfair_Display']  font-bold text-[#111827] sm:text-4xl">
                    Shop By Category
                </h2>

                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#6B7280]">
                    Explore our collections and find something special.
                </p>

                <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-[#2563EB]" />
            </div>

            {/* Category Grid */}
            <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:gap-6">
                {categories.map((category) => (
                    <CategoryItem
                        category={category}
                        key={category.href}
                    />
                ))}
            </div>
        </section>
    );
}

export default Category;
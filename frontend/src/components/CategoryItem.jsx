import { Link } from "react-router-dom";

function CategoryItem({ category }) {
    return (
        <Link
            to={`/category/${category.href}`}
            className="group block w-full"
        >
            <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#93C5FD] hover:shadow-md">

                <div className="aspect-square w-full overflow-hidden rounded-xl bg-[#EFF6FF]">
                    <img
                        src={category.imageUrl}
                        alt={category.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                </div>

                <div className="flex items-center justify-center gap-2 px-2 py-4">
                    <span className="text-base font-semibold text-[#111827] transition-colors duration-300 group-hover:text-[#2563EB] sm:text-lg">
                        {category.name}
                    </span>

                    <span className="text-[#2563EB] transition-transform duration-300 group-hover:translate-x-1">
                        →
                    </span>
                </div>

            </div>
        </Link>
    );
}

export default CategoryItem;
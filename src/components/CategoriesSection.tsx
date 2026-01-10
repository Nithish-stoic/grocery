"use client";

import Image from "next/image";

const categories = [
    { id: 1, name: "Onion", image: "/cat-onion.png" },
    { id: 2, name: "Vegetable", image: "/cat-veg.png" },
    { id: 3, name: "Apple", image: "/cat-apple.png" },
    { id: 4, name: "Orange", image: "/cat-orange.png" },
    { id: 5, name: "Potato", image: "/cat-potato.png" },
    { id: 6, name: "Carrot", image: "/cat-carrot.png" },
];

export default function CategoriesSection() {
    return (
        <section className="relative w-full overflow-hidden mb-10">
            {/* Top Green Bar */}
            <div className="bg-[#4b6b21] h-[200px] w-full flex items-center justify-center">
                <h2 className="text-white text-3xl md:text-5xl font-serif italic font-bold text-center px-4">
                    Our Popular Categories
                </h2>
            </div>

            {/* Categories Grid Container - Shifted Up */}
            <div className="max-w-[1440px] mx-auto px-4 md:px-10 -mt-20">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
                    {categories.map((cat) => (
                        <div
                            key={cat.id}
                            className="bg-white rounded-2xl shadow-lg p-4 flex flex-col items-center justify-between border border-gray-100 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer group h-[180px] md:h-[220px]"
                        >
                            {/* Category Image */}
                            <div className="relative w-full h-[70%] flex items-center justify-center overflow-hidden">
                                <Image
                                    src={cat.image}
                                    alt={cat.name}
                                    width={150}
                                    height={150}
                                    className="object-contain group-hover:scale-110 transition-transform duration-500"
                                />
                            </div>

                            {/* Label */}
                            <span className="text-[#2d2e2e] font-extrabold text-base md:text-xl text-center pb-2">
                                {cat.name}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

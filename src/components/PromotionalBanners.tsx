"use client";

import Image from "next/image";

const banners = [
    {
        id: 1,
        title: "Everyday Fresh & Clean with Our Products",
        image: "/promo-onion.png",
        bgColor: "bg-[#f5ead9]",
        btnColor: "bg-[#4b6b21]",
    },
    {
        id: 2,
        title: "Make your Breakfast Healthy and Easy",
        image: "/promo-juice.png",
        bgColor: "bg-[#f5e4e4]",
        btnColor: "bg-[#45b67d]",
    },
    {
        id: 3,
        title: "The best Organic Products Online",
        image: "/cat-veg.png",
        bgColor: "bg-[#e5ecf5]",
        btnColor: "bg-[#45b67d]",
    },
];

export default function PromotionalBanners() {
    return (
        <section className="py-10">
            <div className="max-w-[1440px] mx-auto px-4 md:px-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {banners.map((banner) => (
                        <div
                            key={banner.id}
                            className={`${banner.bgColor} rounded-3xl p-6 sm:p-8 flex items-center justify-between min-h-[220px] sm:min-h-[250px] relative overflow-hidden group hover:shadow-xl transition-shadow duration-300`}
                        >
                            <div className="flex-1 z-10 w-3/5">
                                <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#2d2e2e] leading-tight mb-4 sm:mb-6 max-w-[180px] sm:max-w-[200px]">
                                    {banner.title}
                                </h3>
                                <button
                                    className={`${banner.btnColor} text-white px-5 sm:px-6 py-2 sm:py-2.5 rounded-lg font-bold text-xs sm:text-sm hover:opacity-90 transition-opacity whitespace-nowrap`}
                                >
                                    Shop Now →
                                </button>
                            </div>
                            <div className="flex-1 relative h-32 sm:h-40 w-2/5 group-hover:scale-105 transition-transform duration-500 flex items-center justify-end">
                                <Image
                                    src={banner.image}
                                    alt={banner.title}
                                    width={200}
                                    height={200}
                                    className="object-contain max-h-full"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

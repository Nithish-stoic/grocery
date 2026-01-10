"use client";

import Image from "next/image";
import { Star, ShoppingCart, ChevronRight } from "lucide-react";

const deals = [
    {
        id: 1,
        name: "Seeds of Change Organic Quinoa, Brown, & Red Rice",
        image: "/deal-1.png",
        rating: 4.0,
        vendor: "Nest Food",
        price: 32.85,
        oldPrice: 33.8,
    },
    {
        id: 2,
        name: "Perdue Simply Smart Organics Gluten Free",
        image: "/deal-2.png",
        rating: 4.0,
        vendor: "Nest Food",
        price: 32.85,
        oldPrice: 33.8,
    },
    {
        id: 3,
        name: "Signature Wood-Fired Mushroom and Caramelized",
        image: "/deal-3.png",
        rating: 4.0,
        vendor: "Nest Food",
        price: 32.85,
        oldPrice: 33.8,
    },
    {
        id: 4,
        name: "Simply Lemonade with Raspberry Juice",
        image: "/deal-4.png",
        rating: 4.0,
        vendor: "Nest Food",
        price: 32.85,
        oldPrice: 33.8,
    },
];

export default function DealsSection() {
    return (
        <section className="py-16 bg-white">
            <div className="max-w-[1440px] mx-auto px-4 md:px-10">

                {/* Header */}
                <div className="flex items-center justify-between mb-10">
                    <h2 className="text-3xl md:text-4xl font-bold text-[#253D4E]">
                        Deals Of The Day
                    </h2>
                    <button className="flex items-center text-[#7E7E7E] hover:text-[#3BB77E] font-medium transition-colors group">
                        All Deals <ChevronRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>

                {/* Deals Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-24">
                    {deals.map((deal) => (
                        <div key={deal.id} className="relative group">

                            {/* Image Container */}
                            <div className="relative h-[400px] w-full rounded-2xl overflow-hidden shadow-sm transition-shadow hover:shadow-md">
                                <Image
                                    src={deal.image}
                                    alt={deal.name}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                            </div>

                            {/* Overlapping Content Card */}
                            <div className="absolute -bottom-16 left-4 right-4 bg-white rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-5 border border-gray-100 z-10 transition-transform group-hover:-translate-y-2 duration-300">
                                <h3 className="text-[17px] font-bold text-[#253D4E] leading-snug mb-2 line-clamp-2 h-[48px]">
                                    {deal.name}
                                </h3>

                                {/* Rating */}
                                <div className="flex items-center gap-1.5 mb-2">
                                    <div className="flex">
                                        {[...Array(4)].map((_, i) => (
                                            <Star key={i} className="w-3.5 h-3.5 fill-orange-400 text-orange-400" />
                                        ))}
                                        <Star className="w-3.5 h-3.5 text-gray-300" />
                                    </div>
                                    <span className="text-xs text-gray-400">({deal.rating})</span>
                                </div>

                                {/* Vendor */}
                                <p className="text-xs text-gray-400 mb-4">
                                    By <span className="text-[#3BB77E] font-medium">{deal.vendor}</span>
                                </p>

                                {/* Price & Action */}
                                <div className="flex items-center justify-between">
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-lg font-bold text-[#3BB77E]">
                                            ${deal.price}
                                        </span>
                                        <span className="text-sm text-gray-400 line-through">
                                            ${deal.oldPrice}
                                        </span>
                                    </div>

                                    <button className="flex items-center gap-1.5 bg-[#DEF9EC] text-[#3BB77E] px-4 py-2 rounded-md font-bold text-sm hover:bg-[#3BB77E] hover:text-white transition-all active:scale-95">
                                        <ShoppingCart className="w-4 h-4" />
                                        Add
                                    </button>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

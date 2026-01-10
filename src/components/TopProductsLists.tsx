"use client";

import Image from "next/image";
import { Star } from "lucide-react";

const sections = [
    {
        title: "Top Selling",
        items: [
            { id: 1, name: "Nestle Original Coffee-Mate Coffee Creamer", image: "/cat-carrot.png", rating: 4.0, price: 32.85, oldPrice: 33.8 },
            { id: 2, name: "Nestle Original Coffee-Mate Coffee Creamer", image: "/cat-veg.png", rating: 4.0, price: 32.85, oldPrice: 33.8 },
            { id: 3, name: "Nestle Original Coffee-Mate Coffee Creamer", image: "/promo-juice.png", rating: 4.0, price: 32.85, oldPrice: 33.8 },
        ]
    },
    {
        title: "Trending Products",
        items: [
            { id: 4, name: "Nestle Original Coffee-Mate Coffee Creamer", image: "/banana.png", rating: 4.0, price: 32.85, oldPrice: 33.8 },
            { id: 5, name: "Nestle Original Coffee-Mate Coffee Creamer", image: "/cat-watermelon.png", rating: 4.0, price: 32.85, oldPrice: 33.8 },
            { id: 6, name: "Nestle Original Coffee-Mate Coffee Creamer", image: "/cat-potato.png", rating: 4.0, price: 32.85, oldPrice: 33.8 },
        ]
    },
    {
        title: "Recently added",
        items: [
            { id: 7, name: "Nestle Original Coffee-Mate Coffee Creamer", image: "/cat-orange.png", rating: 4.0, price: 32.85, oldPrice: 33.8 },
            { id: 8, name: "Nestle Original Coffee-Mate Coffee Creamer", image: "/promo-onion.png", rating: 4.0, price: 32.85, oldPrice: 33.8 },
            { id: 9, name: "Nestle Original Coffee-Mate Coffee Creamer", image: "/cat-potato.png", rating: 4.0, price: 32.85, oldPrice: 33.8 },
        ]
    },
    {
        title: "Top Rated",
        items: [
            { id: 10, name: "Nestle Original Coffee-Mate Coffee Creamer", image: "/cat-apple.png", rating: 4.0, price: 32.85, oldPrice: 33.8 },
            { id: 11, name: "Nestle Original Coffee-Mate Coffee Creamer", image: "/cat-veg.png", rating: 4.0, price: 32.85, oldPrice: 33.8 },
            { id: 12, name: "Nestle Original Coffee-Mate Coffee Creamer", image: "/cat-orange.png", rating: 4.0, price: 32.85, oldPrice: 33.8 },
        ]
    }
];

export default function TopProductsLists() {
    return (
        <section className="py-16 bg-white">
            <div className="max-w-[1440px] mx-auto px-4 md:px-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {sections.map((section, idx) => (
                        <div key={idx} className="flex flex-col">
                            <div className="flex flex-col mb-8">
                                <h3 className="text-2xl font-bold text-[#253D4E] mb-2">{section.title}</h3>
                                <div className="h-[2px] w-20 bg-[#BCE3C9]">
                                    <div className="h-full w-1/2 bg-[#3BB77E]"></div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                {section.items.map((product) => (
                                    <div key={product.id} className="flex items-center gap-4 group cursor-pointer hover:-translate-y-1 transition-transform duration-300">
                                        <div className="bg-gray-100 rounded-2xl p-2 w-24 h-24 flex items-center justify-center flex-shrink-0 group-hover:bg-white group-hover:shadow-md transition-all duration-300">
                                            <Image
                                                src={product.image}
                                                alt={product.name}
                                                width={80}
                                                height={80}
                                                className="object-contain"
                                            />
                                        </div>
                                        <div className="flex flex-col">
                                            <h4 className="text-sm font-bold text-[#253D4E] leading-tight mb-1 hover:text-[#3BB77E] transition-colors">
                                                {product.name}
                                            </h4>
                                            <div className="flex items-center gap-1 mb-1">
                                                <Star className="w-3 h-3 fill-orange-400 text-orange-400" />
                                                <span className="text-[10px] text-gray-400">({product.rating})</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-base font-bold text-[#3BB77E]">
                                                    ${product.price}
                                                </span>
                                                <span className="text-xs text-gray-400 line-through">
                                                    ${product.oldPrice}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

"use client";

import Image from "next/image";
import { Star, ShoppingBasket } from "lucide-react";

const products = [
    {
        id: 1,
        name: "Mudakathan Oil Pain Reliever Care 100ML",
        weight: "100ML",
        price: 150,
        rating: 4.5,
        image: "/oil.png",
        featured: false,
    },
    {
        id: 2,
        name: "Fresh Banana",
        weight: "1 KG",
        price: 40,
        rating: 4.5,
        image: "/banana.png",
        featured: false,
    },
    {
        id: 3,
        name: "Brown Rice-Uzhavu",
        weight: "3KG",
        price: 560,
        rating: 4.5,
        image: "/rice.png",
        featured: false,
    },
    {
        id: 4,
        name: "Chana Dall-Uzhavu",
        weight: "500G",
        price: 453,
        rating: 4.5,
        image: "/dal.png",
        featured: false,
    },
    {
        id: 5,
        name: "Chana Dall-Uzhavu",
        weight: "500G",
        price: 453,
        rating: 4.5,
        image: "/dal.png",
        featured: false,
    },
    {
        id: 6,
        name: "Mudakathan Oil Pain Reliever Care 100ML",
        weight: "100ML",
        price: 150,
        rating: 4.5,
        image: "/oil.png",
        featured: false,
    },
    {
        id: 7,
        name: "Brown Rice-Uzhavu",
        weight: "3KG",
        price: 560,
        rating: 4.5,
        image: "/rice.png",
        featured: false,
    },
    {
        id: 8,
        name: "Brown Rice-Uzhavu",
        weight: "3KG",
        price: 560,
        rating: 4.5,
        image: "/rice.png",
        featured: false,
    },
    {
        id: 9,
        name: "Chana Dall-Uzhavu",
        weight: "500G",
        price: 453,
        rating: 4.5,
        image: "/dal.png",
        featured: false,
    },
    {
        id: 10,
        name: "Chana Dall-Uzhavu",
        weight: "500G",
        price: 453,
        rating: 4.5,
        image: "/dal.png",
        featured: false,
    },
];

export default function SecondaryProductsSection() {
    return (
        <section className="py-20 bg-gray-50 overflow-hidden">
            <div className="max-w-[1440px] mx-auto px-4 md:px-10">

                {/* Section Header */}
                <div className="relative flex flex-col items-center justify-center mb-12">
                    <span className="absolute text-[60px] md:text-[80px] font-black text-gray-400/20 uppercase select-none pointer-events-none tracking-widest italic -top-6">
                        Products
                    </span>
                    <h2 className="relative text-2xl md:text-4xl font-extrabold text-[#2d2e2e] z-10">
                        New Arrival Product
                    </h2>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                    {products.map((product, index) => (
                        <div
                            key={`${product.id}-${index}`}
                            className={`relative bg-white rounded-[24px] p-4 shadow-sm transition-all duration-300 group border-2 ${product.featured ? "border-[#F94B00] shadow-[0_10px_30px_rgba(249,75,0,0.15)]" : "border-transparent"
                                } hover:border-[#F94B00] hover:shadow-[0_10px_25px_rgba(249,75,0,0.1)]`}
                        >
                            {/* Product Image */}
                            <div className="relative h-32 w-full mb-4 flex items-center justify-center">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-contain p-2 group-hover:scale-110 transition-transform duration-500"
                                />
                            </div>

                            {/* Product Info */}
                            <div className="flex flex-col space-y-1">
                                <h3 className="text-sm font-bold text-[#2d2e2e] leading-tight line-clamp-2 h-[40px]">
                                    {product.name}
                                </h3>
                                <div className="flex items-center gap-1">
                                    <span className="text-[10px] font-bold text-gray-400">
                                        {product.weight}
                                    </span>
                                </div>

                                {/* Rating */}
                                <div className="flex items-center gap-0.5 py-1">
                                    {[...Array(4)].map((_, i) => (
                                        <Star key={i} className="w-3.5 h-3.5 fill-[#F94B00] text-[#F94B00]" />
                                    ))}
                                    <div className="relative w-3.5 h-3.5">
                                        <Star className="absolute w-3.5 h-3.5 text-[#F94B00]" />
                                        <div className="absolute w-[50%] h-full overflow-hidden">
                                            <Star className="w-3.5 h-3.5 fill-[#F94B00] text-[#F94B00]" />
                                        </div>
                                    </div>
                                </div>

                                {/* Price & Action */}
                                <div className="flex items-center justify-between mt-2">
                                    <span className="text-xl font-black text-[#2d2e2e]">
                                        ₹ {product.price}
                                    </span>

                                    {product.featured && (
                                        <div className="w-9 h-9 bg-[#F94B00] rounded-lg flex items-center justify-center text-white shadow-lg active:scale-95">
                                            <ShoppingBasket className="w-5 h-5" />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

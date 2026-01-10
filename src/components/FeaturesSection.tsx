"use client";

import { Tag, Truck, BadgePercent, LayoutGrid, RotateCcw } from "lucide-react";

const features = [
    {
        id: 1,
        title: "Best prices & offers",
        description: "Orders $50 or more",
        icon: Tag,
        color: "text-[#3BB77E]",
    },
    {
        id: 2,
        title: "Free delivery",
        description: "24/7 amazing services",
        icon: Truck,
        color: "text-[#FDC040]",
    },
    {
        id: 3,
        title: "Great daily deal",
        description: "When you sign up",
        icon: BadgePercent,
        color: "text-[#81B13D]",
    },
    {
        id: 4,
        title: "Wide assortment",
        description: "Mega Discounts",
        icon: LayoutGrid,
        color: "text-[#FDC040]",
    },
    {
        id: 5,
        title: "Easy returns",
        description: "Within 30 days",
        icon: RotateCcw,
        color: "text-[#3BB77E]",
    },
];

export default function FeaturesSection() {
    return (
        <section className="py-12 bg-white">
            <div className="max-w-[1440px] mx-auto px-4 md:px-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {features.map((feature) => (
                        <div
                            key={feature.id}
                            className="bg-[#F4F6FA] p-6 rounded-[15px] flex items-center gap-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-sm"
                        >
                            <div className={`${feature.color} flex-shrink-0`}>
                                <feature.icon className="w-10 h-10" strokeWidth={1.5} />
                            </div>
                            <div className="flex flex-col">
                                <h3 className="text-base font-bold text-[#253D4E]">
                                    {feature.title}
                                </h3>
                                <p className="text-sm text-[#ADADAD]">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

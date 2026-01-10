"use client";

import Image from "next/image";
import { Send } from "lucide-react";

export default function NewsletterBanner() {
    return (
        <section className="py-12 bg-gray-50/50">
            <div className="max-w-[1440px] mx-auto px-4 md:px-10">
                <div className="relative bg-[#def9ec] rounded-[40px] overflow-hidden min-h-[400px] flex items-center p-8 md:p-16">

                    {/* Background Decorative patterns could be added here if available as SVG/image */}
                    <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
                        {/* We can use a stylized background image/pattern here */}
                    </div>

                    <div className="flex flex-col md:flex-row items-center w-full relative z-10">

                        {/* Left Content */}
                        <div className="flex-1 text-center md:text-left mb-8 md:mb-0">
                            <h2 className="text-3xl md:text-5xl lg:text-5xl font-extrabold text-[#253D4E] leading-[1.1] mb-6 max-w-[500px]">
                                Stay home & get your daily needs from our shop
                            </h2>
                            <p className="text-lg md:text-xl text-[#7E7E7E] mb-10">
                                Start You'r Daily Shopping with <span className="text-[#3BB77E] font-bold">Nest Mart</span>
                            </p>

                            {/* Subscription Form */}
                            <div className="relative max-w-md mx-auto md:mx-0">
                                <div className="flex bg-white rounded-full p-1.5 shadow-sm border border-gray-100 overflow-hidden">
                                    <div className="flex items-center pl-5 text-gray-400">
                                        <Send className="w-5 h-5 -rotate-45" />
                                    </div>
                                    <input
                                        type="email"
                                        placeholder="Your email address"
                                        className="w-full py-3.5 px-4 outline-none text-gray-700 bg-transparent text-sm md:text-base placeholder:text-gray-400"
                                    />
                                    <button className="bg-[#3BB77E] text-white px-8 py-3.5 rounded-full font-bold text-sm md:text-base hover:bg-[#2fa36e] transition-colors whitespace-nowrap">
                                        Subscribe
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Right Image */}
                        <div className="flex-1 relative w-full h-[300px] md:h-[450px] mt-8 md:mt-0">
                            <Image
                                src="/delivery-man.png"
                                alt="Delivery Service"
                                fill
                                className="object-contain object-bottom"
                                priority
                            />
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}

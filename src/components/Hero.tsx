"use client";

import Image from "next/image";
import { Star } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative w-full min-h-[500px] lg:h-[750px] bg-white overflow-hidden">

            {/* Background Slanted Green Pane */}
            <div className="absolute top-0 right-0 w-full h-full pointer-events-none z-0">
                <div
                    className="absolute top-0 right-0 w-[45%] h-full bg-[#4b6b21] origin-top-left"
                    style={{ clipPath: 'polygon(15% 0, 100% 0, 100% 100%, 0% 100%)' }}
                >
                    {/* Faded Mobile Asset inside green pane */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/4 -translate-y-1/2 opacity-90 w-[450px] h-[450px]">
                        <Image src="/mobile-cart-3d.png" alt="" width={250} height={250} className="object-contain" />
                    </div>

                    {/* Vertical Outlined "GROCERY" Text */}
                    <div className="absolute right-[-270px] top-[55%] -translate-y-1/2 flex items-center justify-center h-full">
                        <span
                            className="text-[120px] font-black tracking-widest text-[#4b6b21] uppercase rotate-90"
                            style={{
                                WebkitTextStroke: '2px rgba(255,255,255,0.2)',
                                color: 'transparent'
                            }}
                        >
                            YRECORG
                        </span>
                    </div>
                </div>
            </div>

            <div className="max-w-[1440px] mx-auto h-full px-30 md:px-0 lg:pt-10 pb-5 flex flex-col lg:flex-row relative z-10">

                {/* Left Section */}
                <div className="flex-1 flex flex-col justify-center text-center lg:text-left">
                    {/* Main Headline */}
                    <h1 className="text-5xl md:text-6xl lg:text-[75px] font-extrabold text-[#2d2e2e] leading-[1.1] tracking-tight">
                        Make Your Health<br />
                        Life With <span className="text-[#4b6b21]">Healthy</span><br />
                        <span className="text-[#4b6b21]">Grocery</span>
                    </h1>

                    {/* Subtext */}
                    <p className="mt-8 text-[#555] max-w-lg text-lg md:text-xl font-medium leading-relaxed mx-auto lg:mx-0">
                        It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
                    </p>

                    {/* Social Proof (Avatars) */}
                    <div className="mt-8 flex justify-center lg:justify-start -space-x-3">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="w-14 h-14 rounded-full border-4 border-white overflow-hidden bg-gray-100 shadow-md">
                                <Image src={`https://i.pravatar.cc/150?u=${i + 15}`} alt="" width={56} height={56} className="object-cover" />
                            </div>
                        ))}
                    </div>

                    {/* Explore Button */}
                    <div className="mt-10 flex justify-center lg:justify-start">
                        <button className="px-14 py-5 bg-[#ff4e00] text-white font-black text-2xl rounded-2xl shadow-[0_15px_30px_rgba(255,78,0,0.3)] hover:bg-[#e64600] transition-all transform hover:-translate-y-1 active:scale-95">
                            Explore More {">>>"}
                        </button>
                    </div>
                </div>

                {/* Center/Right Section */}
                <div className="flex-1 relative mt-16 lg:mt-0 min-h-[450px] lg:min-h-full flex items-center justify-center lg:justify-center">

                    {/* Main Character Image */}
                    <div className="relative z-20 w-fit h-fit lg:pt-20 transition-all duration-700">
                        <Image
                            src="/hero-man.png"
                            alt="Grocery Man"
                            width={800}
                            height={800}
                            className="object-contain max-h-[500px] lg:max-h-[680px] drop-shadow-2xl lg:-translate-x-50 "
                            priority
                        />

                        {/* Floating Basket Asset (Center-Top) */}
                        <div className="absolute top-0 -left-20 lg:-top-15 lg:-left-[75px]">
                            <Image src="/basket-3d.png" alt="" width={190} height={190} className="object-contain" />
                        </div>

                        {/* Floating Bag Asset */}
                        <div className="absolute bottom-10 -left-10 lg:bottom-10 lg:-left-[350px]">
                            <Image src="/bag-3d.png" alt="" width={160} height={160} className="object-contain" />
                        </div>

                        {/* Delivery Badge */}
                        <div className="absolute bottom-10 left-0 lg:bottom-0 lg:left-[-120px] bg-white rounded-full p-2 pr-10 flex items-center gap-5 shadow-2xl border border-gray-50 z-30 scale-100 lg:scale-110">
                            <div className="w-16 h-16 lg:w-20 lg:h-20 bg-[#ff4e00] rounded-full flex items-center justify-center overflow-hidden border-[3px] border-white shadow-lg">
                                <Image src="/profile2.png" alt="" width={80} height={80} className="object-cover scale-110" />
                            </div>
                            <div className="flex flex-col">
                                <span className="font-black text-[#222] text-lg lg:text-[22px] leading-tight">Very Fast Delivery</span>
                                <div className="flex items-center gap-1.5 mt-1">
                                    <Star className="w-4 h-4 lg:w-5 lg:h-5 fill-[#ff4e00] text-[#ff4e00]" />
                                    <span className="text-base lg:text-lg font-bold text-gray-400">4.5 Rating</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

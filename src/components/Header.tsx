"use client";

import Image from "next/image";
import { Search, ChevronDown, ShoppingCart, Heart, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isCategoriesDropdownOpen, setIsCategoriesDropdownOpen] = useState(false);

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            {/* --- DESKTOP VIEW --- */}
            <div className="hidden lg:block max-w-[1440px] mx-auto px-8 py-4">
                <div className="flex items-center justify-between gap-4">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <Image
                            src="/logo.png"
                            alt="Grocery Shop"
                            width={150}
                            height={60}
                            className="object-contain"
                            priority
                        />
                    </div>

                    {/* Search Bar */}
                    <div className="flex-1 max-w-2xl mx-6">
                        <div className="relative flex w-full bg-gray-100 rounded-full overflow-hidden shadow-inner">
                            <div className="absolute inset-y-0 left-0 flex items-center pl-5 pointer-events-none">
                                <Search className="w-5 h-5 text-gray-400 font-bold" />
                            </div>
                            <input
                                type="text"
                                className="block w-full p-4 pl-14 text-base text-gray-900 border-none bg-transparent focus:ring-0 placeholder:text-gray-400"
                                placeholder="Search what you need"
                            />
                            <button className="px-10 py-4 text-lg font-bold text-white bg-[#4b6b21] hover:bg-[#3d571b] transition-all">
                                Search
                            </button>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-6">
                        <button className="flex items-center px-10 py-3 space-x-2 text-white bg-[#ff7a00] rounded-tl-[30px] rounded-br-[30px] hover:bg-[#e66e00] transition-all shadow-md">
                            <span className="font-bold text-lg">All Menu</span>
                            <ChevronDown className="w-5 h-5 text-white stroke-[3px]" />
                        </button>

                        <div className="flex items-center space-x-3">
                            <button className="p-3 bg-gray-100 rounded-full text-black hover:bg-gray-200 transition-colors relative">
                                <ShoppingCart className="w-6 h-6" />
                            </button>
                            <button className="p-3 bg-gray-100 rounded-full text-black hover:bg-gray-200 transition-colors">
                                <Heart className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Profile Section */}
                        <div className="flex items-center space-x-3 border-l pl-6 border-gray-200">
                            <div className="w-12 h-12 overflow-hidden rounded-full ring-2 ring-gray-100 shadow-sm cursor-pointer hover:ring-[#4b6b21] transition-all">
                                <Image
                                    src="/profile.png"
                                    alt="Profile"
                                    width={48}
                                    height={48}
                                    className="object-cover"
                                />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-[11px] font-bold text-black leading-none mb-1">Welcome !</span>
                                <span className="text-sm font-bold text-[#4b6b21]">Selva Kumar .S</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sub-nav */}
                <div className="flex items-center mt-4 pt-4 border-t border-gray-100">
                    <button className="flex items-center px-8 py-3 space-x-3 text-white bg-[#4b6b21] rounded-full hover:bg-[#3d571b] transition-all shadow-sm">
                        <span className="font-bold text-lg">All Categories</span>
                        <ChevronDown className="w-5 h-5 text-white" />
                    </button>
                    <nav className="flex items-center ml-12 space-x-10">
                        {['Home', 'Shop', 'Best Sale', 'About us', 'Blog'].map((item) => (
                            <a key={item} href="#" className="flex items-center space-x-1 text-gray-700 font-bold hover:text-[#4b6b21] transition-colors text-lg">
                                <span>{item}</span>
                                <ChevronDown className="w-4 h-4 text-gray-400" />
                            </a>
                        ))}
                    </nav>
                </div>
            </div>

            {/* --- MOBILE VIEW --- */}
            <div className="lg:hidden px-4 py-3 flex flex-col space-y-4">
                {/* Row 1: Logo & Icons */}
                <div className="flex items-center justify-between">
                    <Image
                        src="/logo.png"
                        alt="Grocery Shop"
                        width={120}
                        height={48}
                        className="object-contain w-32"
                    />
                    <div className="flex items-center space-x-3">
                        <button className="p-2.5 bg-gray-50 rounded-full text-black relative border border-gray-100">
                            <ShoppingCart className="w-6 h-6" />
                            <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#ff7a00] text-white text-[11px] flex items-center justify-center rounded-full font-bold border-2 border-white">2</span>
                        </button>
                        <div className="w-11 h-11 overflow-hidden rounded-full ring-2 ring-gray-100 shadow-sm">
                            <Image src="/profile.png" alt="Profile" width={44} height={44} className="object-cover" />
                        </div>
                        <button
                            className="p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
                        </button>
                    </div>
                </div>

                {/* Always visible components if menu is open or as part of header */}
                {/* Search Bar */}
                <div className="relative flex w-full bg-gray-100 rounded-full overflow-hidden border border-gray-200">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-5 pointer-events-none">
                        <Search className="w-5 h-5 text-gray-400 stroke-[3px]" />
                    </div>
                    <input
                        type="text"
                        className="block w-full p-4 pl-14 text-sm text-gray-900 border-none bg-transparent focus:ring-0 h-[56px]"
                        placeholder="Search what you need"
                    />
                    <button className="px-8 py-4 text-sm font-bold text-white bg-[#4b6b21] hover:bg-[#3d571b] transition-all h-[56px]">
                        Search
                    </button>
                </div>

                {/* Collapsible Mobile Menu */}
                {isMenuOpen && (
                    <div className="flex flex-col space-y-3 animate-in fade-in slide-in-from-top-4 duration-300">
                        {/* All Categories Dropdown */}
                        <div className="flex flex-col">
                            <button
                                className="w-full flex items-center justify-between px-8 py-4 text-white bg-[#4b6b21] rounded-full shadow-md active:scale-95 transition-all"
                                onClick={() => setIsCategoriesDropdownOpen(!isCategoriesDropdownOpen)}
                            >
                                <span className="font-bold text-xl">All Categories</span>
                                <ChevronDown className={`w-6 h-6 text-white stroke-[3px] transition-transform duration-300 ${isCategoriesDropdownOpen ? 'rotate-180' : ''}`} />
                            </button>
                            {isCategoriesDropdownOpen && (
                                <div className="mt-2 bg-gray-50 rounded-2xl p-4 flex flex-col space-y-2 animate-in slide-in-from-top-2 duration-300">
                                    {['Fresh Fruits', 'Vegetables', 'Dairy & Eggs', 'Bakery', 'Meat & Seafood'].map((cat) => (
                                        <a key={cat} href="#" className="py-2.5 px-4 text-gray-700 font-bold hover:text-[#4b6b21]">{cat}</a>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* All Menu Button (Static on Mobile) */}
                        <button className="w-full flex items-center justify-between px-8 py-4 text-white bg-[#ff7a00] rounded-tl-[30px] rounded-br-[30px] shadow-md active:scale-95 transition-all">
                            <span className="font-bold text-xl">All Menu</span>
                            <ChevronDown className="w-6 h-6 text-white stroke-[3px]" />
                        </button>

                        {/* Navigation Links */}
                        <div className="bg-white rounded-2xl overflow-hidden mt-2">
                            {['Home', 'Shop', 'Best Sale', 'About us', 'Blog'].map((item) => (
                                <a
                                    key={item}
                                    href="#"
                                    className="flex items-center justify-between py-5 px-6 text-gray-800 font-bold hover:bg-gray-50 transition-colors border-b border-gray-50 last:border-none"
                                >
                                    <span className="text-lg">{item}</span>
                                    <ChevronDown className="w-5 h-5 text-gray-400" />
                                </a>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </header>
    );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import {
    MapPin,
    PhoneCall,
    Mail,
    Clock,
    Facebook,
    Twitter,
    Instagram,
    Youtube,
    Headphones
} from "lucide-react";

const footerLinks = {
    Company: [
        { label: "About Us", href: "#" },
        { label: "Delivery Information", href: "#" },
        { label: "Privacy Policy", href: "#" },
        { label: "Terms & Conditions", href: "#" },
        { label: "Contact Us", href: "#" },
        { label: "Support Center", href: "#" },
        { label: "Careers", href: "#" },
    ],
    Account: [
        { label: "Sign In", href: "#" },
        { label: "View Cart", href: "#" },
        { label: "My Wishlist", href: "#" },
        { label: "Track My Order", href: "#" },
        { label: "Help Ticket", href: "#" },
        { label: "Shipping Details", href: "#" },
        { label: "Compare products", href: "#" },
    ],
    Corporate: [
        { label: "Become a Vendor", href: "#" },
        { label: "Affiliate Program", href: "#" },
        { label: "Farm Business", href: "#" },
        { label: "Farm Careers", href: "#" },
        { label: "Our Suppliers", href: "#" },
        { label: "Accessibility", href: "#" },
        { label: "Promotions", href: "#" },
    ],
    Popular: [
        { label: "Milk & Flavoured Milk", href: "#" },
        { label: "Butter and Margarine", href: "#" },
        { label: "Eggs Substitutes", href: "#" },
        { label: "Marmalades", href: "#" },
        { label: "Sour Cream and Dips", href: "#" },
        { label: "Tea & Kombucha", href: "#" },
        { label: "Cheese", href: "#" },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
            <div className="max-w-[1440px] mx-auto px-4 md:px-10">

                {/* Top Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-8 mb-16">

                    {/* About Column */}
                    <div className="lg:col-span-2 pr-8">
                        <Link href="/" className="inline-block mb-6">
                            <Image
                                src="/logo.png"
                                alt="Nest Mart & Grocery"
                                width={150}
                                height={50}
                                className="w-36 h-auto"
                            />
                        </Link>
                        <p className="text-[#3E5363] text-base mb-8 leading-relaxed max-w-sm">
                            Awesome grocery store website template
                        </p>
                        <div className="space-y-4">
                            <div className="flex items-start gap-2.5 group">
                                <MapPin className="w-5 h-5 text-[#3BB77E] mt-0.5" />
                                <p className="text-[#253D4E] text-sm">
                                    <span className="font-bold">Address:</span> 5171 W Campbell Ave<br />
                                    undefined Kent, Utah 53127 United States
                                </p>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <PhoneCall className="w-5 h-5 text-[#3BB77E] mt-0.5" />
                                <p className="text-[#253D4E] text-sm font-bold">
                                    Call Us:(+91) - 540-025-124553
                                </p>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <Mail className="w-5 h-5 text-[#3BB77E] mt-0.5" />
                                <p className="text-[#253D4E] text-sm font-bold">
                                    Email:sale@Nest.com
                                </p>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <Clock className="w-5 h-5 text-[#3BB77E] mt-0.5" />
                                <p className="text-[#253D4E] text-sm font-bold">
                                    Hours:10:00 - 18:00, Mon - Sat
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Navigation Columns */}
                    {Object.entries(footerLinks).map(([title, links]) => (
                        <div key={title} className="flex flex-col">
                            <h4 className="text-xl font-bold text-[#253D4E] mb-6">{title}</h4>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-[#253D4E] text-sm hover:text-[#3BB77E] hover:pl-1 transition-all"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* Install App Column */}
                    <div className="flex flex-col">
                        <h4 className="text-xl font-bold text-[#253D4E] mb-6">Install App</h4>
                        <p className="text-sm text-[#253D4E] mb-4 font-medium">From App Store or Google Play</p>

                        <div className="flex flex-row md:flex-col xl:flex-row gap-3 mb-4 items-start">
                            <Link href="#" className="hover:-translate-y-1 transition-transform block">
                                <img
                                    src="/app-store.png"
                                    alt="Download on App Store"
                                    className="h-10 w-auto object-contain"
                                />
                            </Link>
                            <Link href="#" className="hover:-translate-y-1 transition-transform block">
                                <img
                                    src="/google-play.png"
                                    alt="Get it on Google Play"
                                    className="h-10 w-auto object-contain"
                                />
                            </Link>
                        </div>

                        <p className="text-sm text-[#253D4E] mb-4 font-medium">Secured Payment Gateways</p>
                        <div className="flex items-center gap-2">
                            <img
                                src="/payment-method.png"
                                alt="Payment Gateways"
                                className="h-8 w-auto object-contain"
                            />
                        </div>
                    </div>

                </div>

                {/* Bottom Bar Separator */}
                <div className="h-[1px] bg-gray-100 mb-8"></div>

                {/* Bottom Bar Content */}
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8 pb-4">

                    {/* Copyright */}
                    <div className="text-center lg:text-left">
                        <p className="text-sm text-[#7E7E7E]">
                            © 2022, <span className="text-[#3BB77E] font-medium">Nest</span> - HTML Ecommerce Template
                        </p>
                        <p className="text-sm text-[#7E7E7E]">All rights reserved</p>
                    </div>

                    {/* Hotline Numbers */}
                    <div className="flex flex-col sm:flex-row gap-8">
                        <div className="flex items-center gap-3">
                            <PhoneCall className="w-8 h-8 text-[#ADADAD]" />
                            <div>
                                <p className="text-2xl font-bold text-[#3BB77E] leading-none mb-1">1900 - 6666</p>
                                <p className="text-xs text-[#7E7E7E]">Working 8:00 - 22:00</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Headphones className="w-8 h-8 text-[#ADADAD]" />
                            <div>
                                <p className="text-2xl font-bold text-[#3BB77E] leading-none mb-1">1900 - 8888</p>
                                <p className="text-xs text-[#7E7E7E]">24/7 Support Center</p>
                            </div>
                        </div>
                    </div>

                    {/* Social Icons & Discount Info */}
                    <div className="flex flex-col items-center lg:items-end gap-3">
                        <div className="flex items-center gap-6">
                            <p className="text-base font-bold text-[#253D4E]">Follow Us</p>
                            <div className="flex items-center gap-1.5">
                                {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                                    <Link
                                        key={i}
                                        href="#"
                                        className="w-8 h-8 rounded-full bg-[#3BB77E] flex items-center justify-center text-white hover:-translate-y-1 transition-transform"
                                    >
                                        <Icon className="w-4 h-4" />
                                    </Link>
                                ))}
                            </div>
                        </div>
                        <p className="text-sm text-[#7E7E7E]">
                            Up to 15% discount on your first subscribe
                        </p>
                    </div>

                </div>

            </div>
        </footer>
    );
}

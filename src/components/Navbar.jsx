"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useMemo } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "../components/ui/button";
import { useTranslations } from "next-intl";
import { ArrowRight } from 'lucide-react';

// ---------------- Navbar ----------------
function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const t = useTranslations('navabr');
    const menuItems = useMemo(
        () => [
            { name: 'Services', href: "/" },
            { name: "Why Cartova", href: "/about" },
            { name: "Pricing", href: "/faq" },
            { name: "About Us", href: "/contact" },
        ],
        [t]
    );

    return (
        <header className="sticky top-4 z-50 bg-transparent px-4 sm:px-6 lg:px-8">
            <div className="container mx-auto bg-white rounded-xl flex items-center justify-between py-4 px-6 shadow">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <div className="relative w-[11.6rem] h-12">
                        <Image
                            src="/logo.png"
                            alt="Sahem Financial"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>
                </Link>


                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {menuItems.map((item, index) => (
                        <Link
                            key={index}
                            href={item.href}
                            className="text-[#000] font-cairo text-base font-semibold leading-none"
                        >
                            {item.name}
                        </Link>
                    ))}
                </nav>

                {/* Right side */}
                <div className="hidden md:flex items-center gap-4">
                    <Button
                        variant="primary"
                        className={'w-35'}

                    >
                        Create Store
                    </Button>
                    <Button
                        variant="outline"
                        className={'w-35'}

                    >
                        Log in
                    </Button>
                </div>

                {/* Mobile Hamburger */}
                <button
                    className="md:hidden"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden container mx-auto bg-white rounded-xl mt-2 shadow border">
                    <nav className="flex flex-col gap-4 p-4">
                        <Link href="/about" className="text-gray-700 hover:text-primary">
                            About Us
                        </Link>
                        <Link href="/faq" className="text-gray-700 hover:text-primary">
                            FAQ
                        </Link>
                        <Link href="/contact" className="text-gray-700 hover:text-primary">
                            Contact Us
                        </Link>
                        <div className="flex flex-col gap-2 pt-4 border-t">

                            <Button size="sm" className="w-full">
                                Login
                            </Button>
                        </div>
                    </nav>
                </div>
            )}
        </header>

    );
}

export default Navbar;
import Link from "next/link";
import Image from "next/image";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-200 dark:border-neutral-800 bg-white dark:bg-[#0a0a0a] mt-20 shadow-[0_-4px_12px_rgba(0,0,0,0.04)] dark:shadow-none transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col items-center gap-12">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="relative w-[11.6rem] h-12">
              <Image
                src="/logo.png"
                alt="Sahem Financial"
                fill
                className="object-contain dark:brightness-110"
                priority
              />
            </div>
          </Link>

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-4xl">
            {[
              {
                title: "Product",
                links: ["Websites", "Online stores", "Features", "Themes", "Pricing", "App Center"]
              },
              {
                title: "Resources",
                links: ["Blogs", "Success Stories", "Developer Docs", "Affiliates"]
              },
              {
                title: "Support",
                links: ["Support Center", "Community"]
              },
              {
                title: "Company",
                links: ["About", "Careers", "Press", "Contact", "Terms", "Privacy Policy"]
              }
            ].map((section) => (
              <div key={section.title}>
                <h3 className="font-semibold mb-4 text-gray-900 dark:text-white">{section.title}</h3>
                <ul className="space-y-3">
                  {section.links.map((item) => (
                    <li
                      key={item}
                      className="text-gray-600 dark:text-neutral-400 hover:text-black dark:hover:text-white cursor-pointer transition-colors duration-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="w-full border-t border-gray-200 dark:border-neutral-800" />

          {/* Bottom Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 w-full items-center gap-6">

            {/* Copyright */}
            <p className="text-sm text-gray-500 dark:text-neutral-500 text-center md:text-left">&copy; Copyright 2025 Cartova</p>

            {/* Social Icons */}
            <div className="flex justify-center gap-3">
              {[
                { icon: <FaFacebook size={18} />, label: "Facebook" },
                { icon: <FaInstagram size={18} />, label: "Instagram" },
                { icon: <FaXTwitter size={18} />, label: "Twitter" },
                { icon: <FaLinkedin size={18} />, label: "LinkedIn" },
              ].map((item, i) => (
                <button
                  key={i}
                  aria-label={item.label}
                  className="p-2 rounded-lg border border-gray-200 dark:border-neutral-700 hover:border-gray-300 dark:hover:border-neutral-600 hover:bg-gray-50 dark:hover:bg-neutral-800 text-gray-600 dark:text-neutral-400 transition-all duration-200"
                >
                  {item.icon}
                </button>
              ))}
            </div>

            {/* Language Selector */}
            <div className="text-sm text-gray-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors cursor-pointer text-center md:text-right">
              English ▲
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
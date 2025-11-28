import { Facebook, Instagram, Linkedin, X } from "lucide-react";
import { FaShoppingCart } from "react-icons/fa"; // ← NEW ICON IMPORT

export default function Footer() {
  return (
    <footer className="w-full border-t bg-white mt-20 shadow-[0_-4px_12px_rgba(0,0,0,0.04)]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col items-center gap-10">

          {/* Logo */}
          <div className="text-3xl font-black tracking-wide select-none flex items-center gap-2">
            <FaShoppingCart className="text-black-500 animate-spin-slow" /> 
            CARTOVA
          </div>

          {/* Links Sections */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-sm">
            {/* Product */}
            <div>
              <h3 className="font-semibold mb-3">Product</h3>
              <ul className="space-y-2">
                {["Websites", "Online stores", "Features", "Themes", "Pricing", "App Center"].map((item) => (
                  <li
                    key={item}
                    className="duration-200 hover:translate-x-1 hover:text-black text-gray-600 cursor-pointer"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="font-semibold mb-3">Resources</h3>
              <ul className="space-y-2">
                {["Blogs", "Success Stories", "Developer Docs", "Affiliates"].map((item) => (
                  <li
                    key={item}
                    className="duration-200 hover:translate-x-1 hover:text-black text-gray-600 cursor-pointer"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="font-semibold mb-3">Support</h3>
              <ul className="space-y-2">
                {["Support Center", "Community"].map((item) => (
                  <li
                    key={item}
                    className="duration-200 hover:translate-x-1 hover:text-black text-gray-600 cursor-pointer"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="font-semibold mb-3">Company</h3>
              <ul className="space-y-2">
                {["About", "Careers", "Press", "Contact", "Terms", "Privacy Policy"].map((item) => (
                  <li
                    key={item}
                    className="duration-200 hover:translate-x-1 hover:text-black text-gray-600 cursor-pointer"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="w-full border-t pt-8" />

          {/* Bottom Area */}
          <div className="flex flex-col md:flex-row w-full md:justify-between items-center gap-6">
            
            {/* Copyright */}
            <p className="text-xs text-gray-500">&copy;copyright 2025</p>

            {/* Social Icons */}
            <div className="flex gap-4">
              {[
                { icon: <Facebook size={16} />, label: "Facebook" },
                { icon: <Instagram size={16} />, label: "Instagram" },
                { icon: <X size={16} />, label: "Twitter" },
                { icon: <Linkedin size={16} />, label: "LinkedIn" },
              ].map((item, i) => (
                <button
                  key={i}
                  aria-label={item.label}
                  className="p-2 rounded-md shadow hover:shadow-md transition-all duration-300 hover:bg-gray-50"
                >
                  {item.icon}
                </button>
              ))}
            </div>

            {/* Language Dropdown Mock */}
            <div className="text-sm text-gray-600 cursor-pointer hover:text-black transition">
              English ▲
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

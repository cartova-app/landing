"use client";

import { Button } from "@/components/ui/button";
import { LuArrowRight } from "react-icons/lu";

export function CTA() {
  return (
    <section id="cta" className="relative w-full px-6 py-16 bg-white dark:bg-[#0a0a0a] transition-colors duration-300">
      <div
        className="
          relative
          rounded-3xl
          p-14
          bg-gradient-to-r from-purple-600 to-purple-500
          text-center
          overflow-hidden

          shadow-[0_10px_30px_rgba(0,0,0,0.15)]
          transition-all
          duration-500
          hover:shadow-[0_20px_40px_rgba(0,0,0,0.25)]
          hover:scale-[1.01]
        "
      >
        {/* Decorative shapes */}
        <div className="absolute -left-20 -top-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-yellow-400/10 rounded-full blur-3xl"></div>

        {/* Content */}
        <h2 className="text-white text-3xl md:text-4xl font-bold">
          Don&apos;t miss this opportunity and go deep
          <br />
          into <span className="underline decoration-yellow-300">Cartova</span>
        </h2>

        <p className="text-purple-100 mt-5 text-sm md:text-base">
          Get everything you need to build, run and scale your business—on one unified platform.
        </p>

        <Button
          className="
            group
            mt-8 
            bg-yellow-300 text-black 
            font-semibold 
            px-6 py-5 
            rounded-xl 
            transition-all duration-300 
            hover:bg-yellow-400 
            hover:shadow-[0_8px_20px_rgba(255,255,0,0.4)] 
            hover:-translate-y-1
            active:scale-95
          "
          asChild
        >
          <a href="https://app.cartova.dev">
            Get Started
            <LuArrowRight className="ml-2 h-4 w-4 transition-all group-hover:translate-x-1" />
          </a>
        </Button>
      </div>
    </section>
  );
};

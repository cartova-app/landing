"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const PromoBanner = () => {
  return (
    <section className="relative w-full py-20 px-6">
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
        <div className="absolute left-0 top-0 opacity-30 w-1/3 h-full bg-[url('/left-shape.svg')] bg-contain bg-no-repeat"></div>
        <div className="absolute right-0 bottom-0 opacity-30 w-1/3 h-full bg-[url('/right-shape.svg')] bg-contain bg-no-repeat"></div>

        {/* Content */}
        <h2 className="text-white text-3xl md:text-4xl font-bold">
          Don’t miss this opportunity and go deep
          <br />
          into <span className="underline decoration-yellow-300">Cartova</span>
        </h2>

        <p className="text-purple-100 mt-5 text-sm md:text-base">
          Get everything you need to build, run and scale your business—on one unified platform.
        </p>

        <Button
          className="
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
        >
          Get Started
          <ArrowRight className="ml-2 h-4 w-4 transition-all group-hover:translate-x-1" />
        </Button>
      </div>
    </section>
  );
};

export default PromoBanner;

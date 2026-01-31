"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const PromoBanner = () => {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div
        className="
          flex flex-col items-center justify-center
          rounded-2xl
          bg-cover bg-center
          px-6 py-20
          text-center
        "
        style={{
          backgroundImage: `url("/promo-banner.png")`,
        }}
      >
        {/* Heading */}
        <h2 className="text-white text-3xl md:text-4xl font-bold leading-tight">
          Don’t miss this opportunity and go deep
          <br />
          into{" "}
          <span className="underline decoration-yellow-300">
            Cartova
          </span>
        </h2>

        {/* Subtitle */}
        <p className="mt-5 max-w-xl text-sm md:text-base text-white/80">
          Get everything you need to build, run and scale your business — all on one unified platform.
        </p>

        {/* CTA */}
        <Button
          className="
            group
            mt-8
            flex items-center gap-3
            bg-[#ECFF77] text-black
            px-6 py-5
            rounded-lg
            font-semibold
            transition-all duration-300
            hover:bg-yellow-400
            hover:shadow-[0_8px_20px_rgba(255,255,0,0.35)]
            hover:-translate-y-1
            active:scale-95
          "
        >
          <span>Get Started</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </section>
  );
};

export default PromoBanner;

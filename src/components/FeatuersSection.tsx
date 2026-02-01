"use client";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { BiHome } from "react-icons/bi";
import { LuDatabase, LuLock, LuWallet } from "react-icons/lu";

export default function FeaturesSection() {
  return (
    <section className="bg-white dark:bg-[#0a0a0a] px-6 md:px-16 transition-colors duration-300">
      {/* GRID SYSTEM */}
      <div
        className="
          container mx-auto
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          xl:grid-cols-12
          gap-8
          place-items-stretch
          auto-rows-fr
          py-16
        "
      >
        <FeatureCard
          icon={<LuLock className="w-10 h-10" />}
          text="Create your online store instantly—no technical skills needed"
          bg="from-green-200 to-green-300 dark:from-green-900/40 dark:to-green-800/40"
          iconBg="bg-green-300/80 dark:bg-green-800/60"
          className="col-span-4 sm:col-span-2 lg:col-span-3 xl:col-span-5"
        />

        <FeatureCard
          icon={<LuWallet className="w-10 h-10" />}
          text="Manage products, orders, payments, and shipping from one smart dashboard"
          bg="from-purple-100 to-purple-200 dark:from-purple-900/40 dark:to-purple-800/40"
          iconBg="bg-purple-300/80 dark:bg-purple-800/60"
          className="col-span-8 sm:col-span-2 lg:col-span-3 xl:col-span-7"
        />

        <FeatureCard
          icon={<LuDatabase className="w-10 h-10" />}
          text="Developers build faster with modular backend services and clean APIs"
          bg="from-indigo-100 to-indigo-200 dark:from-neutral-800/80 dark:to-neutral-700/80"
          iconBg="bg-indigo-300/80 dark:bg-neutral-700/80"
          className="col-span-8 sm:col-span-2 lg:col-span-3 xl:col-span-7"
        />

        <FeatureCard
          icon={<BiHome className="w-10 h-10" />}
          text="A unified platform designed for seamless scaling and digital growth"
          bg="from-yellow-200 to-yellow-300 dark:from-yellow-900/40 dark:to-yellow-700/40"
          iconBg="bg-yellow-300/80 dark:bg-yellow-800/60"
          className="col-span-4 sm:col-span-2 lg:col-span-3 xl:col-span-5"
        />
      </div>
    </section>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  text: string;
  bg: string;
  iconBg: string;
  className?: string;
}

function FeatureCard({ icon, text, bg, iconBg, className }: FeatureCardProps) {
  return (
    <Card
      className={cn(
        `
        h-full
        rounded-3xl border border-gray-200/40 dark:border-neutral-700/40
        bg-gradient-to-br ${bg}
        shadow-md

        transition-all duration-300
        hover:shadow-2xl hover:scale-[1.04] hover:-translate-y-2
        cursor-pointer group
      `,
        className
      )}
    >
      <CardContent className="h-full flex flex-col items-center justify-center text-center p-10 space-y-6">

        {/* Icon */}
        <div
          className={`
            flex items-center justify-center
            w-20 h-20
            rounded-3xl shadow-lg ${iconBg}
            backdrop-blur-md
            transition-all duration-300
            group-hover:scale-110 group-hover:shadow-xl
          `}
        >
          <span className="transition-transform duration-300 group-hover:-translate-y-1 text-gray-800 dark:text-neutral-100">
            {icon}
          </span>
        </div>

        {/* Text */}
        <p className="text-lg font-semibold text-gray-800 dark:text-neutral-100 leading-relaxed">
          {text}
        </p>

      </CardContent>
    </Card>
  );
}

"use client";

import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import CartIcon from "../../public/icons/CartIcon";
import PaypaIcon from "../../public/icons/PaypaIcon";
import DatabaseIcon from "../../public/icons/DatabaseIcon";
import FinanceIcon from "../../public/icons/FinanceIcon";

export default function FeaturesSection() {
  return (
    <section className="bg-white px-4 sm:px-6 lg:px-8">

      {/* GRID SYSTEM */}
      <div className="
        container mx-auto
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        xl:grid-cols-12
        gap-8
        place-items-stretch
        py-16
      ">
        <FeatureCard
          icon={< CartIcon className="w-10 h-10" />}
          text="Create your online store instantly—no technical skills needed"
          bg="bg-[#C6F6D5]"
          iconBg="bg-gray-100"
          className='col-span-4 sm:col-span-2 lg:col-span-3 xl:col-span-5'
        />

        <FeatureCard
          icon={<PaypaIcon className="w-10 h-10" />}
          text="Manage products, orders, payments, and shipping from one smart dashboard"
          bg="bg-[#F5F5F5]"
          iconBg="bg-[#E9D8FD]"
          className='col-span-8 sm:col-span-2 lg:col-span-3 xl:col-span-7'

        />

        <FeatureCard
          icon={<DatabaseIcon className="w-10 h-10" />}
          text="Developers build faster with modular backend services and clean APIs"
          bg="bg-[#F5F5F5]"
          iconBg="bg-[#E9D8FD]"
          className='col-span-8 sm:col-span-2 lg:col-span-3 xl:col-span-7'

        />

        <FeatureCard
          icon={<FinanceIcon className="w-10 h-10" />}
          text="A unified platform designed for seamless scaling and digital growth"
          bg="bg-[#F6FFC0]"
          iconBg="bg-[#F5F5F5]"
          className='col-span-4 sm:col-span-2 lg:col-span-3 xl:col-span-5'

        />
      </div>

    </section>
  );
}

/* ------------------ Reusable Card ------------------ */

function FeatureCard({ icon, text, bg, iconBg, className }) {
  return (
    <Card
      className={cn(
        `
        h-full
        rounded-3xl border border-gray-200/40
        bg-gradient-to-br ${bg}
        shadow-md

        transition-all duration-300
        hover:shadow-2xl hover:scale-[1.04] hover:-translate-y-2
        cursor-pointer group
      `,
        className
      )}
    >
      <CardContent className="flex flex-col items-center text-center p-10 space-y-6">

        {/* Icon */}
        <div
          className={`
            rounded-full
            flex items-center justify-center
            w-20 h-20
            shadow-lg ${iconBg}
            backdrop-blur-md
            transition-all duration-300
            group-hover:scale-110 group-hover:shadow-xl
          `}
        >
          <span className=" transition-transform duration-300 group-hover:-translate-y-1">
            {icon}
          </span>
        </div>

        {/* Text */}
        <p className="font-satoshi font-medium text-[18px] leading-6 tracking-normal text-center">
          {text}
        </p>

      </CardContent>
    </Card>
  );
}

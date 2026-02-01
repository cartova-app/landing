"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";

export default function PricingPlans() {
  const plans = [
    {
      name: "Gold",
      price: "2000 L.E. per month",
      features: ["Full Store", "Full Store", "Full Store", "Full Store"],
      highlight: false,
    },
    {
      name: "Premium",
      price: "2000 L.E. per month",
      features: ["Full Store", "Full Store", "Full Store", "Full Store"],
      highlight: true,
    },
    {
      name: "Bronze",
      price: "2000 L.E. per month",
      features: ["Full Store", "Full Store", "Full Store", "Full Store"],
      highlight: false,
    },
  ];

  return (
    <section className="w-full bg-white flex flex-col items-center px-2 sm:px-4">

      {/* TITLE */}
      <h2 className="text-4xl text-center font-anton pt-16 pb-4">
        Are you ready to deliver your products over the world ?
      </h2>

      <p className="text-lg text-gray-600 text-center pb-10">
        Choose your favorite plan
      </p>

      {/* GRID */}
      <div
        className="
          grid grid-cols-1 md:grid-cols-3 gap-10
          max-w-6xl w-full
          px-6 sm:px-8 md:px-6 lg:px-4
          pb-16
        "
      >
        {plans.map((plan, i) => (
          <motion.div
            key={i}
            className="h-full"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.15 }}
          >
            <Card
              className={`
                rounded-3xl border-none
                shadow-md hover:shadow-xl
                transition-all duration-300
                h-full min-h-[420px]
                flex flex-col
                ${
                  plan.highlight
                    ? "bg-purple-100 scale-[1.03]"
                    : "bg-white hover:scale-[1.02]"
                }
              `}
            >
              <CardContent className="p-8 flex flex-col flex-1 gap-6">

                {/* HEADER */}
                <div className="flex flex-col items-center gap-2">
                  <h3 className="text-2xl font-semibold">
                    {plan.name}
                  </h3>

                  <p className="text-gray-700">
                    {plan.price}
                  </p>
                </div>

                <div className="w-full h-px bg-gray-300" />

                {/* FEATURES */}
                <ul className="w-full flex flex-col gap-3 flex-1 mt-2">
                  {plan.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-gray-700"
                    >
                      <Check className="w-5 h-5 text-purple-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* BUTTON */}
                <button className="mt-auto text-black font-medium hover:opacity-70 flex items-center justify-center gap-2">
                  Choose Plan
                  <ArrowRight className="w-4 h-4" />
                </button>

              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

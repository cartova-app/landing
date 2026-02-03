"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { LuArrowRight, LuCheck } from "react-icons/lu";

export function PricingPlans() {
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
    <section id="pricing" className="w-full bg-white dark:bg-[#0a0a0a] flex flex-col items-center px-2 sm:px-4 transition-colors duration-300">

      {/* TITLE */}
      <h2 className="text-4xl text-center font-anton pt-16 pb-4 text-gray-900 dark:text-white">
        Are you ready to deliver your products over the world ?
      </h2>

      <p className="text-lg text-gray-600 dark:text-neutral-400 text-center pb-10">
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
                ${plan.highlight
                  ? "bg-purple-100 dark:bg-purple-900/30 scale-[1.03] dark:border-purple-800/50"
                  : "bg-white dark:bg-[#141414] hover:scale-[1.02] dark:border-neutral-800"
                }
              `}
            >
              <CardContent className="p-8 flex flex-col flex-1 gap-6">

                {/* HEADER */}
                <div className="flex flex-col items-center gap-2">
                  <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                    {plan.name}
                  </h3>

                  <p className="text-gray-700 dark:text-neutral-300">
                    {plan.price}
                  </p>
                </div>

                <div className="w-full h-px bg-gray-300 dark:bg-neutral-700" />

                {/* FEATURES */}
                <ul className="w-full flex flex-col gap-3 flex-1 mt-2">
                  {plan.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center gap-2 text-gray-700 dark:text-neutral-300"
                    >
                      <LuCheck className="w-5 h-5 text-purple-500 dark:text-purple-400" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* BUTTON */}
                <a href="https://app.cartova.dev" className="mt-auto text-black dark:text-white font-medium hover:opacity-70 flex items-center justify-center gap-2 transition-opacity">
                  Choose Plan
                  <LuArrowRight className="w-4 h-4" />
                </a>

              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

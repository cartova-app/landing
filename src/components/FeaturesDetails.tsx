"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Image from "next/image";

export default function FeaturesDetails() {
  const features = [
    {
      title: "Create your store",
      image:
        "/features/1.webp",
      bg: "bg-green-200 dark:bg-green-900/40",
      items: [
        "Free Responsive Themes",
        "In-page content editor",
        "Access to the CSS for Custom Editing",
        "Easily Add Product Categories",
      ],
    },
    {
      title: "Sell Your Product",
      image:
        "/features/2.jpeg",
      bg: "bg-green-200 dark:bg-green-900/40",
      items: [
        "Paypal + Stripe Payment Processing",
        "Unlimited Product Options",
        "Inventory + Order Management",
      ],
    },
    {
      title: "Grow your Business",
      image:
        "/features/3.jpg",
      bg: "bg-green-200 dark:bg-green-900/40",
      items: [
        "Simple Social Management",
        "At-a-Glance Reporting Tools",
        "Create Discounts + Send Newsletters",
      ],
    },
  ];

  return (
    <section className="bg-white dark:bg-[#0a0a0a] w-full flex flex-col items-center transition-colors duration-300">

      {/* MAIN TITLE WITH ANTON FONT */}
      <h2 className="text-4xl font-anton text-center pt-16 pb-12 text-gray-900 dark:text-white">
        Get Everything you need for your online store
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl w-full px-4 pb-16">
        {features.map((f, i) => (
          <motion.div
            key={i}
            className="h-full"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            viewport={{ once: true }}
          >
            <Card
              className="rounded-2xl shadow-md hover:shadow-xl transition-shadow ease-out duration-300 border-none dark:border dark:border-neutral-800 h-full min-h-[520px] flex flex-col bg-white dark:bg-[#141414]"
            >
              <CardContent className="p-6 flex flex-col items-center gap-6 flex-1">

                {/* GREEN BACKGROUND BLOB + TITLE ON TOP */}
                <div className="relative w-full flex flex-col items-center">

                  {/* BLOB SHAPE */}
                  <div
                    className={`absolute top-0 w-full h-[200px] ${f.bg}
                    rounded-[0px] rounded-tl-[100px] rounded-br-[100px]`}
                  />

                  {/* TITLE USING ANTON FONT */}
                  <h3 className="relative z-20 text-2xl text-gray-500 dark:text-neutral-400 font-anton text-center mt-6">
                    {f.title}
                  </h3>

                  {/* IMAGE */}
                  <Image
                    src={f.image}
                    alt={f.title}
                    width={400}
                    height={300}
                    className="relative z-10 mt-6 w-[85%] h-auto rounded-2xl shadow-md"
                  />
                </div>

                <ul className="w-full flex flex-col gap-3">
                  {f.items.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-gray-700 dark:text-neutral-300"
                    >
                      <Check className="w-5 h-5 text-green-600 dark:text-green-500 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { CircleCheck } from "lucide-react";

export default function FeaturesDetails() {
  const features = [
    {
      title: "Create your store",
      image:
        "https://www.themeignite.com/cdn/shop/files/IgnitePremiumHomeDecorThemeProductImage.png?v=1688475195",
      bg: "bg-[#A3F1BB]",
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
        "https://media.licdn.com/dms/image/v2/D4D22AQE9C4T-tK-I0A/feedshare-shrink_800/B4DZUiepKyHIAg-/0/1740040214654?e=2147483647&v=beta&t=P1diw4aUsJY3WBa3SY_VYT832wGatl0V29Nd9p9VIVw",
      bg: "bg-[#A3F1BB]",
      items: [
        "Paypal + Stripe Payment Processing",
        "Unlimited Product Options",
        "Inventory + Order Management",
      ],
    },
    {
      title: "Grow your Business",
      image:
        "https://i.pinimg.com/474x/fb/0b/52/fb0b52ceb841d168c9ae4554f0729736.jpg",
      bg: "bg-[#A3F1BB]",
      items: [
        "Simple Social Management",
        "At-a-Glance Reporting Tools",
        "Create Discounts + Send Newsletters",
      ],
    },
  ];

  return (
    <section className="bg-white w-full flex flex-col items-center">

      {/* MAIN TITLE WITH ANTON FONT */}
      <h2 className="text-4xl font-anton text-center pt-16 pb-12">
        Get Everything you need for your online store
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl w-full px-4 sm:px-6 lg:px-8 pb-16">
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
              className="rounded-2xl shadow-none hover:shadow-xl transition-shadow ease-out duration-300 border-none h-full min-h-[520px] flex flex-col"
            >
              <CardContent className="p-6 flex flex-col items-center gap-6 flex-1">

                {/* GREEN BACKGROUND BLOB + TITLE ON TOP */}
                <div className="relative w-full flex flex-col items-center">

                  {/* BLOB SHAPE */}
                  <div
                    className={`absolute top-0 w-full h-50 ${f.bg}
                    rounded-none rounded-tl-[100px] rounded-br-[100px]`}
                  />

                  {/* TITLE USING ANTON FONT */}
                  <h3 className="relative z-20 text-2xl text-[#494949] font-anton text-center mt-6">
                    {f.title}
                  </h3>

                  {/* IMAGE */}
                  <img
                    src={f.image}
                    alt={f.title}
                    className="relative z-10 mt-6 w-[85%] rounded-2xl shadow-md"
                  />
                </div>

                <ul className="w-full flex flex-col gap-3">
                  {f.items.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-gray-700"
                    >
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 text-white" strokeWidth={2} />
                      </div>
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

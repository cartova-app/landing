"use client";

import { Button } from "./ui/button";
import { LuArrowRight, LuShoppingCart, LuMousePointer2, LuCalendar } from "react-icons/lu";
import Image from "next/image";
import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="min-h-[100dvh] bg-[#F1F9FD] dark:bg-[#0a0a0a] overflow-hidden relative transition-colors duration-300">
      {/* Background gradient accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 via-transparent to-blue-50/30 dark:from-neutral-900/50 dark:via-transparent dark:to-neutral-900/30 pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-0 lg:py-16 relative z-10 h-full">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[calc(100dvh-4rem)] lg:min-h-0">

          {/* Left Content */}
          <div className="z-20 order-1 text-center lg:text-left pt-4 lg:pt-0">
            <div className="space-y-6 lg:space-y-8 max-w-lg mx-auto lg:mx-0 lg:max-w-xl lg:pl-12 xl:pl-18 2xl:pl-24">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: "easeOut" }}
              >
                <h1 className="text-[28px] sm:text-[32px] md:text-[36px] lg:text-[40px] xl:text-[44px] font-anton leading-tight text-black dark:text-white">
                  Custom E-commerce, zero Headaches:
                  <span className="block mt-1">Build Your Fully Flexible Store in Under 60 Minutes.</span>
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
                className="text-sm sm:text-base text-gray-600 dark:text-neutral-400 max-w-md mx-auto lg:mx-0"
              >
                The only platform combining the scalability of Custom Code with the
                simplicity of SaaS/CMS for high-growth merchants.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
                className="pt-2"
              >
                <Button variant="primary" className="w-full sm:w-auto" asChild>
                  <a href="https://app.cartova.dev">
                    Create your own store
                    <LuArrowRight className="w-4 h-4 ml-2" />
                  </a>
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.45, ease: "easeOut" }}
                className="pt-2 flex flex-col items-center lg:items-start"
              >
                <p className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-neutral-100">+100 k</p>
                <p className="text-gray-500 dark:text-neutral-500 text-sm">Active user</p>
                <div className="flex -space-x-2 mt-2">
                  <div className="w-8 h-8 rounded-full bg-blue-400 border-2 border-white dark:border-neutral-900 shadow-sm"></div>
                  <div className="w-8 h-8 rounded-full bg-yellow-400 border-2 border-white dark:border-neutral-900 shadow-sm"></div>
                  <div className="w-8 h-8 rounded-full bg-pink-400 border-2 border-white dark:border-neutral-900 shadow-sm"></div>
                  <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-neutral-800 border-2 border-white dark:border-neutral-900 shadow-sm flex items-center justify-center text-xs text-purple-600 dark:text-neutral-400 font-medium">+</div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Side - Mockup Images */}
          <div className="relative z-10 order-2 w-full lg:w-auto flex-1 lg:flex-none flex items-end lg:items-center justify-center lg:justify-end">
            <div className="relative w-full lg:w-auto">

              {/* Floating Icons - Hidden on mobile for cleaner look */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="absolute -top-2 sm:-top-4 right-[20%] sm:right-1/3 z-30 hidden sm:block"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 dark:bg-neutral-800 rounded-xl flex items-center justify-center shadow-lg shadow-purple-200/50 dark:shadow-black/30"
                >
                  <LuShoppingCart className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600 dark:text-purple-400" />
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="absolute top-[15%] sm:top-1/4 left-0 sm:-left-4 lg:-left-8 z-30 hidden sm:block"
              >
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                  className="w-9 h-9 sm:w-10 sm:h-10 bg-white dark:bg-neutral-800 rounded-lg flex items-center justify-center shadow-lg shadow-gray-200/50 dark:shadow-black/30"
                >
                  <LuMousePointer2 className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700 dark:text-neutral-300" />
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="absolute bottom-[40%] left-[5%] sm:left-0 z-30 hidden md:block"
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="w-9 h-9 sm:w-10 sm:h-10 bg-white dark:bg-neutral-800 rounded-lg flex items-center justify-center shadow-lg shadow-gray-200/50 dark:shadow-black/30"
                >
                  <LuMousePointer2 className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700 dark:text-neutral-300 rotate-180" />
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.9 }}
                className="absolute bottom-[25%] left-[15%] sm:left-1/4 z-30 hidden sm:block"
              >
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                  className="w-10 h-10 sm:w-11 sm:h-11 bg-green-100 dark:bg-neutral-800 rounded-xl flex items-center justify-center shadow-lg shadow-green-200/50 dark:shadow-black/30"
                >
                  <LuCalendar className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 dark:text-green-400" />
                </motion.div>
              </motion.div>

              {/* Main Mockup Image */}
              <motion.div
                initial={{ opacity: 0, y: 60, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="relative w-full lg:mr-[-80px] xl:mr-[-120px] 2xl:mr-[-160px]"
              >
                {/* Soft glow behind image */}
                <div className="absolute w-screen inset-0 bg-gradient-to-t from-[#F1F9FD] dark:from-[#0a0a0a] via-transparent to-transparent lg:hidden pointer-events-none z-10" />

                <Image
                  src="/HeroMockup.png"
                  alt="Cartova Dashboard Preview"
                  width={900}
                  height={800}
                  className="object-contain w-full max-w-[100vw] sm:max-w-none sm:w-[90vw] md:w-[80vw] lg:w-[550px] xl:w-[650px] 2xl:w-[750px] h-auto mx-auto lg:mx-0"
                  priority
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
      {/* Bottom fade for mobile - seamless transition */}
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#F1F9FD] dark:from-[#0a0a0a] to-transparent lg:hidden pointer-events-none z-20" />
    </section>
  );
}
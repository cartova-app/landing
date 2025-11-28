"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Lock, Database, Home, Wallet } from "lucide-react";

export default function FeaturesSection() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 gap-6 p-10">

      {/* Feature 1 */}
      <Card
        className={`rounded-2xl border-0 bg-gradient-to-br from-green-200 to-green-300
          transition-all duration-300 ease-out
          hover:shadow-xl hover:scale-[1.03] hover:-translate-y-1
          cursor-pointer group
        `}
        style={{ width: "100%" }}
      >
        <CardContent className="flex flex-col items-center text-center p-10 space-y-4">
          <div
            className={`flex items-center justify-center w-16 h-16 rounded-full shadow 
            transition-all duration-300 ease-out bg-green-300/70
            group-hover:scale-110 group-hover:shadow-lg
            `}
          >
            <span
              className="transition-transform duration-300 ease-out
              group-hover:-translate-y-1"
            >
              <Lock className="w-10 h-10" />
            </span>
          </div>
          <p className="text-lg font-medium text-gray-800">
            Create your online store instantly—no technical skills needed
          </p>
        </CardContent>
      </Card>

      {/* Feature 2 */}
      <Card
        className={`rounded-2xl border-0 bg-gray-100
          transition-all duration-300 ease-out
          hover:shadow-xl hover:scale-[1.03] hover:-translate-y-1
          cursor-pointer group
        `}
        style={{ width: "100%" }}
      >
        <CardContent className="flex flex-col items-center text-center p-10 space-y-4">
          <div
            className={`flex items-center justify-center w-16 h-16 rounded-full shadow 
            transition-all duration-300 ease-out bg-purple-200/80
            group-hover:scale-110 group-hover:shadow-lg
            `}
          >
            <span
              className="transition-transform duration-300 ease-out
              group-hover:-translate-y-1"
            >
              <Wallet className="w-10 h-10" />
            </span>
          </div>
          <p className="text-lg font-medium text-gray-800">
            Manage products, orders, payments, and shipping from one smart dashboard
          </p>
        </CardContent>
      </Card>

      {/* Feature 3 */}
      <Card
        className={`rounded-2xl border-0 bg-gray-100
          transition-all duration-300 ease-out
          hover:shadow-xl hover:scale-[1.03] hover:-translate-y-1
          cursor-pointer group
        `}
        style={{ width: "100%" }}
      >
        <CardContent className="flex flex-col items-center text-center p-10 space-y-4">
          <div
            className={`flex items-center justify-center w-16 h-16 rounded-full shadow 
            transition-all duration-300 ease-out bg-purple-200/80
            group-hover:scale-110 group-hover:shadow-lg
            `}
          >
            <span
              className="transition-transform duration-300 ease-out
              group-hover:-translate-y-1"
            >
              <Database className="w-10 h-10" />
            </span>
          </div>
          <p className="text-lg font-medium text-gray-800">
            Developers build faster with modular backend services and clean APIs
          </p>
        </CardContent>
      </Card>

      {/* Feature 4 */}
      <Card
        className={`rounded-2xl border-0 bg-yellow-100
          transition-all duration-300 ease-out
          hover:shadow-xl hover:scale-[1.03] hover:-translate-y-1
          cursor-pointer group
        `}
        style={{ width: "100%" }}
      >
        <CardContent className="flex flex-col items-center text-center p-10 space-y-4">
          <div
            className={`flex items-center justify-center w-16 h-16 rounded-full shadow 
            transition-all duration-300 ease-out bg-yellow-200/80
            group-hover:scale-110 group-hover:shadow-lg
            `}
          >
            <span
              className="transition-transform duration-300 ease-out
              group-hover:-translate-y-1"
            >
              <Home className="w-10 h-10" />
            </span>
          </div>
          <p className="text-lg font-medium text-gray-800">
            A unified platform designed for seamless scaling and digital growth
          </p>
        </CardContent>
      </Card>

    </section>
  );
}

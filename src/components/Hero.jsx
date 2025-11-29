import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="min-h-screen bg-[#F1F9FD] overflow-hidden relative">
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-20 items-center">

          {/* Left Content */}
          <div className="space-y-8 z-20 col-span-2">
            <div className="space-y-4">
              <h3 className="text-[40px] leading-[48px] font-bold text-gray-800">
                Custom E-commerce, zero Headaches:
                Build Your Fully Flexible Store in Under 60 Minutes.
              </h3>
            </div>

            <p className="text-lg text-gray-600 max-w-2xl">
              The only platform combining the scalability of Custom Code with the
              simplicity of SaaS/CMS for high-growth merchants.
            </p>

            <div className="pt-4">
              <Button variant="primary">
                Create your own store
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            <Image
              src="/states.png"
              alt="Hero Stats"
              width={92}
              height={80}
              className="object-contain "
            />
          </div>

          {/* Right Side - Image positioned to touch right edge */}
          <div className="relative z-20 flex justify-end">
            <div className="relative lg:mr-[-120px] xl:mr-[-180px]">
              <div className="relative w-[520px] h-[520px] rounded-full overflow-hidden bg-gradient-to-br from-white/90 to-gray-100/80 backdrop-blur-sm flex items-center justify-center shadow-2xl shadow-white/50">
                <Image
                  src="/HeroMockup.png"
                  alt="Hero Image"
                  width={500}
                  height={500}
                  className="object-contain p-8 filter brightness-110 contrast-105 saturate-110"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
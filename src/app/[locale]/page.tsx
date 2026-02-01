import { FeaturesDetails } from '@/components/FeaturesDetails';
import { PricingPlans } from '@/components/PricingPlans';
import { PartnersSection } from '@/components/PartnersSection';
import { Navbar } from '@/components/Navbar';
import { FAQ } from '@/components/FAQ';
import { CTA } from '@/components/CTA';
import { HeroSection } from '@/components/Hero';
import { FeaturesSection } from '@/components/FeatuersSection';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <div className='min-h-screen bg-[#F1F9FD] dark:bg-[#0a0a0a] transition-colors duration-300'>
      <Navbar />
      <HeroSection />
      <PartnersSection />
      <FeaturesSection />
      <FeaturesDetails />
      <PricingPlans />
      <CTA />
      <FAQ />
      <Footer />
    </div>
  );
}

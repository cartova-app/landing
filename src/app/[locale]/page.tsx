import Hero from '@/components/Hero';
import FeatuersSection from '@/components/FeatuersSection';
import FeaturesDetails from '@/components/FeaturesDetails';
import PricingPlans from '@/components/PricingPlans';
import PromoBanner from '@/components/PromoBanner';
import Footer from '@/components/Footer';
import PaymentsSection from '@/components/PaymentsSection';
import { Navbar } from '@/components/Navbar';
import FeaturesCarousel from '@/components/FeaturesCarousel';
import FAQ from '@/components/FAQ';

export default function Home() {
  return (
    <div className='min-h-screen bg-[#F1F9FD] dark:bg-[#0a0a0a] transition-colors duration-300'>
      <Navbar />
      <Hero />
      <PaymentsSection />
      <FeatuersSection />
      <FeaturesDetails />
      <PricingPlans />
      <PromoBanner />
      <FeaturesCarousel />
      <FAQ />
      <Footer />
    </div>
  );
}

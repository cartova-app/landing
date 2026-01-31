import Hero from '@/components/Hero';
import { FeatureCard } from '@/components/FeatureCard';
import { cn } from "@/lib/utils";
import { useTranslations } from 'next-intl';
import FeatuersSection from '@/components/FeatuersSection';
import FeaturesDetails from '@/components/FeaturesDetails';
import PricingPlans from '@/components/PricingPlans';
import PromoBanner from '@/components/PromoBanner';
import Footer from '@/components/Footer';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import PaymentsSection from '@/components/PaymentsSection';
import { LuArrowRight } from 'react-icons/lu';
import { Navbar } from '@/components/Navbar';


export default function Home() {
  const t = useTranslations('features');

  const features = [
    {
      title: t('feature1.title'),
      description: t('feature1.description'),
    },
    {
      title: t('feature2.title'),
      description: t('feature2.description'),
    },
    {
      title: t('feature3.title'),
      description: t('feature3.description'),
    },
  ];

  const faqs = [
    {
      question: "Can I build my store by myself or need to develop?",
      answer:
        "NO. You can build your website totally by yourself with simple steps and fully flexible etc.",
    },
    {
      question: "How long does it take to build a custom website?",
      answer:
        "Depending on your needs, it can take from a few days to 4 weeks. Simple stores go live in 2–5 days.",
    },
    {
      question: "Can you redesign my existing website?",
      answer:
        "Yes! We specialize in modern, fast-loading, conversion-focused redesigns.",
    },
    {
      question: "Do you offer ongoing support after launch?",
      answer:
        "Absolutely. We offer monthly maintenance & support plans tailored to your needs.",
    },
    {
      question: "How much does a website cost?",
      answer:
        "Starting from $999 one-time or flexible monthly plans with $0 upfront.",
    },
  ];

  return (
    <div className='min-h-screen bg-[#F1F9FD] dark:bg-[#0a0a0a] transition-colors duration-300'>
      <Navbar />
      <Hero />
      <PaymentsSection />
      <FeatuersSection />
      <FeaturesDetails />
      <PricingPlans />
      <PromoBanner />

      {/* Enhanced Features Carousel Section */}
      <section className='relative bg-gradient-to-br from-gray-50/40 via-white to-purple-50/30 dark:from-[#0a0a0a] dark:via-[#0f0f0f] dark:to-[#0a0a0a] overflow-hidden transition-colors duration-300'>
        {/* Background decoration */}
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] dark:opacity-[0.05]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-gray-200/20 dark:bg-neutral-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200/20 dark:bg-neutral-500/5 rounded-full translate-y-1/2 -translate-x-1/2" />

        <div className='container mx-auto px-6 py-16 relative z-10'>
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className='text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-neutral-100 dark:to-white bg-clip-text text-transparent'>
              {t('title')}
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-purple-500 to-yellow-400 mx-auto rounded-full" />
          </div>

          <Carousel className='w-full max-w-6xl mx-auto pb-16'>
            <CarouselContent className="-ml-4">
              {features.map((feature, idx) => (
                <CarouselItem key={idx} className='pl-4 md:basis-1/2 lg:basis-1/3'>
                  <div className="h-full transform transition-all duration-300 hover:scale-[1.02]">
                    <FeatureCard
                      title={feature.title}
                      description={feature.description}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-12 lg:-left-16 shadow-lg hover:shadow-xl transition-shadow border-2" />
            <CarouselNext className="hidden md:flex -right-12 lg:-right-16 shadow-lg hover:shadow-xl transition-shadow border-2" />
          </Carousel>
        </div>
      </section>

      {/* Enhanced FAQ Section */}
      <section className="relative bg-gradient-to-b from-white via-gray-50/20 to-white dark:from-[#0a0a0a] dark:via-[#0f0f0f] dark:to-[#0a0a0a] overflow-hidden transition-colors duration-300">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] dark:opacity-[0.05]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-gray-100/30 to-purple-100/30 dark:from-neutral-500/5 dark:to-neutral-500/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 py-16 max-w-4xl relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 dark:from-white dark:via-neutral-100 dark:to-white bg-clip-text text-transparent">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600 dark:text-neutral-400 mt-4">
              Everything you need to know about building your store
            </p>
          </div>

          <Accordion type="single" collapsible defaultValue="item-0" className="w-full space-y-6 mb-12">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className={cn(
                  "overflow-hidden rounded-2xl border border-gray-200/60 dark:border-neutral-700/40 bg-white/80 dark:bg-neutral-800/50 backdrop-blur-sm shadow-lg shadow-gray-200/50 dark:shadow-black/30",
                  "transition-all duration-300 hover:shadow-xl hover:shadow-gray-300/50 dark:hover:shadow-black/40 hover:border-gray-300/60 dark:hover:border-neutral-600/40",
                  "data-[state=open]:shadow-xl data-[state=open]:shadow-gray-200/50 dark:data-[state=open]:shadow-black/30 data-[state=open]:border-gray-400/60 dark:data-[state=open]:border-neutral-500/50",
                  "data-[state=open]:ring-2 data-[state=open]:ring-gray-500/20 dark:data-[state=open]:ring-neutral-400/20"
                )}
              >
                <AccordionTrigger
                  className={cn(
                    "px-6 py-6 text-left text-lg font-semibold text-gray-900 dark:text-white",
                    "hover:bg-gradient-to-r hover:from-gray-50/50 hover:to-purple-50/30 dark:hover:from-neutral-700/30 dark:hover:to-neutral-700/30 hover:no-underline",
                    "data-[state=open]:bg-gradient-to-r data-[state=open]:from-gray-50/70 data-[state=open]:to-purple-50/40 dark:data-[state=open]:from-neutral-700/40 dark:data-[state=open]:to-neutral-700/40",
                    "flex justify-between items-center gap-4 transition-all duration-300"
                  )}
                >
                  <span className="pr-4">{faq.question}</span>
                </AccordionTrigger>

                <AccordionContent className="px-6 pb-6 pt-2">
                  <p className="text-gray-700 dark:text-neutral-300 leading-relaxed text-base border-l-4 border-purple-500/30 dark:border-purple-400/30 pl-4">
                    {faq.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="text-center pb-16">
            <p className="text-gray-600 dark:text-neutral-400 mb-4">Still have questions?</p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-semibold transition-colors group"
            >
              Get in touch with our team
              <LuArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

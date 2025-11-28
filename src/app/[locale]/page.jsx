import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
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
    <div className='min-h-screen bg-linear-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-950 text-gray-800 dark:text-gray-100 transition-colors duration-300'>
      <Header />
      <Hero />
      <FeatuersSection />
      <FeaturesDetails />
      <PricingPlans />
      <PromoBanner />

      <section className='container mx-auto px-6 py-16'>
        <h2 className='text-3xl md:text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white'>
          {t('title')}
        </h2>
        <Carousel className='w-full max-w-5xl mx-auto'>
          <CarouselContent>
            {features.map((feature, idx) => (
              <CarouselItem key={idx} className='md:basis-1/2 lg:basis-1/3'>
                <FeatureCard
                  title={feature.title}
                  description={feature.description}
                />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </section>
      <section className="py-16 lg:py-24 bg-gradient-to-b from-white to-blue-50/30">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-center text-4xl lg:text-5xl font-bold mb-12">
            FAQ
          </h2>

          <Accordion type="single" collapsible defaultValue="item-0" className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className={cn(
                  "overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm",
                  "transition-all hover:shadow-md data-[state=open]:shadow-md"
                )}
              >
                <AccordionTrigger
                  className={cn(
                    "px-6 py-5 text-left text-lg font-medium text-gray-800",
                    "hover:bg-gray-50/70 hover:no-underline",
                    "data-[state=open]:bg-gray-50/50",
                    "flex justify-between items-center gap-4"
                  )}
                >
                  {faq.question}
                </AccordionTrigger>

                <AccordionContent className="px-6 pb-5 pt-2">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <Footer />
    </div>
  );
}

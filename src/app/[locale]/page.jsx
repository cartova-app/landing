import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { FeatureCard } from '@/components/FeatureCard';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { useTranslations } from 'next-intl';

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

  return (
    <div className='min-h-screen bg-linear-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-950 text-gray-800 dark:text-gray-100 transition-colors duration-300'>
      <Header />
      <Hero />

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
    </div>
  );
}

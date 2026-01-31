"use client";

import { useTranslations } from 'next-intl';
import { FeatureCard } from '@/components/FeatureCard';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from '@/components/ui/carousel';

export default function FeaturesCarousel() {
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
    );
}

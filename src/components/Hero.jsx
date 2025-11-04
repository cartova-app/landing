'use client';

import { Button } from '@/components/ui/button';
import { useTranslations } from 'next-intl';

export function Hero() {
  const t = useTranslations('hero');

  return (
    <section className='flex flex-col justify-center items-center text-center mt-20 space-y-6 px-6'>
      <h1 className='text-4xl md:text-6xl font-bold tracking-tight text-gray-900 dark:text-white'>
        {t('title')}
      </h1>
      <p className='max-w-2xl text-gray-600 dark:text-gray-300 text-lg'>
        {t('description')}
      </p>
      <Button variant='primary' className='mt-4'>
        {t('exploreNow')}
      </Button>
    </section>
  );
}

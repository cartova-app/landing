'use client';

import { usePathname, useRouter } from '@/i18n/routing';
import { useLocale } from 'next-intl';
import { Button } from '@/components/ui/button';
import { LuGlobe } from 'react-icons/lu';

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggleLocale = () => {
    const newLocale = locale === 'en' ? 'ar' : 'en';
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <Button
      variant='ghost'
      size='sm'
      onClick={toggleLocale}
      className='flex items-center gap-2'
      aria-label='Toggle language'
    >
      <LuGlobe className='w-4 h-4' />
      <span className='text-sm font-medium'>{locale === 'en' ? 'AR' : 'EN'}</span>
    </Button>
  );
}

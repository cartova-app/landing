'use client';

import { Button } from '@/components/ui/button';
import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { LanguageSwitcher } from './LanguageSwitcher';

const navigationLinks = [
  { titleKey: 'nav.home', href: '/' },
  { titleKey: 'nav.about', href: '/about' },
  { titleKey: 'nav.services', href: '/services' },
  { titleKey: 'nav.pricing', href: '/pricing' },
  { titleKey: 'nav.contact', href: '/contact' },
];

export function Header() {
  const t = useTranslations();

  return (
    <header className='container mx-auto px-6 py-4 flex justify-between items-center border-b border-gray-200 dark:border-gray-800 backdrop-blur-md sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80'>
      {/* Logo */}
      <Link href='/' className='flex items-center gap-2 group'>
        <Image
          src='/logo.svg'
          alt={t('common.logoAlt')}
          width={120}
          height={60}
          priority
          className='transition-transform duration-300 group-hover:scale-105 dark:invert'
        />
      </Link>

      {/* Navigation */}
      <nav aria-label='Main Navigation'>
        <ul className='hidden md:flex items-center gap-8'>
          {navigationLinks.map((link, idx) => (
            <li key={idx}>
              <Link
                href={link.href}
                className='relative font-inter font-medium text-[17px] leading-[120%] tracking-tight
                  text-gray-700 dark:text-gray-200
                  after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-blue-600 dark:after:bg-blue-400
                  hover:after:w-full after:transition-all after:duration-300
                  hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200'
              >
                {t(link.titleKey)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Actions */}
      <div className='flex items-center gap-3'>
        <LanguageSwitcher />
        <Button
          variant='ghost'
          className='font-medium text-gray-700 hover:text-blue-600 dark:text-gray-200 dark:hover:text-blue-400'
        >
          {t('nav.login')}
        </Button>
        <Button variant='primary'>{t('nav.getStarted')}</Button>
      </div>
    </header>
  );
}

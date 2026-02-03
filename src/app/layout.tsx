import './globals.css';
import { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://cartova.dev'),
  title: {
    default: 'Cartova - Build Your E-commerce Store in Under 60 Minutes',
    template: '%s | Cartova',
  },
  description:
    'The only platform combining the scalability of Custom Code with the simplicity of SaaS/CMS. Create your fully flexible online store with zero headaches.',
  keywords: [
    'e-commerce',
    'online store',
    'e-commerce platform',
    'create online store',
    'build online shop',
    'digital commerce',
    'e-commerce solution',
    'SaaS e-commerce',
  ],
  authors: [{ name: 'Cartova' }],
  creator: 'Cartova',
  publisher: 'Cartova',
  icons: {
    icon: '/logo-tab.svg',
    shortcut: '/logo-tab.svg',
    apple: '/logo-tab.svg',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://cartova.dev',
    siteName: 'Cartova',
    title: 'Cartova - Build Your E-commerce Store in Under 60 Minutes',
    description:
      'The only platform combining the scalability of Custom Code with the simplicity of SaaS/CMS. Create your fully flexible online store with zero headaches.',
    images: [
      {
        url: '/HeroMockup.png',
        width: 1200,
        height: 630,
        alt: 'Cartova E-commerce Platform Dashboard',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cartova - Build Your E-commerce Store in Under 60 Minutes',
    description:
      'The only platform combining the scalability of Custom Code with the simplicity of SaaS/CMS. Create your fully flexible online store with zero headaches.',
    images: ['/HeroMockup.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}


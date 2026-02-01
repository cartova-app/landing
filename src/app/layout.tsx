import './globals.css';

export const metadata = {
  title: 'Cartova - Build Powerful Digital Experiences',
  description:
    'Build powerful digital experiences with modern tools and clean design principles. A modern landing page for your business.',
  icons: {
    icon: '/logo-tab.svg',        // tab icon
    shortcut: '/logo-tab.svg',    // shortcut icon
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


import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://raman-resume.vercel.app'),
  title: 'Raman Kumar | WordPress & Shopify Developer | E-Commerce Specialist',
  description: 'Portfolio of Raman Kumar, WordPress and Shopify Developer with 4+ years of experience based in Ahmedabad, Gujarat. Specialized in Elementor Pro, ACF, Shopify Liquid, React.js, Next.js, Speed Optimization, and high-converting e-commerce stores.',
  keywords: ['Raman Kumar', 'WordPress Developer', 'Shopify Developer', 'Liquid Developer', 'Elementor Pro', 'Ahmedabad Web Developer', 'WooCommerce', 'Next.js Developer', 'ATS Resume'],
  authors: [{ name: 'Raman Kumar', url: 'mailto:developerraman10@gmail.com' }],
  icons: {
    icon: '/icon.png',
    shortcut: '/icon.png',
    apple: '/icon.png',
  },
  openGraph: {
    title: 'Raman Kumar | WordPress & Shopify Developer in Ahmedabad',
    description: 'Explore 43+ live websites and Shopify storefronts delivered by Raman Kumar. Specialized in WordPress, Shopify Liquid, WooCommerce, and high-performance web systems.',
    url: 'https://raman-resume.vercel.app',
    siteName: 'Raman Kumar Portfolio',
    images: [
      {
        url: '/raman-kumar.jpg',
        width: 480,
        height: 640,
        alt: 'Raman Kumar - WordPress & Shopify Developer',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-white text-slate-900 font-sans antialiased selection:bg-blue-100 selection:text-blue-900" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}


import type { Metadata } from 'next';
import './globals.css';
import ElasticScrollOverlay from '@/components/shared/elastic-scroll-overlay';
import SmoothScroll from '@/components/shared/smooth-scroll';
import WhatsAppFloatingButton from '@/components/shared/WhatsAppFloatingButton';
import LocalBusinessSchema from '@/components/seo/local-business-schema';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.siddharthaconsultant.com'),

  title: {
    default:
      'Siddhartha Architect & Consultant | Architecture & Construction Consultancy in Nepal',
    template: '%s | Siddhartha Architect & Consultant',
  },

  description:
    'Professional architectural design, structural engineering, interior space planning, and construction consultancy in Butwal, Lumbini, Nepal. Transform your dream spaces into reality.',

  applicationName: 'Siddhartha Architect & Consultant',

  category: 'Architecture and Construction',

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },

  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Siddhartha Architect & Consultant',
    title:
      'Siddhartha Architect & Consultant | Architecture & Construction Consultancy in Nepal',
    description:
      'Explore professional architectural design, structural engineering, interior planning, and construction consultancy services in Butwal, Nepal.',
  },

  twitter: {
    card: 'summary_large_image',
    title:
      'Siddhartha Architect & Consultant | Architecture & Construction Consultancy',
    description:
      'Professional architecture, structural engineering, interior design and construction consultancy in Nepal.',
  },

  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '192x192' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="min-h-screen bg-white text-ink antialiased selection:bg-accent/15 selection:text-accent"
        suppressHydrationWarning
      >
        <SmoothScroll />

        <LocalBusinessSchema />

        {children}

        <ElasticScrollOverlay />
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import './globals.css';
import ElasticScrollOverlay from '@/components/shared/elastic-scroll-overlay';
import SmoothScroll from '@/components/shared/smooth-scroll';
import WhatsAppFloatingButton from '@/components/shared/WhatsAppFloatingButton';

export const metadata: Metadata = {
  title: {
    default: 'Siddhartha Architect & Consultant | Architecture & Construction Consultancy in Nepal',
    template: '%s | Siddhartha Architect & Consultant',
  },
  description:
    'Premier architectural design, structural engineering, interior space planning, and construction consultancy in Kathmandu and Butwal, Nepal.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '192x192' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-white text-ink antialiased selection:bg-accent/15 selection:text-accent" suppressHydrationWarning>
        <SmoothScroll />
        {children}
        <ElasticScrollOverlay />
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}

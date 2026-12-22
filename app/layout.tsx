import type { Metadata } from 'next';
import './globals.css';
import WhatsAppFloatingButton from '@/components/shared/WhatsAppFloatingButton';

export const metadata: Metadata = {
  title: {
    default: 'Siddhartha Consultant and Architect | Civil Engineering in Nepal',
    template: '%s | Siddhartha Consultant and Architect',
  },
  description: 'Civil engineering, architectural planning and construction consultancy in Kathmandu and Butwal, Nepal.',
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
      <body suppressHydrationWarning>
        {children}
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}

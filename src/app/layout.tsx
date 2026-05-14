import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { Toaster } from 'react-hot-toast';
import Providers from '@/components/Providers';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'FrameCraft Studio — Premium Video Editing',
    template: '%s | FrameCraft Studio',
  },
  description:
    'FrameCraft Studio is a premium video editing agency crafting cinematic stories for brands, creators, and businesses worldwide.',
  keywords: ['video editing', 'video production', 'motion graphics', 'cinematic', 'portfolio'],
  authors: [{ name: 'FrameCraft Studio' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://framecraftstudio.com',
    siteName: 'FrameCraft Studio',
    title: 'FrameCraft Studio — Premium Video Editing',
    description: 'Premium video editing agency crafting cinematic stories.',
    images: [{ url: '/images/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FrameCraft Studio',
    description: 'Premium video editing agency.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}>
        <div className="cursor-glow" id="cursor-glow" />
        <Providers>
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: 'hsl(222 40% 8%)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: 'white',
                borderRadius: '12px',
                padding: '12px 16px',
                fontSize: '14px',
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}

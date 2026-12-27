import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ChatWidget from '@/components/chat/ChatWidget';
import PublicOnly from '@/components/layout/PublicOnly';
import AccountProvider from '@/components/account/AccountProvider';
import Script from 'next/script';
import { GA_MEASUREMENT_ID, GOOGLE_SITE_VERIFICATION } from '@/lib/tracking';
import { Manrope, DM_Sans, DM_Mono, Playfair_Display } from 'next/font/google';
import './globals.css';
import './gpt.css';
import './biscayne.css';
import './next.css';

// Self-hosted by Next with size-matched fallbacks, so text no longer jumps when the web fonts arrive
// (the Google Fonts stylesheet with display=swap caused layout shift, worst on phones).
// Redesign (Dec 2026): Manrope for headings, DM Sans for text, DM Mono for labels and measurements
const display = Manrope({ subsets: ['latin'], weight: ['500', '600', '700', '800'], variable: '--font-display', display: 'swap' });
const sans = DM_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-sans', display: 'swap' });
const mono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });
// Biscayne (Dec 2026): Playfair Display italic for the one accented phrase in the home headline
const accent = Playfair_Display({ subsets: ['latin'], weight: ['400'], style: ['italic'], variable: '--font-accent', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://preconstructionmiami.net'),
  title: {
    default: 'Pre-Construction Condos in Miami | PreConstructionMiami',
    template: '%s | PreConstructionMiami',
  },
  description: 'Browse 150+ pre-construction condos across Miami and South Florida on a 3D map. Prices from $350K. Brickell, Miami Beach, Edgewater and more.',
  alternates: {
    canonical: 'https://preconstructionmiami.net',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://preconstructionmiami.net',
    siteName: 'PreConstructionMiami.net',
    title: 'Pre-Construction Condos in Miami | PreConstructionMiami.net',
    description: 'Access 150+ pre-construction condo developments across Miami and South Florida.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'PreConstructionMiami.net - Miami Pre-Construction Condo Marketplace',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pre-Construction Condos in Miami | PreConstructionMiami.net',
    description: 'Access 150+ pre-construction condo developments across Miami and South Florida.',
    images: ['/og-image.png'],
  },
  ...(GOOGLE_SITE_VERIFICATION ? { verification: { google: GOOGLE_SITE_VERIFICATION } } : {}),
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
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable} ${accent.variable}`}>
      <head>
        <link rel="preconnect" href="https://api.mapbox.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://events.mapbox.com" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#F3F2ED" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className="bg-bg text-text-primary">
        <AccountProvider>
          <PublicOnly><Navbar /></PublicOnly>
          <main className="min-h-screen">{children}</main>
          <PublicOnly><Footer /></PublicOnly>
        </AccountProvider>
        <PublicOnly><ChatWidget /></PublicOnly>
        {GA_MEASUREMENT_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`} strategy="afterInteractive" />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}

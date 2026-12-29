import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { SITE, SEO } from '@/src/config/site.js';
import AnnouncementBar from '@/components/AnnouncementBar';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import ChatHub from '@/components/ChatHub';
import { CartProvider } from '@/components/CartContext';

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${SITE.domain}`),
  title: {
    default: 'Bengal Kittens for Sale Near Me | Elite Bengal Cattery',
    template: `%s | ${SITE.name}`,
  },
  description:
    'Find Bengal kittens for sale near me ($500–$1,500). Purebred leopard, snow, silver & black Bengal kittens with free delivery to OH, FL, NY & all USA.',
  keywords: [...SEO.primaryKeywords, ...SEO.usaKeywords, ...SEO.findKeywords],
  authors: [{ name: SITE.name, url: `https://${SITE.domain}/` }],
  creator: SITE.name,
  publisher: SITE.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: SITE.name,
    title: 'Bengal Kittens for Sale Near Me | Elite Bengal Cattery',
    description:
      'Find Bengal kittens for sale near me ($500–$1,500). Purebred leopard, snow, silver & black Bengal kittens with free delivery to OH, FL, NY & all USA.',
    url: `https://${SITE.domain}/`,
    images: [
      {
        url: '/images/bengal_hero_kittens.jpg',
        width: 1200,
        height: 800,
        alt: 'Bengal Kittens for Sale Near Me — Purebred Leopard, Snow, White & Silver Bengal Cats',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bengal Kittens for Sale Near Me | Elite Bengal Cattery',
    description:
      'Compare Bengal kittens price ($500–$1,500) & leopard Bengal cat price. Free delivery to Ohio, Florida, New York, NYC & all 50 US states.',
    images: ['/images/bengal_hero_kittens.jpg'],
  },
  alternates: {
    canonical: `https://${SITE.domain}/`,
    languages: {
      'en-US': `https://${SITE.domain}/`,
    },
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
  verification: {
    google: SITE.gscVerification || undefined,
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/images/logo.png',
  },
  other: {
    'og:updated_time': new Date().toISOString(),
    'geo.region': 'US-NC',
    'geo.placename': 'North Carolina, United States',
    'geo.position': '35.7796;-78.6382',
    ICBM: '35.7796, -78.6382',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang={SITE.locale}
      className={`${playfairDisplay.variable} ${plusJakartaSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script src="/js/webmcp.js" defer></script>
      </head>
      <body className="bg-[#F4F7F9] text-[#182026] font-sans min-h-screen flex flex-col antialiased">
        <CartProvider>
          <AnnouncementBar />
          <Nav />
          <div className="flex-1">
            {children}
          </div>
          <Footer />
          <CartDrawer />
          <ChatHub />
        </CartProvider>
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import './globals.css';
import { SITE, SEO } from '@/src/config/site.js';
import AnnouncementBar from '@/components/AnnouncementBar';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import ChatHub from '@/components/ChatHub';
import { CartProvider } from '@/components/CartContext';

export const metadata: Metadata = {
  metadataBase: new URL(`https://${SITE.domain}`),
  title: {
    default: 'Bengal Cats and Kittens for Sale | Elite Bengal Cattery',
    template: `%s | ${SITE.name}`,
  },
  description:
    'Buy purebred Bengal cats and kittens for sale from a TICA-registered USA Bengal cats breeder. Snow Bengal cats, $700–$2,000 prices & US delivery.',
  keywords: [...SEO.primaryKeywords, ...SEO.usaKeywords],
  authors: [{ name: SITE.name, url: `https://${SITE.domain}/` }],
  creator: SITE.name,
  publisher: SITE.name,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: SITE.name,
    title: 'Bengal Cats and Kittens for Sale | Elite Bengal Cattery',
    description:
      'Explore purebred Bengals for sale & Bengal cats for adoption ($700–$2,000). TICA Bengal cats breeder offering Snow Bengal cats & US near-me delivery.',
    url: `https://${SITE.domain}/`,
    images: [
      {
        url: '/images/bengal_hero_kittens.jpg',
        width: 1200,
        height: 800,
        alt: 'Elite Bengal Cats and Kittens for Sale with Vivid Rosettes',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bengal Cats and Kittens for Sale | Elite Bengal Cattery',
    description:
      'Buy a Bengal cat from a trusted USA Bengal cats breeder. Snow Bengal cats, Brown Rosetted & Silver kittens ($700–$2,000) with US flight delivery.',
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
    <html lang={SITE.locale} suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script src="/js/webmcp.js" defer></script>
      </head>
      <body className="bg-[#FAF7F2] text-[#1E1B18] min-h-screen flex flex-col antialiased">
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

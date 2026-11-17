import { SITE, SEO } from '@/src/config/site.js';
import JsonLd from '@/components/JsonLd';
import SearchClient from './SearchClient';
import { Suspense } from 'react';

export const metadata = {
  title: 'Search Bengals & Kittens for Sale',
  description:
    'Search available purebred Bengal cats and kittens for sale, Snow Bengal cats, coat colors, prices ($700–$2,000), and USA adoption guides.',
  keywords: [...SEO.primaryKeywords, ...SEO.usaKeywords],
  openGraph: {
    title: 'Search Bengals & Kittens for Sale | Elite Bengal Cattery',
    description:
      'Search available purebred Bengal cats and kittens for sale, Snow Bengal cats, coat colors, prices ($700–$2,000), and USA adoption guides.',
    url: `https://${SITE.domain}/search/`,
    locale: 'en_US',
    images: [{ url: '/images/bengal_hero_kittens.jpg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Search Bengals & Kittens for Sale | Elite Bengal Cattery',
    description:
      'Find Bengal kittens for sale, Snow Bengal cats, and USA buyer guides by color, gender, or price ($700–$2,000).',
    images: ['/images/bengal_hero_kittens.jpg'],
  },
  alternates: {
    canonical: `https://${SITE.domain}/search/`,
  },
  other: {
    'og:updated_time': new Date().toISOString(),
  },
};

export default function SearchPage() {
  const searchSchema = {
    '@context': 'https://schema.org',
    '@type': 'SearchResultsPage',
    name: 'Search Elite Bengal Cattery',
    url: `https://${SITE.domain}/search/`,
  };

  return (
    <main id="main">
      <JsonLd data={searchSchema} />
      <Suspense fallback={<div className="py-20 text-center text-sm text-gray-500">Loading catalog search...</div>}>
        <SearchClient />
      </Suspense>
    </main>
  );
}

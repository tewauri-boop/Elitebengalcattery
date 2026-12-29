import { SITE, SEO } from '@/src/config/site.js';
import JsonLd from '@/components/JsonLd';
import SearchClient from './SearchClient';
import { Suspense } from 'react';

export const metadata = {
  title: 'Find & Search Bengal Kittens USA',
  description:
    'Find Bengal kittens ready now ($500–$1,500 Bengal cat price). Search Snow Bengals, Brown Rosetted, Silver & domestic cats Bengal guides in the USA.',
  keywords: [...SEO.primaryKeywords, ...SEO.usaKeywords, ...SEO.findKeywords],
  openGraph: {
    title: 'Find & Search Bengal Kittens USA | Elite Bengal Cattery',
    description:
      'Find Bengal kittens ready now ($500–$1,500 Bengal cat price). Search Snow Bengals, Brown Rosetted, Silver & domestic cats Bengal guides in the USA.',
    url: `https://${SITE.domain}/search/`,
    locale: 'en_US',
    images: [{ url: '/images/bengal_hero_kittens.jpg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Find & Search Bengal Kittens USA | Elite Bengal Cattery',
    description:
      'Find Bengal kittens for sale, Bengal cat price ($500–$1,500), and USA adoption guides by coat pattern, age, or gender.',
    images: ['/images/bengal_hero_kittens.jpg'],
  },
  alternates: {
    canonical: `https://${SITE.domain}/search/`,
    languages: {
      'en-US': `https://${SITE.domain}/search/`,
    },
  },
  other: {
    'og:updated_time': new Date().toISOString(),
  },
};

export default function SearchPage() {
  const searchSchema = {
    '@context': 'https://schema.org',
    '@type': 'SearchResultsPage',
    name: 'Find Bengal Kittens — Elite Bengal Cattery Search',
    url: `https://${SITE.domain}/search/`,
    keywords: [...SEO.primaryKeywords, ...SEO.usaKeywords, ...SEO.findKeywords].join(', '),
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

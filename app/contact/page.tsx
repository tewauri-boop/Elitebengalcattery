import { SITE, SEO, CONTACT } from '@/src/config/site.js';
import JsonLd from '@/components/JsonLd';
import ContactClient from './ContactClient';
import { Suspense } from 'react';

export const metadata = {
  title: 'Buy Bengal Kittens Near Me — USA',
  description:
    'Message our Bengal cat breeders near me to buy Bengal kittens ($500–$1,500). Free in-cabin flight delivery to Ohio, Florida, New York, NYC & USA.',
  keywords: [...SEO.primaryKeywords, ...SEO.usaKeywords, ...SEO.findKeywords],
  openGraph: {
    title: 'Buy Bengal Kittens Near Me — USA | Elite Bengal Cattery',
    description:
      'Message our Bengal cat breeders near me to buy Bengal kittens ($500–$1,500). Free in-cabin flight delivery to Ohio, Florida, New York, NYC & USA.',
    url: `https://${SITE.domain}/contact/`,
    locale: 'en_US',
    images: [{ url: '/images/bengal_hero_kittens.jpg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Buy Bengal Kittens Near Me — USA | Elite Bengal Cattery',
    description:
      'Where to buy Bengal kittens near me: leopard, snow, white, silver & black Bengal kittens ($500–$1,500) delivered free across all 50 US states.',
    images: ['/images/bengal_hero_kittens.jpg'],
  },
  alternates: {
    canonical: `https://${SITE.domain}/contact/`,
    languages: {
      'en-US': `https://${SITE.domain}/contact/`,
    },
  },
  other: {
    'og:updated_time': new Date().toISOString(),
  },
};

export default function ContactPage() {
  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Buy a Bengal Kitten — Contact Elite Bengal Cattery',
    description:
      'USA adoption inquiries, Bengal cat price quotes ($500–$1,500), and 50-state near-me flight nanny delivery coordination.',
    url: `https://${SITE.domain}/contact/`,
    keywords: [...SEO.primaryKeywords, ...SEO.usaKeywords, ...SEO.findKeywords].join(', '),
    mainEntity: {
      '@type': ['LocalBusiness', 'Organization'],
      name: SITE.name,
      email: CONTACT.email,
      telephone: CONTACT.phone,
      url: `https://${SITE.domain}/`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Raleigh',
        addressRegion: 'NC',
        addressCountry: 'US',
      },
      areaServed: {
        '@type': 'Country',
        name: 'United States',
      },
    },
  };

  return (
    <main id="main">
      <JsonLd data={contactSchema} />
      <Suspense fallback={<div className="py-20 text-center text-sm text-gray-500">Loading contact page...</div>}>
        <ContactClient />
      </Suspense>
    </main>
  );
}

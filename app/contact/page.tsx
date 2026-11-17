import { SITE, SEO, CONTACT } from '@/src/config/site.js';
import JsonLd from '@/components/JsonLd';
import ContactClient from './ContactClient';
import { Suspense } from 'react';

export const metadata = {
  title: 'Buy a Bengal Cat — USA Inquiry',
  description:
    'Ready to buy a Bengal cat or find Bengal cats near me for sale? Message our North Carolina Bengal cats breeder for availability, prices & US delivery.',
  keywords: [...SEO.primaryKeywords, ...SEO.usaKeywords],
  openGraph: {
    title: 'Buy a Bengal Cat — USA Inquiry | Elite Bengal Cattery',
    description:
      'Ready to buy a Bengal cat or find Bengal cats near me for sale? Message our North Carolina Bengal cats breeder for availability, prices & US delivery.',
    url: `https://${SITE.domain}/contact/`,
    locale: 'en_US',
    images: [{ url: '/images/bengal_hero_kittens.jpg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Buy a Bengal Cat — USA Inquiry | Elite Bengal Cattery',
    description:
      'Inquire about Bengal cats and kittens for sale ($700–$2,000), Snow Bengal cats & near-me 50-state flight courier delivery.',
    images: ['/images/bengal_hero_kittens.jpg'],
  },
  alternates: {
    canonical: `https://${SITE.domain}/contact/`,
  },
  other: {
    'og:updated_time': new Date().toISOString(),
  },
};

export default function ContactPage() {
  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Buy a Bengal Cat — Contact Elite Bengal Cattery',
    description:
      'USA adoption inquiries, Bengal cats price quotes ($700–$2,000), and near-me flight nanny delivery coordination.',
    url: `https://${SITE.domain}/contact/`,
    keywords: SEO.primaryKeywords.join(', '),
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
      <Suspense fallback={<div className="py-20 text-center text-sm text-gray-500">Loading adoption concierge...</div>}>
        <ContactClient />
      </Suspense>
    </main>
  );
}

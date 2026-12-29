import { SITE, SEO, CONTACT } from '@/src/config/site.js';
import JsonLd from '@/components/JsonLd';
import WholesaleClient from './WholesaleClient';

export const metadata = {
  title: 'TICA Bengal Breeding & Show Rights',
  description:
    'Find TICA Bengal breeding and show rights in the USA. Reputable Bengal cats breeder offering DNA-tested foundation queens and studs.',
  keywords: [...SEO.primaryKeywords, ...SEO.usaKeywords, ...SEO.findKeywords],
  openGraph: {
    title: 'TICA Bengal Breeding & Show Rights | Elite Bengal Cattery',
    description:
      'Find TICA Bengal breeding and show rights in the USA. Reputable Bengal cats breeder offering DNA-tested foundation queens and studs.',
    url: `https://${SITE.domain}/wholesale/`,
    locale: 'en_US',
    images: [{ url: '/images/breeding-show-rights.jpg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TICA Bengal Breeding & Show Rights | Elite Bengal Cattery',
    description:
      'Reputable USA Bengal cats breeder offering TICA breeding rights, 5-generation pedigrees & full PK-Def, PRA-b, and HCM panels.',
    images: ['/images/breeding-show-rights.jpg'],
  },
  alternates: {
    canonical: `https://${SITE.domain}/wholesale/`,
    languages: {
      'en-US': `https://${SITE.domain}/wholesale/`,
    },
  },
  other: {
    'og:updated_time': new Date().toISOString(),
  },
};

export default function WholesaleBreedingPage() {
  const wholesaleSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'TICA Bengal Breeding & Show Rights Placement',
      description:
        'Full TICA breeding and show rights placements for ethical USA Bengal catteries seeking championship bloodlines and DNA-cleared genetics.',
      provider: {
        '@type': 'Organization',
        name: SITE.name,
        url: `https://${SITE.domain}/`,
        telephone: CONTACT.phone,
        email: CONTACT.email,
      },
      areaServed: {
        '@type': 'Country',
        name: 'United States',
      },
      keywords: [...SEO.primaryKeywords, ...SEO.usaKeywords, ...SEO.findKeywords].join(', '),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `https://${SITE.domain}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Breeding Rights',
          item: `https://${SITE.domain}/wholesale/`,
        },
      ],
    },
  ];

  return (
    <main id="main" className="py-12 bg-[#F4F7F9]">
      <JsonLd data={wholesaleSchema} />
      <WholesaleClient />
    </main>
  );
}

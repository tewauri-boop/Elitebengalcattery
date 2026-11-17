import { SITE, SEO, CATEGORIES, PRODUCTS } from '@/src/config/site.js';
import ShopClient from './ShopClient';
import JsonLd from '@/components/JsonLd';

export const metadata = {
  title: 'Bengal Kittens for Sale ($700–$2K)',
  description:
    'Shop purebred Bengals for sale & Bengal cats for adoption ($700–$2,000). Snow Bengal cats, Brown Rosetted & Silver kittens with free USA delivery.',
  keywords: [...SEO.primaryKeywords, ...SEO.usaKeywords],
  openGraph: {
    title: 'Bengal Kittens for Sale ($700–$2K) | Elite Bengal Cattery',
    description:
      'Shop purebred Bengals for sale & Bengal cats for adoption ($700–$2,000). Snow Bengal cats, Brown Rosetted & Silver kittens with free USA delivery.',
    url: `https://${SITE.domain}/shop/`,
    locale: 'en_US',
    images: [{ url: '/images/bengal_hero_kittens.jpg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bengal Kittens for Sale ($700–$2K) | Elite Bengal Cattery',
    description:
      'Compare purebred Bengal cats and kittens for sale ($700–$2,000). TICA Bengal cats breeder offering 50-state near-me flight nanny delivery.',
    images: ['/images/bengal_hero_kittens.jpg'],
  },
  alternates: {
    canonical: `https://${SITE.domain}/shop/`,
  },
  other: {
    'og:updated_time': new Date().toISOString(),
  },
};

export default function ShopIndexPage() {
  const shopSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Bengal Cats and Kittens for Sale in the USA',
      description:
        'Available purebred Bengal kittens for sale ($700–$2,000 USD) from our TICA-registered USA Bengal cats breeder, including Snow Bengal cats and Brown Rosetted litters.',
      url: `https://${SITE.domain}/shop/`,
      keywords: SEO.primaryKeywords.join(', '),
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: PRODUCTS.length,
        itemListElement: PRODUCTS.map((p, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `https://${SITE.domain}/shop/${p.category}/${p.slug}/`,
          item: {
            '@type': 'Product',
            name: p.name,
            image: `https://${SITE.domain}${p.images[0]}`,
            description: p.shortDescription,
            offers: {
              '@type': 'Offer',
              priceCurrency: SITE.currency,
              price: p.price,
              availability: 'https://schema.org/InStock',
              url: `https://${SITE.domain}/shop/${p.category}/${p.slug}/`,
            },
          },
        })),
      },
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
          name: 'Bengal Cats & Kittens for Sale',
          item: `https://${SITE.domain}/shop/`,
        },
      ],
    },
  ];

  return (
    <main id="main">
      <JsonLd data={shopSchema} />
      <ShopClient categories={CATEGORIES} products={PRODUCTS} />
    </main>
  );
}

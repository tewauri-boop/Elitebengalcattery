import { SITE, SEO, CATEGORIES, PRODUCTS } from '@/src/config/site.js';
import ShopClient from './ShopClient';
import JsonLd from '@/components/JsonLd';

export const metadata = {
  title: 'Bengal Kittens for Sale Near Me',
  description:
    'Browse Bengal cats and kittens for sale near me ($500–$1,500). Leopard, snow, white, silver & black Bengal kitty cats with free US delivery.',
  keywords: [...SEO.primaryKeywords, ...SEO.usaKeywords, ...SEO.findKeywords],
  openGraph: {
    title: 'Bengal Kittens for Sale Near Me | Elite Bengal Cattery',
    description:
      'Browse Bengal cats and kittens for sale near me ($500–$1,500). Leopard, snow, white, silver & black Bengal kitty cats with free US delivery.',
    url: `https://${SITE.domain}/shop/`,
    locale: 'en_US',
    images: [{ url: '/images/bengal_hero_kittens.jpg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bengal Kittens for Sale Near Me | Elite Bengal Cattery',
    description:
      'Compare Bengal kittens price ($500–$1,500) & leopard Bengal cat price. Free delivery to Ohio, Florida, New York, NYC & all 50 US states.',
    images: ['/images/bengal_hero_kittens.jpg'],
  },
  alternates: {
    canonical: `https://${SITE.domain}/shop/`,
    languages: {
      'en-US': `https://${SITE.domain}/shop/`,
    },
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
        'Available purebred Bengal kittens for sale ($500–$1,500 USD) from our TICA-registered USA Bengal cats breeder with free 50-state flight nanny delivery.',
      url: `https://${SITE.domain}/shop/`,
      keywords: [...SEO.primaryKeywords, ...SEO.usaKeywords, ...SEO.findKeywords].join(', '),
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
              areaServed: { '@type': 'Country', name: 'United States' },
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

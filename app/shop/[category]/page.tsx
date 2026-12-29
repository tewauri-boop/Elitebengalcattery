import { notFound } from 'next/navigation';
import Link from 'next/link';
import { SITE, SEO, CATEGORIES, PRODUCTS, CONTACT } from '@/src/config/site.js';
import SmartImage from '@/components/SmartImage';
import JsonLd from '@/components/JsonLd';
import { MessageSquare, Mail, ArrowLeft, ShieldCheck, Sparkles } from 'lucide-react';

const CATEGORY_SEO: Record<string, { title: string; description: string; keywords: string[]; heading: string }> = {
  'brown-rosetted': {
    title: 'Leopard Bengal Kittens for Sale',
    description:
      'Explore leopard Bengal kittens for sale ($700–$1,500). Compare leopard Bengal cat price tiers with free delivery to Ohio, Florida, NYC & USA.',
    keywords: [
      'bengal kittens for sale near me',
      'leopard bengal kittens',
      'leopard bengal cat price',
      'bengal kittens for sale',
      'bengal cats and kittens for sale',
      'bengal kitty cats',
      'bengal kittens price',
      'brown rosetted bengal kittens',
    ],
    heading: 'Leopard & Brown Rosetted Bengal Kittens for Sale',
  },
  'snow-bengals': {
    title: 'Snow & White Bengal Kittens',
    description:
      'Shop blue-eyed snow Bengal kittens for sale & white Bengal kittens for sale ($850–$1,300). Delivered free to FL, NY, NYC, Ohio & all USA.',
    keywords: [
      'bengal kittens for sale near me',
      'snow bengal kittens for sale',
      'snow bengal kittens for sa',
      'white bengal kittens for sale',
      'snow bengal cats',
      'bengal kittens near me',
      'bengal cat price',
      'snow lynx bengal cats for sale',
    ],
    heading: 'Snow & White Bengal Kittens for Sale',
  },
  'silver-charcoal': {
    title: 'Silver & Black Bengal Kittens',
    description:
      'Find silver Bengal kittens for sale & black Bengal kittens for sale ($500–$1,150). Purebred domestic cats Bengal with free 50-state US delivery.',
    keywords: [
      'bengal kittens for sale near me',
      'silver bengal kittens for sale',
      'black bengal kittens for sale',
      'bengal cats for sale',
      'bengal cats near me',
      'domestic cats bengal',
      'bengal cat price',
      'charcoal bengal kittens',
    ],
    heading: 'Silver & Black Charcoal Bengal Kittens for Sale',
  },
  'breeding-rights': {
    title: 'Bengal Cat Breeders Near Me',
    description:
      'TICA Bengal cat breeders near me offering breeding & show rights ($1,400+). Verified DNA panels, pedigrees & free 50-state US flight delivery.',
    keywords: [
      'bengal cat breeders near me',
      'where to buy bengal kittens',
      'bengal cats breeder',
      'tica registered bengal breeder usa',
      'adopting bengal cats',
      'bengal kittens for adoption near me',
      'bengal cat price',
    ],
    heading: 'TICA Bengal Breeding & Show Rights',
  },
};

export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({
    category: c.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }) {
  const { category: catSlug } = await params;
  const category = CATEGORIES.find((c) => c.slug === catSlug);

  if (!category) return {};
  const seo = CATEGORY_SEO[catSlug];
  const title = seo ? seo.title : `${category.shortName} Bengals for Sale`;
  const description = seo
    ? seo.description
    : `Shop ${category.name} from a TICA-registered USA Bengal cats breeder ($500–$1,500) with DNA clearances and free 50-state flight delivery.`;

  return {
    title,
    description,
    keywords: seo
      ? [...seo.keywords, ...SEO.primaryKeywords, ...SEO.usaKeywords, ...SEO.findKeywords]
      : [...SEO.primaryKeywords, ...SEO.usaKeywords, ...SEO.findKeywords],
    openGraph: {
      title: `${title} | ${SITE.name}`,
      description,
      url: `https://${SITE.domain}/shop/${category.slug}/`,
      locale: 'en_US',
      images: [{ url: category.image }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE.name}`,
      description,
      images: [category.image],
    },
    alternates: {
      canonical: `https://${SITE.domain}/shop/${category.slug}/`,
      languages: {
        'en-US': `https://${SITE.domain}/shop/${category.slug}/`,
      },
    },
    other: {
      'og:updated_time': new Date().toISOString(),
    },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: catSlug } = await params;
  const category = CATEGORIES.find((c) => c.slug === catSlug);

  if (!category) {
    notFound();
  }

  const categoryProducts = PRODUCTS.filter((p) => p.category === category.slug);
  const seo = CATEGORY_SEO[catSlug];

  const categorySchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: seo ? seo.heading : category.name,
      description: seo ? seo.description : category.description,
      url: `https://${SITE.domain}/shop/${category.slug}/`,
      keywords: (seo ? [...seo.keywords, ...SEO.usaKeywords, ...SEO.findKeywords] : [...SEO.primaryKeywords, ...SEO.usaKeywords, ...SEO.findKeywords]).join(', '),
      mainEntity: {
        '@type': 'ItemList',
        numberOfItems: categoryProducts.length,
        itemListElement: categoryProducts.map((p, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `https://${SITE.domain}/shop/${p.category}/${p.slug}/`,
          item: {
            '@type': 'Product',
            name: p.name,
            image: `https://${SITE.domain}${p.images[0]}`,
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
          name: 'Shop',
          item: `https://${SITE.domain}/shop/`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: category.name,
          item: `https://${SITE.domain}/shop/${category.slug}/`,
        },
      ],
    },
  ];

  return (
    <main id="main" className="py-12 bg-[#F4F7F9]">
      <JsonLd data={categorySchema} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Links */}
        <nav className="flex items-center gap-2 text-xs text-[#52636E] mb-8" aria-label="Breadcrumbs">
          <Link href="/" className="hover:text-[#965B29]">Home</Link>
          <span>/</span>
          <Link href="/shop/" className="hover:text-[#965B29]">Shop</Link>
          <span>/</span>
          <span className="text-[#161E22] font-medium">{category.name}</span>
        </nav>

        {/* Category Header: EXACTLY ONE H1 */}
        <div className="bg-[#FFFFFF] rounded-3xl p-8 sm:p-12 border border-[#D4DCE2] shadow-xs mb-12">
          <div className="max-w-3xl">
            <span className="text-xs uppercase font-bold tracking-[0.16em] text-[#965B29]">
              Pedigreed USA Bengal Bloodline
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#161E22] mt-2 mb-4">
              {seo ? seo.heading : category.name}
            </h1>
            <p className="text-sm sm:text-base text-[#4A5963] leading-relaxed">
              {category.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#3A4951]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#965B29]" />
                PK-Def &amp; PRA-b Clear
              </span>
              <span aria-hidden="true" className="text-[#D4DCE2]">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#965B29]" />
                TICA Registered Pedigree
              </span>
              <span aria-hidden="true" className="text-[#D4DCE2]">·</span>
              <span>Free 50-State US Flight Nanny</span>
            </div>
          </div>
        </div>

        {/* Kitten Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categoryProducts.map((kitten) => (
            <div
              key={kitten.slug}
              className="bg-[#FFFFFF] rounded-2xl border border-[#D4DCE2] shadow-xs hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex flex-col overflow-hidden group"
            >
              <div className="product-frame relative">
                <SmartImage
                  src={kitten.images[0]}
                  alt={`${kitten.name} - ${category.name}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {kitten.badge && (
                  <span className="absolute top-3 left-3 bg-[#11171A]/90 backdrop-blur-md text-[#E1BA84] text-[11px] font-semibold px-2.5 py-1 rounded-md tracking-wide shadow-xs">
                    {kitten.badge}
                  </span>
                )}
                <span className="absolute bottom-3 right-3 bg-[#FFFFFF]/95 backdrop-blur-md text-[#161E22] text-xs font-bold px-2.5 py-1 rounded-md shadow-xs tabular-nums">
                  ${kitten.price.toLocaleString()} USD
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#52636E]">
                    <span className="text-[#965B29] font-semibold truncate">
                      {kitten.gender} · {kitten.dob}
                    </span>
                    <span className="truncate max-w-[50%] text-right">{kitten.colorPattern}</span>
                  </div>

                  <h2 className="font-serif text-lg font-bold text-[#161E22] group-hover:text-[#965B29] transition-colors leading-snug">
                    <Link href={`/shop/${kitten.category}/${kitten.slug}/`}>
                      {kitten.name}
                    </Link>
                  </h2>

                  <p className="text-xs text-[#4A5963] line-clamp-3 leading-relaxed">
                    {kitten.shortDescription}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E8EEF2] flex items-center justify-between gap-2">
                  <Link
                    href={`/shop/${kitten.category}/${kitten.slug}/`}
                    className="text-xs font-bold text-[#161E22] hover:text-[#965B29] transition-colors"
                  >
                    View Kitten →
                  </Link>

                  <div className="flex items-center gap-1.5">
                    <a
                      href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(`Inquiry: ${kitten.name} ($${kitten.price.toLocaleString()} USD)`)}&body=${encodeURIComponent(`Hello Elite Bengal Cattery,\n\nI would like to inquire about ${kitten.name} ($${kitten.price.toLocaleString()} USD).\n`)}`}
                      className="p-1.5 bg-[#F4F7F9] hover:bg-[#E8EEF2] border border-[#D4DCE2] text-[#965B29] rounded-lg transition-colors shadow-xs"
                      aria-label={`Email inquiry for ${kitten.name}`}
                    >
                      <Mail className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={`https://wa.me/${CONTACT.whatsappRaw}?text=${encodeURIComponent(`Hello! I want to inquire about ${kitten.name} ($${kitten.price.toLocaleString()} USD).`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-[#11171A] hover:bg-[#24343B] text-[#F4F7F9] text-xs font-semibold rounded-lg shadow-xs flex items-center gap-1.5 transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#25D366]" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Back Link */}
        <div className="mt-12 text-center">
          <Link
            href="/shop/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#965B29] hover:text-[#161E22] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>View All Kitten Categories</span>
          </Link>
        </div>
      </div>
    </main>
  );
}

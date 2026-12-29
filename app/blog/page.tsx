import Link from 'next/link';
import { SITE, SEO, POSTS } from '@/src/config/site.js';
import SmartImage from '@/components/SmartImage';
import JsonLd from '@/components/JsonLd';
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react';

export const metadata = {
  title: 'Bengal Care, Prices & Buyer Guides',
  description:
    'Explore how much are Bengal kittens ($500–$1,500), Bengal cat price guides, domestic cats Bengal care, and USA 50-state adoption tips.',
  keywords: [...SEO.primaryKeywords, ...SEO.usaKeywords, ...SEO.findKeywords],
  openGraph: {
    title: 'Bengal Care, Prices & Buyer Guides | Elite Bengal Cattery',
    description:
      'Explore how much are Bengal kittens ($500–$1,500), Bengal cat price guides, domestic cats Bengal care, and USA 50-state adoption tips.',
    url: `https://${SITE.domain}/blog/`,
    locale: 'en_US',
    images: [{ url: '/images/bengal_hero_kittens.jpg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bengal Care, Prices & Buyer Guides | Elite Bengal Cattery',
    description:
      'USA buyer and care guides covering how much are Bengal kittens, Bengal cat price ($500–$1,500), and Snow Bengal cats genetics.',
    images: ['/images/bengal_hero_kittens.jpg'],
  },
  alternates: {
    canonical: `https://${SITE.domain}/blog/`,
    languages: {
      'en-US': `https://${SITE.domain}/blog/`,
    },
  },
  other: {
    'og:updated_time': new Date().toISOString(),
  },
};

export default function BlogIndexPage() {
  const blogIndexSchema = [
    {
      '@context': 'https://schema.org',
      '@type': ['Blog', 'CollectionPage'],
      name: 'Bengal Cat Care, Prices & Adoption Journal',
      description:
        'Educational USA guides from Elite Bengal Cattery covering how much are Bengal kittens, Bengal cat price tiers ($500–$1,500), domestic cats Bengal care, and 50-state delivery.',
      url: `https://${SITE.domain}/blog/`,
      inLanguage: 'en-US',
      keywords: [...SEO.primaryKeywords, ...SEO.usaKeywords, ...SEO.findKeywords].join(', '),
      blogPost: POSTS.map((post) => ({
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        datePublished: post.date,
        url: `https://${SITE.domain}/blog/${post.slug}/`,
      })),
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
          name: 'Blog',
          item: `https://${SITE.domain}/blog/`,
        },
      ],
    },
  ];

  return (
    <main id="main" className="py-12 bg-[#F4F7F9]">
      <JsonLd data={blogIndexSchema} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-[#52636E]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#965B29]">Home</Link>
          <span>/</span>
          <span className="text-[#161E22] font-medium">Care &amp; Genetics Blog</span>
        </nav>

        {/* Page Header: EXACTLY ONE H1 */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase font-bold tracking-[0.16em] text-[#965B29]">
            USA Breeder Educational Resources
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#161E22] tracking-tight">
            Bengal Cat Care, Prices &amp; Buyer Guides
          </h1>
          <p className="text-sm sm:text-base text-[#4A5963] leading-relaxed">
            Expert insights from our North Carolina USA Bengal cats breeder on how much are Bengal kittens ($500–$1,500 Bengal cat price), domestic cats Bengal temperament, Snow Bengal cats genetics, and 50-state delivery.
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {POSTS.map((post) => (
            <article
              key={post.slug}
              className="bg-[#FFFFFF] rounded-3xl border border-[#D4DCE2] shadow-xs hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 overflow-hidden flex flex-col group"
            >
              <div className="product-frame relative">
                <SmartImage
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#52636E]">
                    <span className="font-bold text-[#965B29] uppercase tracking-wider">{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <h2 className="font-serif text-xl font-bold text-[#161E22] group-hover:text-[#965B29] transition-colors leading-snug">
                    <Link href={`/blog/${post.slug}/`}>
                      {post.title}
                    </Link>
                  </h2>

                  <p className="text-xs sm:text-sm text-[#4A5963] line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E8EEF2]">
                  <Link
                    href={`/blog/${post.slug}/`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#965B29] hover:text-[#161E22] transition-colors"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

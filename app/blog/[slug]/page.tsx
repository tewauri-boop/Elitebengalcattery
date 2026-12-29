import { notFound } from 'next/navigation';
import Link from 'next/link';
import { SITE, SEO, POSTS } from '@/src/config/site.js';
import SmartImage from '@/components/SmartImage';
import JsonLd from '@/components/JsonLd';
import { Calendar, Clock, ArrowLeft, ArrowRight, Share2, Sparkles } from 'lucide-react';

const BLOG_SHORT_TITLES: Record<string, string> = {
  'bengal-cat-care-guide-temperament-diet-environment': 'Bengal Cat Care & Nutrition Guide',
  'understanding-bengal-colors-brown-snow-silver-charcoal': 'Snow, Silver & Charcoal Bengal Coats',
  'ethical-bengal-breeding-health-testing-genetic-standards': 'Ethical Bengal Breeder Health Guide',
  'how-to-adopt-a-bengal-cat-price-guide-usa': 'How to Adopt a Bengal Cat & Prices',
};

function renderFormattedText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[#182026]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export async function generateStaticParams() {
  return POSTS.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);

  if (!post) return {};

  const seoTitle = BLOG_SHORT_TITLES[post.slug] || post.title.slice(0, 36).trim();

  return {
    title: seoTitle,
    description: post.excerpt,
    keywords: [...SEO.primaryKeywords, ...SEO.usaKeywords, ...SEO.findKeywords],
    openGraph: {
      type: 'article',
      locale: 'en_US',
      title: post.title,
      description: post.excerpt,
      url: `https://${SITE.domain}/blog/${post.slug}/`,
      images: [{ url: post.image }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${seoTitle} | ${SITE.name}`,
      description: post.excerpt,
      images: [post.image],
    },
    alternates: {
      canonical: `https://${SITE.domain}/blog/${post.slug}/`,
      languages: {
        'en-US': `https://${SITE.domain}/blog/${post.slug}/`,
      },
    },
    other: {
      'og:updated_time': new Date().toISOString(),
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const contentBlocks = post.content.split('\n\n');

  const blogSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      image: post.image.startsWith('/') ? `https://${SITE.domain}${post.image}` : post.image,
      datePublished: `${post.date}T08:00:00Z`,
      dateModified: new Date().toISOString(),
      inLanguage: 'en-US',
      keywords: [...SEO.primaryKeywords, ...SEO.usaKeywords, ...SEO.findKeywords].join(', '),
      about: [
        { '@type': 'Thing', name: 'Bengal Kittens for Sale' },
        { '@type': 'Thing', name: 'Bengal Cats and Kittens for Sale' },
        { '@type': 'Thing', name: 'Bengal Cat Price' },
        { '@type': 'Thing', name: 'How Much Are Bengal Kittens' },
        { '@type': 'Thing', name: 'Bengal Kitten Buy' },
        { '@type': 'Thing', name: 'Domestic Cats Bengal' },
        { '@type': 'Thing', name: 'How to Adopt a Bengal Cat' },
        { '@type': 'Thing', name: 'Snow Bengal Cats' },
        { '@type': 'Thing', name: 'Bengal Cats Breeder' },
      ],
      author: {
        '@type': 'Organization',
        name: SITE.name,
        url: `https://${SITE.domain}/`,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE.name,
        url: `https://${SITE.domain}/`,
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `https://${SITE.domain}/blog/${post.slug}/`,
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
          name: 'Blog',
          item: `https://${SITE.domain}/blog/`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: post.title,
          item: `https://${SITE.domain}/blog/${post.slug}/`,
        },
      ],
    },
  ];

  return (
    <main id="main" className="py-12 bg-[#F4F7F9]">
      <JsonLd data={blogSchema} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-gray-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#965B29]">Home</Link>
          <span>/</span>
          <Link href="/blog/" className="hover:text-[#965B29]">Blog</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium truncate max-w-xs">{post.title}</span>
        </nav>

        {/* Article Header: EXACTLY ONE H1 ON THIS PAGE */}
        <header className="space-y-4">
          <div className="flex items-center gap-3 text-xs text-gray-500">
            <span className="px-3 py-1 bg-[#965B29]/10 text-[#965B29] rounded-full font-semibold uppercase tracking-wider">
              {post.category}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {post.date}
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readTime}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#182026] tracking-tight leading-tight">
            {post.title}
          </h1>

          <p className="text-lg text-gray-600 leading-relaxed">
            {post.excerpt}
          </p>
        </header>

        {/* Featured Image (4:3 frame) */}
        <div className="product-frame rounded-3xl overflow-hidden border border-[#E8EEF2] shadow-xl relative bg-gray-100">
          <SmartImage
            src={post.image}
            alt={post.title}
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Content Body */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E8EEF2] shadow-sm space-y-6 text-gray-700 leading-relaxed">
          {contentBlocks.map((block, idx) => {
            if (block.startsWith('### ')) {
              const lines = block.split('\n');
              const heading = lines[0].replace(/^###\s+/, '');
              const rest = lines.slice(1).join('\n').trim();
              const restLines = rest ? rest.split('\n') : [];
              const isBulletList = restLines.length > 0 && restLines.every((l) => l.trim().startsWith('- '));
              const isOrderedList = restLines.length > 0 && restLines.every((l) => /^\d+\.\s/.test(l.trim()));

              return (
                <div key={idx} className="space-y-3 pt-2">
                  <h2 className="font-serif text-2xl font-bold text-[#182026]">
                    {heading}
                  </h2>
                  {isBulletList ? (
                    <ul className="list-disc list-inside space-y-2 text-sm sm:text-base text-gray-700">
                      {restLines.map((line, lIdx) => (
                        <li key={lIdx}>{renderFormattedText(line.replace(/^- /, ''))}</li>
                      ))}
                    </ul>
                  ) : isOrderedList ? (
                    <ol className="list-decimal list-inside space-y-2 text-sm sm:text-base text-gray-700">
                      {restLines.map((line, lIdx) => (
                        <li key={lIdx}>{renderFormattedText(line.replace(/^\d+\.\s/, ''))}</li>
                      ))}
                    </ol>
                  ) : rest ? (
                    <p>{renderFormattedText(rest)}</p>
                  ) : null}
                </div>
              );
            }

            return <p key={idx}>{renderFormattedText(block)}</p>;
          })}

          <div className="p-6 bg-[#F4F7F9] rounded-2xl border border-[#E8EEF2] space-y-3 mt-4">
            <h3 className="font-serif text-lg font-bold text-[#182026] flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#965B29]" />
              USA Bengal Buyer &amp; Wellness Checklist
            </h3>
            <ul className="list-disc list-inside space-y-2 text-sm text-gray-600">
              <li>Verify a two-year written congenital warranty plus PK-Def, PRA-b, and parent HCM screening records.</li>
              <li>Compare transparent Bengal cat price tiers ($500–$1,500 USD) across Brown Rosetted, Silver, and Snow Bengal cats.</li>
              <li>Provide vertical cat trees and high-protein, grain-free nutrition tailored for energetic domestic cats Bengal companions.</li>
              <li>Confirm TICA registration paperwork and complimentary 50-state in-cabin US flight nanny delivery.</li>
            </ul>
          </div>

          {/* Internal Linking Box */}
          <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs text-gray-500 uppercase tracking-wider block font-semibold">Ready for Your Bengal Kitten Buy?</span>
              <span className="text-sm font-bold text-[#182026]">Explore our available Bengal cats and kittens for sale ($500–$1,500) with free US delivery.</span>
            </div>
            <Link
              href="/shop/"
              className="px-5 py-2.5 bg-[#965B29] hover:bg-[#7A481E] text-white text-xs font-semibold rounded-xl transition-colors shadow-sm shrink-0"
            >
              Browse Kittens →
            </Link>
          </div>
        </div>

        {/* Back Link */}
        <div className="text-center pt-4">
          <Link
            href="/blog/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#965B29] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Articles</span>
          </Link>
        </div>
      </article>
    </main>
  );
}

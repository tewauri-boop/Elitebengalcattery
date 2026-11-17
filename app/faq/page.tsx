import Link from 'next/link';
import { SITE, SEO, FAQ, CONTACT } from '@/src/config/site.js';
import JsonLd from '@/components/JsonLd';
import FaqAccordion from '@/components/FaqAccordion';
import { MessageSquare } from 'lucide-react';

export const metadata = {
  title: 'How to Adopt a Bengal Cat & Price FAQ',
  description:
    'Learn how to adopt a Bengal cat, check transparent Bengal cats price ($700–$2,000), health guarantees, and Bengal kittens near me delivery across the USA.',
  keywords: [...SEO.primaryKeywords, ...SEO.usaKeywords],
  openGraph: {
    title: 'How to Adopt a Bengal Cat & Price FAQ | Elite Bengal Cattery',
    description:
      'Learn how to adopt a Bengal cat, check transparent Bengal cats price ($700–$2,000), health guarantees, and Bengal kittens near me delivery across the USA.',
    url: `https://${SITE.domain}/faq/`,
    locale: 'en_US',
    images: [{ url: '/images/bengal_hero_kittens.jpg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How to Adopt a Bengal Cat & Price FAQ | Elite Bengal Cattery',
    description:
      'Answers on how to adopt a Bengal cat, Bengal cats price ($700–$2,000), Snow Bengal cats, and 50-state US delivery.',
    images: ['/images/bengal_hero_kittens.jpg'],
  },
  alternates: {
    canonical: `https://${SITE.domain}/faq/`,
  },
  other: {
    'og:updated_time': new Date().toISOString(),
  },
};

export default function FAQPage() {
  const faqSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQ.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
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
          name: 'FAQ',
          item: `https://${SITE.domain}/faq/`,
        },
      ],
    },
  ];

  return (
    <main id="main" className="py-12 bg-[#FAF7F2]">
      <JsonLd data={faqSchema} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-gray-500" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#8B5A2B]">Home</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">Adoption FAQ</span>
        </nav>

        {/* Page Header: EXACTLY ONE H1 */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase font-bold tracking-widest text-[#8B5A2B]">
            Clear & Transparent USA Adoption Guidance
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1E1B18] tracking-tight">
            How to Adopt a Bengal Cat & FAQ
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Click any question below to reveal answers on Bengal cats price ($700–$2,000), reserving Bengal kittens near me across the USA, genetic testing, and our 2-year health guarantee.
          </p>
        </div>

        {/* Interactive Questions Accordion (answers reveal on click) */}
        <FaqAccordion items={FAQ} variant="white" showNumbers />

        {/* Live Support Help Box */}
        <div className="bg-[#141210] text-white p-8 rounded-3xl border border-[#292420] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="font-serif text-xl font-bold text-[#FAF7F2]">
              Still have questions about our kittens?
            </h3>
            <p className="text-xs text-[#A69E94]">
              Our concierge team is available on WhatsApp or email to discuss pedigrees, flight nanny delivery, or send individual HD photos.
            </p>
          </div>
          <div className="flex gap-3">
            <a
              href={`https://wa.me/${CONTACT.whatsappRaw}?text=${encodeURIComponent('Hello! I have a question regarding adopting a Bengal kitten from Elite Bengal Cattery.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold rounded-xl text-xs flex items-center gap-2 shadow-md"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
            <Link
              href="/contact/"
              className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-[#FAF7F2] border border-white/20 font-semibold rounded-xl text-xs"
            >
              Contact Form
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

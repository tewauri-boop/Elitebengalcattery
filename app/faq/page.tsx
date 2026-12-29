import Link from 'next/link';
import { SITE, SEO, FAQ, CONTACT } from '@/src/config/site.js';
import JsonLd from '@/components/JsonLd';
import FaqAccordion from '@/components/FaqAccordion';
import { MessageSquare } from 'lucide-react';

export const metadata = {
  title: 'Bengal Kittens Price & Adoption FAQ',
  description:
    'Bengal kittens for sale near me FAQ: Bengal cat price ($500–$1,500), $300 listing tips, rescue vs breeder adoption & FL, NY, NYC, Ohio US delivery.',
  keywords: [...SEO.primaryKeywords, ...SEO.usaKeywords, ...SEO.findKeywords],
  openGraph: {
    title: 'Bengal Kittens Price & Adoption FAQ | Elite Bengal Cattery',
    description:
      'Bengal kittens for sale near me FAQ: Bengal cat price ($500–$1,500), $300 listing tips, rescue vs breeder adoption & FL, NY, NYC, Ohio US delivery.',
    url: `https://${SITE.domain}/faq/`,
    locale: 'en_US',
    images: [{ url: '/images/bengal_hero_kittens.jpg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bengal Kittens Price & Adoption FAQ | Elite Bengal Cattery',
    description:
      'Answers on leopard Bengal cat price, $300 Bengal kitten warnings, adopting Bengal cats vs rescue & free delivery to OH, FL, NY & NYC.',
    images: ['/images/bengal_hero_kittens.jpg'],
  },
  alternates: {
    canonical: `https://${SITE.domain}/faq/`,
    languages: {
      'en-US': `https://${SITE.domain}/faq/`,
    },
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
      keywords: [...SEO.primaryKeywords, ...SEO.usaKeywords, ...SEO.findKeywords].join(', '),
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
    <main id="main" className="py-12 bg-[#F4F7F9]">
      <JsonLd data={faqSchema} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs text-[#52636E]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#965B29]">Home</Link>
          <span>/</span>
          <span className="text-[#161E22] font-medium">Adoption FAQ</span>
        </nav>

        {/* Page Header: EXACTLY ONE H1 */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase font-bold tracking-[0.16em] text-[#965B29]">
            Clear &amp; Transparent USA Adoption Guidance
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#161E22] tracking-tight">
            Bengal Kittens Price &amp; Adoption FAQ
          </h1>
          <p className="text-sm sm:text-base text-[#4A5963] leading-relaxed">
            Click any question below for honest answers on Bengal kittens for sale near me, leopard Bengal cat price ($500–$1,500 vs. $300 ads), snow, white, silver &amp; black coats, adopting Bengal cats vs. rescue, and free delivery to Ohio, Florida, New York, NYC, and all 50 US states.
          </p>
        </div>

        {/* Interactive Questions Accordion (answers reveal on click) */}
        <FaqAccordion items={FAQ} variant="white" showNumbers />

        {/* Live Support Help Box */}
        <div className="bengal-canopy-surface text-[#F4F7F9] p-8 rounded-3xl border border-[#2B373E] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="font-serif text-xl font-bold text-[#F4F7F9]">
              Still have questions about our kittens?
            </h3>
            <p className="text-xs text-[#AEBEC7]">
              Reach us directly on WhatsApp or email to discuss pedigrees, flight nanny delivery, or request individual HD photos.
            </p>
          </div>
          <div className="flex gap-3">
            <a
              href={`https://wa.me/${CONTACT.whatsappRaw}?text=${encodeURIComponent('Hello! I have a question regarding adopting a Bengal kitten from Elite Bengal Cattery.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-[#CFA164] hover:bg-[#E1BA84] text-[#11171A] font-bold rounded-xl text-xs flex items-center gap-2 shadow-md whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
            <a
              href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('Bengal Kitten Question — Elite Bengal Cattery')}`}
              className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-[#F4F7F9] border border-white/25 font-semibold rounded-xl text-xs whitespace-nowrap"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}

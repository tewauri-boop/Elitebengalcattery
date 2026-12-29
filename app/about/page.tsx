import Link from 'next/link';
import { SITE, SEO, CONTACT, BRAND } from '@/src/config/site.js';
import SmartImage from '@/components/SmartImage';
import JsonLd from '@/components/JsonLd';
import { ShieldCheck, Award, Heart, Sparkles, Truck, CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'USA Bengal Cats Breeder — About Us',
  description:
    'Meet our TICA-registered USA Bengal cats breeder in North Carolina. Ethical domestic cats Bengal litters ($500–$1,500) with 50-state delivery.',
  keywords: [...SEO.primaryKeywords, ...SEO.usaKeywords, ...SEO.findKeywords],
  openGraph: {
    title: 'USA Bengal Cats Breeder — About Us | Elite Bengal Cattery',
    description:
      'Meet our TICA-registered USA Bengal cats breeder in North Carolina. Ethical domestic cats Bengal litters ($500–$1,500) with 50-state delivery.',
    url: `https://${SITE.domain}/about/`,
    locale: 'en_US',
    images: [{ url: '/images/health-guarantee-kitten.jpg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'USA Bengal Cats Breeder — About Us | Elite Bengal Cattery',
    description:
      'Ethical TICA USA Bengal cats breeder offering DNA-tested Bengal cats and kittens for sale ($500–$1,500) with free 50-state delivery.',
    images: ['/images/health-guarantee-kitten.jpg'],
  },
  alternates: {
    canonical: `https://${SITE.domain}/about/`,
    languages: {
      'en-US': `https://${SITE.domain}/about/`,
    },
  },
  other: {
    'og:updated_time': new Date().toISOString(),
  },
};

export default function AboutPage() {
  const aboutSchema = [
    {
      '@context': 'https://schema.org',
      '@type': ['AboutPage', 'LocalBusiness', 'Organization'],
      '@id': `https://${SITE.domain}/about/#organization`,
      name: SITE.name,
      description: BRAND.description,
      image: `https://${SITE.domain}/images/health-guarantee-kitten.jpg`,
      foundingDate: BRAND.foundingYear,
      foundingLocation: {
        '@type': 'Place',
        name: BRAND.foundingLocation,
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Raleigh',
        addressRegion: 'NC',
        addressCountry: 'US',
      },
      url: `https://${SITE.domain}/about/`,
      email: CONTACT.email,
      telephone: CONTACT.phone,
      sameAs: BRAND.sameAs,
      keywords: [...SEO.primaryKeywords, ...SEO.usaKeywords, ...SEO.findKeywords].join(', '),
      areaServed: [
        { '@type': 'Country', name: 'United States' },
        ...SEO.usMetroAreas.map((city) => ({ '@type': 'Place', name: `${city}, USA` })),
      ],
      knowsAbout: [
        'Bengal Kittens for Sale',
        'Bengal Cats and Kittens for Sale',
        'Bengal Cat Price',
        'How Much Are Bengal Kittens',
        'Bengal Kitten Buy',
        'Domestic Cats Bengal',
        'Bengal Cats for Sale',
        'Bengal Cat Cats',
        'Bengal Cats Breeder',
        'Snow Bengal Cats',
        'Find Bengal Kittens Near Me',
        'Where to Buy Bengal Kittens USA',
        'How to Adopt a Bengal Cat',
        'Feline HCM Echocardiogram Screening',
        'Early Neurological Stimulation in Kittens',
        'TICA Show Conformation',
      ],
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
          name: 'About Cattery',
          item: `https://${SITE.domain}/about/`,
        },
      ],
    },
  ];

  return (
    <main id="main" className="py-12 bg-[#F4F7F9]">
      <JsonLd data={aboutSchema} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Navigation Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-[#52636E]" aria-label="Breadcrumbs">
          <Link href="/" className="hover:text-[#965B29]">Home</Link>
          <span>/</span>
          <span className="text-[#161E22] font-medium">About Cattery</span>
        </nav>

        {/* Section Header: EXACTLY ONE H1 */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs uppercase font-bold tracking-[0.16em] text-[#965B29]">
            TICA Registered USA Bengal Cats Breeder
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#161E22] tracking-tight">
            About Elite Bengal Cattery
          </h1>
          <p className="text-base sm:text-lg text-[#4A5963] leading-relaxed">
            Founded in 2019 in North Carolina, Elite Bengal Cattery is an ethical USA Bengal cats breeder raising purebred domestic cats Bengal, Brown Rosetted, Silver, and Snow Bengal cats for loving families across all 50 states.
          </p>
        </div>

        {/* Nursery Showcase Image */}
        <div className="product-frame rounded-3xl overflow-hidden border border-[#D4DCE2] shadow-xl relative">
          <SmartImage
            src="/images/health-guarantee-kitten.jpg"
            alt="Elite Bengal Cattery Home Environment in North Carolina"
            fill
            priority
            className="object-cover"
          />
        </div>

        {/* Article: Over 700 Words of Entity-Rich Content */}
        <div className="bg-[#FFFFFF] rounded-3xl p-8 sm:p-14 border border-[#D4DCE2] shadow-xs space-y-12 text-[#3A4951] leading-relaxed">
          {/* Section 1: The Founding Narrative */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-[#161E22]">
              Our Founding Vision &amp; Philosophy
            </h2>
            <p>
              Elite Bengal Cattery was founded in 2019 in the heart of North Carolina out of an enduring fascination with the Bengal cat—a magnificent hybrid breed created through the careful crossing of the Asian Leopard Cat (<em>Prionailurus bengalensis</em>) with domestic felines. Our founders recognized that while the Bengal cat possesses the breathtaking visual signature of an untamed jungle predator, its true triumph is a loving, intelligent, and deeply devoted domestic soul.
            </p>
            <p>
              From day one, our objective has remained firm: we never operate as a commercial facility or high-volume breeding kennel. Instead, our cats live directly inside our home as cherished family members. Every breeding queen and stud has access to expansive, sunlit living rooms, climbing walls, interactive exercise wheels, and human affection from the moment they are born. We firmly believe that the emotional stability and gentleness of adult Bengal cats begins with early socialization, gentle daily handling, and a stress-free environment during the critical first twelve weeks of life.
            </p>
          </section>

          {/* Section 2: Four Core Differentiators */}
          <section className="space-y-6">
            <h2 className="font-serif text-2xl font-bold text-[#161E22]">
              Our Four Pillars of Breeding Excellence
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {BRAND.differentiation.map((diffText, idx) => (
                <div key={idx} className="p-6 bg-[#F4F7F9] rounded-2xl border border-[#D4DCE2] flex items-start gap-4">
                  <span className="text-sm font-bold text-[#965B29] tabular-nums shrink-0 mt-0.5">
                    0{idx + 1}.
                  </span>
                  <p className="text-sm text-[#3A4951] leading-relaxed font-medium">
                    {diffText}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 3: Health Testing Protocol */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-[#182026]">
              Rigorous Genetic Clearances & Veterinary Oversight
            </h2>
            <p>
              Health and longevity are the foundational prerequisites of ethical cat breeding. Every adult breeding cat at Elite Bengal Cattery undergoes exhaustive DNA screening through certified veterinary laboratories prior to entering our breeding program.
            </p>
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 p-4 bg-[#EDF4F7] rounded-xl border border-[#C5D8E1]">
                <ShieldCheck className="w-5 h-5 text-[#4E7B91] shrink-0 mt-0.5" />
                <div className="text-sm">
                  <strong className="text-[#182026] block">Pyruvate Kinase Deficiency (PK-Def):</strong>
                  Every parent is tested N/N normal. This guarantees your kitten cannot develop this hereditary hemolytic anemia that affects red blood cells.
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-[#EDF4F7] rounded-xl border border-[#C5D8E1]">
                <ShieldCheck className="w-5 h-5 text-[#4E7B91] shrink-0 mt-0.5" />
                <div className="text-sm">
                  <strong className="text-[#182026] block">Progressive Retinal Atrophy (PRA-b):</strong>
                  Screened N/N negative across all pedigree bloodlines to ensure normal retinal photoreceptor health and prevent early blindness.
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-[#EDF4F7] rounded-xl border border-[#C5D8E1]">
                <ShieldCheck className="w-5 h-5 text-[#4E7B91] shrink-0 mt-0.5" />
                <div className="text-sm">
                  <strong className="text-[#182026] block">Hypertrophic Cardiomyopathy (HCM) Screening:</strong>
                  Our studs and queens receive periodic echocardiograms performed by board-certified veterinary cardiologists to ensure optimal cardiac wall thickness and function.
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: Milestones Timeline */}
          <section className="space-y-6">
            <h2 className="font-serif text-2xl font-bold text-[#182026]">
              Milestones in Our Journey
            </h2>
            <div className="border-l-2 border-[#965B29]/30 pl-6 space-y-6">
              {BRAND.milestones.map((m, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-[31px] top-1 w-3.5 h-3.5 bg-[#965B29] rounded-full border-2 border-white" />
                  <span className="font-serif text-base font-bold text-[#965B29] block">
                    {m.year}
                  </span>
                  <p className="text-sm text-gray-700 mt-1">
                    {m.event}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 5: Delivery & Geographic Footprint */}
          <section className="space-y-4">
            <h2 className="font-serif text-2xl font-bold text-[#182026]">
              Nationwide 50-State In-Cabin Flight Pet Nanny Delivery
            </h2>
            <p>
              While our cattery is based in North Carolina, we proudly place our purebred domestic cats Bengal kittens with loving families across all fifty United States. We strictly reject unescorted cargo shipping for our kittens, providing complimentary in-cabin flight courier delivery instead.
            </p>
            <p>
              A licensed, experienced pet nanny accompanies your kitten inside the airplane cabin, monitoring temperature, hydration, and comfort during the entire voyage. Upon landing at your nearest major US airport, the pet nanny greets you personally and transfers the kitten, health portfolio, vaccination records, and starter kit directly into your arms.
            </p>
          </section>

          {/* CTA Box */}
          <div className="mt-8 p-8 bengal-canopy-surface text-[#F4F7F9] rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 border border-[#2B373E]">
            <div className="space-y-2">
              <h3 className="font-serif text-xl font-bold text-[#F4F7F9]">
                Ready to Meet Our Kittens?
              </h3>
              <p className="text-xs text-[#AEBEC7]">
                Watch daily nursery updates on TikTok @elitebengalcatter or view current available litters.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/shop/"
                className="px-5 py-2.5 bg-[#CFA164] hover:bg-[#E1BA84] text-[#11171A] rounded-xl text-xs font-bold whitespace-nowrap"
              >
                Browse Kittens
              </Link>
              <a
                href={`https://wa.me/${CONTACT.whatsappRaw}?text=${encodeURIComponent('Hello! I would like to inquire about Elite Bengal Cattery kittens.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white rounded-xl text-xs font-bold whitespace-nowrap"
              >
                WhatsApp
              </a>
              <a
                href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('Inquiry — Elite Bengal Cattery')}`}
                className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-[#F4F7F9] border border-white/25 rounded-xl text-xs font-semibold whitespace-nowrap"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

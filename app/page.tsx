import Link from 'next/link';
import { SITE, SEO, CONTACT, BRAND, CATEGORIES, PRODUCTS, FAQ, SHOP, REVIEWS } from '@/src/config/site.js';
import SmartImage from '@/components/SmartImage';
import HeroSlider, { type HeroSlide } from '@/components/HeroSlider';
import JsonLd from '@/components/JsonLd';
import TrustpilotSlider from '@/components/TrustpilotSlider';
import FaqAccordion from '@/components/FaqAccordion';
import {
  Sparkles,
  ShieldCheck,
  Truck,
  Heart,
  Award,
  ArrowRight,
  Calendar,
  Eye,
  MessageSquare,
  DollarSign,
  ChevronRight,
} from 'lucide-react';

export const metadata = {
  title: {
    absolute: 'Bengal Kittens for Sale Near Me | Top USA Bengal Breeder',
  },
  description:
    'Bengal kittens for sale near me ($500–$1,500). Compare Bengal cat price, leopard & snow Bengal kittens with free US delivery to FL, NY, NYC & Ohio.',
  keywords: [...SEO.primaryKeywords, ...SEO.usaKeywords, ...SEO.findKeywords],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: SITE.name,
    title: 'Bengal Kittens for Sale Near Me | Top USA Bengal Breeder',
    description:
      'Bengal kittens for sale near me ($500–$1,500). Compare Bengal cat price, leopard & snow Bengal kittens with free US delivery to FL, NY, NYC & Ohio.',
    url: `https://${SITE.domain}/`,
    images: [{ url: '/images/bengal_hero_kittens.jpg' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bengal Kittens for Sale Near Me | Top USA Bengal Breeder',
    description:
      'Where to buy Bengal kittens near me: leopard, snow, white, silver & black Bengal kittens ($500–$1,500) delivered free to OH, FL, NY, NYC & USA.',
    images: ['/images/bengal_hero_kittens.jpg'],
  },
  alternates: {
    canonical: `https://${SITE.domain}/`,
    languages: {
      'en-US': `https://${SITE.domain}/`,
    },
  },
  robots: 'index, follow',
  other: {
    'og:updated_time': new Date().toISOString(),
  },
};

export default function HomePage() {
  const featuredKittens = PRODUCTS.filter((p) => p.featured).slice(0, 4);
  const heroSlides: HeroSlide[] = [
    {
      src: '/assets/aistudio/snaptik-app-7530256462476479751-slide-1_659da552.jpg',
      alt: 'Blue-eyed Snow Bengal kitten and golden Brown Rosetted Bengal kitten held side by side',
      label: 'Snow & Brown Bengal Pair',
      sublabel: 'Blue-Eyed & Leopard Rosettes • Home Raised',
      objectPositionClass: 'object-[50%_18%]',
    },
    {
      src: '/assets/aistudio/snaptik-app-7530256462476479751-slide-2_38516d86.jpg',
      alt: 'Brown rosetted Bengal kitten sitting beside a blue-eyed Snow Bengal kitten outdoors near pink hydrangeas',
      label: 'Leopard & Snow Bengal Kittens',
      sublabel: 'TICA Pedigreed • Gentle Temperament',
      objectPositionClass: 'object-[50%_12%]',
    },
    {
      src: '/assets/aistudio/snaptik-app-7530256462476479751-slide-3_657473cf.jpg',
      alt: 'Close-up of a golden Brown Rosetted Bengal kitten and blue-eyed Snow Bengal kitten held together showing bold rosettes',
      label: 'Signature Rosette Contrast',
      sublabel: 'Health-Tested • Hand-Raised Daily',
      objectPositionClass: 'object-[50%_15%]',
    },
  ];
  const productPrices = PRODUCTS.map((p) => p.price);
  const minPrice = Math.min(...productPrices);
  const maxPrice = Math.max(...productPrices);
  const avgRating = (
    REVIEWS.reduce((sum, r) => sum + r.rating, 0) / REVIEWS.length
  ).toFixed(1);

  // JSON-LD Schemas: Store/LocalBusiness/Organization, OfferCatalog, WebSite, SearchAction, HowTo, FAQPage
  const homeSchema = [
    {
      '@context': 'https://schema.org',
      '@type': ['Store', 'LocalBusiness', 'Organization'],
      '@id': `https://${SITE.domain}/#organization`,
      name: SITE.name,
      url: `https://${SITE.domain}/`,
      logo: `https://${SITE.domain}${SITE.logo}`,
      image: `https://${SITE.domain}/images/bengal_hero_kittens.jpg`,
      description: BRAND.description,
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
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 35.7796,
        longitude: -78.6382,
      },
      email: CONTACT.email,
      telephone: CONTACT.phone,
      sameAs: BRAND.sameAs,
      keywords: [...SEO.primaryKeywords, ...SEO.usaKeywords, ...SEO.findKeywords].join(', '),
      areaServed: [
        { '@type': 'Country', name: 'United States' },
        ...SEO.usMetroAreas.map((city) => ({ '@type': 'Place', name: `${city}, USA` })),
      ],
      numberOfItems: PRODUCTS.length,
      knowsAbout: [
        'Bengal Kittens for Sale Near Me',
        'Bengal Kittens',
        'Bengal Kittens for Sale',
        'Bengal Cats and Kittens for Sale',
        'Bengal Kittens Near Me',
        'Snow Bengal Kittens for Sale',
        'White Bengal Kittens for Sale',
        'Silver Bengal Kittens for Sale',
        'Black Bengal Kittens for Sale',
        'Leopard Bengal Kittens',
        'Bengal Kittens Price',
        'Leopard Bengal Cat Price',
        'Bengal Cat Price',
        'Bengal Kittens for Sale in Ohio',
        'Bengal Kittens for Sale Florida',
        'Bengal Cat Kittens for Sale Florida',
        'Bengal Cat Kittens for Sale New York',
        'Bengal Kittens for Sale NYC',
        'Where to Buy Bengal Kittens',
        'Bengal Kittens for Adoption Near Me',
        'Domestic Cats Bengal',
        'Bengal Kitty Cats',
        'Bengal Cats Near Me',
        'Bengal Cat Breeders Near Me',
        'Adopting Bengal Cats',
        'Bengal Cat Rescue Near Me',
        'TICA Standards',
        'Feline Genetics',
      ],
      priceRange: `$${minPrice.toLocaleString()} - $${maxPrice.toLocaleString()}`,
      brand: {
        '@type': 'Brand',
        name: SITE.name,
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Bengal Cats and Kittens for Sale in the USA',
        itemListElement: CATEGORIES.map((cat) => ({
          '@type': 'OfferCatalog',
          name: cat.name,
          url: `https://${SITE.domain}/shop/${cat.slug}/`,
        })),
      },
      makesOffer: {
        '@type': 'AggregateOffer',
        priceCurrency: SITE.currency,
        lowPrice: minPrice,
        highPrice: maxPrice,
        offerCount: PRODUCTS.length,
        offers: PRODUCTS.map((p) => ({
          '@type': 'Offer',
          name: p.name,
          price: p.price,
          priceCurrency: SITE.currency,
          availability: 'https://schema.org/InStock',
          areaServed: { '@type': 'Country', name: 'United States' },
          url: `https://${SITE.domain}/shop/${p.category}/${p.slug}/`,
        })),
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: avgRating,
        reviewCount: String(REVIEWS.length),
        bestRating: '5',
        worstRating: '1',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `https://${SITE.domain}/#website`,
      url: `https://${SITE.domain}/`,
      name: SITE.name,
      description: SITE.tagline,
      inLanguage: 'en-US',
      publisher: {
        '@id': `https://${SITE.domain}/#organization`,
      },
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `https://${SITE.domain}/search/?q={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'HowTo',
      name: 'Where to Buy Bengal Kittens Near Me in the USA',
      description:
        'Step-by-step USA guide for adopting Bengal cats, comparing leopard Bengal cat price tiers ($500–$1,500), and getting free delivery to Ohio, Florida, New York, NYC, and all 50 states.',
      totalTime: 'P3D',
      estimatedCost: {
        '@type': 'MonetaryAmount',
        currency: 'USD',
        minValue: minPrice,
        maxValue: maxPrice,
      },
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Compare Bengal Cats and Kittens for Sale',
          text: 'Explore leopard Bengal kittens, snow & white Bengal kittens for sale, silver Bengal kittens for sale, and black charcoal Bengal kitty cats ($500–$1,500 Bengal kittens price).',
          url: `https://${SITE.domain}/shop/`,
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Verify Health Records & TICA Pedigree',
          text: 'Inspect PK-Def and PRA-b negative genetic records on our domestic cats Bengal bloodlines, compare Bengal cat breeders near me, and view live nursery videos on TikTok @elitebengalcatter.',
          url: `https://${SITE.domain}/about/`,
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Reserve Your Bengal Kitten Online',
          text: 'Secure your kitten with a $500 reservation deposit via Zelle, PayPal, Cash App, Chime, or bank wire transfer.',
          url: `https://${SITE.domain}/contact/`,
        },
        {
          '@type': 'HowToStep',
          position: 4,
          name: 'Free In-Cabin Delivery to OH, FL, NY, NYC & All 50 States',
          text: 'Your kitten travels in-cabin with our dedicated flight nanny to major airports in Ohio, Florida, New York, NYC, California, Texas, and every US state.',
          url: `https://${SITE.domain}/faq/`,
        },
      ],
    },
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
  ];

  return (
    <main id="main">
      <JsonLd data={homeSchema} />

      {/* 1. HERO SECTION WITH AUTO-SLIDING BENGAL PHOTOS: Exactly ONE <h1> */}
      <HeroSlider slides={heroSlides}>
        <div className="space-y-6">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#88B4C8]">
            <span className="w-8 h-px bg-[#88B4C8]" aria-hidden="true" />
            <span>TICA Registered USA Cattery · North Carolina</span>
          </div>

          {/* THE ONLY H1 ON THE ENTIRE PAGE */}
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F4F7F9] leading-[1.1]">
            Bengal Kittens for Sale Near Me — Purebred USA Breeder
          </h1>

          <p className="text-base sm:text-lg text-[#D9E2E8] font-normal leading-relaxed max-w-xl">
            Looking for trusted Bengal cat breeders near me or wondering where to buy Bengal kittens? Explore DNA-tested leopard, snow, white, silver &amp; black Bengal kittens ($500–$1,500 USD) delivered free in-cabin to Ohio, Florida, New York, NYC &amp; all 50 US states.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row gap-3 sm:items-center">
            <Link
              href="/shop/"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#CFA164] hover:bg-[#E1BA84] text-[#11171A] font-bold rounded-xl text-sm transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 whitespace-nowrap"
            >
              <span>Browse Available Kittens</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={`https://wa.me/${CONTACT.whatsappRaw}?text=${encodeURIComponent('Hello! I would like to inquire about reserving an Elite Bengal kitten.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 text-[#F4F7F9] border border-white/25 font-semibold rounded-xl text-sm backdrop-blur-md transition-colors whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4 text-[#25D366]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#BCCCD5]">
            <span className="flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-[#88B4C8]" />
              Free 50-State Flight Nanny Delivery
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#88B4C8]" />
              2-Year Genetic Health Warranty
            </span>
          </div>
        </div>
      </HeroSlider>

      {/* 2. TRUST VALUE BAR (Deep Canopy Ribbon) */}
      <section className="bg-[#1C262B] text-[#F4F7F9] border-b border-[#2B373E] py-7">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 md:divide-x md:divide-[#2B373E] text-center">
            <div className="flex flex-col items-center space-y-1.5 px-4 py-1">
              <ShieldCheck className="w-5 h-5 text-[#CFA164] mb-1" />
              <h2 className="text-sm font-bold text-[#F4F7F9]">100% Certified Genetics</h2>
              <p className="text-xs text-[#A3B4BE]">PK-Def, PRA-b clear &amp; cardiologist HCM screened</p>
            </div>

            <div className="flex flex-col items-center space-y-1.5 px-4 py-1">
              <Truck className="w-5 h-5 text-[#CFA164] mb-1" />
              <h2 className="text-sm font-bold text-[#F4F7F9]">In-Cabin Flight Nanny</h2>
              <p className="text-xs text-[#A3B4BE]">Free hand-delivery across all 50 US states</p>
            </div>

            <div className="flex flex-col items-center space-y-1.5 px-4 py-1">
              <Heart className="w-5 h-5 text-[#CFA164] mb-1" />
              <h2 className="text-sm font-bold text-[#F4F7F9]">Home Raised Nursery</h2>
              <p className="text-xs text-[#A3B4BE]">Early neurological stimulation &amp; family cuddled</p>
            </div>

            <div className="flex flex-col items-center space-y-1.5 px-4 py-1">
              <Sparkles className="w-5 h-5 text-[#CFA164] mb-1" />
              <h2 className="text-sm font-bold text-[#F4F7F9]">TICA Registered</h2>
              <p className="text-xs text-[#A3B4BE]">Official pedigree papers &amp; lifetime breeder support</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED KITTENS SHOWCASE (Uniform 4:3 aspect ratio cards) */}
      <section className="py-16 lg:py-24 bg-[#F4F7F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs uppercase font-bold tracking-[0.16em] text-[#965B29]">
                Bengals for Sale · ${minPrice.toLocaleString()}–${maxPrice.toLocaleString()} USD
              </span>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#161E22] mt-1.5">
                Featured Bengal Kittens for Sale
              </h2>
              <p className="text-sm text-[#4A5963] mt-2 max-w-xl leading-relaxed">
                Compare leopard Bengal cat price tiers from $500 to $1,500 USD. Browse our available domestic cats Bengal kitty cats—including Brown Rosetted, Snow, Silver &amp; Charcoal litters with TICA papers and free 50-state US delivery.
              </p>
            </div>
            <Link
              href="/shop/"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#965B29] hover:text-[#161E22] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore All {PRODUCTS.length} Available Kittens</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredKittens.map((kitten) => (
              <div
                key={kitten.slug}
                className="bg-[#FFFFFF] rounded-2xl border border-[#D4DCE2] shadow-xs hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex flex-col overflow-hidden group"
              >
                {/* 4:3 Uniform Aspect Ratio Frame */}
                <div className="product-frame relative">
                  <SmartImage
                    src={kitten.images[0]}
                    alt={`${kitten.name} - Purebred Bengal Kitten`}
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
                    <div className="flex items-center gap-1.5 text-xs text-[#52636E]">
                      <span className="text-[#965B29] font-semibold truncate">{kitten.colorPattern}</span>
                      <span aria-hidden="true">·</span>
                      <span className="shrink-0">{kitten.dob}</span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#161E22] group-hover:text-[#965B29] transition-colors leading-snug">
                      <Link href={`/shop/${kitten.category}/${kitten.slug}/`}>
                        {kitten.name}
                      </Link>
                    </h3>
                    <p className="text-xs text-[#4A5963] line-clamp-3 leading-relaxed">
                      {kitten.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E8EEF2] flex items-center justify-between gap-2">
                    <Link
                      href={`/shop/${kitten.category}/${kitten.slug}/`}
                      className="text-xs font-bold text-[#161E22] hover:text-[#965B29] transition-colors"
                    >
                      View Details →
                    </Link>
                    <a
                      href={`https://wa.me/${CONTACT.whatsappRaw}?text=${encodeURIComponent(`Hello! I am interested in reserving ${kitten.name} ($${kitten.price.toLocaleString()} USD). Is this kitten currently available?`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 bg-[#11171A] text-[#F4F7F9] hover:bg-[#24343B] text-xs font-semibold rounded-lg shadow-xs transition-colors flex items-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#25D366]" />
                      <span>Reserve</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. EXPLORE BY COLOR PATTERN & CATEGORY */}
      <section className="py-16 lg:py-20 bg-[#E8EEF2] border-y border-[#D4DCE2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs uppercase font-bold tracking-[0.16em] text-[#965B29]">
              Rare Bloodline Varieties
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#161E22] mt-1.5">
              Select Your Dream Bengal Coat
            </h2>
            <p className="text-sm text-[#4A5963] mt-2 leading-relaxed">
              From golden leopard rosettes to sapphire-eyed Snow Lynx and midnight charcoals, our lines represent peak conformation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/shop/${cat.slug}/`}
                className="group relative rounded-2xl overflow-hidden border border-[#D4DCE2] shadow-xs hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex flex-col bg-[#FFFFFF]"
              >
                <div className="product-frame relative overflow-hidden">
                  <SmartImage
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#11171A]/85 via-[#11171A]/25 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-serif text-lg font-bold text-[#F4F7F9] drop-shadow-xs">
                      {cat.name}
                    </h3>
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <p className="text-xs text-[#4A5963] line-clamp-2 leading-relaxed">
                    {cat.tagline}
                  </p>
                  <div className="mt-3 flex items-center justify-between text-xs font-bold text-[#965B29] group-hover:text-[#161E22] transition-colors">
                    <span>Explore Lineage</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BRAND AUTHORITY & RAINFOREST CANOPY HERITAGE */}
      <section className="py-16 lg:py-24 bengal-canopy-surface text-[#F4F7F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#CFA164]">
                <span className="w-6 h-px bg-[#CFA164]" aria-hidden="true" />
                <span>About Elite Bengal Cattery</span>
              </div>

              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#F4F7F9] leading-snug">
                Dedicated to Preserving the Wild Splendor &amp; Loving Temperament of Bengal Cats
              </h2>

              <p className="text-sm sm:text-base text-[#CFDCE3] leading-relaxed">
                Founded in 2019 in North Carolina, Elite Bengal Cattery was established with a singular vision: to breed the highest quality purebred Bengal cats with exotic jaguar rosettes, glittering silk coats, and exceptionally sweet, family-ready temperaments.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-5 bg-[#1C262B] rounded-xl border border-[#2B373E]">
                  <div className="text-2xl font-serif font-bold text-[#E1BA84] tabular-nums">2019</div>
                  <div className="text-xs font-semibold text-[#F4F7F9] mt-1">Established in North Carolina</div>
                  <div className="text-xs text-[#A3B4BE] mt-1">Over 7 years of selective ethical breeding excellence.</div>
                </div>

                <div className="p-5 bg-[#1C262B] rounded-xl border border-[#2B373E]">
                  <div className="text-2xl font-serif font-bold text-[#E1BA84] tabular-nums">100%</div>
                  <div className="text-xs font-semibold text-[#F4F7F9] mt-1">DNA Genetic Clearances</div>
                  <div className="text-xs text-[#A3B4BE] mt-1">Certified negative for PK-Def, PRA-b and annual HCM scans.</div>
                </div>

                <div className="p-5 bg-[#1C262B] rounded-xl border border-[#2B373E]">
                  <div className="text-2xl font-serif font-bold text-[#E1BA84] tabular-nums">50 States</div>
                  <div className="text-xs font-semibold text-[#F4F7F9] mt-1">Nationwide US Flight Nanny</div>
                  <div className="text-xs text-[#A3B4BE] mt-1">In-cabin flight nanny delivers safely into your arms across the USA.</div>
                </div>

                <div className="p-5 bg-[#1C262B] rounded-xl border border-[#2B373E]">
                  <div className="text-2xl font-serif font-bold text-[#E1BA84]">TICA</div>
                  <div className="text-xs font-semibold text-[#F4F7F9] mt-1">Certified Ethical Standards</div>
                  <div className="text-xs text-[#A3B4BE] mt-1">Official pedigree documentation and multi-gen ancestry.</div>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/about/"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#E1BA84] hover:underline"
                >
                  <span>Read Our Full Cattery Story &amp; Breeding Ethics</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="product-frame rounded-2xl overflow-hidden shadow-2xl border border-[#2B373E]">
                <SmartImage
                  src="/images/health-guarantee-kitten.jpg"
                  alt="Elite Bengal Cattery 2-Year Health Guarantee Kitten"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 bg-[#1C262B] text-[#F4F7F9] p-5 rounded-2xl shadow-2xl max-w-xs border border-[#CFA164]/40">
                <div className="flex items-center gap-2 text-[#E1BA84] font-serif font-bold text-base">
                  <ShieldCheck className="w-5 h-5 text-[#CFA164]" />
                  <span>2-Year Health Guarantee</span>
                </div>
                <p className="text-xs text-[#CFDCE3] mt-1.5 leading-relaxed">
                  Every kitten leaves our home with a binding health warranty against genetic defects.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ADOPTION PROCESS */}
      <section className="py-16 lg:py-20 bg-[#F4F7F9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs uppercase font-bold tracking-[0.16em] text-[#965B29]">
              Bengal Cats for Sale · 50-State USA Delivery
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#161E22] mt-1.5">
              How to Adopt &amp; Buy a Bengal Kitten
            </h2>
            <p className="text-sm text-[#4A5963] mt-2 leading-relaxed">
              Whether you are searching for Bengal kittens near me in North Carolina or anywhere across the USA, our transparent Bengal cat price ($500–$1,500) makes your Bengal kitten buy safe and seamless.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#D4DCE2] shadow-xs">
              <div className="text-xs font-bold tracking-widest text-[#965B29] mb-3 tabular-nums">01.</div>
              <h3 className="font-serif text-lg font-bold text-[#161E22] mb-2">Select Your Kitten</h3>
              <p className="text-xs text-[#4A5963] leading-relaxed">
                Explore our available litters. Review photos, personality profiles, color patterns, and veterinary certifications.
              </p>
            </div>

            <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#D4DCE2] shadow-xs">
              <div className="text-xs font-bold tracking-widest text-[#965B29] mb-3 tabular-nums">02.</div>
              <h3 className="font-serif text-lg font-bold text-[#161E22] mb-2">Photos &amp; TikTok Videos</h3>
              <p className="text-xs text-[#4A5963] leading-relaxed">
                Watch our kittens on TikTok <a href="https://www.tiktok.com/@elitebengalcatter" target="_blank" rel="noopener noreferrer" className="text-[#965B29] font-bold hover:underline">@elitebengalcatter</a> and receive high-res individual photo sets directly via WhatsApp.
              </p>
            </div>

            <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#D4DCE2] shadow-xs">
              <div className="text-xs font-bold tracking-widest text-[#965B29] mb-3 tabular-nums">03.</div>
              <h3 className="font-serif text-lg font-bold text-[#161E22] mb-2">Secure Deposit</h3>
              <p className="text-xs text-[#4A5963] leading-relaxed">
                Reserve your kitten with a $500 deposit via Zelle, PayPal, or Cash App. We prepare all health records and travel itineraries.
              </p>
            </div>

            <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#D4DCE2] shadow-xs">
              <div className="text-xs font-bold tracking-widest text-[#965B29] mb-3 tabular-nums">04.</div>
              <h3 className="font-serif text-lg font-bold text-[#161E22] mb-2">Pet Nanny Delivery</h3>
              <p className="text-xs text-[#4A5963] leading-relaxed">
                Our flight courier travels in-cabin with your kitten and hands them over directly at your nearest airport or home.
              </p>
            </div>
          </div>

          {/* Nationwide USA Regional Delivery Coverage */}
          <div className="mt-10 bg-[#FFFFFF] rounded-3xl border border-[#D4DCE2] p-6 sm:p-8 shadow-xs">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-5 border-b border-[#D4DCE2]">
              <div>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-[#161E22]">
                  Bengal Kittens for Sale Near Me Across All 50 US States
                </h3>
                <p className="text-xs sm:text-sm text-[#4A5963] mt-1">
                  Whether you are searching for Bengal kittens for sale in Ohio, Florida, New York &amp; NYC, or comparing Bengal cats near me nationwide, our in-cabin flight nanny delivers weekly to major US hubs:
                </p>
              </div>
              <Link
                href="/search/"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#965B29] hover:text-[#161E22] hover:underline shrink-0"
              >
                <span>Find Your Kitten Match</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-5 text-xs">
              <div className="p-3.5 rounded-xl bg-[#F4F7F9] border border-[#D4DCE2]">
                <div className="font-bold text-[#161E22] mb-1">New York, NYC &amp; East Coast</div>
                <p className="text-[#4A5963] leading-relaxed">New York City (NYC), Raleigh, Charlotte, Boston, Philadelphia, Washington DC</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F4F7F9] border border-[#D4DCE2]">
                <div className="font-bold text-[#161E22] mb-1">Florida &amp; Southeast</div>
                <p className="text-[#4A5963] leading-relaxed">Miami, Tampa, Orlando, Jacksonville, Atlanta, Nashville, Houston, Austin, Dallas</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F4F7F9] border border-[#D4DCE2]">
                <div className="font-bold text-[#161E22] mb-1">Ohio, Midwest &amp; Mountain</div>
                <p className="text-[#4A5963] leading-relaxed">Columbus, Cleveland, Cincinnati, Chicago, Denver, Kansas City</p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F4F7F9] border border-[#D4DCE2]">
                <div className="font-bold text-[#161E22] mb-1">West Coast &amp; Southwest</div>
                <p className="text-[#4A5963] leading-relaxed">Los Angeles, San Diego, San Jose, Seattle, Portland, Phoenix</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. ADOPTER REVIEWS & TESTIMONIALS (TRUSTPILOT SLIDEBAR) */}
      <section id="reviews" className="py-20 bg-[#FFFFFF] border-t border-[#D4DCE2] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="text-xs uppercase font-bold tracking-[0.16em] text-[#007A52]">
              Verified Trustpilot Adopter Reviews
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#161E22] mt-2">
              Transparent Reviews from Bengal Families
            </h2>
            <p className="text-sm sm:text-base text-[#4A5963] mt-3 leading-relaxed">
              Slide through honest 5-star, 4-star, and 3-star Trustpilot feedback from families who welcomed our purebred Bengal kittens across North America.
            </p>
          </div>

          <TrustpilotSlider reviews={REVIEWS} />

          {/* Social Proof CTA */}
          <div className="mt-12 text-center">
            <p className="text-xs text-[#52636E] mb-4">
              Want to see daily nursery play sessions and photos from recent litters?
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={SITE.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#11171A] hover:bg-[#24343B] text-[#F4F7F9] text-xs font-semibold rounded-xl transition-colors shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#CFA164]" />
                <span>Follow @elitebengalcatter on TikTok</span>
              </a>
              <a
                href={`https://wa.me/${CONTACT.whatsappRaw}?text=${encodeURIComponent('Hello! I read the adopter reviews on your site and would love to inquire about available Bengal kittens.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FFFFFF] hover:bg-[#E8EEF2] text-[#182026] border border-[#D4DCE2] text-xs font-semibold rounded-xl transition-colors shadow-xs"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#25D366]" />
                <span>Chat on WhatsApp ({CONTACT.whatsapp})</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. HOMEPAGE FAQ (40-60 words answers, matching FAQPage Schema) */}
      <section className="py-16 lg:py-20 bg-[#F4F7F9] border-t border-[#D4DCE2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs uppercase font-bold tracking-[0.16em] text-[#965B29]">
              Frequently Asked Questions
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#161E22] mt-1.5">
              Adoption, Delivery &amp; Care Answers
            </h2>
          </div>

          <FaqAccordion items={FAQ.slice(0, 6)} variant="white" />

          <div className="mt-8 text-center">
            <Link
              href="/faq/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#965B29] hover:text-[#161E22] hover:underline"
            >
              <span>View All Frequently Asked Questions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. CALL TO ACTION BANNER */}
      <section className="py-16 lg:py-20 bengal-canopy-surface text-[#F4F7F9] border-t border-[#2B373E]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#E1BA84]">
            Ready for Wild Companionship?
          </div>
          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-[#F4F7F9]">
            Reserve Your Purebred Bengal Kitten Today
          </h2>
          <p className="text-sm sm:text-base text-[#CFDCE3] max-w-2xl mx-auto leading-relaxed">
            Discover daily photos and videos on TikTok @elitebengalcatter, review genetic documentation, or message us directly on WhatsApp or email for adoption guidance.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/shop/"
              className="px-8 py-3.5 bg-[#CFA164] hover:bg-[#E1BA84] text-[#11171A] font-bold rounded-xl text-sm transition-all shadow-lg"
            >
              View Available Kittens
            </Link>
            <a
              href={`https://wa.me/${CONTACT.whatsappRaw}?text=${encodeURIComponent('Hello! I would like to speak with someone about adopting an Elite Bengal kitten.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold rounded-xl text-sm transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
            <a
              href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('Bengal Kitten Adoption Inquiry — Elite Bengal Cattery')}&body=${encodeURIComponent('Hello Elite Bengal Cattery,\n\nI would like to inquire about available Bengal kittens.\n\nThank you!')}`}
              className="px-8 py-3.5 bg-white/10 hover:bg-white/20 text-[#F4F7F9] border border-white/25 font-bold rounded-xl text-sm transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <span>Email Us</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

import Link from 'next/link';
import Image from 'next/image';
import { SITE, CONTACT, BRAND, CATEGORIES, SHOP } from '@/src/config/site.js';
import { MessageCircle, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0D1316] text-[#E8EEF2] border-t border-[#2B373E] pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Brand & Value Promise Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#2B373E]">
          {/* Column 1 & 2: Brand Authority Statement */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden shadow-md ring-2 ring-[#CFA164]/50 shrink-0 bg-[#11171A]">
                <Image
                  src={SITE.logo}
                  alt={`${SITE.name} Official Emblem`}
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-serif text-xl font-bold tracking-tight text-[#F4F7F9]">
                {SITE.name}
              </span>
            </div>

            <p className="text-sm text-[#AEBEC7] leading-relaxed max-w-sm">
              {BRAND.description}
            </p>

            <div className="text-xs font-semibold tracking-wide text-[#88B4C8]">
              TICA Registered · PK-Def &amp; PRA-b Clear · 50-State US Delivery
            </div>

            {/* Entity Encoded Email */}
            <div className="pt-2 text-sm space-y-1.5 text-[#CFDCE3]">
              <div>
                <span className="text-xs uppercase tracking-wider text-[#6E818C] block">Email Inquiries:</span>
                <a
                  href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('Bengal Kitten Inquiry — Elite Bengal Cattery')}`}
                  className="hover:text-[#E1BA84] transition-colors font-mono text-xs"
                  dangerouslySetInnerHTML={{ __html: CONTACT.emailEncoded }}
                />
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-[#6E818C] block">WhatsApp:</span>
                <a
                  href={`https://wa.me/${CONTACT.whatsappRaw}?text=${encodeURIComponent('Hello! I would like to inquire about available Bengal kittens at Elite Bengal Cattery.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#25D366] transition-colors text-xs flex items-center gap-1"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>{CONTACT.whatsapp}</span>
                </a>
              </div>
              <div className="text-xs text-[#6E818C]">
                {CONTACT.hq}
              </div>
            </div>
          </div>

          {/* Column 3: Kitten Categories */}
          <div>
            <h3 className="font-serif text-sm font-semibold tracking-wider uppercase text-[#F4F7F9] mb-4">
              Available Kittens
            </h3>
            <ul className="space-y-2.5 text-sm text-[#AEBEC7]">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/shop/${c.slug}/`}
                    className="hover:text-[#E1BA84] transition-colors block"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/shop/"
                  className="text-[#CFA164] hover:underline flex items-center gap-1 text-xs font-semibold"
                >
                  All Available Kittens <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Trust & Adoption Info */}
          <div>
            <h3 className="font-serif text-sm font-semibold tracking-wider uppercase text-[#F4F7F9] mb-4">
              Adoption &amp; Care
            </h3>
            <ul className="space-y-2.5 text-sm text-[#AEBEC7]">
              <li>
                <Link href="/about/" className="hover:text-[#E1BA84] transition-colors">
                  About Our Cattery
                </Link>
              </li>
              <li>
                <Link href="/#reviews" className="hover:text-[#E1BA84] transition-colors">
                  Adopter Reviews
                </Link>
              </li>
              <li>
                <Link href="/faq/" className="hover:text-[#E1BA84] transition-colors">
                  Adoption FAQ &amp; Warranty
                </Link>
              </li>
              <li>
                <a
                  href="https://www.tiktok.com/@elitebengalcatter"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E1BA84] transition-colors flex items-center gap-1"
                >
                  <span>TikTok Nursery Videos</span>
                  <ArrowUpRight className="w-3 h-3 text-[#CFA164]" />
                </a>
              </li>
              <li>
                <Link href="/blog/" className="hover:text-[#E1BA84] transition-colors">
                  Bengal Care &amp; Genetics
                </Link>
              </li>
              <li>
                <Link href="/blog/how-to-adopt-a-bengal-cat-price-guide-usa/" className="hover:text-[#E1BA84] transition-colors">
                  Bengal Cat Price Guide
                </Link>
              </li>
              <li>
                <Link href="/wholesale/" className="hover:text-[#E1BA84] transition-colors">
                  Breeding &amp; Show Rights
                </Link>
              </li>
              <li>
                <Link href="/search/" className="hover:text-[#E1BA84] transition-colors">
                  Find Bengal Kittens Near Me
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Payment & Courier */}
          <div>
            <h3 className="font-serif text-sm font-semibold tracking-wider uppercase text-[#F4F7F9] mb-4">
              Accepted Methods
            </h3>
            <p className="text-xs text-[#7E929E] mb-3 leading-relaxed">
              Safe, straightforward reservation with a $500 deposit.
            </p>
            <div className="flex flex-wrap gap-x-2.5 gap-y-1 text-xs text-[#CFDCE3]">
              {SHOP.paymentMethods.map((pm, idx) => (
                <span key={pm}>
                  {pm}
                  {idx < SHOP.paymentMethods.length - 1 && (
                    <span className="ml-2.5 text-[#3A4951]" aria-hidden="true">·</span>
                  )}
                </span>
              ))}
            </div>
            <div className="mt-5 p-3.5 bg-[#161E22] rounded-xl border border-[#2B373E] text-xs text-[#AEBEC7]">
              <span className="font-semibold text-[#E1BA84] block mb-0.5">In-Cabin Flight Delivery</span>
              Complimentary hand-delivery across all 50 US states.
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#6E818C]">
          <div className="flex items-center gap-2">
            <span>© {currentYear} {SITE.name}. All rights reserved.</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#AEBEC7]">TICA Certified Ethical Breeder</span>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/faq/" className="hover:text-[#E1BA84] transition-colors">
              Health Guarantee
            </Link>
            <Link href="/contact/" className="hover:text-[#E1BA84] transition-colors">
              Contact
            </Link>
            <a
              href="https://www.tiktok.com/@elitebengalcatter"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E1BA84] transition-colors"
            >
              TikTok: @elitebengalcatter
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Search, Menu, X, ChevronDown, Sparkles, MessageSquare } from 'lucide-react';
import { SITE, CATEGORIES, CONTACT } from '@/src/config/site.js';
import { useCart } from './CartContext';

export default function Nav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const pathname = usePathname();
  const { openCart, totalCount } = useCart();

  const navLinks = [
    { label: 'Available Kittens', href: '/shop/', hasDropdown: true },
    { label: 'About Cattery', href: '/about/' },
    { label: 'Care & Blog', href: '/blog/' },
    { label: 'Adoption FAQ', href: '/faq/' },
    { label: 'Breeding Rights', href: '/wholesale/' },
    { label: 'Contact', href: '/contact/' },
  ];

  return (
    <>
      {/* Skip link for WCAG 2.2 AA accessibility */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#CFA164] focus:text-[#11171A] focus:font-semibold focus:shadow-lg focus:rounded-sm"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 bg-[#F4F7F9]/95 backdrop-blur-md border-b border-[#D4DCE2] transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-8 h-20">
            {/* Brand Logo & Wordmark */}
            <Link
              href="/"
              className="flex items-center gap-3 group focus:outline-none whitespace-nowrap shrink-0"
              aria-label={`${SITE.name} Homepage`}
            >
              <div className="relative w-10 h-10 rounded-full overflow-hidden shadow-sm ring-2 ring-[#C29152]/70 group-hover:scale-105 transition-transform shrink-0 bg-[#11171A]">
                <Image
                  src={SITE.logo}
                  alt={`${SITE.name} Official Emblem`}
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#161E22] group-hover:text-[#965B29] transition-colors whitespace-nowrap">
                {SITE.name}
              </span>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6" aria-label="Main Navigation">
              {navLinks.map((link) => {
                const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));

                if (link.hasDropdown) {
                  return (
                    <div
                      key={link.href}
                      className="relative"
                      onMouseEnter={() => setShopDropdownOpen(true)}
                      onMouseLeave={() => setShopDropdownOpen(false)}
                    >
                      <Link
                        href={link.href}
                        className={`py-2 text-sm font-medium transition-colors flex items-center gap-1 whitespace-nowrap shrink-0 border-b-2 ${
                          isActive
                            ? 'text-[#965B29] font-semibold border-[#965B29]'
                            : 'text-[#3A4951] border-transparent hover:text-[#965B29] hover:border-[#CFA164]'
                        }`}
                      >
                        {link.label}
                        <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                      </Link>

                      {/* Shop Dropdown */}
                      {shopDropdownOpen && (
                        <div className="absolute top-full left-0 w-80 bg-[#FFFFFF] border border-[#D4DCE2] rounded-2xl shadow-xl p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                          <div className="text-[11px] font-bold text-[#965B29] uppercase tracking-wider px-3 py-1.5">
                            Browse by Coat &amp; Lineage
                          </div>
                          <div className="divide-y divide-[#E8EEF2]">
                            {CATEGORIES.map((cat) => (
                              <Link
                                key={cat.slug}
                                href={`/shop/${cat.slug}/`}
                                className="block p-2.5 rounded-xl hover:bg-[#F4F7F9] transition-colors group"
                              >
                                <div className="text-sm font-semibold text-[#161E22] group-hover:text-[#965B29]">
                                  {cat.name}
                                </div>
                                <div className="text-xs text-[#52636E] line-clamp-1 mt-0.5">
                                  {cat.tagline}
                                </div>
                              </Link>
                            ))}
                          </div>
                          <div className="mt-2 pt-2 border-t border-[#E8EEF2]">
                            <Link
                              href="/shop/"
                              className="block text-center text-xs font-semibold text-[#965B29] hover:underline py-1"
                            >
                              View All Available Kittens →
                            </Link>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                      isActive
                        ? 'text-[#965B29] font-semibold border-[#965B29]'
                        : 'text-[#3A4951] border-transparent hover:text-[#965B29] hover:border-[#CFA164]'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <Link
                href="/search/"
                className="p-2.5 text-[#3A4951] hover:text-[#965B29] hover:bg-[#E8EEF2] rounded-full transition-colors"
                aria-label="Search available kittens and guides"
              >
                <Search className="w-5 h-5" />
              </Link>

              <a
                href={`https://wa.me/${CONTACT.whatsappRaw}?text=${encodeURIComponent('Hello! I would like to inquire about available Bengal kittens at Elite Bengal Cattery.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#11171A] text-[#F4F7F9] hover:bg-[#24343B] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 shadow-xs"
                aria-label="Chat on WhatsApp"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#25D366]" />
                <span>WhatsApp</span>
              </a>

              {/* Cart Drawer Trigger */}
              <button
                type="button"
                onClick={openCart}
                className="relative p-2.5 text-[#3A4951] hover:text-[#965B29] hover:bg-[#E8EEF2] rounded-full transition-colors cursor-pointer"
                aria-label={`Open reservation cart with ${totalCount} items`}
              >
                <ShoppingBag className="w-5 h-5" />
                {totalCount > 0 && (
                  <span className="absolute top-1 right-1 bg-[#965B29] text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-sm tabular-nums">
                    {totalCount}
                  </span>
                )}
              </button>

              {/* Mobile Hamburger Toggle */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 text-[#3A4951] hover:text-[#965B29] rounded-md transition-colors"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#F4F7F9] border-b border-[#D4DCE2] px-4 pt-2 pb-6 space-y-3 animate-in slide-in-from-top-2">
            <div className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2.5 rounded-lg text-base font-medium ${
                    pathname === link.href
                      ? 'bg-[#11171A] text-[#E1BA84] font-semibold'
                      : 'text-[#182026] hover:bg-[#E8EEF2]'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="pt-3 border-t border-[#D4DCE2] flex flex-col gap-2">
              <a
                href={`https://wa.me/${CONTACT.whatsappRaw}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-[#25D366] text-white rounded-xl font-semibold text-sm shadow-sm"
              >
                <MessageSquare className="w-4 h-4" />
                Chat on WhatsApp ({CONTACT.whatsapp})
              </a>
              <Link
                href="/shop/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-[#11171A] text-[#F4F7F9] rounded-xl font-semibold text-sm"
              >
                <Sparkles className="w-4 h-4 text-[#CFA164]" />
                Browse All Kittens
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import SmartImage from '@/components/SmartImage';
import { useCart } from '@/components/CartContext';
import { CONTACT } from '@/src/config/site.js';
import { MessageSquare, Mail, ShoppingBag, Check } from 'lucide-react';

interface Category {
  slug: string;
  name: string;
  tagline: string;
}

interface Product {
  slug: string;
  name: string;
  price: number;
  category: string;
  subcategory?: string;
  shortDescription: string;
  badge?: string;
  images: string[];
  colorPattern: string;
  gender: string;
  dob: string;
}

export default function ShopClient({
  categories,
  products,
}: {
  categories: Category[];
  products: Product[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');
  const { addItem } = useCart();
  const [addedSlug, setAddedSlug] = useState<string | null>(null);

  const filtered = products
    .filter((p) => {
      if (selectedCategory === 'all') return true;
      return p.category === selectedCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return 0;
    });

  const handleAddToCart = (p: Product) => {
    addItem({
      slug: p.slug,
      name: p.name,
      price: p.price,
      category: p.category,
      image: p.images[0],
      badge: p.badge,
    });
    setAddedSlug(p.slug);
    setTimeout(() => setAddedSlug(null), 2000);
  };

  return (
    <div className="py-12 bg-[#F4F7F9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header: EXACTLY ONE H1 */}
        <div className="mb-10 text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase font-bold tracking-[0.16em] text-[#965B29]">
            TICA Registered USA Bengal Cats Breeder · $500–$1,500 USD
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#161E22] mt-2 mb-3">
            Bengal Cats and Kittens for Sale
          </h1>
          <p className="text-sm text-[#4A5963] leading-relaxed">
            Browse purebred Bengal cat kittens for sale—from golden Brown Rosetted and silver domestic cats Bengal lines to rare Snow Bengal cats. Compare transparent Bengal cat price tiers ($500–$1,500 USD) for your Bengal kitten buy with free 50-state US flight nanny delivery.
          </p>
        </div>

        {/* Filter & Sort Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 bg-[#FFFFFF] p-3.5 rounded-2xl border border-[#D4DCE2] shadow-xs">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === 'all'
                  ? 'bg-[#11171A] text-[#E1BA84] shadow-xs'
                  : 'text-[#4A5963] hover:bg-[#E8EEF2]'
              }`}
            >
              All Kittens ({products.length})
            </button>
            {categories.map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => setSelectedCategory(c.slug)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === c.slug
                    ? 'bg-[#11171A] text-[#E1BA84] shadow-xs'
                    : 'text-[#4A5963] hover:bg-[#E8EEF2]'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 self-end md:self-auto">
            <span className="text-xs text-[#52636E] font-medium">Sort by:</span>
            <select
              value={sortBy}
              aria-label="Sort kittens by price or featured"
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#F4F7F9] border border-[#D4DCE2] rounded-lg px-2.5 py-1.5 text-xs text-[#161E22] focus:outline-none focus:border-[#965B29]"
            >
              <option value="featured">Featured Bloodlines</option>
              <option value="price-low">Adoption Price: Low to High</option>
              <option value="price-high">Adoption Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Kittens Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((kitten) => (
            <div
              key={kitten.slug}
              className="bg-[#FFFFFF] rounded-2xl border border-[#D4DCE2] shadow-xs hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex flex-col overflow-hidden group"
            >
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

                <div className="mt-5 pt-4 border-t border-[#E8EEF2] space-y-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleAddToCart(kitten)}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        addedSlug === kitten.slug
                          ? 'bg-[#24343B] text-white'
                          : 'bg-[#11171A] hover:bg-[#24343B] text-[#F4F7F9]'
                      }`}
                    >
                      {addedSlug === kitten.slug ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Added!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5 text-[#CFA164]" />
                          <span>Add to Basket</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`https://wa.me/${CONTACT.whatsappRaw}?text=${encodeURIComponent(`Hello! I want to inquire about reserving ${kitten.name} ($${kitten.price.toLocaleString()} USD).`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white rounded-lg transition-colors shadow-xs"
                      aria-label={`Reserve ${kitten.name} on WhatsApp`}
                    >
                      <MessageSquare className="w-4 h-4" />
                    </a>

                    <a
                      href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(`Inquiry: ${kitten.name} ($${kitten.price.toLocaleString()} USD)`)}&body=${encodeURIComponent(`Hello Elite Bengal Cattery,\n\nI would like to inquire about reserving ${kitten.name} ($${kitten.price.toLocaleString()} USD).\n`)}`}
                      className="p-2 bg-[#F4F7F9] hover:bg-[#E8EEF2] border border-[#D4DCE2] text-[#965B29] rounded-lg transition-colors shadow-xs"
                      aria-label={`Inquire about ${kitten.name} via Email`}
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>

                  <div className="text-center">
                    <Link
                      href={`/shop/${kitten.category}/${kitten.slug}/`}
                      className="text-[11px] font-semibold text-[#52636E] hover:text-[#965B29] transition-colors"
                    >
                      View Full Kitten Profile →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { PRODUCTS, POSTS, CATEGORIES } from '@/src/config/site.js';
import SmartImage from '@/components/SmartImage';
import { Search as SearchIcon, ArrowRight, Sparkles, BookOpen } from 'lucide-react';

export default function SearchClient() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const [prevInitial, setPrevInitial] = useState(initialQuery);

  if (initialQuery !== prevInitial) {
    setPrevInitial(initialQuery);
    setQuery(initialQuery);
  }

  const cleanQuery = query.toLowerCase().trim();

  const matchingProducts = PRODUCTS.filter((p) => {
    if (!cleanQuery) return true;
    if (cleanQuery.includes('under 1000') || cleanQuery.includes('under $1,000') || cleanQuery.includes('under $1000') || cleanQuery === 'affordable') {
      return p.price <= 1000;
    }
    return (
      p.name.toLowerCase().includes(cleanQuery) ||
      p.colorPattern.toLowerCase().includes(cleanQuery) ||
      p.shortDescription.toLowerCase().includes(cleanQuery) ||
      p.description.toLowerCase().includes(cleanQuery) ||
      p.category.toLowerCase().includes(cleanQuery) ||
      p.gender.toLowerCase().includes(cleanQuery) ||
      p.eyes.toLowerCase().includes(cleanQuery) ||
      p.dob.toLowerCase().includes(cleanQuery) ||
      (p.badge && p.badge.toLowerCase().includes(cleanQuery)) ||
      String(p.price).includes(cleanQuery)
    );
  });

  const matchingPosts = POSTS.filter((post) => {
    if (!cleanQuery) return true;
    return (
      post.title.toLowerCase().includes(cleanQuery) ||
      post.excerpt.toLowerCase().includes(cleanQuery) ||
      post.content.toLowerCase().includes(cleanQuery) ||
      post.category.toLowerCase().includes(cleanQuery)
    );
  });

  const popularQueries = [
    { label: 'Under $1,000', value: 'under 1000' },
    { label: 'Snow Bengal', value: 'Snow' },
    { label: 'Brown Rosetted', value: 'Brown' },
    { label: 'Silver & Charcoal', value: 'Silver' },
    { label: 'Blue Eyes', value: 'Blue' },
    { label: 'Female Kittens', value: 'Female' },
    { label: 'Male Kittens', value: 'Male' },
    { label: 'Bengal Price Guide', value: 'price' },
  ];

  return (
    <div className="py-12 bg-[#F4F7F9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Navigation Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs text-[#52636E]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#965B29]">Home</Link>
          <span>/</span>
          <span className="text-[#161E22] font-medium">Search</span>
        </nav>

        {/* Search Header: EXACTLY ONE H1 */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs uppercase font-bold tracking-[0.16em] text-[#965B29]">
            Find Bengal Kittens Ready Now · $500–$1,500 USD
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#161E22] tracking-tight">
            Find Bengal Kittens &amp; Buyer Guides
          </h1>
          <p className="text-sm text-[#4A5963] leading-relaxed">
            Search our available USA Bengal kittens by coat pattern (Brown Rosetted, Snow, Silver), eye color, gender, age, or price—plus read our domestic cats Bengal care and adoption guides.
          </p>

          {/* Search Input Field */}
          <div className="relative max-w-xl mx-auto mt-4">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by coat, gender, under $1,000, blue eyes, or guide topic..."
              className="w-full pl-12 pr-4 py-3.5 bg-[#FFFFFF] border border-[#D4DCE2] rounded-2xl text-sm focus:outline-none focus:border-[#965B29] shadow-xs text-[#161E22]"
            />
            <SearchIcon className="w-5 h-5 text-[#6E818C] absolute left-4 top-1/2 -translate-y-1/2" />
          </div>

          {/* Popular USA Discovery Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {popularQueries.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => setQuery(item.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  query.toLowerCase() === item.value.toLowerCase()
                    ? 'bg-[#11171A] text-[#E1BA84] border-[#11171A]'
                    : 'bg-[#FFFFFF] text-[#3A4951] border-[#D4DCE2] hover:border-[#965B29]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {/* Matching Kittens Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#D4DCE2] pb-3">
            <h2 className="font-serif text-xl font-bold text-[#161E22]">
              Available Kittens ({matchingProducts.length})
            </h2>
            {query && (
              <span className="text-xs text-[#52636E]">
                Matches for &quot;{query}&quot;
              </span>
            )}
          </div>

          {matchingProducts.length === 0 ? (
            <div className="text-center py-12 bg-[#FFFFFF] rounded-2xl border border-[#D4DCE2] p-6 space-y-3">
              <p className="text-sm text-[#52636E]">No available kittens matched your search query.</p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-xs font-bold text-[#965B29] hover:underline"
              >
                Clear search to view all kittens
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {matchingProducts.map((kitten) => (
                <div
                  key={kitten.slug}
                  className="bg-[#FFFFFF] rounded-2xl border border-[#D4DCE2] shadow-xs hover:shadow-xl hover:-translate-y-0.5 transition-all overflow-hidden flex flex-col group"
                >
                  <div className="product-frame relative">
                    <SmartImage
                      src={kitten.images[0]}
                      alt={kitten.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform"
                    />
                    <span className="absolute bottom-3 right-3 bg-[#FFFFFF]/95 text-xs font-bold text-[#161E22] px-2 py-1 rounded shadow-xs tabular-nums">
                      ${kitten.price.toLocaleString()} USD
                    </span>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#965B29] font-semibold block">
                        {kitten.colorPattern}
                      </span>
                      <h3 className="font-serif text-base font-bold text-[#161E22] group-hover:text-[#965B29] transition-colors mt-0.5">
                        <Link href={`/shop/${kitten.category}/${kitten.slug}/`}>
                          {kitten.name}
                        </Link>
                      </h3>
                      <p className="text-xs text-[#4A5963] line-clamp-2 mt-1">
                        {kitten.shortDescription}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#E8EEF2] text-right">
                      <Link
                        href={`/shop/${kitten.category}/${kitten.slug}/`}
                        className="text-xs font-bold text-[#965B29] hover:text-[#161E22] hover:underline inline-flex items-center gap-1"
                      >
                        <span>View Profile</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Matching Blog Articles */}
        <div className="space-y-6 pt-6">
          <div className="flex items-center justify-between border-b border-[#D4DCE2] pb-3">
            <h2 className="font-serif text-xl font-bold text-[#161E22]">
              Care &amp; Genetics Guides ({matchingPosts.length})
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {matchingPosts.map((post) => (
              <div
                key={post.slug}
                className="bg-[#FFFFFF] rounded-2xl border border-[#D4DCE2] p-5 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] uppercase tracking-wider text-[#965B29] font-semibold">
                    {post.category}
                  </span>
                  <h3 className="font-serif text-base font-bold text-[#161E22] mt-1 hover:text-[#965B29]">
                    <Link href={`/blog/${post.slug}/`}>{post.title}</Link>
                  </h3>
                  <p className="text-xs text-[#4A5963] mt-2 line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#E8EEF2]">
                  <Link
                    href={`/blog/${post.slug}/`}
                    className="text-xs font-bold text-[#965B29] hover:text-[#161E22] hover:underline flex items-center gap-1"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

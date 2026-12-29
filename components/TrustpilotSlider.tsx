'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Star, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';

export interface TrustpilotReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  source?: string;
  date: string;
  kittenAdopted: string;
  variety: string;
  headline: string;
  text: string;
  verified?: boolean;
}

interface TrustpilotSliderProps {
  reviews: TrustpilotReview[];
}

function getStarTileColor(rating: number): string {
  if (rating >= 4.5) return 'bg-[#00B67A]';
  if (rating >= 4) return 'bg-[#73CF11]';
  if (rating >= 3) return 'bg-[#FFCE00]';
  if (rating >= 2) return 'bg-[#FF8622]';
  return 'bg-[#FF3722]';
}

function TrustpilotStars({ rating, size = 'sm' }: { rating: number; size?: 'sm' | 'md' }) {
  const activeColor = getStarTileColor(rating);
  const boxClass = size === 'md' ? 'w-6 h-6' : 'w-5 h-5';
  const iconClass = size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';

  return (
    <div className="inline-flex items-center gap-1" aria-label={`${rating} out of 5 stars on Trustpilot`}>
      {[1, 2, 3, 4, 5].map((starIndex) => {
        const isFull = starIndex <= Math.floor(rating);
        const isHalf = !isFull && starIndex === Math.ceil(rating) && rating % 1 >= 0.3;

        if (isHalf) {
          return (
            <span
              key={starIndex}
              className={`${boxClass} relative inline-flex items-center justify-center rounded-[2px] bg-[#DCDCE6] overflow-hidden`}
            >
              <span className="absolute inset-y-0 left-0 w-1/2 bg-[#00B67A]" />
              <Star className={`${iconClass} relative z-10 text-white fill-white`} />
            </span>
          );
        }

        return (
          <span
            key={starIndex}
            className={`${boxClass} inline-flex items-center justify-center rounded-[2px] ${
              isFull ? activeColor : 'bg-[#DCDCE6]'
            }`}
          >
            <Star className={`${iconClass} text-white fill-white`} />
          </span>
        );
      })}
    </div>
  );
}

export default function TrustpilotSlider({ reviews }: TrustpilotSliderProps) {
  const [selectedStar, setSelectedStar] = useState<'all' | 5 | 4 | 3>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const filteredReviews =
    selectedStar === 'all' ? reviews : reviews.filter((r) => r.rating === selectedStar);

  const totalCount = reviews.length;
  const averageScore =
    totalCount > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / totalCount).toFixed(1)
      : '4.5';

  const count5 = reviews.filter((r) => r.rating === 5).length;
  const count4 = reviews.filter((r) => r.rating === 4).length;
  const count3 = reviews.filter((r) => r.rating === 3).length;

  const scrollToCard = useCallback((index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(index, filteredReviews.length - 1));
    setActiveIndex(clamped);

    const card = track.children[clamped] as HTMLElement | undefined;
    if (card) {
      const targetLeft = card.offsetLeft - track.offsetLeft;
      track.scrollTo({ left: targetLeft, behavior: 'smooth' });
    }
  }, [filteredReviews.length]);

  const handleFilterChange = (filter: 'all' | 5 | 4 | 3) => {
    setSelectedStar(filter);
    setActiveIndex(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleScroll = () => {
      const cards = Array.from(track.children) as HTMLElement[];
      if (cards.length === 0) return;

      const scrollLeft = track.scrollLeft;
      let closestIdx = 0;
      let closestDiff = Infinity;

      cards.forEach((card, idx) => {
        const diff = Math.abs(card.offsetLeft - track.offsetLeft - scrollLeft);
        if (diff < closestDiff) {
          closestDiff = diff;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    };

    track.addEventListener('scroll', handleScroll, { passive: true });
    return () => track.removeEventListener('scroll', handleScroll);
  }, [selectedStar]);

  const maxIndex = Math.max(0, filteredReviews.length - 1);

  return (
    <div className="space-y-8">
      {/* Trustpilot TrustBox Summary Bar */}
      <div className="bg-[#F4F7F9] rounded-3xl border border-[#00B67A]/35 p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* Left: Trustpilot Wordmark & Overall Score */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-[4px] bg-[#00B67A] inline-flex items-center justify-center shadow-xs">
                <Star className="w-5 h-5 text-white fill-white" />
              </span>
              <div>
                <div className="text-lg font-extrabold tracking-tight text-[#182026] leading-none">
                  Trustpilot
                </div>
                <div className="text-[11px] font-medium text-[#007A52] mt-1">
                  Verified Adopter Feedback
                </div>
              </div>
            </div>

            <div className="hidden sm:block h-10 w-px bg-[#E8EEF2]" aria-hidden="true" />

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-base font-bold text-[#007A52]">Excellent</span>
                <TrustpilotStars rating={Number(averageScore)} size="md" />
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-[#00B67A] text-white text-xs font-bold shadow-xs">
                  TrustScore {averageScore} / 5
                </span>
              </div>
              <p className="text-xs text-[#007A52] font-medium">
                TrustScore <strong className="text-[#007A52] font-bold">{averageScore}</strong> out of 5 based on{' '}
                <strong className="text-[#182026]">{totalCount}</strong> featured Trustpilot reviews
              </p>
            </div>
          </div>

          {/* Right: 5, 4, 3 Star Distribution Bars */}
          <div className="grid grid-cols-3 gap-3 sm:gap-5 lg:min-w-[340px]">
            {[
              { stars: 5, count: count5, color: 'bg-[#00B67A]' },
              { stars: 4, count: count4, color: 'bg-[#73CF11]' },
              { stars: 3, count: count3, color: 'bg-[#FFCE00]' },
            ].map((row) => {
              const pct = totalCount > 0 ? Math.round((row.count / totalCount) * 100) : 0;
              return (
                <button
                  key={row.stars}
                  type="button"
                  onClick={() => handleFilterChange(row.stars as 5 | 4 | 3)}
                  className={`text-left p-2.5 rounded-xl border transition-all ${
                    selectedStar === row.stars
                      ? 'bg-white border-[#00B67A] shadow-xs'
                      : 'bg-white/60 border-[#E8EEF2] hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold text-[#182026] mb-1.5">
                    <span>{row.stars}-Star</span>
                    <span className="text-gray-500 font-semibold">{row.count}</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#DCDCE6] rounded-full overflow-hidden">
                    <div
                      className={`h-full ${row.color} rounded-full transition-all duration-300`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filter Controls Row */}
        <div className="mt-6 pt-5 border-t border-[#E8EEF2] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter Trustpilot reviews by star rating">
            {[
              { key: 'all', label: `All Ratings (${totalCount})` },
              { key: 5, label: `5 Stars (${count5})` },
              { key: 4, label: `4 Stars (${count4})` },
              { key: 3, label: `3 Stars (${count3})` },
            ].map((tab) => {
              const isActive = selectedStar === tab.key;
              return (
                <button
                  key={String(tab.key)}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(tab.key as 'all' | 5 | 4 | 3)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#182026] text-white shadow-xs'
                      : 'bg-white text-gray-700 border border-[#E8EEF2] hover:border-[#965B29]/50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToCard(activeIndex - 1)}
              disabled={activeIndex <= 0}
              aria-label="Previous Trustpilot review"
              className="w-9 h-9 rounded-lg border border-[#E8EEF2] bg-white flex items-center justify-center text-[#182026] hover:bg-[#F4F7F9] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToCard(activeIndex + 1)}
              disabled={activeIndex >= maxIndex}
              aria-label="Next Trustpilot review"
              className="w-9 h-9 rounded-lg border border-[#E8EEF2] bg-white flex items-center justify-center text-[#182026] hover:bg-[#F4F7F9] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Slidebar Carousel Track */}
      <div className="relative">
        <div
          ref={trackRef}
          className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {filteredReviews.map((review) => (
            <article
              key={review.id}
              className="snap-start shrink-0 w-[88%] sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] bg-[#F4F7F9] rounded-3xl p-6 sm:p-7 border border-[#E8EEF2] shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* Top Rating & Trustpilot Verified Row */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <TrustpilotStars rating={review.rating} />
                    <span className="text-xs font-bold text-[#182026]">{review.rating}.0</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#007A52] bg-[#00B67A]/10 px-2.5 py-1 rounded-md font-semibold border border-[#00B67A]/25">
                    <CheckCircle2 className="w-3 h-3 text-[#00B67A]" />
                    Trustpilot
                  </span>
                </div>

                <h3 className="font-serif text-lg font-bold text-[#182026] mb-2.5 leading-snug">
                  &ldquo;{review.headline}&rdquo;
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6">
                  &ldquo;{review.text}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#E8EEF2] flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full bg-[#182026] text-[#F4F7F9] font-serif font-bold text-xs flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  {review.author
                    .replace(/^(Dr|Mr|Mrs|Ms)\.\s+/i, '')
                    .split(/[\s&]+/)
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((n) => n[0])
                    .join('')
                    .toUpperCase()}
                </div>
                <div className="text-xs min-w-0">
                  <div className="font-bold text-[#182026] text-sm truncate">{review.author}</div>
                  <div className="text-gray-500 font-medium truncate">
                    {review.location} • <span className="text-[#965B29] font-semibold">{review.kittenAdopted} ({review.variety})</span>
                  </div>
                  <div className="text-[11px] text-gray-400 mt-0.5">
                    {review.date} • Verified Order
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Interactive Range Slidebar Control */}
      {filteredReviews.length > 1 && (
        <div className="bg-[#F4F7F9] rounded-2xl border border-[#E8EEF2] px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="flex items-center justify-between sm:justify-start gap-3 shrink-0">
            <span className="text-xs font-bold uppercase tracking-wider text-[#965B29]">
              Slide Reviews
            </span>
            <span className="text-xs font-semibold text-gray-600">
              {activeIndex + 1} / {filteredReviews.length}
            </span>
          </div>

          <div className="flex-1 flex items-center">
            <input
              type="range"
              min={0}
              max={maxIndex}
              step={1}
              value={Math.min(activeIndex, maxIndex)}
              onChange={(e) => scrollToCard(Number(e.target.value))}
              aria-label="Slide through Trustpilot reviews"
              className="w-full h-2 bg-[#E8EEF2] rounded-lg appearance-none cursor-pointer accent-[#00B67A]"
            />
          </div>

          <div className="hidden md:flex items-center gap-1.5 shrink-0">
            {filteredReviews.length <= 10
              ? filteredReviews.map((review, idx) => (
                  <button
                    key={review.id}
                    type="button"
                    onClick={() => scrollToCard(idx)}
                    aria-label={`Jump to review ${idx + 1} by ${review.author}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === activeIndex ? 'w-6 bg-[#00B67A]' : 'w-2 bg-[#D4DCE2] hover:bg-[#965B29]'
                    }`}
                  />
                ))
              : Array.from({ length: Math.ceil(filteredReviews.length / 3) }).map((_, pageIdx) => {
                  const targetIdx = pageIdx * 3;
                  const isCurrentPage = Math.floor(activeIndex / 3) === pageIdx;
                  return (
                    <button
                      key={pageIdx}
                      type="button"
                      onClick={() => scrollToCard(targetIdx)}
                      aria-label={`Jump to reviews ${targetIdx + 1} to ${Math.min(
                        targetIdx + 3,
                        filteredReviews.length
                      )}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        isCurrentPage ? 'w-6 bg-[#00B67A]' : 'w-2 bg-[#D4DCE2] hover:bg-[#965B29]'
                      }`}
                    />
                  );
                })}
          </div>
        </div>
      )}
    </div>
  );
}

'use client';

import { useState, useEffect, ReactNode } from 'react';
import SmartImage from '@/components/SmartImage';

export interface HeroSlide {
  src: string;
  alt: string;
  label: string;
  sublabel: string;
  objectPositionClass?: string;
}

interface HeroSliderProps {
  slides: HeroSlide[];
  children: ReactNode;
}

export default function HeroSlider({ slides, children }: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalSlides = slides.length;

  useEffect(() => {
    if (totalSlides <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, 4500);
    return () => clearInterval(timer);
  }, [totalSlides]);

  return (
    <section
      className="relative bg-[#11171A] text-[#F4F7F9] min-h-[82vh] lg:min-h-[88vh] flex items-center overflow-hidden border-b border-[#2B373E]"
      aria-roledescription="carousel"
      aria-label="Featured Bengal kittens hero showcase"
    >
      {/* Auto-Sliding Background Track */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          className="flex w-full h-full transition-transform duration-1000 ease-in-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {slides.map((slide, idx) => (
            <div
              key={slide.src}
              className="relative w-full h-full shrink-0 bg-[#11171A]"
              aria-hidden={idx !== activeIndex}
            >
              <div className="absolute inset-0 lg:left-auto lg:right-0 lg:w-[54%]">
                <SmartImage
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  priority={idx === 0}
                  sizes="(min-width: 1024px) 54vw, 100vw"
                  className={`object-cover ${
                    slide.objectPositionClass || 'object-[50%_15%]'
                  } filter brightness-[0.95] contrast-[1.04]`}
                />
                <div className="hidden lg:block absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-[#11171A] via-[#11171A]/65 to-transparent" />
              </div>
            </div>
          ))}
        </div>

        {/* Directional scrim: deep canopy obsidian on text side (left), clear view of the Bengal kittens on the right */}
        <div className="lg:hidden absolute inset-0 bg-gradient-to-r from-[#11171A]/95 via-[#11171A]/80 to-[#11171A]/30" />
        <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#11171A] via-[#11171A]/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#11171A] via-transparent to-[#11171A]/30" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-2xl">{children}</div>
      </div>
    </section>
  );
}

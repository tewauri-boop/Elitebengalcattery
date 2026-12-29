'use client';

import { useState, useEffect } from 'react';
import { Sparkles, Truck, ShieldCheck, MessageCircle } from 'lucide-react';
import Link from 'next/link';

const ANNOUNCEMENTS = [
  {
    icon: Truck,
    text: '✈️ Complimentary In-Cabin Pet Nanny Flight Delivery Nationwide Included',
    href: '/faq/',
  },
  {
    icon: Sparkles,
    text: '✨ Purebred TICA Bengal Kittens — Transparent Pricing $500–$1,500 USD',
    href: '/shop/',
  },
  {
    icon: ShieldCheck,
    text: '🛡️ 100% TICA Registered & 2-Year Congenital Genetic Health Guarantee',
    href: '/about/',
  },
  {
    icon: Sparkles,
    text: '🎬 Watch Our Kittens on TikTok: @elitebengalcatter — Daily Playroom Updates!',
    href: 'https://www.tiktok.com/@elitebengalcatter',
    external: true,
  },
];

export default function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const current = ANNOUNCEMENTS[index];
  const Icon = current.icon;

  return (
    <div className="bg-[#11171A] text-[#F4F7F9] text-xs py-2 px-4 border-b border-[#2B373E] overflow-hidden">
      <div className="max-w-7xl mx-auto flex items-center justify-center">
        {current.external ? (
          <a
            href={current.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-[#E1BA84] transition-colors truncate text-center"
          >
            <Icon className="w-3.5 h-3.5 text-[#88B4C8] shrink-0" />
            <span className="truncate tracking-wide font-medium">{current.text}</span>
          </a>
        ) : (
          <Link
            href={current.href}
            className="flex items-center gap-2 hover:text-[#E1BA84] transition-colors truncate text-center"
          >
            <Icon className="w-3.5 h-3.5 text-[#88B4C8] shrink-0" />
            <span className="truncate tracking-wide font-medium">{current.text}</span>
          </Link>
        )}
      </div>
    </div>
  );
}

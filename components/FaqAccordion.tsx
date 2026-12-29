'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
  variant?: 'cream' | 'white';
  showNumbers?: boolean;
}

export default function FaqAccordion({
  items,
  variant = 'cream',
  showNumbers = false,
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  const cardSurface =
    variant === 'white'
      ? 'bg-[#FFFFFF] border-[#D4DCE2] shadow-xs hover:border-[#965B29]/50'
      : 'bg-[#F4F7F9] border-[#D4DCE2] hover:border-[#965B29]/50';

  return (
    <div className={variant === 'white' ? 'space-y-4' : 'space-y-3'}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-answer-${variant}-${idx}`;
        const buttonId = `faq-question-${variant}-${idx}`;

        return (
          <div
            key={idx}
            className={`rounded-2xl border transition-colors ${cardSurface} ${
              isOpen ? 'border-[#965B29]/60' : ''
            }`}
          >
            <button
              id={buttonId}
              type="button"
              onClick={() => toggleItem(idx)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#CFA164] rounded-2xl"
            >
              <span className="font-serif text-base sm:text-lg font-bold text-[#161E22] flex items-center gap-3 leading-snug">
                {showNumbers && (
                  <span className="text-xs sm:text-sm font-sans font-bold text-[#965B29] tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                )}
                <span>{item.question}</span>
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#965B29] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <div
                    className={`px-5 sm:px-6 pb-5 sm:pb-6 pt-0 text-sm sm:text-base text-[#4A5963] leading-relaxed ${
                      showNumbers ? 'sm:pl-[3.25rem]' : ''
                    }`}
                  >
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

'use client';

import { MessageCircle } from 'lucide-react';
import { CONTACT } from '@/src/config/site.js';

export default function ChatHub() {
  const waUrl = `https://wa.me/${CONTACT.whatsappRaw}?text=${encodeURIComponent(
    'Hello! I am inquiring about available Bengal kittens at Elite Bengal Cattery.'
  )}`;

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white shadow-xl hover:shadow-2xl flex items-center justify-center transition-all hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
    >
      <MessageCircle className="w-7 h-7" aria-hidden="true" />
    </a>
  );
}

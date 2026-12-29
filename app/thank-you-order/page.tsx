import Link from 'next/link';
import { SITE, CONTACT } from '@/src/config/site.js';
import { CheckCircle2, MessageSquare, Mail, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Reservation Request Received | Elite Bengal Cattery',
  description: 'Your kitten reservation request has been placed. Next steps for photos, health documentation, and pet nanny flight scheduling.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function ThankYouOrderPage() {
  return (
    <main id="main" className="py-20 bg-[#F4F7F9] min-h-[70vh] flex items-center">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <span className="text-xs uppercase font-bold tracking-widest text-[#965B29]">
          Reservation Application Logged
        </span>

        {/* Exactly one H1 */}
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#182026]">
          Thank You! Your Kitten Reservation Request Is In Motion
        </h1>

        <p className="text-base text-gray-600 leading-relaxed max-w-lg mx-auto">
          We have received your kitten reservation details. Our nursery team has placed a temporary hold on your selected kitten and will contact you shortly via WhatsApp or email to share updated photos, health records, and coordinate flight delivery logistics.
        </p>

        {/* Next Steps Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8EEF2] shadow-sm text-left space-y-4 max-w-lg mx-auto">
          <h2 className="font-serif text-base font-bold text-[#182026] border-b border-gray-100 pb-2">
            What Happens Next:
          </h2>

          <div className="space-y-3 text-xs text-gray-600">
            <div className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-[#F4F7F9] border border-[#E8EEF2] flex items-center justify-center font-bold text-gray-800 shrink-0">1</span>
              <span><strong>Photo &amp; Video Confirmation:</strong> We share fresh high-resolution photos, genetic documentation, and nursery updates of your kitten.</span>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-[#F4F7F9] border border-[#E8EEF2] flex items-center justify-center font-bold text-gray-800 shrink-0">2</span>
              <span><strong>Deposit Processing:</strong> Secure your formal adoption with a $500 deposit (via Zelle, Cash App, PayPal, Chime, or bank wire).</span>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-[#F4F7F9] border border-[#E8EEF2] flex items-center justify-center font-bold text-gray-800 shrink-0">3</span>
              <span><strong>Flight Courier Booking:</strong> Our in-cabin flight nanny reserves travel to your local airport and keeps you updated in real-time.</span>
            </div>
          </div>

          <div className="pt-2 space-y-2.5">
            <a
              href={`https://wa.me/${CONTACT.whatsappRaw}?text=${encodeURIComponent('Hello! I just submitted my kitten reservation request on the site and would like to confirm availability.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-[#25D366] hover:bg-[#1EBE5D] text-white rounded-xl text-xs font-bold transition-colors shadow-sm"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Chat on WhatsApp ({CONTACT.whatsapp})</span>
            </a>
            <a
              href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('Kitten Reservation Confirmation — Elite Bengal Cattery')}`}
              className="flex items-center justify-center gap-2 w-full py-3 px-4 bg-[#F4F7F9] hover:bg-[#E8EEF2] border border-[#D4DCE2] text-[#182026] rounded-xl text-xs font-bold transition-colors"
            >
              <Mail className="w-4 h-4 text-[#965B29]" />
              <span>Email Us ({CONTACT.email})</span>
            </a>
          </div>
        </div>

        <div className="pt-2 flex justify-center gap-4">
          <Link
            href="/shop/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#965B29] hover:bg-[#7A481E] text-white rounded-xl text-xs font-semibold shadow-md transition-colors"
          >
            <span>View More Kittens</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-gray-50 border border-[#E8EEF2] text-gray-700 rounded-xl text-xs font-semibold transition-colors"
          >
            <span>Return to Home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}

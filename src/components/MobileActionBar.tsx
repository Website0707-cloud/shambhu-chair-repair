import { Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { WhatsAppIcon } from './WhatsAppIcon';

export function MobileActionBar() {
  return (
    <div
      aria-label="Quick contact actions"
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white border-t border-slate-200 px-3 py-2 shadow-[0_-4px_16px_rgba(15,23,42,0.08)]"
    >
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={BUSINESS.phoneHref}
          className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-md bg-action-orange hover:bg-action-orange-hover text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-orange"
        >
          <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Call Now (24/7)</span>
        </a>
        <a
          href={BUSINESS.defaultWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 h-10 px-3 rounded-md bg-whatsapp-green hover:bg-whatsapp-green-hover text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp-green"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>Book on WhatsApp</span>
        </a>
      </div>
    </div>
  );
}

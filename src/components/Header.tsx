import { Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { WhatsAppIcon } from './WhatsAppIcon';

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-[52px] md:h-[64px] flex items-center justify-between gap-2 sm:gap-4 md:gap-8">
        <a
          href="#top"
          aria-label={BUSINESS.name}
          className="inline-flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 rounded-md"
        >
          <img
            src={BUSINESS.logoUrl}
            alt="Shambhu Office Chair repair service logo"
            className="w-8 h-8 md:w-10 md:h-10 rounded-full object-cover shrink-0 bg-white ring-1 ring-slate-200"
          />
          <span className="font-display text-[15px] sm:text-base md:text-lg font-bold tracking-tight text-slate-900">
            <span className="sm:hidden">Shambhu</span>
            <span className="hidden sm:inline">{BUSINESS.shortName}</span>
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <a
            href="#services"
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-slate-900"
          >
            Services
          </a>
          <a
            href="#service-areas"
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-slate-900"
          >
            Service Areas
          </a>
          <a
            href="#location"
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-slate-900"
          >
            Location
          </a>
          <a
            href="#faq"
            className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-slate-900"
          >
            FAQ
          </a>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <a
            href={BUSINESS.phoneHref}
            aria-label="Call Now (24/7)"
            className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-md bg-action-orange hover:bg-action-orange-hover text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-orange"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Call Now (24/7)</span>
            <span className="sm:hidden">Call</span>
          </a>
          <a
            href={BUSINESS.defaultWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book on WhatsApp"
            className="inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-md bg-whatsapp-green hover:bg-whatsapp-green-hover text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp-green"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="hidden md:inline">Book on WhatsApp</span>
            <span className="md:hidden">WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}

import { Clock, MapPin, Phone } from 'lucide-react';
import { BUSINESS, CORE_SERVICES } from '../data/business';
import { LOCATION_PAGES, getLocationPath } from '../data/locations';
import { BrandLogo } from './BrandLogo';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FooterProps {
  isSubpage?: boolean;
}

export function Footer({ isSubpage = false }: FooterProps) {
  const anchorPrefix = isSubpage ? '/' : '';
  return (
    <footer className="bg-slate-navy text-slate-300 pt-14 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <BrandLogo size="lg" className="bg-slate-800 ring-white/20" />
              <h2 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                {BUSINESS.name}
              </h2>
            </div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
              <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{BUSINESS.hoursLabel} · Mon–Sun</span>
            </p>
            <div className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
              <MapPin
                className="w-4 h-4 text-action-orange shrink-0 mt-1"
                aria-hidden="true"
              />
              <address className="not-italic">{BUSINESS.address}</address>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-action-orange hover:bg-action-orange-hover text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{BUSINESS.phoneDisplay}</span>
              </a>
              <a
                href={BUSINESS.defaultWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-whatsapp-green hover:bg-whatsapp-green-hover text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Service Areas (15 Locations)
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {LOCATION_PAGES.map((loc) => (
                <li key={loc.slug}>
                  <a
                    href={getLocationPath(loc.slug)}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {loc.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white mb-4">
              Our 11 Core Services
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {CORE_SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={`${anchorPrefix}#service-${service.id}`}
                    className="text-slate-300 hover:text-white transition-colors leading-snug block"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/corporate-amc"
                  className="text-orange-300 hover:text-orange-200 font-semibold transition-colors leading-snug block"
                >
                  Corporate &amp; Warehouse AMC →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.
          </p>
          <p className="tabular-nums">
            24/7 Helpline: {BUSINESS.phoneDisplay} · Mharal, Ulhasnagar 421002
          </p>
        </div>
      </div>
    </footer>
  );
}

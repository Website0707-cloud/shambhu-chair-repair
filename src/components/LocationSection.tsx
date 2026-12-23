import { Clock, ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { WhatsAppIcon } from './WhatsAppIcon';

export function LocationSection() {
  return (
    <section id="location" className="scroll-mt-14 md:scroll-mt-16 py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-wide text-action-orange">
            RankMap &amp; Workshop Address
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            Visit Our Ulhasnagar Workshop or Request Doorstep Service
          </h2>
          <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-slate-600">
            Dispatched directly from Mharal, Ulhasnagar to offices, warehouses,
            and homes across Central Mumbai &amp; Thane suburbs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 min-h-[340px] lg:min-h-[420px] rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
            <iframe
              title="Shambhu Office Chair repair service – Ulhasnagar Map Location"
              src={BUSINESS.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[340px] lg:min-h-[420px] border-0"
              allowFullScreen
            />
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <article className="bg-surface-light border border-slate-200 rounded-lg p-6 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <img
                    src={BUSINESS.logoUrl}
                    alt="Shambhu Office Chair repair service logo"
                    className="w-11 h-11 rounded-full object-cover shrink-0 bg-white ring-1 ring-slate-200 mt-0.5"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{BUSINESS.hoursLabel}</span>
                    </p>
                    <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                      {BUSINESS.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {BUSINESS.hoursDetail}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                  <MapPin
                    className="w-4 h-4 text-action-orange shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <address className="not-italic">{BUSINESS.address}</address>
                </div>

                <div className="flex items-center gap-2.5 text-sm">
                  <Phone
                    className="w-4 h-4 text-slate-700 shrink-0"
                    aria-hidden="true"
                  />
                  <a
                    href={BUSINESS.phoneHref}
                    className="font-semibold text-slate-900 hover:text-action-orange tabular-nums transition-colors"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-2.5">
                <a
                  href={BUSINESS.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-slate-navy hover:bg-slate-800 text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                >
                  <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Get Directions</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={BUSINESS.defaultWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-whatsapp-green hover:bg-whatsapp-green-hover text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp-green"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </article>

            <div className="bg-surface-light border border-dashed border-slate-300 rounded-lg p-6 text-center">
              <p className="font-display text-sm font-bold text-slate-900">
                [Verified Google Reviews Widget Placeholder]
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Connect your official Google Business Profile embed here to
                display verified customer reviews and live ratings.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { ArrowRight, Check, MapPin } from 'lucide-react';
import { SERVICE_AREAS, type ServiceArea } from '../data/business';
import { LOCATION_PAGES, getLocationPath } from '../data/locations';
import {
  buildAreaWhatsAppUrl,
  getLocalizedServicesForArea,
} from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export type AreaFilter = ServiceArea | 'All Areas';

interface ServiceAreasHubProps {
  selectedArea: AreaFilter;
  onSelectArea: (area: AreaFilter) => void;
}

function AreaSeoCard({
  area,
  expanded = false,
}: {
  area: ServiceArea;
  expanded?: boolean;
}) {
  const phrases = getLocalizedServicesForArea(area);
  const whatsappUrl = buildAreaWhatsAppUrl(area);

  return (
    <article
      data-testid={`area-card-${area.toLowerCase().replace(/\s+/g, '-')}`}
      className="bg-white border border-slate-200 rounded-lg p-6 sm:p-7 flex flex-col justify-between gap-6"
    >
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-action-orange" aria-hidden="true" />
              <span>24/7 Doorstep Coverage</span>
            </div>
            <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Office Chair Repair Services in {area}
            </h3>
          </div>
          <span className="text-xs font-medium text-slate-500 tabular-nums">
            {phrases.length} Services Available
          </span>
        </div>

        <ul
          className={`mt-5 grid grid-cols-1 ${
            expanded ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2'
          } gap-x-6 gap-y-3`}
        >
          {phrases.map((phrase) => (
            <li
              key={phrase}
              className="flex items-start gap-2.5 text-sm leading-snug text-slate-700"
            >
              <Check
                className="w-4 h-4 text-whatsapp-green shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{phrase}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs text-slate-500">
            Same-day technician dispatch for offices, warehouses &amp; homes in{' '}
            {area}.
          </p>
          <a
            href={`/office-chair-repair-${area.toLowerCase().replace(/\s+/g, '-')}/`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-action-orange hover:text-action-orange-hover underline-offset-2 hover:underline"
          >
            <span>View Full {area} Service Page</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-whatsapp-green hover:bg-whatsapp-green-hover text-white text-xs sm:text-sm font-semibold text-center whitespace-normal sm:whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp-green"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>Book Technician in {area} via WhatsApp</span>
        </a>
      </div>
    </article>
  );
}

export function ServiceAreasHub({
  selectedArea,
  onSelectArea,
}: ServiceAreasHubProps) {
  const tabs: AreaFilter[] = ['All Areas', ...SERVICE_AREAS];
  const visibleAreas: readonly ServiceArea[] =
    selectedArea === 'All Areas' ? SERVICE_AREAS : [selectedArea];

  return (
    <section
      id="service-areas"
      className="scroll-mt-14 md:scroll-mt-16 py-16 md:py-20 bg-surface-light border-y border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <p className="text-xs font-semibold tracking-wide text-action-orange">
            Local Service Coverage
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            Our Service Areas
          </h2>
          <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-slate-600">
            Select your city or industrial belt to view all 11 doorstep chair
            repair services and book a local technician on WhatsApp.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter repair services by area"
          className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-6 max-w-full"
        >
          {tabs.map((tab) => {
            const isActive = selectedArea === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectArea(tab)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md whitespace-nowrap shrink-0 border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                  isActive
                    ? 'bg-slate-navy text-white border-slate-navy'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400 hover:text-slate-900'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {selectedArea === 'All Areas' ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {visibleAreas.map((area) => (
              <AreaSeoCard key={area} area={area} />
            ))}
          </div>
        ) : (
          <AreaSeoCard area={selectedArea} expanded />
        )}

        <div className="mt-10 pt-8 border-t border-slate-200">
          <p className="text-xs font-semibold tracking-wide text-slate-500 mb-3">
            All 15 Service Area Pages
          </p>
          <nav aria-label="Dedicated location service pages">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {LOCATION_PAGES.map((loc) => (
                <li key={loc.slug}>
                  <a
                    href={getLocationPath(loc.slug)}
                    className="text-slate-700 hover:text-action-orange underline-offset-2 hover:underline font-medium transition-colors"
                  >
                    {loc.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  );
}

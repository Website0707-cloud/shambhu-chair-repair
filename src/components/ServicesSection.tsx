import {
  Armchair,
  ArrowRight,
  ArrowUpDown,
  Building2,
  CircleDot,
  GripHorizontal,
  Layers,
  RotateCw,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import {
  CORE_SERVICES,
  type ServiceIconKey,
  type ServiceItem,
} from '../data/business';
import { buildServiceWhatsAppUrl } from '../utils/whatsapp';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

const ICON_MAP: Record<ServiceIconKey, LucideIcon> = {
  wrench: Wrench,
  'arrow-up-down': ArrowUpDown,
  'rotate-cw': RotateCw,
  armchair: Armchair,
  'shield-check': ShieldCheck,
  'circle-dot': CircleDot,
  'sliders-horizontal': SlidersHorizontal,
  'grip-horizontal': GripHorizontal,
  layers: Layers,
  settings: Settings,
  'building-2': Building2,
};

function ServiceCard({
  service,
  featuredWide = false,
  isBulkAmc = false,
}: {
  service: ServiceItem;
  featuredWide?: boolean;
  isBulkAmc?: boolean;
}) {
  const Icon = ICON_MAP[service.icon];
  const whatsappUrl = buildServiceWhatsAppUrl(service.name);

  if (featuredWide && service.highlightImage) {
    return (
      <article
        id={`service-${service.id}`}
        className="lg:col-span-2 group bg-surface-light border border-slate-200 rounded-lg overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch hover:border-slate-300 transition-colors"
      >
        <div className="md:col-span-7 p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center gap-2.5 text-slate-500">
              <Icon className="w-4 h-4 text-slate-700 shrink-0" aria-hidden="true" />
              <span className="text-xs font-semibold tabular-nums tracking-wide text-slate-500">
                Service {service.number}
              </span>
            </div>
            <h3 className="mt-3 font-display text-xl font-bold text-slate-900 leading-snug tracking-tight">
              {service.name}
            </h3>
            <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-slate-600">
              {service.shortDescription}
            </p>
          </div>

          <div className="pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-whatsapp-green hover:bg-whatsapp-green-hover text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp-green"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Book on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="md:col-span-5 relative min-h-[200px] md:min-h-full bg-slate-200 overflow-hidden">
          <SafeImage
            src={service.highlightImage}
            alt={service.highlightAlt ?? service.name}
            fallbackLabel={service.name}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
        </div>
      </article>
    );
  }

  return (
    <article
      id={`service-${service.id}`}
      className={`${
        isBulkAmc
          ? 'lg:col-span-2 bg-slate-navy text-white border border-slate-800'
          : 'bg-surface-light text-slate-900 border border-slate-200 hover:border-slate-300'
      } rounded-lg p-6 flex flex-col justify-between gap-5 transition-colors`}
    >
      <div>
        <div
          className={`flex items-center gap-2.5 ${
            isBulkAmc ? 'text-slate-300' : 'text-slate-500'
          }`}
        >
          <Icon
            className={`w-4 h-4 shrink-0 ${
              isBulkAmc ? 'text-slate-200' : 'text-slate-700'
            }`}
            aria-hidden="true"
          />
          <span className="text-xs font-semibold tabular-nums tracking-wide">
            Service {service.number}
          </span>
        </div>

        <h3
          className={`mt-3 font-display font-bold leading-snug tracking-tight ${
            isBulkAmc ? 'text-xl text-white' : 'text-lg text-slate-900'
          }`}
        >
          {service.name}
        </h3>
        <p
          className={`mt-2 text-sm leading-relaxed ${
            isBulkAmc ? 'text-slate-300 max-w-xl' : 'text-slate-600'
          }`}
        >
          {service.shortDescription}
        </p>
      </div>

      <div className="pt-2 flex flex-wrap items-center gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp-green ${
            isBulkAmc
              ? 'bg-whatsapp-green hover:bg-whatsapp-green-hover text-white'
              : 'bg-white hover:bg-whatsapp-green text-whatsapp-green hover:text-white border border-whatsapp-green/40 hover:border-whatsapp-green'
          }`}
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>Book on WhatsApp</span>
        </a>
        {isBulkAmc && (
          <a
            href="/corporate-amc"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-action-orange hover:bg-action-orange-hover text-white text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-orange"
          >
            <span>Explore Corporate AMC</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

export function ServicesSection() {
  const byIndex = (index: number) => CORE_SERVICES[index];

  return (
    <section id="services" className="scroll-mt-14 md:scroll-mt-16 py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold tracking-wide text-action-orange">
            On-Site Repair &amp; Spare Parts
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
            Complete Office Chair Repair Services
          </h2>
          <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-slate-600">
            All 11 repair, spare-part replacement, and maintenance services are
            completed at your premises with genuine hardware and quick turnaround.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Row 1: 01 + 02 (wide photo) */}
          <ServiceCard service={byIndex(0)} />
          <ServiceCard service={byIndex(1)} featuredWide />

          {/* Row 2: 03 + 04 (wide photo) */}
          <ServiceCard service={byIndex(2)} />
          <ServiceCard service={byIndex(3)} featuredWide />

          {/* Row 3: 05 (wide photo) + 06 */}
          <ServiceCard service={byIndex(4)} featuredWide />
          <ServiceCard service={byIndex(5)} />

          {/* Row 4: 07 + 08 + 09 */}
          <ServiceCard service={byIndex(6)} />
          <ServiceCard service={byIndex(7)} />
          <ServiceCard service={byIndex(8)} />

          {/* Row 5: 10 + 11 (wide corporate AMC) */}
          <ServiceCard service={byIndex(9)} />
          <ServiceCard service={byIndex(10)} isBulkAmc />
        </div>
      </div>
    </section>
  );
}

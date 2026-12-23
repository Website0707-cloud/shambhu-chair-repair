import { type FormEvent, useState } from 'react';
import { CheckCircle2, Clock, ExternalLink, Phone } from 'lucide-react';
import {
  BUSINESS,
  CORE_SERVICES,
  MEDIA_ASSETS,
  SERVICE_AREAS,
  TRUST_HIGHLIGHTS,
  type ServiceArea,
} from '../data/business';
import {
  buildQuoteWhatsAppUrl,
  validateQuoteForm,
  type QuoteFormErrors,
  type QuoteFormValues,
} from '../utils/whatsapp';
import { SafeImage } from './SafeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export function HeroSection() {
  const [values, setValues] = useState<QuoteFormValues>({
    name: '',
    phone: '',
    area: 'Ulhasnagar',
    service: CORE_SERVICES[0].name,
    chairCount: '1',
  });
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateQuoteForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmittedUrl(null);
      return;
    }

    const url = buildQuoteWhatsAppUrl(values);
    setSubmittedUrl(url);

    // Open WhatsApp in a new tab via anchor click (cleanly respects noreferrer/noopener)
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const updateField = <K extends keyof QuoteFormValues>(
    field: K,
    value: QuoteFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submittedUrl) {
      setSubmittedUrl(null);
    }
  };

  return (
    <section
      id="top"
      className="relative bg-slate-navy text-white overflow-hidden"
    >
      <div className="absolute inset-0">
        <SafeImage
          src={MEDIA_ASSETS.heroRepair}
          alt="Technician repairing an ergonomic mesh revolving office chair at a corporate workplace"
          loading="eager"
          className="w-full h-full object-cover object-[65%_center] opacity-42"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-slate-navy/95 via-slate-navy/82 to-slate-navy/60"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 md:pt-14 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-emerald-300 mb-4 tracking-wide">
              <span aria-hidden="true">🟢</span>
              <span>Open 24 Hours • Same-Day Doorstep Repair</span>
            </div>

            <h1 className="font-display font-bold text-[clamp(2rem,3.6vw,3.35rem)] leading-[1.1] tracking-tight text-white [text-wrap:balance] max-w-2xl">
              24/7 Doorstep Office Chair Repair &amp; Servicing in Ulhasnagar,
              Kalyan, Dombivli &amp; Thane
            </h1>

            <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-slate-200 max-w-xl">
              Fast on-site repair for revolving, executive, and boss chairs at
              your office, warehouse, or home. Genuine spare parts fitted on the
              spot by {BUSINESS.name}.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-action-orange hover:bg-action-orange-hover text-white text-sm sm:text-[15px] font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-orange tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call {BUSINESS.phoneDisplay}</span>
              </a>

              <a
                href={BUSINESS.defaultWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-whatsapp-green hover:bg-whatsapp-green-hover text-white text-sm sm:text-[15px] font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp-green"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp Book</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                <span>{BUSINESS.hoursDetail}</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="bg-white text-slate-900 rounded-lg border border-slate-200 p-5 sm:p-6 shadow-xl flex-1 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                  Instant WhatsApp Quote &amp; Booking
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Share your chair issue to dispatch a technician or get an
                  instant estimate on WhatsApp.
                </p>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-5 space-y-3.5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="quote-name"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Customer Name
                      </label>
                      <input
                        id="quote-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your full name"
                        value={values.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'quote-name-err' : undefined}
                        className={`w-full px-3 py-2 text-sm rounded-md border bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/20 ${
                          errors.name
                            ? 'border-red-600'
                            : 'border-slate-300 focus:border-slate-900'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="quote-name-err"
                          role="alert"
                          className="mt-1 text-xs text-red-700"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quote-phone"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Phone Number
                      </label>
                      <input
                        id="quote-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="10-digit mobile"
                        value={values.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? 'quote-phone-err' : undefined
                        }
                        className={`w-full px-3 py-2 text-sm rounded-md border bg-slate-50 text-slate-900 placeholder:text-slate-400 tabular-nums focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/20 ${
                          errors.phone
                            ? 'border-red-600'
                            : 'border-slate-300 focus:border-slate-900'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="quote-phone-err"
                          role="alert"
                          className="mt-1 text-xs text-red-700"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="quote-area"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Service Area
                      </label>
                      <select
                        id="quote-area"
                        name="area"
                        value={values.area}
                        onChange={(e) =>
                          updateField('area', e.target.value as ServiceArea)
                        }
                        aria-invalid={Boolean(errors.area)}
                        aria-describedby={errors.area ? 'quote-area-err' : undefined}
                        className={`w-full px-3 py-2 text-sm rounded-md border bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/20 ${
                          errors.area
                            ? 'border-red-600'
                            : 'border-slate-300 focus:border-slate-900'
                        }`}
                      >
                        {SERVICE_AREAS.map((area) => (
                          <option key={area} value={area}>
                            {area}
                          </option>
                        ))}
                      </select>
                      {errors.area && (
                        <p
                          id="quote-area-err"
                          role="alert"
                          className="mt-1 text-xs text-red-700"
                        >
                          {errors.area}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="quote-chairs"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        No. of Chairs
                      </label>
                      <input
                        id="quote-chairs"
                        name="chairCount"
                        type="number"
                        min={1}
                        max={500}
                        inputMode="numeric"
                        value={values.chairCount}
                        onChange={(e) =>
                          updateField('chairCount', e.target.value)
                        }
                        aria-invalid={Boolean(errors.chairCount)}
                        aria-describedby={
                          errors.chairCount ? 'quote-chairs-err' : undefined
                        }
                        className={`w-full px-3 py-2 text-sm rounded-md border bg-slate-50 text-slate-900 tabular-nums focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/20 ${
                          errors.chairCount
                            ? 'border-red-600'
                            : 'border-slate-300 focus:border-slate-900'
                        }`}
                      />
                      {errors.chairCount && (
                        <p
                          id="quote-chairs-err"
                          role="alert"
                          className="mt-1 text-xs text-red-700"
                        >
                          {errors.chairCount}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="quote-service"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Service Needed
                    </label>
                    <select
                      id="quote-service"
                      name="service"
                      value={values.service}
                      onChange={(e) => updateField('service', e.target.value)}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={
                        errors.service ? 'quote-service-err' : undefined
                      }
                      className={`w-full px-3 py-2 text-sm rounded-md border bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/20 ${
                        errors.service
                          ? 'border-red-600'
                          : 'border-slate-300 focus:border-slate-900'
                      }`}
                    >
                      {CORE_SERVICES.map((service) => (
                        <option key={service.id} value={service.name}>
                          {service.name}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p
                        id="quote-service-err"
                        role="alert"
                        className="mt-1 text-xs text-red-700"
                      >
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-whatsapp-green hover:bg-whatsapp-green-hover text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp-green"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Get Instant Quote on WhatsApp</span>
                  </button>
                </form>

                {submittedUrl && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-3.5 p-3 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs"
                  >
                    <div className="flex items-start gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-whatsapp-green shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="font-semibold">
                          WhatsApp booking message ready for {values.area} (
                          {values.chairCount}{' '}
                          {Number(values.chairCount) === 1 ? 'chair' : 'chairs'}
                          ).
                        </p>
                        <a
                          href={submittedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-testid="whatsapp-quote-confirm-link"
                          className="mt-1 inline-flex items-center gap-1 font-semibold text-whatsapp-green underline underline-offset-2 hover:text-whatsapp-green-hover"
                        >
                          <span>Open WhatsApp Chat</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <p className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
                No advance payment required · Send a chair photo on WhatsApp for
                exact part matching.
              </p>
            </div>
          </div>
        </div>

        {/* Full-width 4-column trust strip anchored beneath the hero split */}
        <div className="mt-10 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_HIGHLIGHTS.map((item) => (
            <div key={item.title} className="min-w-0">
              <p className="font-display text-sm font-semibold text-white">
                {item.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

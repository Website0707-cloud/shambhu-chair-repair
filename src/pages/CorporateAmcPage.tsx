import { type FormEvent, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Calculator,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Download,
  ExternalLink,
  Factory,
  MapPin,
  Phone,
  Printer,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {
  AMC_CHECKLIST_ITEMS,
  AMC_COMPANY_LOCATIONS,
  AMC_EMERGENCY_CONFIG,
  AMC_PACKAGES,
  AMC_SERVICE_LOCATIONS,
  BILLING_CYCLE_LABELS,
  BULK_DISCOUNT_SLABS,
  type BillingCycle,
} from '../data/amcConfig';
import { BUSINESS, MEDIA_ASSETS } from '../data/business';
import {
  buildAmcEnquiryWhatsAppUrl,
  buildChecklistDownloadText,
  buildEmergencyWhatsAppUrl,
  calculateAmcEstimate,
  formatCurrencyOrPlaceholder,
  formatMinChairsOrPlaceholder,
  formatSlabDiscount,
  validateCorporateEnquiry,
  validateEmergencyRequest,
  type CorporateEnquiryErrors,
  type CorporateEnquiryValues,
  type EmergencyRequestErrors,
  type EmergencyRequestValues,
} from '../utils/amc';
import { Footer } from '../components/Footer';
import { GoogleReviewsSection } from '../components/GoogleReviewsSection';
import { Header } from '../components/Header';
import { MobileActionBar } from '../components/MobileActionBar';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

export function CorporateAmcPage() {
  // Billing cycle toggle & bulk calculator state
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('annual');
  const [calcPackageId, setCalcPackageId] = useState<string>(AMC_PACKAGES[1].id);
  const [calcChairs, setCalcChairs] = useState<string>('50');

  const selectedCalcPkg =
    AMC_PACKAGES.find((p) => p.id === calcPackageId) ?? AMC_PACKAGES[1];

  const estimate = useMemo(
    () =>
      calculateAmcEstimate({
        pkg: selectedCalcPkg,
        billingCycle,
        chairCount: Number(calcChairs) || 0,
      }),
    [selectedCalcPkg, billingCycle, calcChairs]
  );

  // Corporate enquiry form state (Section G)
  const [enquiry, setEnquiry] = useState<CorporateEnquiryValues>({
    companyName: '',
    contactPerson: '',
    phone: '',
    email: '',
    location: AMC_COMPANY_LOCATIONS[0],
    chairCount: '50',
    packageName: AMC_PACKAGES[1].name,
    message: '',
  });
  const [enquiryErrors, setEnquiryErrors] = useState<CorporateEnquiryErrors>({});
  const [enquirySubmitted, setEnquirySubmitted] = useState<{
    referenceId: string;
    whatsappUrl: string;
    summaryText: string;
  } | null>(null);

  // Emergency priority request form state (Section E)
  const [emergency, setEmergency] = useState<EmergencyRequestValues>({
    contactName: '',
    phone: '',
    location: '',
    chairCount: '',
    issueSummary: '',
  });
  const [emergencyErrors, setEmergencyErrors] = useState<EmergencyRequestErrors>({});
  const [emergencyUrl, setEmergencyUrl] = useState<string | null>(null);

  const openExternalLink = (url: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleEnquiryField = <K extends keyof CorporateEnquiryValues>(
    field: K,
    value: CorporateEnquiryValues[K]
  ) => {
    setEnquiry((prev) => ({ ...prev, [field]: value }));
    if (enquiryErrors[field]) {
      setEnquiryErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (enquirySubmitted) {
      setEnquirySubmitted(null);
    }
  };

  const handleSubmitEnquiry = (
    event: FormEvent<HTMLFormElement>,
    openWhatsAppAfter: boolean
  ) => {
    event.preventDefault();
    const errs = validateCorporateEnquiry(enquiry);
    setEnquiryErrors(errs);
    if (Object.keys(errs).length > 0) {
      setEnquirySubmitted(null);
      return;
    }

    const whatsappUrl = buildAmcEnquiryWhatsAppUrl(enquiry, billingCycle);
    const referenceId = `AMC-${new Date().getFullYear()}-${String(Date.now()).slice(-5)}`;
    const summaryText = `${enquiry.companyName} · ${enquiry.chairCount} chairs · ${enquiry.packageName} (${BILLING_CYCLE_LABELS[billingCycle].short})`;

    setEnquirySubmitted({ referenceId, whatsappUrl, summaryText });

    if (openWhatsAppAfter) {
      openExternalLink(whatsappUrl);
    }
  };

  const handleEmergencySubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errs = validateEmergencyRequest(emergency);
    setEmergencyErrors(errs);
    if (Object.keys(errs).length > 0) {
      setEmergencyUrl(null);
      return;
    }
    const url = buildEmergencyWhatsAppUrl(emergency);
    setEmergencyUrl(url);
    openExternalLink(url);
  };

  const handleDownloadChecklist = () => {
    const content = buildChecklistDownloadText();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = 'shambhu-office-chair-amc-checklist.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(objectUrl);
  };

  const handlePrintChecklist = () => {
    window.print();
  };

  const handleSelectPackageForEnquiry = (pkgName: string, pkgId: string) => {
    setCalcPackageId(pkgId);
    handleEnquiryField('packageName', pkgName);
    const el = document.getElementById('corporate-enquiry');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const generalAmcWhatsappUrl = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${BUSINESS.shortName}, I am interested in Corporate Office Chair Repair & AMC Services.`
  )}`;

  const emergencyWhatsappDefaultUrl = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    `Priority Corporate Chair Maintenance Enquiry — ${BUSINESS.shortName}. Please share urgent technician availability.`
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <div className="no-print">
        <Header isSubpage />
      </div>

      <main className="flex-1">
        {/* SECTION A: HERO BANNER */}
        <section
          id="top"
          className="no-print relative bg-slate-navy text-white overflow-hidden"
        >
          <div className="absolute inset-0">
            <SafeImage
              src={MEDIA_ASSETS.executiveChairs}
              alt="Corporate conference room lined with serviced executive and ergonomic mesh office chairs"
              loading="eager"
              className="w-full h-full object-cover object-center opacity-28"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-slate-navy/96 via-slate-navy/90 to-slate-navy/75"
            />
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 md:pt-12 md:pb-16">
            <nav aria-label="Breadcrumb" className="text-xs text-slate-300 mb-6">
              <a href="/" className="hover:text-white underline-offset-2 hover:underline">
                Home
              </a>
              <span className="mx-2 text-slate-500">/</span>
              <span className="text-slate-100 font-medium">Corporate &amp; Warehouse AMC</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-8">
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-orange-300 mb-4">
                  <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Khemani Industrial Area · Vadape · Thane MIDC · Ulhasnagar</span>
                </p>

                <h1 className="font-display font-bold text-[clamp(2rem,3.8vw,3.3rem)] leading-[1.1] tracking-tight text-white [text-wrap:balance]">
                  Corporate Office Chair Repair &amp; Annual Maintenance Contracts
                </h1>

                <p className="mt-5 text-[15px] sm:text-base lg:text-lg leading-relaxed text-slate-200 max-w-2xl">
                  Reliable Office Chair Repair, Preventive Maintenance and Bulk
                  Servicing Solutions for Corporate Offices, Warehouses and
                  Industrial Facilities.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#corporate-enquiry"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-action-orange hover:bg-action-orange-hover text-white text-sm sm:text-[15px] font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-orange"
                  >
                    <span>Request AMC Quotation</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={generalAmcWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-whatsapp-green hover:bg-whatsapp-green-hover text-white text-sm sm:text-[15px] font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp-green"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>WhatsApp Business</span>
                  </a>

                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm sm:text-[15px] font-semibold whitespace-nowrap shrink-0 transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Call for Service ({BUSINESS.phoneDisplay})</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-4 bg-white/5 border border-white/15 rounded-lg p-5 sm:p-6 backdrop-blur-sm">
                <p className="text-xs font-semibold tracking-wide text-slate-300 uppercase">
                  Built For Operations Teams
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-100">
                  {[
                    'Facility & Procurement Managers',
                    'Warehouse & Factory Administrators',
                    'Corporate Offices & Co-Working Floors',
                    'Industrial Plants & Logistics Hubs',
                  ].map((role) => (
                    <li key={role} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 pt-4 border-t border-white/15 text-xs text-slate-300 leading-relaxed">
                  Dispatched from {BUSINESS.address}. Pricing &amp; SLA terms are
                  configured clearly per facility count.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION B: AMC SERVICE PACKAGES */}
        <section
          id="amc-packages"
          className="no-print scroll-mt-16 py-16 md:py-20 bg-white border-b border-slate-200"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wide text-action-orange">
                  Editable Pricing Structure
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
                  Corporate &amp; Warehouse AMC Packages
                </h2>
                <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-slate-600">
                  Select a billing cycle to compare scope and editable rate fields.
                  Unconfigured rates display <strong className="text-slate-800">[OWNER TO ENTER]</strong>{' '}
                  so no estimated or fabricated figures are ever shown.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="AMC billing cycle"
                className="inline-flex items-center p-1 bg-surface-light border border-slate-200 rounded-lg self-start"
              >
                {(['monthly', 'quarterly', 'annual'] as BillingCycle[]).map((cycle) => {
                  const active = billingCycle === cycle;
                  return (
                    <button
                      key={cycle}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setBillingCycle(cycle)}
                      className={`px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? 'bg-slate-navy text-white shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {BILLING_CYCLE_LABELS[cycle].short}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
              {AMC_PACKAGES.map((pkg) => {
                const rateLabel = formatCurrencyOrPlaceholder(
                  pkg.perChairRate[billingCycle]
                );
                return (
                  <article
                    key={pkg.id}
                    className={`rounded-lg p-6 flex flex-col justify-between gap-6 border ${
                      pkg.recommended
                        ? 'bg-slate-navy text-white border-slate-navy shadow-lg'
                        : 'bg-surface-light text-slate-900 border-slate-200'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3
                          className={`font-display text-lg font-bold leading-snug ${
                            pkg.recommended ? 'text-white' : 'text-slate-900'
                          }`}
                        >
                          {pkg.name}
                        </h3>
                        {pkg.recommended && (
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-action-orange text-white whitespace-nowrap shrink-0">
                            Popular
                          </span>
                        )}
                      </div>
                      <p
                        className={`mt-2 text-xs sm:text-sm leading-relaxed ${
                          pkg.recommended ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        {pkg.tagline}
                      </p>

                      <div
                        className={`mt-5 pt-4 border-t ${
                          pkg.recommended ? 'border-white/15' : 'border-slate-200'
                        }`}
                      >
                        <p
                          className={`text-[11px] font-semibold uppercase tracking-wide ${
                            pkg.recommended ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          Per-Chair Rate ({BILLING_CYCLE_LABELS[billingCycle].short})
                        </p>
                        <p
                          className={`mt-1 font-display text-lg font-bold tabular-nums ${
                            pkg.recommended ? 'text-orange-300' : 'text-slate-900'
                          }`}
                        >
                          {rateLabel}
                        </p>
                        <p
                          className={`mt-0.5 text-xs ${
                            pkg.recommended ? 'text-slate-400' : 'text-slate-500'
                          }`}
                        >
                          {BILLING_CYCLE_LABELS[billingCycle].multiplierLabel}
                        </p>
                      </div>

                      <dl
                        className={`mt-4 space-y-2 text-xs border-y py-3 ${
                          pkg.recommended
                            ? 'border-white/15 text-slate-200'
                            : 'border-slate-200 text-slate-700'
                        }`}
                      >
                        <div className="flex justify-between gap-2">
                          <dt className={pkg.recommended ? 'text-slate-400' : 'text-slate-500'}>
                            Min. Chair Qty:
                          </dt>
                          <dd className="font-semibold text-right tabular-nums">
                            {formatMinChairsOrPlaceholder(pkg.minChairQuantity)}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className={pkg.recommended ? 'text-slate-400' : 'text-slate-500'}>
                            Bulk Discount:
                          </dt>
                          <dd className="font-semibold text-right">
                            {pkg.bulkDiscountLabel}
                          </dd>
                        </div>
                        <div className="flex justify-between gap-2">
                          <dt className={pkg.recommended ? 'text-slate-400' : 'text-slate-500'}>
                            Emergency Charge:
                          </dt>
                          <dd className="font-semibold text-right">
                            {pkg.emergencyServiceChargeLabel}
                          </dd>
                        </div>
                      </dl>

                      <ul className="mt-4 space-y-2.5 text-xs sm:text-sm">
                        {pkg.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2">
                            <Check
                              className={`w-4 h-4 shrink-0 mt-0.5 ${
                                pkg.recommended ? 'text-emerald-400' : 'text-whatsapp-green'
                              }`}
                              aria-hidden="true"
                            />
                            <span className={pkg.recommended ? 'text-slate-200' : 'text-slate-700'}>
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectPackageForEnquiry(pkg.name, pkg.id)}
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                        pkg.recommended
                          ? 'bg-action-orange hover:bg-action-orange-hover text-white'
                          : 'bg-slate-navy hover:bg-slate-800 text-white'
                      }`}
                    >
                      <span>Select &amp; Request Quote</span>
                      <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </button>
                  </article>
                );
              })}
            </div>

            <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full min-w-[680px] text-left text-xs sm:text-sm">
                <thead className="bg-surface-light border-b border-slate-200 text-slate-700">
                  <tr>
                    <th className="px-4 py-3 font-display font-bold">Package</th>
                    <th className="px-4 py-3 font-display font-bold">Per-Chair Rate</th>
                    <th className="px-4 py-3 font-display font-bold">Min. Quantity</th>
                    <th className="px-4 py-3 font-display font-bold">Bulk Discount</th>
                    <th className="px-4 py-3 font-display font-bold">Billing Options</th>
                    <th className="px-4 py-3 font-display font-bold">Emergency Charge</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white text-slate-700">
                  {AMC_PACKAGES.map((pkg) => (
                    <tr key={pkg.id}>
                      <td className="px-4 py-3 font-semibold text-slate-900">{pkg.name}</td>
                      <td className="px-4 py-3 tabular-nums">
                        {formatCurrencyOrPlaceholder(pkg.perChairRate[billingCycle])}
                      </td>
                      <td className="px-4 py-3 tabular-nums">
                        {formatMinChairsOrPlaceholder(pkg.minChairQuantity)}
                      </td>
                      <td className="px-4 py-3">{pkg.bulkDiscountLabel}</td>
                      <td className="px-4 py-3">Monthly / Quarterly / Annual</td>
                      <td className="px-4 py-3">{pkg.emergencyServiceChargeLabel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* SECTION C: BULK DISCOUNT CALCULATOR */}
        <section
          id="bulk-calculator"
          className="no-print scroll-mt-16 py-16 md:py-20 bg-surface-light border-b border-slate-200"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-action-orange">
                <Calculator className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Volume Slab Estimator</span>
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
                Bulk Discount Calculator
              </h2>
              <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-slate-600">
                Enter your chair count to match your volume slab. Estimated totals
                calculate automatically once per-chair rates and slab discounts are
                confirmed—until then, request an exact quotation on WhatsApp.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-display text-lg font-bold text-slate-900 mb-4">
                  Editable Quantity Slabs
                </h3>
                <div className="divide-y divide-slate-200 border border-slate-200 rounded-md overflow-hidden">
                  {BULK_DISCOUNT_SLABS.map((slab) => {
                    const isMatched = estimate.slab?.id === slab.id;
                    return (
                      <div
                        key={slab.id}
                        className={`px-4 py-3.5 flex flex-wrap items-center justify-between gap-2 text-sm transition-colors ${
                          isMatched ? 'bg-orange-50/80 border-l-4 border-l-action-orange' : 'bg-white'
                        }`}
                      >
                        <div className="font-semibold text-slate-900 flex items-center gap-2">
                          <span>{slab.label}</span>
                          {isMatched && (
                            <span className="text-[11px] font-semibold text-action-orange">
                              Active Slab
                            </span>
                          )}
                        </div>
                        <span className="text-slate-700 font-medium tabular-nums">
                          {formatSlabDiscount(slab)}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="calc-package"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      AMC Package
                    </label>
                    <select
                      id="calc-package"
                      value={calcPackageId}
                      onChange={(e) => setCalcPackageId(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-md border border-slate-300 bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/20"
                    >
                      {AMC_PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="calc-cycle"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Billing Cycle
                    </label>
                    <select
                      id="calc-cycle"
                      value={billingCycle}
                      onChange={(e) => setBillingCycle(e.target.value as BillingCycle)}
                      className="w-full px-3 py-2 text-sm rounded-md border border-slate-300 bg-slate-50 text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/20"
                    >
                      {(['monthly', 'quarterly', 'annual'] as BillingCycle[]).map((cycle) => (
                        <option key={cycle} value={cycle}>
                          {BILLING_CYCLE_LABELS[cycle].label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="calc-chairs"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Number of Chairs
                    </label>
                    <input
                      id="calc-chairs"
                      type="number"
                      min={1}
                      max={10000}
                      inputMode="numeric"
                      value={calcChairs}
                      onChange={(e) => setCalcChairs(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-md border border-slate-300 bg-slate-50 text-slate-900 tabular-nums focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/20"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-slate-navy text-white rounded-lg p-6 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-orange-300 uppercase">
                    Estimated Quotation Summary
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                    {selectedCalcPkg.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-300">
                    {estimate.chairCount} chairs · {BILLING_CYCLE_LABELS[billingCycle].label}
                  </p>

                  <dl className="mt-5 space-y-3 border-y border-white/15 py-4 text-sm">
                    <div className="flex justify-between gap-3">
                      <dt className="text-slate-300">Matched Slab</dt>
                      <dd className="font-semibold text-white">
                        {estimate.slab ? estimate.slab.label : 'Below 25 chairs'}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-slate-300">Per-Chair Rate</dt>
                      <dd className="font-semibold text-orange-300 tabular-nums">
                        {formatCurrencyOrPlaceholder(estimate.baseRate)}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-slate-300">Bulk Discount</dt>
                      <dd className="font-semibold text-white tabular-nums">
                        {estimate.slab
                          ? formatSlabDiscount(estimate.slab)
                          : 'Standard Rate'}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-3 pt-2 border-t border-white/10">
                      <dt className="font-semibold text-white">Estimated Total</dt>
                      <dd
                        data-testid="amc-estimated-total"
                        className="font-display text-lg font-bold text-emerald-300 tabular-nums"
                      >
                        {estimate.status === 'custom-quote'
                          ? 'Custom Quote'
                          : formatCurrencyOrPlaceholder(estimate.estimatedTotal)}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-4 text-xs leading-relaxed text-slate-300">
                    {estimate.statusMessage}
                  </p>
                </div>

                <a
                  href={`https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
                    `Hello ${BUSINESS.shortName}, please share an AMC quotation for ${estimate.chairCount} chairs under ${selectedCalcPkg.name} (${BILLING_CYCLE_LABELS[billingCycle].label}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-md bg-whatsapp-green hover:bg-whatsapp-green-hover text-white text-sm font-semibold transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Request Exact Quote on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION D: AMC MAINTENANCE CHECKLIST (PRINTABLE & DOWNLOADABLE) */}
        <section
          id="amc-checklist"
          className="scroll-mt-16 py-16 md:py-20 bg-white border-b border-slate-200 print-checklist-area"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-action-orange">
                  <ClipboardCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>10-Point Standard Inspection</span>
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
                  AMC Maintenance Checklist
                </h2>
                <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-slate-600">
                  Every scheduled corporate or warehouse maintenance round follows
                  this structured inspection sheet for facility records and sign-off.
                </p>
              </div>

              <div className="no-print flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={handlePrintChecklist}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-slate-navy hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors"
                >
                  <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Print Checklist</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadChecklist}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 text-xs sm:text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Download Checklist (.txt)</span>
                </button>
              </div>
            </div>

            <div className="hidden print:block mb-6 pb-4 border-b border-slate-400 text-xs text-slate-800">
              <p className="font-bold text-base">{BUSINESS.name}</p>
              <p>{BUSINESS.address}</p>
              <p>Phone / WhatsApp: {BUSINESS.phoneDisplay}</p>
              <p className="mt-2">
                Company / Facility: ____________________________ &nbsp;&nbsp; Date: ______________ &nbsp;&nbsp; Chairs Checked: ______
              </p>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {AMC_CHECKLIST_ITEMS.map((item) => (
                <li
                  key={item.id}
                  className="bg-surface-light border border-slate-200 rounded-lg p-4 sm:p-5 flex items-start gap-3.5"
                >
                  <span
                    className="w-8 h-8 rounded-md bg-white border border-slate-300 font-display text-xs font-bold text-slate-900 flex items-center justify-center shrink-0 tabular-nums"
                    aria-hidden="true"
                  >
                    {item.number}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-sm sm:text-base font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-600">
                      {item.scope}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* SECTION E: EMERGENCY SERVICE SUPPORT */}
        <section
          id="emergency-support"
          className="no-print scroll-mt-16 py-16 md:py-20 bg-slate-navy text-white"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-400/30">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {AMC_EMERGENCY_CONFIG.is24x7Confirmed
                      ? AMC_EMERGENCY_CONFIG.confirmedBadgeText
                      : AMC_EMERGENCY_CONFIG.proposedBadgeText}
                  </span>
                </span>

                <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-white tracking-tight [text-wrap:balance]">
                  24/7 Emergency Office Chair Maintenance Support
                </h2>

                <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-slate-200 max-w-xl">
                  Priority emergency response for corporate offices, warehouses and
                  industrial facilities.
                </p>

                {!AMC_EMERGENCY_CONFIG.is24x7Confirmed && (
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-amber-200/90 max-w-xl border-l-2 border-amber-400 pl-3">
                    {AMC_EMERGENCY_CONFIG.proposedAvailabilityNote}
                  </p>
                )}

                <p className="mt-4 text-xs text-slate-300">
                  Emergency Call-Out Charge:{' '}
                  <strong className="text-white">
                    {AMC_EMERGENCY_CONFIG.emergencySurchargeLabel}
                  </strong>
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={emergencyWhatsappDefaultUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-whatsapp-green hover:bg-whatsapp-green-hover text-white text-sm font-semibold whitespace-nowrap transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Emergency WhatsApp Enquiry</span>
                  </a>
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-action-orange hover:bg-action-orange-hover text-white text-sm font-semibold whitespace-nowrap transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Direct Call: {BUSINESS.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-6 bg-white text-slate-900 rounded-lg p-6 shadow-xl">
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Priority Service Request Form
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  Share your location and chair count for urgent dispatch review on
                  WhatsApp.
                </p>

                <form onSubmit={handleEmergencySubmit} noValidate className="mt-4 space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="emg-name" className="block text-xs font-semibold text-slate-700 mb-1">
                        Contact Name *
                      </label>
                      <input
                        id="emg-name"
                        type="text"
                        value={emergency.contactName}
                        onChange={(e) => setEmergency((p) => ({ ...p, contactName: e.target.value }))}
                        placeholder="Your name"
                        className="w-full px-3 py-2 text-sm rounded-md border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/20"
                      />
                      {emergencyErrors.contactName && (
                        <p className="mt-1 text-xs text-red-700">{emergencyErrors.contactName}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="emg-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                        Mobile Number *
                      </label>
                      <input
                        id="emg-phone"
                        type="tel"
                        inputMode="tel"
                        value={emergency.phone}
                        onChange={(e) => setEmergency((p) => ({ ...p, phone: e.target.value }))}
                        placeholder="10-digit mobile"
                        className="w-full px-3 py-2 text-sm rounded-md border border-slate-300 bg-slate-50 tabular-nums focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/20"
                      />
                      {emergencyErrors.phone && (
                        <p className="mt-1 text-xs text-red-700">{emergencyErrors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                    <div className="sm:col-span-2">
                      <label htmlFor="emg-location" className="block text-xs font-semibold text-slate-700 mb-1">
                        Facility Location *
                      </label>
                      <input
                        id="emg-location"
                        type="text"
                        value={emergency.location}
                        onChange={(e) => setEmergency((p) => ({ ...p, location: e.target.value }))}
                        placeholder="e.g. Thane MIDC / Vadape / Khemani"
                        className="w-full px-3 py-2 text-sm rounded-md border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/20"
                      />
                      {emergencyErrors.location && (
                        <p className="mt-1 text-xs text-red-700">{emergencyErrors.location}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="emg-qty" className="block text-xs font-semibold text-slate-700 mb-1">
                        Chair Qty *
                      </label>
                      <input
                        id="emg-qty"
                        type="number"
                        min={1}
                        max={10000}
                        inputMode="numeric"
                        value={emergency.chairCount}
                        onChange={(e) => setEmergency((p) => ({ ...p, chairCount: e.target.value }))}
                        placeholder="e.g. 12"
                        className="w-full px-3 py-2 text-sm rounded-md border border-slate-300 bg-slate-50 tabular-nums focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/20"
                      />
                      {emergencyErrors.chairCount && (
                        <p className="mt-1 text-xs text-red-700">{emergencyErrors.chairCount}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="emg-issue" className="block text-xs font-semibold text-slate-700 mb-1">
                      Brief Issue (Optional)
                    </label>
                    <input
                      id="emg-issue"
                      type="text"
                      value={emergency.issueSummary}
                      onChange={(e) => setEmergency((p) => ({ ...p, issueSummary: e.target.value }))}
                      placeholder="e.g. Broken bases, sinking gas lifts, wheels jammed"
                      className="w-full px-3 py-2 text-sm rounded-md border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-action-orange hover:bg-action-orange-hover text-white text-sm font-semibold cursor-pointer transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Send Priority Request on WhatsApp</span>
                  </button>
                </form>

                {emergencyUrl && (
                  <div
                    role="status"
                    className="mt-3 p-3 rounded-md bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center justify-between gap-2"
                  >
                    <span className="font-semibold">Priority WhatsApp draft ready.</span>
                    <a
                      href={emergencyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-whatsapp-green underline"
                    >
                      Open Chat <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION F: INDUSTRIAL & CORPORATE SERVICE LOCATIONS */}
        <section
          id="amc-locations"
          className="no-print scroll-mt-16 py-16 md:py-20 bg-surface-light border-b border-slate-200"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-action-orange">
                <Factory className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Target Industrial &amp; Corporate Corridors</span>
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
                Industrial &amp; Corporate AMC Coverage
              </h2>
              <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-slate-600">
                Dedicated on-site chair maintenance serving manufacturing units,
                warehouses, and corporate offices across the Thane–Ulhasnagar belt.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {AMC_SERVICE_LOCATIONS.map((loc) => (
                <article
                  key={loc.id}
                  className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-action-orange shrink-0" aria-hidden="true" />
                      <span>{loc.areaLabel}</span>
                    </p>
                    <h3 className="mt-2 font-display text-xl font-bold text-slate-900 leading-snug">
                      {loc.heading}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {loc.description}
                    </p>
                    <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-700">
                      {loc.focusPoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-whatsapp-green shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {loc.internalLinkHref && (
                    <div className="pt-3 border-t border-slate-100">
                      <a
                        href={loc.internalLinkHref}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-action-orange hover:text-action-orange-hover hover:underline underline-offset-2"
                      >
                        <span>{loc.internalLinkLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* TRUST: GENUINE GOOGLE REVIEWS */}
        <section className="no-print py-12 bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <GoogleReviewsSection />
          </div>
        </section>

        {/* SECTION G: CORPORATE ENQUIRY FORM */}
        <section
          id="corporate-enquiry"
          className="no-print scroll-mt-16 py-16 md:py-20 bg-surface-light"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-action-orange">
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>B2B Quotation Desk</span>
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
                Corporate AMC Enquiry Form
              </h2>
              <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-slate-600">
                Submit your facility details for a customized annual maintenance
                proposal, site inspection schedule, or bulk spare-part quotation.
              </p>
            </div>

            <form
              onSubmit={(e) => handleSubmitEnquiry(e, false)}
              noValidate
              className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-sm space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="corp-company" className="block text-xs font-semibold text-slate-700 mb-1">
                    Company Name *
                  </label>
                  <input
                    id="corp-company"
                    type="text"
                    autoComplete="organization"
                    value={enquiry.companyName}
                    onChange={(e) => handleEnquiryField('companyName', e.target.value)}
                    placeholder="Organization or factory name"
                    className={`w-full px-3 py-2.5 text-sm rounded-md border bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/20 ${
                      enquiryErrors.companyName ? 'border-red-600' : 'border-slate-300'
                    }`}
                  />
                  {enquiryErrors.companyName && (
                    <p role="alert" className="mt-1 text-xs text-red-700">
                      {enquiryErrors.companyName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="corp-person" className="block text-xs font-semibold text-slate-700 mb-1">
                    Contact Person *
                  </label>
                  <input
                    id="corp-person"
                    type="text"
                    autoComplete="name"
                    value={enquiry.contactPerson}
                    onChange={(e) => handleEnquiryField('contactPerson', e.target.value)}
                    placeholder="Facility / procurement contact"
                    className={`w-full px-3 py-2.5 text-sm rounded-md border bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/20 ${
                      enquiryErrors.contactPerson ? 'border-red-600' : 'border-slate-300'
                    }`}
                  />
                  {enquiryErrors.contactPerson && (
                    <p role="alert" className="mt-1 text-xs text-red-700">
                      {enquiryErrors.contactPerson}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="corp-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    id="corp-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={enquiry.phone}
                    onChange={(e) => handleEnquiryField('phone', e.target.value)}
                    placeholder="10-digit mobile number"
                    className={`w-full px-3 py-2.5 text-sm rounded-md border bg-slate-50 tabular-nums focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/20 ${
                      enquiryErrors.phone ? 'border-red-600' : 'border-slate-300'
                    }`}
                  />
                  {enquiryErrors.phone && (
                    <p role="alert" className="mt-1 text-xs text-red-700">
                      {enquiryErrors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="corp-email" className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Address
                  </label>
                  <input
                    id="corp-email"
                    type="email"
                    autoComplete="email"
                    value={enquiry.email}
                    onChange={(e) => handleEnquiryField('email', e.target.value)}
                    placeholder="you@company.com"
                    className={`w-full px-3 py-2.5 text-sm rounded-md border bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/20 ${
                      enquiryErrors.email ? 'border-red-600' : 'border-slate-300'
                    }`}
                  />
                  {enquiryErrors.email && (
                    <p role="alert" className="mt-1 text-xs text-red-700">
                      {enquiryErrors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="corp-location" className="block text-xs font-semibold text-slate-700 mb-1">
                    Company Location *
                  </label>
                  <select
                    id="corp-location"
                    value={enquiry.location}
                    onChange={(e) => handleEnquiryField('location', e.target.value)}
                    className={`w-full px-3 py-2.5 text-sm rounded-md border bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/20 ${
                      enquiryErrors.location ? 'border-red-600' : 'border-slate-300'
                    }`}
                  >
                    {AMC_COMPANY_LOCATIONS.map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                  {enquiryErrors.location && (
                    <p role="alert" className="mt-1 text-xs text-red-700">
                      {enquiryErrors.location}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="corp-chairs" className="block text-xs font-semibold text-slate-700 mb-1">
                    Number of Office Chairs *
                  </label>
                  <input
                    id="corp-chairs"
                    type="number"
                    min={1}
                    max={10000}
                    inputMode="numeric"
                    value={enquiry.chairCount}
                    onChange={(e) => handleEnquiryField('chairCount', e.target.value)}
                    placeholder="e.g. 75"
                    className={`w-full px-3 py-2.5 text-sm rounded-md border bg-slate-50 tabular-nums focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/20 ${
                      enquiryErrors.chairCount ? 'border-red-600' : 'border-slate-300'
                    }`}
                  />
                  {enquiryErrors.chairCount && (
                    <p role="alert" className="mt-1 text-xs text-red-700">
                      {enquiryErrors.chairCount}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="corp-package" className="block text-xs font-semibold text-slate-700 mb-1">
                  Required AMC Package *
                </label>
                <select
                  id="corp-package"
                  value={enquiry.packageName}
                  onChange={(e) => handleEnquiryField('packageName', e.target.value)}
                  className="w-full px-3 py-2.5 text-sm rounded-md border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/20"
                >
                  {AMC_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.name}>
                      {pkg.name}
                    </option>
                  ))}
                  <option value="Custom Corporate / Warehouse AMC">
                    Custom Corporate / Warehouse AMC
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="corp-message" className="block text-xs font-semibold text-slate-700 mb-1">
                  Message / Specific Chair Issues
                </label>
                <textarea
                  id="corp-message"
                  rows={4}
                  value={enquiry.message}
                  onChange={(e) => handleEnquiryField('message', e.target.value)}
                  placeholder="Share preferred inspection schedule, chair types (revolving, mesh, executive, boss), or urgent spare-part needs..."
                  className="w-full px-3 py-2.5 text-sm rounded-md border border-slate-300 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/20 resize-y"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-slate-navy hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer transition-colors"
                >
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Submit AMC Enquiry</span>
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    const fakeEvent = e as unknown as FormEvent<HTMLFormElement>;
                    handleSubmitEnquiry(fakeEvent, true);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-whatsapp-green hover:bg-whatsapp-green-hover text-white text-sm font-semibold cursor-pointer transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Request Quotation on WhatsApp</span>
                </button>
              </div>

              {enquirySubmitted && (
                <div
                  role="status"
                  aria-live="polite"
                  data-testid="amc-enquiry-confirmation"
                  className="p-4 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-950 text-sm"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-whatsapp-green shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0 space-y-1.5">
                      <p className="font-display font-bold">
                        Enquiry Prepared — Ref {enquirySubmitted.referenceId}
                      </p>
                      <p className="text-xs sm:text-sm text-emerald-900">
                        {enquirySubmitted.summaryText}. Because this website uses
                        static hosting without an email server, please forward this
                        enquiry directly to our team via WhatsApp or call{' '}
                        <a href={BUSINESS.phoneHref} className="font-semibold underline tabular-nums">
                          {BUSINESS.phoneDisplay}
                        </a>{' '}
                        so we respond immediately.
                      </p>
                      <a
                        href={enquirySubmitted.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-whatsapp-green hover:bg-whatsapp-green-hover text-white text-xs font-semibold transition-colors"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                        <span>Send via WhatsApp Now</span>
                        <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>
        </section>
      </main>

      <div className="no-print">
        <Footer isSubpage />
        <MobileActionBar />
      </div>
    </div>
  );
}

import {
  AMC_CHECKLIST_ITEMS,
  AMC_PACKAGES,
  BILLING_CYCLE_LABELS,
  BULK_DISCOUNT_SLABS,
  DISCOUNT_PLACEHOLDER,
  OWNER_PLACEHOLDER,
  type AmcPackageConfig,
  type BillingCycle,
  type BulkDiscountSlab,
} from '../data/amcConfig';
import { BUSINESS } from '../data/business';
import { normalizeIndianPhoneDigits } from './whatsapp';

export interface AmcEstimateResult {
  chairCount: number;
  slab: BulkDiscountSlab | null;
  baseRate: number | null;
  grossTotal: number | null;
  discountPercent: number | null;
  discountAmount: number | null;
  estimatedTotal: number | null;
  status: 'custom-quote' | 'rate-unconfigured' | 'discount-unconfigured' | 'calculated';
  statusMessage: string;
}

export interface CorporateEnquiryValues {
  companyName: string;
  contactPerson: string;
  phone: string;
  email: string;
  location: string;
  chairCount: string;
  packageName: string;
  message: string;
}

export type CorporateEnquiryErrors = Partial<Record<keyof CorporateEnquiryValues, string>>;

export interface EmergencyRequestValues {
  contactName: string;
  phone: string;
  location: string;
  chairCount: string;
  issueSummary: string;
}

export type EmergencyRequestErrors = Partial<Record<keyof EmergencyRequestValues, string>>;

export function formatCurrencyOrPlaceholder(amount: number | null, suffix = ''): string {
  if (amount === null || !Number.isFinite(amount)) {
    return OWNER_PLACEHOLDER;
  }
  const formatted = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 2,
  }).format(amount);
  return `₹${formatted}${suffix}`;
}

export function formatMinChairsOrPlaceholder(minChairs: number | null): string {
  if (minChairs === null || !Number.isFinite(minChairs)) {
    return OWNER_PLACEHOLDER;
  }
  return `${minChairs} chairs`;
}

export function formatSlabDiscount(slab: BulkDiscountSlab): string {
  if (slab.customQuoteOnly) {
    return slab.displayNote ?? 'Custom Corporate Quotation';
  }
  if (slab.discountPercent === null || !Number.isFinite(slab.discountPercent)) {
    return DISCOUNT_PLACEHOLDER;
  }
  return `${slab.discountPercent}% Bulk Discount`;
}

export function findBulkDiscountSlab(
  chairCount: number,
  slabs: readonly BulkDiscountSlab[] = BULK_DISCOUNT_SLABS
): BulkDiscountSlab | null {
  if (!Number.isFinite(chairCount) || chairCount <= 0) {
    return null;
  }
  for (const slab of slabs) {
    const meetsMin = chairCount >= slab.minChairs;
    const meetsMax = slab.maxChairs === null || chairCount <= slab.maxChairs;
    if (meetsMin && meetsMax) {
      return slab;
    }
  }
  return null;
}

export function calculateAmcEstimate(params: {
  pkg: AmcPackageConfig;
  billingCycle: BillingCycle;
  chairCount: number;
  slabs?: readonly BulkDiscountSlab[];
}): AmcEstimateResult {
  const { pkg, billingCycle, chairCount, slabs = BULK_DISCOUNT_SLABS } = params;
  const safeCount = Number.isFinite(chairCount) && chairCount > 0 ? Math.floor(chairCount) : 0;
  const slab = findBulkDiscountSlab(safeCount, slabs);
  const baseRate = pkg.perChairRate[billingCycle];

  if (slab?.customQuoteOnly) {
    return {
      chairCount: safeCount,
      slab,
      baseRate,
      grossTotal: null,
      discountPercent: null,
      discountAmount: null,
      estimatedTotal: null,
      status: 'custom-quote',
      statusMessage:
        'For 250+ chairs, please request a Custom Corporate Quotation on WhatsApp or via the enquiry form below.',
    };
  }

  if (baseRate === null || !Number.isFinite(baseRate)) {
    return {
      chairCount: safeCount,
      slab,
      baseRate: null,
      grossTotal: null,
      discountPercent: slab?.discountPercent ?? null,
      discountAmount: null,
      estimatedTotal: null,
      status: 'rate-unconfigured',
      statusMessage: `Per-chair ${BILLING_CYCLE_LABELS[billingCycle].short.toLowerCase()} rate is ${OWNER_PLACEHOLDER}. Contact our team on WhatsApp for an exact corporate quotation.`,
    };
  }

  const grossTotal = Number((baseRate * safeCount).toFixed(2));

  if (slab && slab.discountPercent === null) {
    return {
      chairCount: safeCount,
      slab,
      baseRate,
      grossTotal,
      discountPercent: null,
      discountAmount: null,
      estimatedTotal: grossTotal,
      status: 'discount-unconfigured',
      statusMessage: `Base estimate shown before bulk discount (${slab.label}: ${DISCOUNT_PLACEHOLDER}).`,
    };
  }

  const discountPercent = slab?.discountPercent ?? 0;
  const discountAmount = Number(((grossTotal * discountPercent) / 100).toFixed(2));
  const estimatedTotal = Number((grossTotal - discountAmount).toFixed(2));

  return {
    chairCount: safeCount,
    slab,
    baseRate,
    grossTotal,
    discountPercent,
    discountAmount,
    estimatedTotal,
    status: 'calculated',
    statusMessage: slab
      ? `Includes ${discountPercent}% bulk discount for ${slab.label}.`
      : 'Standard per-chair estimate (below first bulk slab threshold).',
  };
}

export function validateCorporateEnquiry(
  values: CorporateEnquiryValues
): CorporateEnquiryErrors {
  const errors: CorporateEnquiryErrors = {};

  if (!values.companyName.trim()) {
    errors.companyName = 'Please enter your company or facility name.';
  }
  if (!values.contactPerson.trim()) {
    errors.contactPerson = 'Please enter the contact person name.';
  }

  const digits = normalizeIndianPhoneDigits(values.phone);
  if (digits.length !== 10 || !/^[6-9]\d{9}$/.test(digits)) {
    errors.phone = 'Enter a valid 10-digit mobile number.';
  }

  const trimmedEmail = values.email.trim();
  if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!values.location.trim()) {
    errors.location = 'Please select or enter the company location.';
  }

  const count = Number(values.chairCount);
  if (!values.chairCount.trim() || !Number.isInteger(count) || count < 1 || count > 10000) {
    errors.chairCount = 'Enter the approximate number of chairs (1–10,000).';
  }

  if (!values.packageName.trim()) {
    errors.packageName = 'Please select an AMC package.';
  }

  return errors;
}

export function validateEmergencyRequest(
  values: EmergencyRequestValues
): EmergencyRequestErrors {
  const errors: EmergencyRequestErrors = {};

  if (!values.contactName.trim()) {
    errors.contactName = 'Enter your name.';
  }
  const digits = normalizeIndianPhoneDigits(values.phone);
  if (digits.length !== 10 || !/^[6-9]\d{9}$/.test(digits)) {
    errors.phone = 'Enter a valid 10-digit mobile number.';
  }
  if (!values.location.trim()) {
    errors.location = 'Enter facility location.';
  }
  const count = Number(values.chairCount);
  if (!values.chairCount.trim() || !Number.isInteger(count) || count < 1 || count > 10000) {
    errors.chairCount = 'Enter chair quantity.';
  }

  return errors;
}

export function buildAmcEnquiryWhatsAppUrl(
  values: CorporateEnquiryValues,
  billingCycle?: BillingCycle
): string {
  const digits = normalizeIndianPhoneDigits(values.phone);
  const lines = [
    `Hello ${BUSINESS.shortName}, I would like a Corporate AMC Quotation.`,
    `Company: ${values.companyName.trim()}`,
    `Contact Person: ${values.contactPerson.trim()}`,
    `Phone: ${digits ? `+91 ${digits}` : values.phone.trim()}`,
    values.email.trim() ? `Email: ${values.email.trim()}` : null,
    `Location: ${values.location.trim()}`,
    `No. of Office Chairs: ${values.chairCount.trim()}`,
    `AMC Package: ${values.packageName.trim()}${
      billingCycle ? ` (${BILLING_CYCLE_LABELS[billingCycle].short})` : ''
    }`,
    values.message.trim() ? `Details: ${values.message.trim()}` : null,
  ].filter(Boolean);

  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}

export function buildEmergencyWhatsAppUrl(values: EmergencyRequestValues): string {
  const digits = normalizeIndianPhoneDigits(values.phone);
  const lines = [
    `Priority Corporate Chair Maintenance Request — ${BUSINESS.shortName}`,
    `Contact: ${values.contactName.trim()}`,
    `Phone: ${digits ? `+91 ${digits}` : values.phone.trim()}`,
    `Location: ${values.location.trim()}`,
    `Chairs Affected: ${values.chairCount.trim()}`,
    values.issueSummary.trim() ? `Issue: ${values.issueSummary.trim()}` : null,
    'Please confirm technician availability and estimated arrival.',
  ].filter(Boolean);

  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}

export function buildChecklistDownloadText(): string {
  const header = [
    `${BUSINESS.name}`,
    'Corporate & Warehouse Office Chair AMC Maintenance Checklist',
    `Address: ${BUSINESS.address}`,
    `Phone / WhatsApp: ${BUSINESS.phoneDisplay}`,
    '----------------------------------------------------------------',
    'Company / Facility Name: _______________________________________',
    'Location / Floor: ______________________________________________',
    'Inspection Date: ________________   Total Chairs Checked: ______',
    'Technician Name: ________________   Facility Sign-off: _________',
    '----------------------------------------------------------------',
    '',
  ];

  const items = AMC_CHECKLIST_ITEMS.map(
    (item) => `[ ] ${item.number}. ${item.title}\n    ${item.scope}\n    Notes / Action Needed: _____________________________________\n`
  );

  const footer = [
    '----------------------------------------------------------------',
    `For scheduled AMC visits or part replacements, contact ${BUSINESS.phoneDisplay}.`,
    'Available Packages: ' + AMC_PACKAGES.map((p) => p.name).join(' | '),
  ];

  return [...header, ...items, ...footer].join('\n');
}

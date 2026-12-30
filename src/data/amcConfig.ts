export type BillingCycle = 'monthly' | 'quarterly' | 'annual';

export const OWNER_PLACEHOLDER = '[OWNER TO ENTER]';
export const DISCOUNT_PLACEHOLDER = '[Discount to be configured]';

export interface AmcPackageConfig {
  id: 'basic' | 'standard' | 'premium' | 'enterprise';
  name: string;
  tagline: string;
  visitFrequency: string;
  recommended?: boolean;
  /** Per-chair service rate in INR for each billing option. Keep null until owner sets actual pricing. */
  perChairRate: Record<BillingCycle, number | null>;
  /** Minimum chair quantity eligible for this package. Keep null until owner sets it. */
  minChairQuantity: number | null;
  /** Owner-entered bulk discount summary (e.g. "10% off above 50 chairs"). */
  bulkDiscountLabel: string;
  /** Owner-entered emergency service charge (e.g. "₹X per visit" or "Included"). */
  emergencyServiceChargeLabel: string;
  features: string[];
}

export interface BulkDiscountSlab {
  id: string;
  label: string;
  minChairs: number;
  maxChairs: number | null;
  /** Percentage discount (0–100). Keep null until owner configures real discount. */
  discountPercent: number | null;
  customQuoteOnly?: boolean;
  displayNote?: string;
}

export interface AmcChecklistItem {
  id: string;
  number: string;
  title: string;
  scope: string;
}

export interface AmcLocationHighlight {
  id: string;
  heading: string;
  areaLabel: string;
  description: string;
  focusPoints: string[];
  internalLinkHref?: string;
  internalLinkLabel?: string;
}

/**
 * =====================================================================
 * OWNER CONFIGURATION: AMC PRICING, DISCOUNTS & EMERGENCY AVAILABILITY
 * =====================================================================
 * Edit ONLY the values in this file to publish real pricing and discounts.
 * Leave values as `null` or `OWNER_PLACEHOLDER` until confirmed—the UI will
 * clearly show placeholder prompts rather than inventing prices.
 */

export const AMC_EMERGENCY_CONFIG = {
  /**
   * Set to `true` ONLY after confirming 24/7 staffing/SLA availability for corporate AMC.
   * When `false`, the page displays 24/7 support as a proposed service option.
   */
  is24x7Confirmed: false,
  confirmedBadgeText: 'Confirmed 24/7 Corporate Support',
  proposedBadgeText: 'Proposed Service Option — Confirm Hours Before Booking',
  proposedAvailabilityNote:
    '24/7 emergency response is shown as a proposed corporate service option. Exact dispatch hours, SLAs, and call-out charges are confirmed during quotation review with our team.',
  emergencySurchargeLabel: OWNER_PLACEHOLDER,
} as const;

export const BILLING_CYCLE_LABELS: Record<BillingCycle, { label: string; short: string; multiplierLabel: string }> = {
  monthly: { label: 'Monthly AMC', short: 'Monthly', multiplierLabel: 'per chair / month' },
  quarterly: { label: 'Quarterly AMC', short: 'Quarterly', multiplierLabel: 'per chair / quarter' },
  annual: { label: 'Annual AMC', short: 'Annual', multiplierLabel: 'per chair / year' },
};

export const AMC_PACKAGES: AmcPackageConfig[] = [
  {
    id: 'basic',
    name: 'Basic AMC Package',
    tagline: 'Essential preventive inspection and minor adjustments for small offices.',
    visitFrequency: 'Scheduled inspection visits (confirmed in contract)',
    perChairRate: {
      monthly: null,
      quarterly: null,
      annual: null,
    },
    minChairQuantity: null,
    bulkDiscountLabel: OWNER_PLACEHOLDER,
    emergencyServiceChargeLabel: OWNER_PLACEHOLDER,
    features: [
      'Visual hydraulic lift, base & wheel inspection',
      'Screw, bolt & under-seat fastener tightening',
      'Squeak reduction & moving-part lubrication',
      'Condition log with repair recommendations',
      'On-site servicing without hauling chairs away',
    ],
  },
  {
    id: 'standard',
    name: 'Standard AMC Package',
    tagline: 'Balanced recurring servicing for growing offices, clinics, and commercial floors.',
    visitFrequency: 'Regular preventive visits + repair dispatch support',
    recommended: true,
    perChairRate: {
      monthly: null,
      quarterly: null,
      annual: null,
    },
    minChairQuantity: null,
    bulkDiscountLabel: OWNER_PLACEHOLDER,
    emergencyServiceChargeLabel: OWNER_PLACEHOLDER,
    features: [
      'Everything included in Basic AMC Package',
      'Tilt mechanism, backrest & armrest checks',
      'Wheel/caster & hydraulic gas lift alignment checks',
      'Spare-part matching prior to replacement approval',
      'Consolidated facility maintenance summary report',
    ],
  },
  {
    id: 'premium',
    name: 'Premium AMC Package',
    tagline: 'Comprehensive seating upkeep for high-utilization offices and shift teams.',
    visitFrequency: 'Frequent scheduled cycles + priority support slot',
    perChairRate: {
      monthly: null,
      quarterly: null,
      annual: null,
    },
    minChairQuantity: null,
    bulkDiscountLabel: OWNER_PLACEHOLDER,
    emergencyServiceChargeLabel: OWNER_PLACEHOLDER,
    features: [
      'Everything included in Standard AMC Package',
      'Executive & boss chair mechanism tune-ups',
      'Seat foam, leatherette & mesh wear assessment',
      'Batch spare-part stocking option for faster swaps',
      'Priority scheduling for urgent seat failures',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise / Bulk AMC Package',
    tagline: 'Custom contracts for multi-floor corporates, warehouses, and industrial plants.',
    visitFrequency: 'Custom SLA & phased floor-by-floor schedule',
    perChairRate: {
      monthly: null,
      quarterly: null,
      annual: null,
    },
    minChairQuantity: null,
    bulkDiscountLabel: OWNER_PLACEHOLDER,
    emergencyServiceChargeLabel: OWNER_PLACEHOLDER,
    features: [
      'Dedicated multi-zone servicing plan (250+ chairs)',
      'Off-hours or weekend batch maintenance option',
      'Warehouse & factory heavy-duty chair assessments',
      'Single point of contact for procurement teams',
      'Custom contract billing & phased renewal terms',
    ],
  },
];

export const BULK_DISCOUNT_SLABS: BulkDiscountSlab[] = [
  {
    id: 'slab-25-50',
    label: '25–50 Chairs',
    minChairs: 25,
    maxChairs: 50,
    discountPercent: null,
  },
  {
    id: 'slab-51-100',
    label: '51–100 Chairs',
    minChairs: 51,
    maxChairs: 100,
    discountPercent: null,
  },
  {
    id: 'slab-101-250',
    label: '101–250 Chairs',
    minChairs: 101,
    maxChairs: 250,
    discountPercent: null,
  },
  {
    id: 'slab-250-plus',
    label: '250+ Chairs',
    minChairs: 251,
    maxChairs: null,
    discountPercent: null,
    customQuoteOnly: true,
    displayNote: 'Custom Corporate Quotation',
  },
];

export const AMC_CHECKLIST_ITEMS: AmcChecklistItem[] = [
  {
    id: 'hydraulic-lift',
    number: '01',
    title: 'Chair hydraulic lift inspection',
    scope: 'Test height adjustment, sink drift under load, lock hold, and cylinder seal condition.',
  },
  {
    id: 'wheel-caster',
    number: '02',
    title: 'Wheel and caster inspection',
    scope: 'Check rolling resistance, cracked rims, hair/debris buildup, and stem fit across all five wheels.',
  },
  {
    id: 'chair-base',
    number: '03',
    title: 'Chair base inspection',
    scope: 'Inspect nylon, chrome, or metal five-star spider legs for hairline cracks, bends, or weld stress.',
  },
  {
    id: 'armrest',
    number: '04',
    title: 'Armrest repair and inspection',
    scope: 'Verify PU pad integrity, T-handle brackets, height-lock clicks, and side mounting rigidity.',
  },
  {
    id: 'seat-backrest',
    number: '05',
    title: 'Seat and backrest inspection',
    scope: 'Check cushion compression, upholstery/mesh tension, lumbar frame stability, and shell cracks.',
  },
  {
    id: 'tilt-mechanism',
    number: '06',
    title: 'Tilt mechanism inspection',
    scope: 'Test butterfly/synchro tilt plates, recline tension knob, push-back lock, and lever actuation.',
  },
  {
    id: 'screw-bolt',
    number: '07',
    title: 'Screw and bolt tightening',
    scope: 'Torque-check baseplate, backrest bracket, armrest, and frame fasteners to eliminate wobble.',
  },
  {
    id: 'preventive-maintenance',
    number: '08',
    title: 'Preventive maintenance',
    scope: 'Clean pivot zones, apply light lubrication to noisy joints, and align moving linkages.',
  },
  {
    id: 'repair-recommendations',
    number: '09',
    title: 'Repair recommendations',
    scope: 'Tag damaged units with exact spare-part requirements and safety replacement priorities.',
  },
  {
    id: 'final-qa',
    number: '10',
    title: 'Final quality inspection',
    scope: 'Confirm 360-degree swivel balance, smooth rolling, noise-free recline, and user safety.',
  },
];

export const AMC_SERVICE_LOCATIONS: AmcLocationHighlight[] = [
  {
    id: 'khemani-industrial-area',
    heading: 'Office Chair Repair in Khemani Industrial Area',
    areaLabel: 'Ulhasnagar Industrial Belt',
    description:
      'On-site servicing and scheduled AMC visits for factory offices, manufacturing supervisors, billing desks, and commercial units operating across Khemani Industrial Area. Heavy-duty bases, casters, and hydraulic cylinders are matched on-site to cut downtime.',
    focusPoints: [
      'Shift-friendly batch servicing for factory admin offices',
      'Heavy-duty metal base and caster upgrades',
      'Fast spare-part dispatch from nearby Mharal workshop',
    ],
    internalLinkHref: '/office-chair-repair-ulhasnagar/',
    internalLinkLabel: 'View Ulhasnagar Service Page',
  },
  {
    id: 'vadape',
    heading: 'Office Chair Repair in Vadape',
    areaLabel: 'Warehouse & Logistics Hub',
    description:
      'Dedicated bulk repair and AMC programs for logistics parks, transport hubs, dispatch counters, and godown offices along the Vadape industrial corridor. Ideal for facilities running high-wear revolving and task chairs daily.',
    focusPoints: [
      'Bulk chair inspection rounds for warehouse control rooms',
      'Gas lift, wheel, and armrest replacements on-site',
      'Scheduled preventive maintenance to reduce replacements',
    ],
    internalLinkHref: '/office-chair-repair-vadape/',
    internalLinkLabel: 'View Vadape Service Page',
  },
  {
    id: 'thane-midc',
    heading: 'Office Chair Repair in Thane MIDC',
    areaLabel: 'Corporate & Industrial Estate',
    description:
      'Structured office chair maintenance for corporate offices, engineering units, co-working spaces, and industrial estates across Thane MIDC and Wagle Estate. Includes condition logging and phased floor-by-floor service scheduling.',
    focusPoints: [
      'Ergonomic mesh, tilt mechanism & executive chair care',
      'Multi-floor AMC planning with facility managers',
      'After-hours or weekend servicing options on request',
    ],
    internalLinkHref: '/office-chair-repair-thane/',
    internalLinkLabel: 'View Thane Service Page',
  },
  {
    id: 'ulhasnagar-amc',
    heading: 'Corporate Office Chair AMC Services in Ulhasnagar',
    areaLabel: 'Home Workshop Base · 421002',
    description:
      'Direct workshop backing from O.T. Section 2, Ramabai Ambedkar Nagar, near Vitthal Mandir, Mharal, Ulhasnagar 421002. Local businesses, clinics, coaching institutes, and corporate offices receive direct coordination and transparent spare-part replacement.',
    focusPoints: [
      'Local drop-off and on-site doorstep maintenance',
      'Single-office to multi-branch AMC scheduling',
      'Direct phone & WhatsApp escalation with our team',
    ],
    internalLinkHref: '/office-chair-repair-ulhasnagar/',
    internalLinkLabel: 'Explore Ulhasnagar Repair Details',
  },
];

export const AMC_COMPANY_LOCATIONS = [
  'Khemani Industrial Area (Ulhasnagar)',
  'Vadape Industrial Area',
  'Thane MIDC / Wagle Estate',
  'Ulhasnagar',
  'Ambarnath MIDC',
  'Dombivli MIDC',
  'Kalyan / Kalyan West / Kalyan East',
  'Badlapur',
  'Bhiwandi',
  'Mumbai / Navi Mumbai',
  'Other Nearby Industrial / Corporate Area',
] as const;

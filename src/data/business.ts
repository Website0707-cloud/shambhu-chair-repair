export type ServiceIconKey =
  | 'wrench'
  | 'arrow-up-down'
  | 'rotate-cw'
  | 'armchair'
  | 'shield-check'
  | 'circle-dot'
  | 'sliders-horizontal'
  | 'grip-horizontal'
  | 'layers'
  | 'settings'
  | 'building-2';

export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  shortDescription: string;
  icon: ServiceIconKey;
  highlightImage?: string;
  highlightAlt?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BUSINESS = {
  name: 'Shambhu Office Chair repair service – Ulhasnagar',
  shortName: 'Shambhu Chair Repair',
  logoUrl: '/assets/aistudio/unnamed_897467b3.png',
  address:
    'O.T. Section 2, Ramabai Ambedkar Nagar, near Vitthal Mandir, Mharal, Ulhasnagar, Maharashtra 421002',
  phoneE164: '+917249266653',
  phoneHref: 'tel:+917249266653',
  phoneDisplay: '072492 66653',
  whatsappNumber: '917249266653',
  defaultWhatsappUrl:
    'https://wa.me/917249266653?text=Hi%20Shambhu%20Office%20Chair%20Repair%2C%20I%20need%20doorstep%20chair%20repair%20service.',
  hoursLabel: 'Open 24 Hours',
  hoursDetail: 'Monday to Sunday, 24/7 Emergency & Same-Day Service',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=O.T.+Section+2,+Ramabai+Ambedkar+Nagar,+near+Vitthal+Mandir,+Mharal,+Ulhasnagar,+Maharashtra+421002',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=O.T.+Section+2,+Ramabai+Ambedkar+Nagar,+near+Vitthal+Mandir,+Mharal,+Ulhasnagar,+Maharashtra+421002&t=&z=15&ie=UTF8&iwloc=&output=embed',
} as const;

export const MEDIA_ASSETS = {
  heroRepair: '/src/assets/images/hero_chair_repair_1798021883659.jpg',
  gasLiftParts: '/src/assets/images/hydraulic_gaslift_part_1798021883116.jpg',
  casterBase: '/src/assets/images/caster_wheel_base_1798021883438.jpg',
  executiveChairs: '/src/assets/images/executive_boss_chair_1798021883072.jpg',
} as const;

export const SERVICE_AREAS = [
  'Ulhasnagar',
  'Kalyan',
  'Kalyan West',
  'Ambarnath',
  'Badlapur',
  'Dombivli',
  'Vadape',
  'Thane',
] as const;

export type ServiceArea = (typeof SERVICE_AREAS)[number];

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'office-chair-repair-doorstep',
    number: '01',
    name: 'Office Chair Repair (Doorstep Service)',
    shortDescription:
      'On-site diagnosis and complete repair for staff, task, and workstation chairs at your office, warehouse, or home.',
    icon: 'wrench',
  },
  {
    id: 'gas-lift-hydraulic-replacement',
    number: '02',
    name: 'Office Chair Gas Lift / Hydraulic Replacement',
    shortDescription:
      'Stop sinking or stuck seats with heavy-duty hydraulic gas lift cylinders fitted cleanly on the spot.',
    icon: 'arrow-up-down',
    highlightImage: MEDIA_ASSETS.gasLiftParts,
    highlightAlt:
      'New black and chrome office chair hydraulic gas lift cylinders and tilt mechanism plate on a workbench',
  },
  {
    id: 'revolving-chair-repair',
    number: '03',
    name: 'Revolving Chair Repair',
    shortDescription:
      'Restore smooth 360-degree swivel rotation, stability, and height adjustment on wobbly or jammed revolving chairs.',
    icon: 'rotate-cw',
  },
  {
    id: 'boss-executive-chair-repair',
    number: '04',
    name: 'Boss Chair & Executive Chair Repair',
    shortDescription:
      'Precision servicing for high-back leather boss chairs and director chairs without losing original ergonomics.',
    icon: 'armchair',
    highlightImage: MEDIA_ASSETS.executiveChairs,
    highlightAlt:
      'Serviced black leather executive boss chairs and mesh chairs in a modern conference room',
  },
  {
    id: 'chair-base-replacement',
    number: '05',
    name: 'Chair Base Replacement (Nylon, Chrome & Heavy-Duty Metal)',
    shortDescription:
      'Replace cracked or bent five-star bases with durable nylon, polished chrome, or heavy-duty metal spider legs.',
    icon: 'shield-check',
    highlightImage: MEDIA_ASSETS.casterBase,
    highlightAlt:
      'Polished chrome five-star office chair base with dual-wheel polyurethane caster wheels',
  },
  {
    id: 'wheel-caster-replacement',
    number: '06',
    name: 'Office Chair Wheel & Caster Replacement',
    shortDescription:
      'Smooth-rolling dual-wheel casters that protect tiled, wooden, and carpeted office floors from scratches.',
    icon: 'circle-dot',
  },
  {
    id: 'backrest-tilt-mechanism-repair',
    number: '07',
    name: 'Chair Backrest & Tilt Mechanism Repair',
    shortDescription:
      'Fix broken recline locks, loose push-back tension, and cracked under-seat butterfly or synchro-tilt plates.',
    icon: 'sliders-horizontal',
  },
  {
    id: 'handle-armrest-replacement',
    number: '08',
    name: 'Chair Handle & Armrest Replacement',
    shortDescription:
      'Swap cracked PU arm pads, loose T-handles, and worn adjustable armrests with matching sturdy replacements.',
    icon: 'grip-horizontal',
  },
  {
    id: 'upholstery-mesh-cushion-repair',
    number: '09',
    name: 'Upholstery, Mesh & Cushion Repair',
    shortDescription:
      'Renew sagging seat foam, torn leatherette, worn fabric, and loose ergonomic mesh backrests.',
    icon: 'layers',
  },
  {
    id: 'full-chair-servicing-maintenance',
    number: '10',
    name: 'Full Chair Servicing & Preventive Maintenance',
    shortDescription:
      'Bolt tightening, lubrication, noise elimination, alignment checks, and safety inspection for daily reliability.',
    icon: 'settings',
  },
  {
    id: 'bulk-office-warehouse-amc',
    number: '11',
    name: 'Bulk Office & Warehouse Chair AMC',
    shortDescription:
      'Scheduled annual maintenance and batch repairs for corporate offices, factories, call centers, and warehouses.',
    icon: 'building-2',
  },
];

export const LOCALIZED_SERVICE_TEMPLATES: readonly string[] = [
  'Office chair repair in [Area]',
  'Upholstery and cushion repair [Area]',
  'Chair backrest and tilt repair [Area]',
  'Chair handle replacement [Area]',
  'Executive chair repair [Area]',
  'Office chair wheel and caster replacement [Area]',
  'Revolving chair repair [Area]',
  'Office chair gas lift replacement [Area]',
  'Boss chair repair [Area]',
  'Chair base replacement [Area]',
  'Full chair servicing and maintenance [Area]',
];

export const TRUST_HIGHLIGHTS = [
  {
    title: '24/7 Availability',
    detail: 'Day & night emergency dispatch, Monday to Sunday',
  },
  {
    title: 'On-Site Repair',
    detail: 'Serviced at your office, warehouse, or home',
  },
  {
    title: 'Genuine Hydraulic & Base Parts',
    detail: 'Nylon, chrome & heavy-duty metal fitted on the spot',
  },
  {
    title: 'Bulk Corporate AMC',
    detail: 'Dedicated maintenance for offices & warehouses',
  },
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'location',
    question: 'Where is Shambhu Office Chair repair service located in Ulhasnagar?',
    answer:
      'Shambhu Office Chair repair service – Ulhasnagar is located at O.T. Section 2, Ramabai Ambedkar Nagar, near Vitthal Mandir, Mharal, Ulhasnagar, Maharashtra 421002. You can visit our workshop for drop-off repairs or call 072492 66653 for 24/7 doorstep technician dispatch across Ulhasnagar and nearby cities.',
  },
  {
    id: 'hours-areas',
    question:
      'Do you provide 24-hour doorstep office chair repair in Kalyan, Dombivli, and Thane?',
    answer:
      'Yes. We operate 24 hours a day, Monday to Sunday, offering same-day and emergency doorstep office chair repair in Kalyan, Kalyan West, Dombivli, and Thane. Our technicians arrive at your office, warehouse, or home with tools and spare parts to finish most repairs on the spot.',
  },
  {
    id: 'spare-parts',
    question:
      'Which office chair spare parts do you replace on-site in Ambarnath, Badlapur, and Vadape?',
    answer:
      'Across Ambarnath, Badlapur, and Vadape, we replace gas lift hydraulic cylinders, nylon, chrome and heavy-duty metal five-star bases, dual-wheel casters, backrest and tilt mechanisms, handles, armrests, mesh panels, and cushions directly at your premises for revolving, executive, and boss chairs.',
  },
  {
    id: 'pricing',
    question: 'How much does office chair gas lift or wheel replacement cost?',
    answer:
      '[Price depends on chair model — WhatsApp a photo to 072492 66653 for an instant quote]. Rates vary based on whether you need a standard nylon or heavy-duty chrome base, gas lift class, caster size, and chair quantity. Send a quick photo on WhatsApp for exact pricing before dispatch.',
  },
];

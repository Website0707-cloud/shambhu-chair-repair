import {
  BUSINESS,
  LOCALIZED_SERVICE_TEMPLATES,
  SERVICE_AREAS,
  type ServiceArea,
} from '../data/business';

export interface QuoteFormValues {
  name: string;
  phone: string;
  area: ServiceArea | '';
  service: string;
  chairCount: string;
}

export interface QuoteFormErrors {
  name?: string;
  phone?: string;
  area?: string;
  service?: string;
  chairCount?: string;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildServiceWhatsAppUrl(serviceName: string): string {
  return buildWhatsAppUrl(
    `Hi Shambhu Office Chair Repair, I would like to book ${serviceName}. Please share availability and quote.`
  );
}

export function buildAreaWhatsAppUrl(area: ServiceArea): string {
  return buildWhatsAppUrl(
    `Hi Shambhu Office Chair Repair, I need a doorstep chair repair technician in ${area}. Please share availability.`
  );
}

export function buildQuoteWhatsAppUrl(values: QuoteFormValues): string {
  const cleanName = values.name.trim();
  const cleanPhone = values.phone.trim();
  const cleanChairs = values.chairCount.trim();
  const lines = [
    'Hi Shambhu Office Chair Repair, I need doorstep chair repair service.',
    `Name: ${cleanName}`,
    `Phone: ${cleanPhone}`,
    `Area: ${values.area}`,
    `Service Needed: ${values.service}`,
    `Number of Chairs: ${cleanChairs}`,
  ];
  return buildWhatsAppUrl(lines.join('\n'));
}

export function normalizeIndianPhoneDigits(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function validateQuoteForm(values: QuoteFormValues): QuoteFormErrors {
  const errors: QuoteFormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  const normalizedPhone = normalizeIndianPhoneDigits(values.phone);
  if (normalizedPhone.length !== 10 || !/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.phone = 'Enter a valid 10-digit mobile number.';
  }

  if (!values.area || !SERVICE_AREAS.includes(values.area as ServiceArea)) {
    errors.area = 'Please select your service area.';
  }

  if (!values.service.trim()) {
    errors.service = 'Please select the service needed.';
  }

  const parsedChairs = Number(values.chairCount);
  if (
    !values.chairCount.trim() ||
    !Number.isInteger(parsedChairs) ||
    parsedChairs < 1 ||
    parsedChairs > 500
  ) {
    errors.chairCount = 'Enter a chair count between 1 and 500.';
  }

  return errors;
}

export function getLocalizedServicesForArea(area: ServiceArea): string[] {
  return LOCALIZED_SERVICE_TEMPLATES.map((template) =>
    template.replace('[Area]', area)
  );
}

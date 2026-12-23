import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAreaWhatsAppUrl,
  buildQuoteWhatsAppUrl,
  buildServiceWhatsAppUrl,
  getLocalizedServicesForArea,
  normalizeIndianPhoneDigits,
  validateQuoteForm,
} from './whatsapp';
import { BUSINESS, CORE_SERVICES, SERVICE_AREAS } from '../data/business';

test('normalizeIndianPhoneDigits handles +91, leading 0, and spaces', () => {
  assert.equal(normalizeIndianPhoneDigits('+91 72492 66653'), '7249266653');
  assert.equal(normalizeIndianPhoneDigits('072492 66653'), '7249266653');
  assert.equal(normalizeIndianPhoneDigits('7249266653'), '7249266653');
  assert.equal(normalizeIndianPhoneDigits('12345'), '12345');
});

test('validateQuoteForm rejects empty and invalid inputs', () => {
  const errors = validateQuoteForm({
    name: '',
    phone: '12345',
    area: '',
    service: '',
    chairCount: '0',
  });
  assert.ok(errors.name);
  assert.ok(errors.phone);
  assert.ok(errors.area);
  assert.ok(errors.service);
  assert.ok(errors.chairCount);
});

test('validateQuoteForm accepts valid quote submission', () => {
  const errors = validateQuoteForm({
    name: 'Rajesh',
    phone: '+91 98765 43210',
    area: 'Kalyan West',
    service: CORE_SERVICES[1].name,
    chairCount: '5',
  });
  assert.deepEqual(errors, {});
});

test('buildQuoteWhatsAppUrl embeds all entered form fields', () => {
  const url = buildQuoteWhatsAppUrl({
    name: 'Amit Patel',
    phone: '9876543210',
    area: 'Dombivli',
    service: 'Revolving Chair Repair',
    chairCount: '12',
  });
  assert.ok(url.startsWith(`https://wa.me/${BUSINESS.whatsappNumber}?text=`));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.match(decoded, /Name: Amit Patel/);
  assert.match(decoded, /Phone: 9876543210/);
  assert.match(decoded, /Area: Dombivli/);
  assert.match(decoded, /Service Needed: Revolving Chair Repair/);
  assert.match(decoded, /Number of Chairs: 12/);
});

test('buildServiceWhatsAppUrl and buildAreaWhatsAppUrl prefill correctly', () => {
  const serviceUrl = buildServiceWhatsAppUrl('Chair Base Replacement');
  assert.ok(
    decodeURIComponent(serviceUrl).includes('Chair Base Replacement')
  );
  const areaUrl = buildAreaWhatsAppUrl('Thane');
  assert.ok(decodeURIComponent(areaUrl).includes('Thane'));
});

test('all 8 service areas generate exactly 11 exact localized phrases', () => {
  assert.equal(SERVICE_AREAS.length, 8);
  assert.equal(CORE_SERVICES.length, 11);

  for (const area of SERVICE_AREAS) {
    const phrases = getLocalizedServicesForArea(area);
    assert.equal(phrases.length, 11);
    assert.equal(phrases[0], `Office chair repair in ${area}`);
    assert.equal(phrases[1], `Upholstery and cushion repair ${area}`);
    assert.equal(phrases[2], `Chair backrest and tilt repair ${area}`);
    assert.equal(phrases[3], `Chair handle replacement ${area}`);
    assert.equal(phrases[4], `Executive chair repair ${area}`);
    assert.equal(phrases[5], `Office chair wheel and caster replacement ${area}`);
    assert.equal(phrases[6], `Revolving chair repair ${area}`);
    assert.equal(phrases[7], `Office chair gas lift replacement ${area}`);
    assert.equal(phrases[8], `Boss chair repair ${area}`);
    assert.equal(phrases[9], `Chair base replacement ${area}`);
    assert.equal(phrases[10], `Full chair servicing and maintenance ${area}`);
  }
});

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import {
  AMC_CHECKLIST_ITEMS,
  AMC_PACKAGES,
  DISCOUNT_PLACEHOLDER,
  OWNER_PLACEHOLDER,
  type AmcPackageConfig,
  type BulkDiscountSlab,
} from '../data/amcConfig';
import {
  buildAmcEnquiryWhatsAppUrl,
  buildChecklistDownloadText,
  buildEmergencyWhatsAppUrl,
  calculateAmcEstimate,
  findBulkDiscountSlab,
  formatCurrencyOrPlaceholder,
  validateCorporateEnquiry,
  validateEmergencyRequest,
} from './amc';
import {
  CORPORATE_AMC_CANONICAL,
  generateCorporateAmcHtmlFromTemplate,
} from './seoPages';

describe('Corporate AMC Logic', () => {
  it('never fabricates prices or discounts when owner config is null', () => {
    assert.equal(formatCurrencyOrPlaceholder(null), OWNER_PLACEHOLDER);

    const unconfigured = calculateAmcEstimate({
      pkg: AMC_PACKAGES[1],
      billingCycle: 'annual',
      chairCount: 50,
    });
    assert.equal(unconfigured.status, 'rate-unconfigured');
    assert.equal(unconfigured.estimatedTotal, null);
    assert.equal(unconfigured.slab?.label, '25–50 Chairs');
    assert.ok(unconfigured.statusMessage.includes(OWNER_PLACEHOLDER));
  });

  it('matches all bulk slabs and returns custom quote for 250+ chairs', () => {
    assert.equal(findBulkDiscountSlab(10), null);
    assert.equal(findBulkDiscountSlab(25)?.label, '25–50 Chairs');
    assert.equal(findBulkDiscountSlab(50)?.label, '25–50 Chairs');
    assert.equal(findBulkDiscountSlab(75)?.label, '51–100 Chairs');
    assert.equal(findBulkDiscountSlab(200)?.label, '101–250 Chairs');
    assert.equal(findBulkDiscountSlab(260)?.customQuoteOnly, true);

    const custom = calculateAmcEstimate({
      pkg: AMC_PACKAGES[3],
      billingCycle: 'annual',
      chairCount: 300,
    });
    assert.equal(custom.status, 'custom-quote');
    assert.equal(custom.estimatedTotal, null);
  });

  it('calculates exact totals once owner configures rates and slab discounts', () => {
    const samplePkg: AmcPackageConfig = {
      ...AMC_PACKAGES[1],
      perChairRate: { monthly: 100, quarterly: 250, annual: 900 },
    };
    const sampleSlabs: BulkDiscountSlab[] = [
      { id: 's1', label: '25–50 Chairs', minChairs: 25, maxChairs: 50, discountPercent: 10 },
    ];
    const calc = calculateAmcEstimate({
      pkg: samplePkg,
      billingCycle: 'annual',
      chairCount: 40,
      slabs: sampleSlabs,
    });
    assert.equal(calc.status, 'calculated');
    assert.equal(calc.grossTotal, 36000);
    assert.equal(calc.discountAmount, 3600);
    assert.equal(calc.estimatedTotal, 32400);

    const pendingDiscount = calculateAmcEstimate({
      pkg: samplePkg,
      billingCycle: 'monthly',
      chairCount: 40,
    });
    assert.equal(pendingDiscount.status, 'discount-unconfigured');
    assert.ok(pendingDiscount.statusMessage.includes(DISCOUNT_PLACEHOLDER));
  });

  it('validates corporate enquiry and emergency request forms cleanly', () => {
    const invalid = validateCorporateEnquiry({
      companyName: '',
      contactPerson: '',
      phone: '123',
      email: 'not-an-email',
      location: '',
      chairCount: '0',
      packageName: '',
      message: '',
    });
    assert.ok(invalid.companyName);
    assert.ok(invalid.contactPerson);
    assert.ok(invalid.phone);
    assert.ok(invalid.email);
    assert.ok(invalid.location);
    assert.ok(invalid.chairCount);
    assert.ok(invalid.packageName);

    const valid = validateCorporateEnquiry({
      companyName: 'Test Industries',
      contactPerson: 'Manager',
      phone: '9876543210',
      email: 'ops@test.com',
      location: 'Thane MIDC',
      chairCount: '60',
      packageName: 'Standard AMC Package',
      message: 'Quarterly visit',
    });
    assert.deepEqual(valid, {});

    const emgErr = validateEmergencyRequest({
      contactName: '',
      phone: '12',
      location: '',
      chairCount: '',
      issueSummary: '',
    });
    assert.ok(emgErr.contactName && emgErr.phone && emgErr.location && emgErr.chairCount);
  });

  it('builds prefilled WhatsApp links and 10-point downloadable checklist text', () => {
    const amcUrl = buildAmcEnquiryWhatsAppUrl(
      {
        companyName: 'ABC Logistics',
        contactPerson: 'Ops Lead',
        phone: '+91 98765 43210',
        email: '',
        location: 'Vadape Industrial Area',
        chairCount: '80',
        packageName: 'Standard AMC Package',
        message: 'Check gas lifts',
      },
      'annual'
    );
    assert.ok(amcUrl.startsWith('https://wa.me/917249266653?text='));
    assert.ok(decodeURIComponent(amcUrl).includes('ABC Logistics'));
    assert.ok(decodeURIComponent(amcUrl).includes('Vadape Industrial Area'));

    const emgUrl = buildEmergencyWhatsAppUrl({
      contactName: 'Site Head',
      phone: '9876543210',
      location: 'Khemani Industrial Area',
      chairCount: '10',
      issueSummary: 'Broken wheels',
    });
    assert.ok(decodeURIComponent(emgUrl).includes('Khemani Industrial Area'));

    const checklistText = buildChecklistDownloadText();
    assert.equal(AMC_CHECKLIST_ITEMS.length, 10);
    for (const item of AMC_CHECKLIST_ITEMS) {
      assert.ok(checklistText.includes(item.title), `Checklist missing ${item.title}`);
    }
  });

  it('generates dedicated SEO metadata and structured data for /corporate-amc', () => {
    const rawIndex = fs.readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf-8');
    const html = generateCorporateAmcHtmlFromTemplate(rawIndex);

    assert.ok(html.includes(`<link rel="canonical" href="${CORPORATE_AMC_CANONICAL}" />`));
    assert.ok(html.includes('Corporate Office Chair Repair &amp; AMC Services'));
    assert.ok(html.includes('"@type": "Service"'));
    assert.ok(html.includes('"@type": "LocalBusiness"'));
    assert.ok(html.includes('"@type": "BreadcrumbList"'));
    assert.ok(!html.includes('072492'));
  });
});

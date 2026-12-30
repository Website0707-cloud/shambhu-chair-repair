import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';
import { LOCATION_PAGES, SITE_ORIGIN, getLocationCanonicalUrl } from '../data/locations';
import {
  generate404PageHtml,
  generateLocationPageHtml,
  generateSitemapXml,
} from './seoPages';

function extractJsonLdGraph(html: string): Array<Record<string, unknown>> {
  const match = html.match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/,
  );
  assert.ok(match, 'Expected JSON-LD script tag');
  const parsed = JSON.parse(match[1]) as {
    '@graph'?: Array<Record<string, unknown>>;
    '@type'?: string;
  };
  if (Array.isArray(parsed['@graph'])) {
    return parsed['@graph'];
  }
  return [parsed as Record<string, unknown>];
}

describe('SEO Location Pages', () => {
  it('defines exactly 15 unique location pages with valid nearby links', () => {
    assert.equal(LOCATION_PAGES.length, 15);

    const slugs = new Set<string>();
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    const h1s = new Set<string>();

    for (const loc of LOCATION_PAGES) {
      assert.ok(!slugs.has(loc.slug), `Duplicate slug: ${loc.slug}`);
      assert.ok(!titles.has(loc.seoTitle), `Duplicate title: ${loc.seoTitle}`);
      assert.ok(
        !descriptions.has(loc.metaDescription),
        `Duplicate description: ${loc.metaDescription}`,
      );
      assert.ok(!h1s.has(loc.h1), `Duplicate H1: ${loc.h1}`);

      slugs.add(loc.slug);
      titles.add(loc.seoTitle);
      descriptions.add(loc.metaDescription);
      h1s.add(loc.h1);

      assert.ok(
        loc.seoTitle.length <= 70,
        `SEO title too long (${loc.seoTitle.length}) for ${loc.slug}`,
      );
      assert.ok(
        loc.metaDescription.length <= 165,
        `Meta description too long (${loc.metaDescription.length}) for ${loc.slug}`,
      );
    }

    for (const loc of LOCATION_PAGES) {
      assert.ok(
        loc.nearbySlugs.length >= 2,
        `Expected >= 2 nearby links for ${loc.slug}`,
      );
      for (const nearby of loc.nearbySlugs) {
        assert.ok(
          slugs.has(nearby),
          `Invalid nearbySlug "${nearby}" in ${loc.slug}`,
        );
        assert.notEqual(nearby, loc.slug, `${loc.slug} should not link to itself`);
      }
    }
  });

  it('generates valid HTML, canonical, OG/Twitter images, schema, and contact links for all 15 pages', () => {
    for (const loc of LOCATION_PAGES) {
      const html = generateLocationPageHtml(loc);
      const canonical = getLocationCanonicalUrl(loc.slug);

      assert.ok(
        html.includes(`<link rel="canonical" href="${canonical}" />`),
        `Missing canonical tag for ${loc.slug}`,
      );
      assert.ok(
        html.includes(`<meta property="og:image" content="${SITE_ORIGIN}/og-share.jpg" />`),
        `Missing og:image for ${loc.slug}`,
      );
      assert.ok(
        html.includes(`<meta name="twitter:image" content="${SITE_ORIGIN}/og-share.jpg" />`),
        `Missing twitter:image for ${loc.slug}`,
      );

      const h1Count = (html.match(/<h1[\s>]/g) || []).length;
      assert.equal(h1Count, 1, `Expected exactly 1 <h1> in ${loc.slug}`);

      assert.ok(html.includes('href="tel:+917249266653"'), `Missing tel link in ${loc.slug}`);
      assert.ok(
        html.includes('https://wa.me/917249266653'),
        `Missing WhatsApp link in ${loc.slug}`,
      );
      assert.ok(html.includes('72492 66653'), `Missing display phone in ${loc.slug}`);
      assert.ok(!html.includes('072492'), `Found legacy 072492 phone format in ${loc.slug}`);

      const graph = extractJsonLdGraph(html);
      const types = new Set(graph.map((node) => node['@type']));
      assert.ok(types.has('LocalBusiness'), `Missing LocalBusiness schema in ${loc.slug}`);
      assert.ok(types.has('Service'), `Missing Service schema in ${loc.slug}`);
      assert.ok(types.has('BreadcrumbList'), `Missing BreadcrumbList schema in ${loc.slug}`);
      assert.ok(types.has('FAQPage'), `Missing FAQPage schema in ${loc.slug}`);
    }
  });
});

describe('404 Page & Sitemap', () => {
  it('generates a noindex 404 page with home, call, WhatsApp, and all 15 location links', () => {
    const html = generate404PageHtml();
    assert.ok(html.includes('content="noindex, follow"'));
    assert.ok(html.includes('href="/"'));
    assert.ok(html.includes('href="tel:+917249266653"'));
    assert.ok(html.includes('https://wa.me/917249266653'));
    assert.ok(!html.includes('072492'));

    for (const loc of LOCATION_PAGES) {
      assert.ok(
        html.includes(`href="/${loc.slug}/"`),
        `404 page missing link to ${loc.slug}`,
      );
    }
  });

  it('keeps public/sitemap.xml in sync with generateSitemapXml() and lists 17 canonical URLs', () => {
    const expected = generateSitemapXml('2026-12-29');
    const sitemapPath = path.resolve(process.cwd(), 'public/sitemap.xml');
    const actual = fs.readFileSync(sitemapPath, 'utf-8');

    const locs = actual.match(/<loc>[^<]+<\/loc>/g) || [];
    assert.equal(locs.length, 17, `Expected 17 URLs in sitemap.xml, got ${locs.length}`);
    assert.ok(actual.includes(`${SITE_ORIGIN}/corporate-amc`), 'Expected /corporate-amc in sitemap.xml');
    assert.equal(actual.trim(), expected.trim(), 'public/sitemap.xml differs from generateSitemapXml()');
  });

  it('uses valid Cloudflare Pages syntax in public/_redirects for all 15 location pages', () => {
    const redirectsPath = path.resolve(process.cwd(), 'public/_redirects');
    const content = fs.readFileSync(redirectsPath, 'utf-8');
    const allowedCodes = new Set(['301', '302', '303', '307', '308']);
    const seenSources = new Set<string>();

    const activeLines = content
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.length > 0 && !line.startsWith('#'));

    assert.equal(activeLines.length, 15, `Expected 15 redirect rules, got ${activeLines.length}`);

    for (const line of activeLines) {
      const parts = line.split(/\s+/);
      assert.equal(parts.length, 3, `Malformed redirect line: "${line}"`);
      const [src, dest, code] = parts;

      assert.ok(src.startsWith('/') && !src.includes('://'), `Source must be relative path: "${src}"`);
      assert.ok(dest.startsWith('/') && !dest.includes('://'), `Destination must be relative path: "${dest}"`);
      assert.ok(allowedCodes.has(code), `Invalid Cloudflare Pages status code "${code}" in line: "${line}"`);
      seenSources.add(src);
    }

    for (const loc of LOCATION_PAGES) {
      assert.ok(
        seenSources.has(`/${loc.slug}`),
        `Missing trailing-slash redirect for /${loc.slug}`,
      );
    }
  });
});

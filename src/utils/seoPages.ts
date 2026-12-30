import { BUSINESS, CORE_SERVICES } from '../data/business';
import {
  LOCATION_PAGES,
  SITE_ORIGIN,
  getLocationBySlug,
  getLocationCanonicalUrl,
  getLocationPath,
  type LocationPageData,
} from '../data/locations';

const OG_IMAGE_URL = `${SITE_ORIGIN}/og-share.jpg`;
const LOGO_ABS_URL = `${SITE_ORIGIN}${BUSINESS.logoUrl}`;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeJsonForScript(obj: unknown): string {
  return JSON.stringify(obj, null, 2).replace(/<\//g, '<\\/');
}

function whatsappSvg(cls = 'icon'): string {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.188 8.188 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24M8.53 7.33c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.69 2.58 4.1 3.62 2.02.87 2.43.7 2.87.66.44-.04 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.93-1.19-.71-.63-1.19-1.42-1.33-1.66-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.46-.4-.4-.55-.41Z"/></svg>`;
}

function phoneSvg(cls = 'icon'): string {
  return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`;
}

const SHARED_STYLES = `
:root{--navy:#0F172A;--navy-mid:#1E293B;--orange:#EA580C;--orange-h:#C2410C;--green:#16A34A;--green-h:#15803D;--surface:#F8FAFC;--border:#E2E8F0;--ink:#0F172A;--muted:#475569;--radius:8px}
*{box-sizing:border-box}
html{scroll-behavior:smooth;font-family:"DM Sans",system-ui,-apple-system,sans-serif;color:var(--ink);background:#fff}
body{margin:0;line-height:1.6}
h1,h2,h3,h4{font-family:"Plus Jakarta Sans",system-ui,sans-serif;margin:0;line-height:1.2}
a{color:inherit}
img{max-width:100%;display:block}
.wrap{max-width:1200px;margin:0 auto;padding:0 16px}
@media(min-width:640px){.wrap{padding:0 24px}}
header.top{position:sticky;top:0;z-index:40;background:rgba(255,255,255,.96);backdrop-filter:blur(6px);border-bottom:1px solid var(--border)}
.top-inner{display:flex;align-items:center;justify-content:space-between;gap:12px;height:56px}
@media(min-width:768px){.top-inner{height:64px}}
.brand{display:inline-flex;align-items:center;gap:10px;text-decoration:none;font-family:"Plus Jakarta Sans",system-ui,sans-serif;font-weight:700;font-size:15px;white-space:nowrap;flex-shrink:0}
.brand img{width:34px;height:34px;border-radius:50%;object-fit:cover;border:1px solid var(--border)}
@media(min-width:768px){.brand{font-size:17px}.brand img{width:40px;height:40px}}
.nav{display:none;align-items:center;gap:24px;font-size:14px;font-weight:500;color:var(--muted)}
.nav a{text-decoration:none;white-space:nowrap}
.nav a:hover{color:var(--navy)}
@media(min-width:1024px){.nav{display:flex}}
.hdr-ctas{display:flex;align-items:center;gap:8px;flex-shrink:0}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:9px 14px;border-radius:6px;text-decoration:none;font-weight:600;font-size:13px;white-space:nowrap;transition:background .15s ease}
.btn-lg{padding:12px 20px;font-size:15px}
.btn-orange{background:var(--orange);color:#fff}
.btn-orange:hover{background:var(--orange-h)}
.btn-green{background:var(--green);color:#fff}
.btn-green:hover{background:var(--green-h)}
.btn-navy{background:var(--navy);color:#fff}
.btn-navy:hover{background:var(--navy-mid)}
.btn-outline{background:#fff;color:var(--navy);border:1px solid #CBD5E1}
.btn-outline:hover{border-color:var(--navy)}
.icon{width:15px;height:15px;flex-shrink:0}
.desktop-lbl{display:none}
@media(min-width:640px){.desktop-lbl{display:inline}.mobile-lbl{display:none}}
.crumbs{background:var(--surface);border-bottom:1px solid var(--border);font-size:13px;color:var(--muted)}
.crumbs .wrap{padding-top:10px;padding-bottom:10px;display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.crumbs a{color:var(--navy);text-decoration:none;font-weight:500}
.crumbs a:hover{text-decoration:underline}
.hero{background:var(--navy);color:#fff;padding:40px 0 48px}
@media(min-width:960px){.hero{padding:56px 0 64px}}
.hero-grid{display:grid;grid-template-columns:1fr;gap:32px;align-items:center}
@media(min-width:960px){.hero-grid{grid-template-columns:7fr 5fr;gap:40px}}
.eyebrow{font-size:13px;font-weight:600;color:#6EE7B7;margin:0 0 12px}
.hero h1{font-size:clamp(1.9rem,3.4vw,2.9rem);font-weight:700;letter-spacing:-.02em;text-wrap:balance}
.hero p.lead{margin:16px 0 0;font-size:16px;color:#E2E8F0;max-width:600px}
.hero-actions{margin-top:24px;display:flex;flex-wrap:wrap;gap:12px}
.hero-photo{border-radius:var(--radius);overflow:hidden;border:1px solid rgba(255,255,255,.15);aspect-ratio:4/3;background:var(--navy-mid)}
.hero-photo img{width:100%;height:100%;object-fit:cover}
.section{padding:48px 0}
@media(min-width:768px){.section{padding:64px 0}}
.section-alt{background:var(--surface);border-top:1px solid var(--border);border-bottom:1px solid var(--border)}
.kicker{font-size:12px;font-weight:600;color:var(--orange);margin:0 0 8px}
.section h2{font-size:clamp(1.5rem,2.5vw,2.1rem);letter-spacing:-.02em;color:var(--navy)}
.prose{color:#334155;font-size:15px;max-width:72ch;margin:12px 0 0}
.grid-2{display:grid;grid-template-columns:1fr;gap:20px;margin-top:28px}
@media(min-width:768px){.grid-2{grid-template-columns:repeat(2,1fr)}}
.grid-3{display:grid;grid-template-columns:1fr;gap:16px;margin-top:24px}
@media(min-width:640px){.grid-3{grid-template-columns:repeat(2,1fr)}}
@media(min-width:1024px){.grid-3{grid-template-columns:repeat(3,1fr)}}
.card{background:#fff;border:1px solid var(--border);border-radius:var(--radius);padding:20px}
.card h3{font-size:16px;color:var(--navy);margin-bottom:8px}
.card p{margin:0;font-size:14px;color:var(--muted)}
.zone-list{list-style:none;padding:0;margin:18px 0 0;display:flex;flex-wrap:wrap;gap:8px 18px;font-size:14px;color:var(--navy);font-weight:500}
.zone-list li::before{content:"· ";color:var(--orange);font-weight:700}
.srv-list{list-style:none;padding:0;margin:24px 0 0;display:grid;grid-template-columns:1fr;gap:12px}
@media(min-width:768px){.srv-list{grid-template-columns:repeat(2,1fr)}}
.srv-item{background:#fff;border:1px solid var(--border);border-radius:var(--radius);padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:12px}
.srv-item h3{font-size:15px;color:var(--navy)}
.srv-item p{margin:6px 0 0;font-size:13.5px;color:var(--muted)}
.srv-link{font-size:13px;font-weight:600;color:var(--green);text-decoration:none;display:inline-flex;align-items:center;gap:6px}
.srv-link:hover{text-decoration:underline}
.faq{margin-top:24px;border:1px solid var(--border);border-radius:var(--radius);background:#fff;overflow:hidden}
.faq details{border-bottom:1px solid var(--border)}
.faq details:last-child{border-bottom:0}
.faq summary{padding:16px 20px;font-family:"Plus Jakarta Sans",system-ui,sans-serif;font-weight:600;font-size:16px;cursor:pointer;list-style:none;color:var(--navy)}
.faq summary::-webkit-details-marker{display:none}
.faq details[open] summary{background:var(--surface)}
.faq p{margin:0;padding:0 20px 18px;font-size:14.5px;color:var(--muted)}
.pill-links{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}
.pill-links a{padding:9px 14px;border:1px solid #CBD5E1;border-radius:6px;text-decoration:none;font-size:13.5px;font-weight:600;color:var(--navy);background:#fff}
.pill-links a:hover{border-color:var(--navy);background:var(--surface)}
.nap-box{background:var(--surface);border:1px solid var(--border);border-radius:var(--radius);padding:24px;margin-top:24px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:20px}
.nap-box address{font-style:normal;color:var(--muted);font-size:14px;margin-top:6px}
.cta-band{background:var(--navy);color:#fff;padding:44px 0;text-align:center}
.cta-band h2{color:#fff}
.cta-band p{color:#CBD5E1;max-width:560px;margin:10px auto 22px;font-size:15px}
.cta-band .hero-actions{justify-content:center;margin-top:0}
footer.site{background:#0B1220;color:#CBD5E1;padding:44px 0 88px;font-size:13.5px}
@media(min-width:768px){footer.site{padding:48px 0 36px}}
.ftr-grid{display:grid;grid-template-columns:1fr;gap:32px;padding-bottom:32px;border-bottom:1px solid #1E293B}
@media(min-width:768px){.ftr-grid{grid-template-columns:1.2fr 1.8fr}}
.ftr-areas{display:grid;grid-template-columns:repeat(2,1fr);gap:8px 18px;list-style:none;padding:0;margin:12px 0 0}
@media(min-width:640px){.ftr-areas{grid-template-columns:repeat(3,1fr)}}
.ftr-areas a{color:#CBD5E1;text-decoration:none}
.ftr-areas a:hover{color:#fff;text-decoration:underline}
.ftr-bottom{padding-top:20px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;font-size:12px;color:#94A3B8}
.mob-bar{position:fixed;bottom:0;left:0;right:0;z-index:40;background:#fff;border-top:1px solid var(--border);padding:8px 12px;display:grid;grid-template-columns:1fr 1fr;gap:10px;box-shadow:0 -4px 16px rgba(15,23,42,.08)}
@media(min-width:768px){.mob-bar{display:none}}
`;

function renderHeader(waUrl: string): string {
  return `<header class="top">
  <div class="wrap top-inner">
    <a class="brand" href="/" aria-label="${escapeHtml(BUSINESS.name)}">
      <img src="${BUSINESS.logoUrl}" alt="Shambhu Office Chair repair service logo" width="40" height="40" />
      <span><span class="mobile-lbl">Shambhu</span><span class="desktop-lbl">${escapeHtml(BUSINESS.shortName)}</span></span>
    </a>
    <nav class="nav" aria-label="Primary navigation">
      <a href="/">Home</a>
      <a href="#services">Services</a>
      <a href="#faq">FAQ</a>
      <a href="#areas">Service Areas</a>
    </nav>
    <div class="hdr-ctas">
      <a class="btn btn-orange" href="${BUSINESS.phoneHref}" aria-label="Call Now (24/7)">${phoneSvg()}<span class="desktop-lbl">Call Now (24/7)</span><span class="mobile-lbl">Call</span></a>
      <a class="btn btn-green" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Book on WhatsApp">${whatsappSvg()}<span class="desktop-lbl">Book on WhatsApp</span><span class="mobile-lbl">WhatsApp</span></a>
    </div>
  </div>
</header>`;
}

function renderFooter(): string {
  const areaLinks = LOCATION_PAGES.map(
    (loc) =>
      `<li><a href="${getLocationPath(loc.slug)}">Office Chair Repair in ${escapeHtml(loc.name)}</a></li>`
  ).join('\n          ');

  return `<footer class="site">
  <div class="wrap">
    <div class="ftr-grid">
      <div>
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
          <img src="${BUSINESS.logoUrl}" alt="Shambhu Office Chair repair service logo" width="52" height="52" style="width:52px;height:52px;border-radius:50%;object-fit:cover;border:1px solid rgba(255,255,255,.2)" />
          <h2 style="font-size:18px;color:#fff">${escapeHtml(BUSINESS.name)}</h2>
        </div>
        <p style="margin:0 0 8px;color:#6EE7B7;font-size:12.5px;font-weight:600">Open 24 Hours · Monday to Sunday</p>
        <address style="font-style:normal;margin:0 0 14px;color:#CBD5E1">${escapeHtml(BUSINESS.address)}</address>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          <a class="btn btn-orange" href="${BUSINESS.phoneHref}">${phoneSvg()}<span>${BUSINESS.phoneDisplay}</span></a>
          <a class="btn btn-green" href="${escapeHtml(BUSINESS.defaultWhatsappUrl)}" target="_blank" rel="noopener noreferrer">${whatsappSvg()}<span>WhatsApp</span></a>
        </div>
      </div>
      <div>
        <h3 style="font-size:14px;color:#fff;margin:0">Doorstep Service Areas (15 Locations)</h3>
        <ul class="ftr-areas">
          ${areaLinks}
        </ul>
      </div>
    </div>
    <div class="ftr-bottom">
      <p style="margin:0">&copy; ${new Date().getFullYear()} ${escapeHtml(BUSINESS.name)}. All rights reserved.</p>
      <p style="margin:0">24/7 Helpline: ${BUSINESS.phoneDisplay} · Mharal, Ulhasnagar 421002</p>
    </div>
  </div>
</footer>`;
}

function renderMobileBar(waUrl: string): string {
  return `<div class="mob-bar" aria-label="Quick contact actions">
  <a class="btn btn-orange" href="${BUSINESS.phoneHref}">${phoneSvg()}<span>Call Now (24/7)</span></a>
  <a class="btn btn-green" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer">${whatsappSvg()}<span>Book on WhatsApp</span></a>
</div>`;
}

export function generateLocationPageHtml(loc: LocationPageData): string {
  const canonicalUrl = getLocationCanonicalUrl(loc.slug);
  const waUrl = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
    `Hi Shambhu Office Chair Repair, I need doorstep office chair repair service in ${loc.name}.`
  )}`;

  const nearbyLinks = loc.nearbySlugs
    .map((slug) => getLocationBySlug(slug))
    .filter((item): item is LocationPageData => Boolean(item));

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': `${SITE_ORIGIN}/#business`,
        url: `${SITE_ORIGIN}/`,
        name: BUSINESS.name,
        logo: LOGO_ABS_URL,
        image: OG_IMAGE_URL,
        telephone: BUSINESS.phoneE164,
        address: {
          '@type': 'PostalAddress',
          streetAddress:
            'O.T. Section 2, Ramabai Ambedkar Nagar, near Vitthal Mandir, Mharal',
          addressLocality: 'Ulhasnagar',
          addressRegion: 'Maharashtra',
          postalCode: '421002',
          addressCountry: 'IN',
        },
        areaServed: LOCATION_PAGES.map((area) => ({
          '@type': area.schemaType,
          name: area.name,
        })),
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ],
            opens: '00:00',
            closes: '23:59',
          },
        ],
        sameAs: [`https://wa.me/${BUSINESS.whatsappNumber}`],
      },
      {
        '@type': 'Service',
        '@id': `${canonicalUrl}#service`,
        name: `Office Chair Repair in ${loc.name}`,
        serviceType: 'Office Chair Repair Service',
        description: loc.metaDescription,
        url: canonicalUrl,
        provider: {
          '@id': `${SITE_ORIGIN}/#business`,
        },
        areaServed: {
          '@type': loc.schemaType,
          name: loc.name,
        },
        offers: {
          '@type': 'Offer',
          availability: 'https://schema.org/InStock',
          description:
            'Model-based estimate via WhatsApp photo before technician dispatch.',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_ORIGIN}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: `Office Chair Repair in ${loc.name}`,
            item: canonicalUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: loc.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  const zonesHtml = loc.localZones
    .map((z) => `<li>${escapeHtml(z)}</li>`)
    .join('\n          ');

  const jobsHtml = loc.commonJobs
    .map(
      (job) => `<article class="card">
          <h3>${escapeHtml(job.heading)}</h3>
          <p>${escapeHtml(job.detail)}</p>
        </article>`
    )
    .join('\n        ');

  const servicesHtml = CORE_SERVICES.map((srv) => {
    const srvWa = `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(
      `Hi Shambhu Office Chair Repair, I need ${srv.name} in ${loc.name}.`
    )}`;
    return `<li class="srv-item">
          <div>
            <h3>${escapeHtml(srv.name)} in ${escapeHtml(loc.name)}</h3>
            <p>${escapeHtml(srv.shortDescription)}</p>
          </div>
          <a class="srv-link" href="${escapeHtml(srvWa)}" target="_blank" rel="noopener noreferrer">${whatsappSvg('icon')}<span>Book on WhatsApp</span></a>
        </li>`;
  }).join('\n        ');

  const faqsHtml = loc.faqs
    .map(
      (faq, idx) => `<details${idx === 0 ? ' open' : ''}>
          <summary>${escapeHtml(faq.question)}</summary>
          <p>${escapeHtml(faq.answer)}</p>
        </details>`
    )
    .join('\n        ');

  const nearbyHtml = nearbyLinks
    .map(
      (n) =>
        `<a href="${getLocationPath(n.slug)}">Office Chair Repair in ${escapeHtml(n.name)}</a>`
    )
    .join('\n        ');

  const allLocationsHtml = LOCATION_PAGES.filter((l) => l.slug !== loc.slug)
    .map(
      (l) =>
        `<a href="${getLocationPath(l.slug)}">${escapeHtml(l.name)}</a>`
    )
    .join('\n        ');

  return `<!doctype html>
<html lang="en-IN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(loc.seoTitle)}</title>
    <meta name="description" content="${escapeHtml(loc.metaDescription)}" />
    <link rel="canonical" href="${canonicalUrl}" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${escapeHtml(loc.seoTitle)}" />
    <meta property="og:description" content="${escapeHtml(loc.metaDescription)}" />
    <meta property="og:site_name" content="${escapeHtml(BUSINESS.name)}" />
    <meta property="og:image" content="${OG_IMAGE_URL}" />
    <meta property="og:image:width" content="1376" />
    <meta property="og:image:height" content="768" />
    <meta property="og:image:alt" content="${escapeHtml(loc.featuredImageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(loc.seoTitle)}" />
    <meta name="twitter:description" content="${escapeHtml(loc.metaDescription)}" />
    <meta name="twitter:image" content="${OG_IMAGE_URL}" />
    <meta name="theme-color" content="#0F172A" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="alternate icon" type="image/png" href="${BUSINESS.logoUrl}" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700&display=swap" rel="stylesheet" />
    <style>${SHARED_STYLES}</style>
    <script type="application/ld+json">${escapeJsonForScript(schemaGraph)}</script>
  </head>
  <body>
    ${renderHeader(waUrl)}
    <nav class="crumbs" aria-label="Breadcrumb">
      <div class="wrap">
        <a href="/">Home</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Office Chair Repair in ${escapeHtml(loc.name)}</span>
      </div>
    </nav>

    <main>
      <section class="hero">
        <div class="wrap hero-grid">
          <div>
            <p class="eyebrow">${escapeHtml(loc.eyebrow)}</p>
            <h1>${escapeHtml(loc.h1)}</h1>
            <p class="lead">${escapeHtml(loc.lead)}</p>
            <div class="hero-actions">
              <a class="btn btn-lg btn-orange" href="${BUSINESS.phoneHref}">${phoneSvg()}<span>Call ${BUSINESS.phoneDisplay}</span></a>
              <a class="btn btn-lg btn-green" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer">${whatsappSvg()}<span>WhatsApp Book (${escapeHtml(loc.name)})</span></a>
            </div>
          </div>
          <div class="hero-photo">
            <img src="${loc.featuredImage}" alt="${escapeHtml(loc.featuredImageAlt)}" width="800" height="600" loading="eager" referrerpolicy="no-referrer" />
          </div>
        </div>
      </section>

      <section class="section">
        <div class="wrap">
          <p class="kicker">Trusted Local Doorstep Service</p>
          <h2>${escapeHtml(loc.workplaceContextHeading)}</h2>
          <p class="prose">${escapeHtml(loc.introParagraph)}</p>
          <p class="prose">${escapeHtml(loc.workplaceContextBody)}</p>
          <h3 style="margin-top:24px;font-size:16px;color:#0F172A">Key Areas Covered in ${escapeHtml(loc.name)}</h3>
          <ul class="zone-list">
            ${zonesHtml}
          </ul>

          <div class="grid-2">
            ${jobsHtml}
          </div>

          <div class="nap-box">
            <div>
              <strong style="font-family:'Plus Jakarta Sans',sans-serif;font-size:16px;color:#0F172A">${escapeHtml(BUSINESS.name)}</strong>
              <address>${escapeHtml(BUSINESS.address)}</address>
              <p style="margin:6px 0 0;font-size:13.5px;color:#475569">${escapeHtml(loc.dispatchNote)}</p>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:10px">
              <a class="btn btn-outline" href="${escapeHtml(BUSINESS.directionsUrl)}" target="_blank" rel="noopener noreferrer">Get Directions</a>
              <a class="btn btn-orange" href="${BUSINESS.phoneHref}">${phoneSvg()}<span>${BUSINESS.phoneDisplay}</span></a>
            </div>
          </div>
        </div>
      </section>

      <section id="services" class="section section-alt">
        <div class="wrap">
          <p class="kicker">Available On-Site Spare Parts &amp; Repairs</p>
          <h2>All 11 Office Chair Repair Services in ${escapeHtml(loc.name)}</h2>
          <p class="prose">Choose any service below to request doorstep repair for revolving, executive, computer, or boss chairs in ${escapeHtml(loc.name)}. Genuine spare parts are fitted directly at your premises.</p>
          <ul class="srv-list">
            ${servicesHtml}
          </ul>
        </div>
      </section>

      <section id="faq" class="section">
        <div class="wrap">
          <p class="kicker">Quick Answers</p>
          <h2>FAQs: Office Chair Repair in ${escapeHtml(loc.name)}</h2>
          <div class="faq">
            ${faqsHtml}
          </div>
        </div>
      </section>

      <section id="areas" class="section section-alt">
        <div class="wrap">
          <p class="kicker">Nearby Locations</p>
          <h2>Explore Nearby Service Areas</h2>
          <div class="pill-links">
            ${nearbyHtml}
            <a href="/">All Services Homepage</a>
          </div>
          <h3 style="margin-top:28px;font-size:15px;color:#0F172A">Other Service Areas We Cover</h3>
          <div class="pill-links">
            ${allLocationsHtml}
          </div>
        </div>
      </section>

      <section class="cta-band">
        <div class="wrap">
          <h2>Need Chair Repair in ${escapeHtml(loc.name)} Today?</h2>
          <p>Open 24 Hours, Monday to Sunday. Call directly or WhatsApp a photo of your broken chair to ${BUSINESS.phoneDisplay} for fast part matching.</p>
          <div class="hero-actions">
            <a class="btn btn-lg btn-orange" href="${BUSINESS.phoneHref}">${phoneSvg()}<span>Call ${BUSINESS.phoneDisplay}</span></a>
            <a class="btn btn-lg btn-green" href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer">${whatsappSvg()}<span>Book on WhatsApp</span></a>
          </div>
        </div>
      </section>
    </main>

    ${renderFooter()}
    ${renderMobileBar(waUrl)}
  </body>
</html>
`;
}

export function generate404PageHtml(): string {
  const allLinks = LOCATION_PAGES.map(
    (loc) =>
      `<a href="${getLocationPath(loc.slug)}">Office Chair Repair in ${escapeHtml(loc.name)}</a>`
  ).join('\n        ');

  return `<!doctype html>
<html lang="en-IN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Page Not Found (404) | Shambhu Chair Repair</title>
    <meta name="robots" content="noindex, follow" />
    <meta name="description" content="The page you requested could not be found. Browse 24/7 doorstep office chair repair services across Ulhasnagar, Kalyan, Dombivli, Thane &amp; nearby areas." />
    <meta name="theme-color" content="#0F172A" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700&display=swap" rel="stylesheet" />
    <style>${SHARED_STYLES}</style>
  </head>
  <body>
    ${renderHeader(BUSINESS.defaultWhatsappUrl)}
    <main>
      <section class="hero">
        <div class="wrap" style="max-width:780px">
          <p class="eyebrow">HTTP 404 · Page Not Found</p>
          <h1>We Could Not Find That Page</h1>
          <p class="lead">The link may have moved or been mistyped. Return to our homepage, choose your service area below, or call us directly for 24/7 doorstep office chair repair.</p>
          <div class="hero-actions">
            <a class="btn btn-lg btn-navy" href="/" style="border:1px solid rgba(255,255,255,.3)">Go to Homepage</a>
            <a class="btn btn-lg btn-orange" href="${BUSINESS.phoneHref}">${phoneSvg()}<span>Call ${BUSINESS.phoneDisplay}</span></a>
            <a class="btn btn-lg btn-green" href="${escapeHtml(BUSINESS.defaultWhatsappUrl)}" target="_blank" rel="noopener noreferrer">${whatsappSvg()}<span>Book on WhatsApp</span></a>
          </div>
        </div>
      </section>
      <section class="section">
        <div class="wrap">
          <h2>Browse Our 15 Service Area Pages</h2>
          <p class="prose">Select your city or industrial hub to view available hydraulic, gas lift, wheel, base, handle, mechanism, and executive chair repair services.</p>
          <div class="pill-links">
            ${allLinks}
          </div>
        </div>
      </section>
    </main>
    ${renderFooter()}
    ${renderMobileBar(BUSINESS.defaultWhatsappUrl)}
  </body>
</html>
`;
}

export const CORPORATE_AMC_PATH = '/corporate-amc';
export const CORPORATE_AMC_CANONICAL = `${SITE_ORIGIN}${CORPORATE_AMC_PATH}`;

const CORPORATE_AMC_TITLE = 'Corporate Office Chair Repair & AMC Services | Shambhu Chair Repair';
const CORPORATE_AMC_DESC =
  'Corporate office chair repair, preventive maintenance & bulk AMC services for Khemani Industrial Area, Vadape, Thane MIDC & Ulhasnagar. Call 72492 66653.';

/**
 * Injects dedicated /corporate-amc SEO metadata, structured data, and crawlable
 * fallback HTML into the built Vite index.html template while preserving the
 * compiled JS/CSS module tags so React mounts CorporateAmcPage interactively.
 */
export function generateCorporateAmcHtmlFromTemplate(templateHtml: string): string {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'LocalBusiness',
        '@id': `${SITE_ORIGIN}/#business`,
        name: BUSINESS.name,
        url: `${SITE_ORIGIN}/`,
        telephone: BUSINESS.phoneE164,
        logo: LOGO_ABS_URL,
        image: OG_IMAGE_URL,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'O.T. Section 2, Ramabai Ambedkar Nagar, near Vitthal Mandir, Mharal',
          addressLocality: 'Ulhasnagar',
          addressRegion: 'Maharashtra',
          postalCode: '421002',
          addressCountry: 'IN',
        },
        areaServed: [
          { '@type': 'Place', name: 'Khemani Industrial Area' },
          { '@type': 'Place', name: 'Vadape Industrial Area' },
          { '@type': 'Place', name: 'Thane MIDC' },
          { '@type': 'City', name: 'Ulhasnagar' },
        ],
      },
      {
        '@type': 'Service',
        name: 'Corporate Office Chair Repair & Annual Maintenance Contracts (AMC)',
        serviceType: 'Office Chair Repair & Preventive Maintenance AMC',
        provider: { '@id': `${SITE_ORIGIN}/#business` },
        url: CORPORATE_AMC_CANONICAL,
        areaServed: [
          { '@type': 'Place', name: 'Khemani Industrial Area' },
          { '@type': 'Place', name: 'Vadape Industrial Area' },
          { '@type': 'Place', name: 'Thane MIDC' },
          { '@type': 'City', name: 'Ulhasnagar' },
        ],
        description:
          'Preventive maintenance, hydraulic gas lift replacement, caster/base servicing, and bulk AMC packages for corporate offices, warehouses, and industrial facilities.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Corporate Office Chair Repair & AMC Services',
            item: CORPORATE_AMC_CANONICAL,
          },
        ],
      },
    ],
  };

  const staticFallback = `<div id="root">
      <main>
        <h1>Corporate Office Chair Repair &amp; Annual Maintenance Contracts</h1>
        <p>Reliable Office Chair Repair, Preventive Maintenance and Bulk Servicing Solutions for Corporate Offices, Warehouses and Industrial Facilities across Khemani Industrial Area, Vadape, Thane MIDC, and Ulhasnagar.</p>
        <p>Contact ${escapeHtml(BUSINESS.name)}: <a href="${BUSINESS.phoneHref}">${BUSINESS.phoneDisplay}</a> | <a href="${escapeHtml(BUSINESS.defaultWhatsappUrl)}">WhatsApp Business</a></p>
        <h2>Service Locations</h2>
        <ul>
          <li>Office Chair Repair in Khemani Industrial Area</li>
          <li>Office Chair Repair in Vadape</li>
          <li>Office Chair Repair in Thane MIDC</li>
          <li>Corporate Office Chair AMC Services in Ulhasnagar</li>
        </ul>
      </main>
    </div>`;

  let html = templateHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/, () => `<title>${escapeHtml(CORPORATE_AMC_TITLE)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    () => `<meta name="description" content="${escapeHtml(CORPORATE_AMC_DESC)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    () => `<link rel="canonical" href="${CORPORATE_AMC_CANONICAL}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    () => `<meta property="og:url" content="${CORPORATE_AMC_CANONICAL}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    () => `<meta property="og:title" content="${escapeHtml(CORPORATE_AMC_TITLE)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    () => `<meta property="og:description" content="${escapeHtml(CORPORATE_AMC_DESC)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    () => `<meta name="twitter:title" content="${escapeHtml(CORPORATE_AMC_TITLE)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    () => `<meta name="twitter:description" content="${escapeHtml(CORPORATE_AMC_DESC)}" />`
  );
  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    () => `<script type="application/ld+json">\n${escapeJsonForScript(schema)}\n    </script>`
  );
  html = html.replace(/<div id="root">[\s\S]*?<\/div>\s*(?=<script type="module")/, () => `${staticFallback}\n    `);

  return html;
}

export function generateSitemapXml(lastmod = '2026-12-29'): string {
  const entries = [
    { loc: `${SITE_ORIGIN}/`, priority: '1.0' },
    { loc: CORPORATE_AMC_CANONICAL, priority: '0.9' },
    ...LOCATION_PAGES.map((loc, idx) => ({
      loc: getLocationCanonicalUrl(loc.slug),
      priority: idx < 8 ? '0.9' : '0.8',
    })),
  ];

  const urls = entries
    .map(
      (e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${e.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

// Shared layout, icons and product visuals for the Lotsift site build.
import { DEFAULTS, LOTS, SAMPLE_WATCH, lotById, lotName, costs, maxBid, verdict, verdictChip, rules, usd, ngn, carDiagram, damageCard, ruleList, costLedger, marginBar, explain, watchMatches, watchText } from './assets/js/model.js';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------------- Icons ---------------- */
const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  minus: '<path d="M5 12h14"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  play: '<path d="M6 4l14 8-14 8z"/>',
  alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 3.1a4 4 0 0 1 0 7.8M22 21a7 7 0 0 0-4-6.3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  doc: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15v3M12 10v8M17 6v12"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M15 9.5a3 3 0 0 0-3-1.5c-1.7 0-3 .9-3 2s1 1.7 3 2 3 .9 3 2-1.3 2-3 2a3 3 0 0 1-3-1.5M12 6.5v11"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3"/>',
  layers: '<path d="M12 3 2 8l10 5 10-5z"/><path d="m2 13 10 5 10-5M2 18l10 5 10-5" opacity=".9"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>',
  car: '<path d="M5 17h14M3 17v-4l2-5a2 2 0 0 1 1.9-1.4h10.2A2 2 0 0 1 19 8l2 5v4"/><path d="M3 13h18"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
  ship: '<path d="M3 15l2 5h14l2-5zM5 15V9h14v6M9 9V5h6v4"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M8 18h2M12 18h4"/>',
  tag: '<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  gavel: '<path d="m14 4 6 6M11 7l6 6M12.5 5.5l-6 6M18.5 11.5l-6 6M9 15l-6 6"/>',
  filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>'
};
export const icon = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n] || ''}</svg>`;

/* ---------------- Logo: a sieve that lets one good lot through ---------------- */
export function logoMark(size = 32) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect width="32" height="32" rx="8" fill="#0e1a2b"/><path d="M5.5 7.5h21l-8 9.2v6.1l-5 2.6v-8.7z" fill="#f2b233"/><path d="M9 11.5h14M12.4 15.4h7.2" stroke="#0e1a2b" stroke-width="1.5" stroke-linecap="round"/><circle cx="24.2" cy="24.2" r="4.1" fill="#3a5fd6" stroke="#0e1a2b" stroke-width="1.4"/><path d="M22.4 24.3l1.3 1.3 2.4-2.6" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
const wordmark = '<span class="wordmark">Lot<b>sift</b></span>';

/* ---------------- Badges & chips ---------------- */
const B = { now: ['badge-now', 'Available now'], dev: ['badge-dev', 'In development'], roadmap: ['badge-roadmap', 'Roadmap'], proposed: ['badge-proposed', 'Proposed'], sample: ['badge-sample', 'Sample data'] };
export const badge = (k, t) => `<span class="badge ${B[k][0]}">${t || B[k][1]}</span>`;
export const yes = (t = 'Yes') => `<span class="yes">${icon('check')}${t}</span>`;
export const no = (t = 'No') => `<span class="no">${icon('minus')}${t}</span>`;
export const part = (t) => `<span class="part">${icon('clock')}${t}</span>`;

/* ---------------- Navigation & layout ---------------- */
export const NAV = [['/product/', 'Product'], ['/how-it-works/', 'How it works'], ['/solutions/', 'Who it\'s for'], ['/technology/', 'Technology'], ['/security/', 'Security'], ['/pricing/', 'Pricing'], ['/about/', 'About'], ['/about/#team', 'Team']];

export const initials = (name) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
export function founderCards(c) {
  return `<div class="team">${c.founders.map((f, i) => `
    <article class="person">
      ${f.photo ? `<img src="${esc(f.photo)}" alt="${esc(f.name)}" width="84" height="84" loading="lazy">` : `<span class="initials" aria-hidden="true">${esc(initials(f.name))}</span>`}
      <h3>${esc(f.name)}</h3>
      ${i === 0 && c.companyLinkedin ? `<a class="company-li" href="${esc(c.companyLinkedin)}" target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>Company LinkedIn</a>` : ''}
      <span class="role">${esc(f.title)}, ${esc(c.name)}</span>
      ${f.bio ? `<p>${esc(f.bio)}</p>` : ''}
      ${f.linkedin ? `<a class="arrow-link" href="${esc(f.linkedin)}" rel="noopener" target="_blank">LinkedIn profile</a>` : ''}
    </article>`).join('')}</div>`;
}
const founderLine = (c) => c.founders.map((f) => `<a href="/about/#team">${esc(f.name)}</a>${f.title && f.title !== 'Founder' ? `, ${esc(f.title)}` : ''}`).join('; ');

export function header(c, p) {
  return `<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}${wordmark}</a>
    <nav class="nav" aria-label="Main">
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu" aria-label="Open menu">${icon('menu', 'i-open')}${icon('x', 'i-close')}</button>
      <div class="nav-menu" id="nav-menu">
        <ul class="nav-links">${NAV.map(([h, l]) => `<li><a href="${h}"${p.path === h ? ' aria-current="page"' : ''}>${esc(l)}</a></li>`).join('')}</ul>
        <div class="nav-actions">
          <a class="nav-demo" href="/demo/"${p.path === '/demo/' ? ' aria-current="page"' : ''}>${icon('play')}Live demo</a>
          <a class="btn btn-primary btn-sm" href="/contact/">Join the pilot</a>
        </div>
      </div>
    </nav>
  </div>
</header>`;
}

export function footer(c) {
  const legal = c.legalName ? `${esc(c.legalName)}${c.registrationCountry ? `, registered in ${esc(c.registrationCountry)}` : ''}.` : '';
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}${wordmark}</a>
        <p>Know the real cost of every car before you bid. ${esc(c.name)} helps car dealers and importers in ${esc(c.firstMarket)} decide which US auction lots are worth bidding on.</p>
        ${c.founders.length ? `<p>Founded in ${c.foundedYear} by ${founderLine(c)}.</p>` : ''}
        <p><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
        ${c.address ? `<p>${esc(c.address)}</p>` : ''}
        ${c.companyLinkedin ? `<p><a href="${esc(c.companyLinkedin)}" target="_blank" rel="noopener noreferrer">Company LinkedIn</a></p>` : ''}
      </div>
      <div><h2>Product</h2><ul>
        <li><a href="/product/#damage-reading">Damage reading</a></li><li><a href="/product/#rule-check">Rule check</a></li><li><a href="/product/#landed-cost">Landed-cost calculator</a></li><li><a href="/product/#resale-margin">Resale and max bid</a></li><li><a href="/product/#watchlist">Watchlist and alerts</a></li><li><a href="/demo/">Live demo</a></li></ul></div>
      <div><h2>For</h2><ul>
        <li><a href="/solutions/#dealers">Used-car dealers</a></li><li><a href="/solutions/#importers">Independent importers</a></li><li><a href="/solutions/#brokers">Auction brokers &amp; lounges</a></li><li><a href="/solutions/#lenders-fleets">Car-loan lenders &amp; fleet buyers</a></li></ul></div>
      <div><h2>Company</h2><ul>
        <li><a href="/about/">About</a></li><li><a href="/about/#team">Team</a></li><li><a href="/security/">Security</a></li><li><a href="/technology/">Technology</a></li><li><a href="/pricing/">Pricing</a></li><li><a href="/contact/">Contact</a></li></ul></div>
    </div>
    <div class="footer-status">
      <p>${esc(c.name)} is in development and has no customers yet. Its estimates are a guide for your own decision, not a guarantee of cost, condition or profit, and it does not bid or buy for you. The demo runs on fictional lots, sample rates and sample prices.</p>
      <p>© ${c.foundedYear} ${esc(c.name)}. ${legal} <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a></p>
    </div>
  </div>
</footer>`;
}

export function layout(c, p) {
  const site = `https://www.${c.domain}`;
  const url = site + p.path;
  const title = p.path === '/' ? p.title : `${p.title} | ${c.name}`;
  const org = {
    '@context': 'https://schema.org', '@type': 'Organization', name: c.name,
    ...(c.legalName ? { legalName: c.legalName } : {}),
    url: site + '/', logo: site + '/assets/img/logo-mark.svg', email: c.email, foundingDate: String(c.foundedYear),
    slogan: 'Know the real cost of every car before you bid.',
    description: 'Lotsift is building software that helps Nigerian car dealers and importers decide which US auction lots are worth bidding on. It reads lot photos and condition reports to estimate damage and repair cost in Nigeria, checks Nigerian import rules, adds up the full landed cost, compares it with Nigerian resale prices and suggests a maximum bid.',
    ...(c.founders.length ? { founder: c.founders.map((f) => ({ '@type': 'Person', name: f.name, jobTitle: f.title, ...(f.linkedin ? { sameAs: [f.linkedin] } : {}) })) } : {}),
    ...(c.address ? { address: c.address } : {}),
    ...(c.companyLinkedin ? { sameAs: [c.companyLinkedin] } : {}),
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: c.email }]
  };
  const ld = [org];
  if (p.path === '/') ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: c.name, url: site + '/' });
  if (p.path !== '/' && !p.noindex) ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' }, { '@type': 'ListItem', position: 2, name: p.crumb || p.title, item: url }] });
  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(c.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site}/assets/img/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0e1a2b">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<link rel="stylesheet" href="/assets/css/site.css">
${p.styles || ''}
<script>document.documentElement.classList.remove('no-js')</script>
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(c, p)}
<main id="main" tabindex="-1">
${p.body}
</main>
${footer(c)}
<script src="/assets/js/site.js" defer></script>
${p.scripts || ''}
</body>
</html>
`;
}

export function ctaBand(title = 'Pilot it on your next auction run', text = 'We are looking for used-car dealers, importers and auction brokers in Lagos, Abuja and Port Harcourt to test lot checks on real bids and tell us where the estimates are wrong.') {
  return `<section class="section-tight"><div class="container">
  <div class="cta reveal">
    <div><h2>${title}</h2><p>${text}</p></div>
    <div class="btn-row"><a class="btn btn-accent" href="/contact/">Join the pilot ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/demo/">Try the live demo</a></div>
  </div>
</div></section>`;
}

/* ---------------- Visuals (computed from the demo model) ---------------- */
const S = DEFAULTS;
const mock = (title, label, body) => `<div class="mock" role="img" aria-label="${esc(label)}"><div class="mock-bar"><span class="mock-title">${title}</span><span class="tag">Demo data</span></div><div class="mock-body">${body}</div></div>`;
const lotHead = (l) => `<div class="lot-head"><span class="lot-no">Lot ${l.lot}</span><div><b>${esc(lotName(l))}</b><span class="reg">${esc(l.loc)} · ${l.odo} · ${esc(l.run)}</span></div></div>`;

export function heroCard() {
  const l = lotById('L1'), c = costs(l, S, l.bid), m = maxBid(l, S);
  return mock(`Lot check · ${esc(l.loc)}`, `Sample lot check for a ${lotName(l)} with front damage: import rules pass, all-in cost ${ngn(c.total)} at the current ${usd(l.bid)} bid against a resale of ${ngn(c.resale)}, and a suggested maximum bid of ${usd(m)}.`,
    `${lotHead(l)}
    <div class="counts"><div class="c-p"><b>${usd(m)}</b><span>max bid for a ${S.margin}% margin</span></div><div class="c-n"><b>${ngn(c.total)}</b><span>all-in at the ${usd(l.bid)} bid</span></div><div class="c-r"><b>${ngn(c.resale)}</b><span>resale, low end</span></div></div>
    <div class="dmg-top">${carDiagram(l)}<div class="dmg-sum"><span class="k">Damage</span><b>${esc(l.damage.label)}</b><span class="k">Repair in Nigeria</span><b class="num">${ngn(l.repair[0])} – ${ngn(l.repair[1])}</b><span class="k">Verdict</span>${verdictChip(verdict(l, S))}</div></div>
    <div class="mt-1">${ruleList(l)}</div>`);
}

export function damageVisual() {
  const l = lotById('L1');
  return mock(`Damage reading · Lot ${l.lot}`, `Sample damage reading for a ${lotName(l)}: front bumper, bonnet and headlight seen in photos, radiator support likely, radiator not visible; repair estimate ${ngn(l.repair[0])} to ${ngn(l.repair[1])} with medium confidence.`,
    `${lotHead(l)}<div class="mt-1">${damageCard(l)}</div>`);
}

export function floodVisual() {
  const l = lotById('L3');
  return mock(`Damage reading · Lot ${l.lot}`, `Sample damage reading for a flood-damaged ${lotName(l)}: water line seen on the doors, wiring and engine not visible, wide repair range with low confidence.`,
    `${lotHead(l)}<div class="mt-1">${damageCard(l)}</div><p class="plain"><b>In plain words</b>${esc(explain(l, S, l.bid))}</p>`);
}

export function ruleVisual() {
  const rows = ['L4', 'L7', 'L2'].map(lotById);
  return mock('Rule check · three sample lots', 'Sample rule check: a 2012 minivan fails the 12-year age limit, a right-hand-drive Jeep fails the drive-side rule, and a 2018 Lexus passes with a green surcharge for its 3,456cc engine.',
    rows.map((l) => { const r = rules(l).find((x) => x.state === 'fail') || rules(l).find((x) => x.state === 'info'); return `<div class="rule-row r-${r.state}"><div><b>${esc(lotName(l))}</b><span class="reg">Lot ${l.lot} · ${esc(l.loc)}</span></div>${verdictChip(verdict(l, S))}<span class="txt">${esc(r.text)}</span></div>`; }).join(''));
}

export function costVisual() {
  const l = lotById('L2');
  return mock(`Landed cost · Lot ${l.lot} · at ${usd(l.bid)}`, `Sample landed-cost breakdown for a ${lotName(l)} at a ${usd(l.bid)} bid, from auction fees and shipping to duty, levy, green surcharge, VAT and clearing, then repairs and resale.`,
    `${lotHead(l)}<div class="mt-1">${costLedger(l, S, l.bid)}</div><p class="small muted" style="margin:10px 0 0">Sample rates and an exchange rate of ₦${S.fx.toLocaleString('en-US')} to $1, for illustration only.</p>`);
}

export function marginVisual() {
  const l = lotById('L8'), c = costs(l, S, l.bid);
  return mock(`Resale and max bid · Lot ${l.lot}`, `Sample margin check for a ${lotName(l)}: at the current ${usd(l.bid)} bid the all-in cost of ${ngn(c.total)} is above the low-end resale, so the suggested maximum bid is ${usd(maxBid(l, S))}.`,
    `${lotHead(l)}<div class="max-row"><span>Current bid <b class="num">${usd(l.bid)}</b></span><span>Your max bid <b class="num">${usd(maxBid(l, S))}</b></span>${verdictChip(verdict(l, S))}</div>${marginBar(l, S, l.bid)}<p class="plain"><b>In plain words</b>${esc(explain(l, S, l.bid))}</p>`);
}

export function watchVisual() {
  const w = SAMPLE_WATCH[0], ms = watchMatches(w, S);
  return mock(`Watchlist · ${esc(w.name)}`, `Sample saved search: ${watchText(w)}. Two sample lots match and both clear the margin target, which raises alerts.`,
    `<p class="small muted" style="margin:0 0 10px">${esc(watchText(w))}</p><ul class="alerts">${ms.map(({ l, v, c, alert }) => `<li class="${alert ? 'medium' : 'closed'}"><span><b class="t">${alert ? 'New match: ' : ''}${esc(lotName(l))}</b><span class="meta">Lot ${l.lot} · ${esc(l.damage.label)} · bid now ${usd(l.bid)}</span></span>${verdictChip(v)}<span class="txt">All-in ${ngn(c.total)} · resale ${ngn(c.resale)} · max bid ${usd(maxBid(l, S))}</span></li>`).join('')}</ul>`);
}

export { DEFAULTS, LOTS, lotById, lotName, usd, ngn, maxBid };

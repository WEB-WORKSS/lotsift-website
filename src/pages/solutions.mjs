import { icon, esc, ctaBand, heroCard, watchVisual, costVisual, marginVisual } from '../lib.mjs';
import { STATS } from './shared.mjs';

const seg = (c, id, ic, name, who, problem, how, benefit, visual, cta) => `
<article class="seg" id="${id}">
  <div>
    <div class="ico">${icon(ic)}</div>
    <h2 style="font-size:clamp(1.8rem,3vw,2.4rem)">${name}</h2>
    <dl>
      <div><dt>Who they are</dt><dd>${who}</dd></div>
      <div><dt>The problem</dt><dd>${problem}</dd></div>
      <div><dt>How they'd use ${esc(c.name)}</dt><dd>${how}</dd></div>
      <div><dt>The benefit</dt><dd>${benefit}</dd></div>
    </dl>
    <p class="mt-2 mb-0">${cta}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

const imports = STATS[0], levy = STATS[2];

export default (c) => ({
  path: '/solutions/',
  title: 'Who it\'s for: car dealers, importers, auction brokers, lenders and fleet buyers',
  crumb: 'Who it\'s for',
  description: `${c.name} is for used-car dealers in Lagos, Abuja and Port Harcourt, independent importers and small dealer groups, auction brokers and lounges, and car-loan lenders and fleet buyers checking whether an import price is fair.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Who it's for</span>
    <h1>For everyone who prices <em>a car from a US auction.</em></h1>
    <p class="lede">Dealers, importers, brokers and the lenders behind them all need the same answer: what will this car really cost by the time it's on the road in Nigeria, and is it worth it? Jump to: <a class="text-link" href="#dealers">dealers</a>, <a class="text-link" href="#importers">importers</a>, <a class="text-link" href="#brokers">brokers and lounges</a>, <a class="text-link" href="#lenders-fleets">lenders and fleet buyers</a>.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${seg(c, 'dealers', 'car', 'Used-car dealers',
      'Used-car dealers in Lagos, Abuja and Port Harcourt who import from US auctions to stock their lots.',
      `They bid on several cars at a time, judging damage from photos and costs from memory, in a fast-growing trade: ${esc(imports.figure)} ${esc(imports.text.replace(/^of used cars imported/, 'of used cars were imported'))} (<a class="text-link" href="${imports.url}" rel="noopener" target="_blank">${esc(imports.source)}</a>).`,
      'Check every lot on the shortlist the same way, set a maximum bid for each, and let saved searches bring the next good lot to them.',
      'Fewer cars that lose money, and more time spent on the ones that make it.',
      heroCard(), `<a class="arrow-link" href="/contact/?plan=dealer">Pilot it on your next auction run</a>`)}
    ${seg(c, 'importers', 'ship', 'Independent importers',
      'Independent importers and small dealer groups buying a few cars a month, often for named customers.',
      `Each car is a big share of their money, and the rules keep moving: in June 2026 the levy on used vehicles was cut from 15% to 5%, and a green surcharge of 2% to 4% was added for larger engines (<a class="text-link" href="${levy.url}" rel="noopener" target="_blank">${esc(levy.source)}</a>).`,
      'Pay per check for the lots they are serious about, and show customers a clear landed cost before they commit.',
      'A landed cost they can quote with confidence, and no surprises at clearing.',
      costVisual(), `<a class="arrow-link" href="/contact/?plan=check">Ask about pay-per-check</a>`)}
    ${seg(c, 'brokers', 'gavel', 'Auction brokers &amp; lounges',
      'Registered auction brokers and lounges in Nigeria that bid and ship on behalf of buyers.',
      'Their buyers ask what a car will cost landed and whether it\'s worth it. Lot pages can show shipping, but not repairs, Nigerian duty or resale.',
      `Add ${esc(c.name)} estimates to their own lot pages through a white-label version or an API.`,
      'Better-informed buyers, and fewer disputes after a car lands.',
      marginVisual(), `<a class="arrow-link" href="/contact/?plan=broker">Talk to us about white-label</a>`)}
    ${seg(c, 'lenders-fleets', 'scale', 'Car-loan lenders &amp; fleet buyers',
      'Lenders that finance imported cars, and companies buying vehicles for their fleets.',
      'They are asked to finance or pay a price for an imported car without an easy way to tell whether that price is fair.',
      'Check the landed cost and resale range for a given car, and compare it with the price they are being asked to finance or pay.',
      'A second opinion on price before money is committed.',
      watchVisual(), `<a class="arrow-link" href="/contact/?plan=lender">Talk to us about price checks</a>`)}
  </div>
</section>

<section class="section section-white">
  <div class="container narrow">
    <div class="notice neutral">${icon('info')}<p class="mb-0">The figures on this page describe Nigeria's used-car import trade and its rules, not results from ${esc(c.name)}, which has no customers yet. The visuals use fictional lots, sample rates and sample prices.</p></div>
  </div>
</section>

${ctaBand()}
`
});

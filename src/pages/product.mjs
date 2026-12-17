import { icon, esc, badge, ctaBand, damageVisual, ruleVisual, costVisual, marginVisual, watchVisual } from '../lib.mjs';
import { URLS } from './shared.mjs';

const F = (id, n, title, stage, what, benefit, when, visual) => `
<article class="feature" id="${id}">
  <div class="f-copy">
    <div class="f-meta"><span class="f-num">0${n} / 05</span>${badge(stage)}</div>
    <h3>${title}</h3>
    ${what}
    <p class="benefit"><b>Why it matters:</b> ${benefit}</p>
    <p class="small muted mb-0">${icon('layers')} <b>When it runs:</b> ${when}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

export default (c) => ({
  path: '/product/',
  title: 'Product: damage reading, rule check, landed cost, resale margin and watchlist',
  crumb: 'Product',
  description: `The ${c.name} product in detail: AI damage reading from US auction lot photos with repair costs in naira, a Nigerian import-rule check, a full landed-cost calculator, a resale margin and maximum bid, and watchlist alerts. All in development.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Product</span>
    <h1>Everything you need <em>to price a lot.</em></h1>
    <p class="lede">${c.name} is software for car dealers and importers who buy from US auctions for the Nigerian market. All five parts below are in development and have not been used on a real bid yet. The visuals on this page come from the in-browser demo, on fictional lots with sample rates and sample prices.</p>
    <div class="btn-row"><a class="btn btn-primary" href="/demo/">Try the live demo ${icon('arrow')}</a><a class="btn btn-line" href="/how-it-works/">How it works</a></div>
  </div>
</section>

<section class="section">
  <div class="container features">
    ${F('damage-reading', 1, 'Damage reading', 'dev',
      `<p>Paste a lot link or lot number. ${c.name} reviews the lot photos and the auction's condition notes and lists each damaged area: front, rear, side, flood, fire or frame. Each part is marked as seen in the photos, likely, or not visible.</p><p>The damage is then priced at Nigerian parts and labour prices, as a range with a confidence level. Flood and fire damage often hide wiring and engine problems, so those lots get a wide range and a clear warning instead of a confident guess.</p>`,
      'the repair bill decides whether a damaged car is a bargain, and it is the number most often guessed.',
      'as soon as you paste a lot.',
      damageVisual())}
    ${F('rule-check', 2, 'Rule check', 'dev',
      `<p>Before anything else, ${c.name} checks the car against Nigerian import rules: used cars more than 12 years from their year of manufacture are prohibited, and cars for normal registration generally have to be left-hand drive (<a class="text-link" href="${URLS.legitRules}" rel="noopener" target="_blank">Legit.ng, Aug 2026</a>).</p><p>It also reads the engine size, because engines of 2,000cc and above attract the green surcharge reported in 2026 (<a class="text-link" href="${URLS.legitDuty}" rel="noopener" target="_blank">Legit.ng, Jul 2026</a>). Rules will be kept in a dated table and updated when they change.</p>`,
      'a car that can\'t be cleared is a total loss, however cheap it was.',
      'on every lot, before the cost is worked out.',
      ruleVisual())}
    ${F('landed-cost', 3, 'Landed-cost calculator', 'dev',
      `<p>${c.name} adds up everything between the hammer and a car in Lagos: the bid, auction and broker fees, towing to the port, shipping, insurance, import duty, levy, the green surcharge where it applies, VAT and clearing charges.</p><p>Duties, fees and exchange rates come from a rate table with the date each rate was last checked, never from the AI. Rates changed several times in 2026, so keeping that table current is part of the product.</p>`,
      'the landed cost, not the bid, is what you pay for the car.',
      'on every lot, and again whenever you change the bid.',
      costVisual())}
    ${F('resale-margin', 4, 'Resale and max bid', 'dev',
      `<p>${c.name} compares the all-in cost, landed plus repairs, with current Nigerian prices for the same model and year, and works out the highest bid that still leaves your target margin.</p><p>You choose how careful to be: plan on the high end of the repair range and the low end of resale, or the middle of each. Building a reliable Nigerian price index from scattered listings and dealer prices is one of the hardest parts of the work, and pilots will test it.</p>`,
      'a number to stop at, decided before the auction rather than in the heat of bidding.',
      'on every lot that passes the rule check.',
      marginVisual())}
    ${F('watchlist', 5, 'Watchlist and alerts', 'dev',
      `<p>Save searches by make, model, year, damage type and budget. When a lot appears that matches, passes the rule check and clears your margin at its current bid, ${c.name} sends you an alert.</p><p>Alerts say why the lot matched and link to the full check, so you can decide quickly whether to bid.</p>`,
      'the good lots go fast, and you can\'t watch every auction yourself.',
      'whenever new lots are listed.',
      watchVisual())}
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's built</span><h2>Honest labels.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Status of each part of ${esc(c.name)}</caption>
        <thead><tr><th scope="col">Part</th><th scope="col">Status</th><th scope="col">Where you can try it today</th></tr></thead>
        <tbody>
          <tr><th scope="row">Damage reading</th><td>${badge('dev')}</td><td>Demo, on eight fictional lots; damage readings are pre-set and no photo is analysed</td></tr>
          <tr><th scope="row">Rule check</th><td>${badge('dev')}</td><td>Demo; age, drive-side and engine-size checks run on the sample lots</td></tr>
          <tr><th scope="row">Landed-cost calculator</th><td>${badge('dev')}</td><td>Demo, with sample fees, sample tax rates and an exchange rate you can change</td></tr>
          <tr><th scope="row">Resale and max bid</th><td>${badge('dev')}</td><td>Demo, with sample resale prices; your margin target is adjustable</td></tr>
          <tr><th scope="row">Watchlist and alerts</th><td>${badge('dev')}</td><td>Demo; saved searches match the sample lots and nothing is sent</td></tr>
          <tr><th scope="row">White-label version and API for brokers and lounges</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
          <tr><th scope="row">Fair-price check for car-loan lenders and fleet buyers</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
          <tr><th scope="row">Reading of invoices and shipping documents</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

${ctaBand()}
`
});

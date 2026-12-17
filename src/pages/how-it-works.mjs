import { icon, esc, ctaBand, damageVisual, ruleVisual, costVisual, marginVisual, watchVisual, floodVisual } from '../lib.mjs';

const step = (n, title, lead, items, visual) => `
<div class="flow-step">
  <span class="flow-num" aria-hidden="true">${n}</span>
  <div><h3>${title}</h3><p>${lead}</p><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>
  <div class="flow-visual reveal">${visual}</div>
</div>`;

export default (c) => ({
  path: '/how-it-works/',
  title: 'How it works: from a lot link to a maximum bid',
  crumb: 'How it works',
  description: `How ${c.name} works on a US auction lot: read the damage and price the repair in Nigeria, check the import rules, add up the landed cost, compare it with Nigerian resale prices for a maximum bid, and watch for lots that fit.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">How it works</span>
    <h1>Five steps <em>between a lot and a bid.</em></h1>
    <p class="lede">This is how a lot will run through ${esc(c.name)}, from the link you paste to the number you bid. Everything shown is in development; the visuals come from the demo, on fictional lots with sample rates and sample prices.</p>
  </div>
</section>

<section class="section">
  <div class="container flow">
    ${step(1, 'Read the damage', 'Paste a lot link or number. The lot photos and condition notes are read.', ['Each damaged part is listed as seen, likely or not visible.', 'The repair is priced at Nigerian parts and labour prices, as a range.', 'A confidence level says how much the photos can show.'], damageVisual())}
    ${step(2, 'Check the rules', 'The car is checked against Nigeria\'s import rules before any cost is worked out.', ['More than 12 years from the year of manufacture: not importable.', 'Right-hand drive: not importable for normal registration.', 'Engine size decides whether the green surcharge applies.'], ruleVisual())}
    ${step(3, 'Add up the landed cost', 'Every cost between the auction and a car in Lagos is added up.', ['Auction, gate and broker fees, towing, shipping and insurance.', 'Import duty, levy, green surcharge and VAT, at the dated rates.', 'Clearing and port charges, at the exchange rate of the day.'], costVisual())}
    ${step(4, 'Set a maximum bid', 'The all-in cost is compared with what the same model and year sells for in Nigeria.', ['Choose a cautious or a typical view of repairs and resale.', 'Set the margin you need.', 'Get the highest bid that still leaves it.'], marginVisual())}
    ${step(5, 'Watch for the next one', 'Saved searches keep looking while you work.', ['Search by make, body, year, damage type and all-in budget.', 'An alert when a matching lot clears your margin.', 'Each alert links to the full check.'], watchVisual())}
  </div>
</section>

<section class="section section-white">
  <div class="container split" style="align-items:start">
    <div>
      <span class="label">The hard parts</span>
      <h2>What an estimate can't know.</h2>
      <p class="lede">${esc(c.name)} is designed around the limits of each estimate, and says so on every lot. How close the estimates come to what dealers really pay and earn is what pilots have to show.</p>
    </div>
    <ul class="list-check">
      <li>${icon('check')}<span><b>Photos hide damage.</b> Engine, electrics and flood damage often can't be seen. Those lots show a wide repair range and low confidence, and the advice is to inspect or pass.</span></li>
      <li>${icon('check')}<span><b>Rates change.</b> Duties, levies and the exchange rate moved several times in 2026. Every landed cost shows the rates it used and when they were checked.</span></li>
      <li>${icon('check')}<span><b>Resale prices are scattered.</b> Nigerian prices sit across listings and dealers. Building a reliable price index is core work, and each estimate shows its range.</span></li>
      <li>${icon('check')}<span><b>Auction data.</b> Auction houses' terms may limit automated reading of lot pages. We plan to work through brokers or permitted data feeds rather than scrape.</span></li>    </ul>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal">${floodVisual()}</div>
    <div>
      <span class="label">What it isn't</span>
      <h2>A guide for your bid, <em>not a guarantee.</em></h2>
      <p class="lede">${esc(c.name)} gives you an estimate and the reasons behind it. It doesn't inspect the car, bid for you or promise what it will sell for. A flood car can be a bargain or a disaster, and the estimate says plainly when it can't tell.</p>
      <div class="notice neutral mt-2">${icon('info')}<p class="mb-0">Every bid, every payment and every decision to buy stays with you.</p></div>
    </div>
  </div>
</section>

${ctaBand('See it for yourself', 'The demo lets you check eight fictional lots, change the bid, the exchange rate and your margin, save searches and build a shortlist.')}
`
});

import { icon, esc, ctaBand, founderCards } from '../lib.mjs';
import { STATS, SALVAGE } from './shared.mjs';

const src = (s) => `(<a class="text-link" href="${s.url}" rel="noopener" target="_blank">${esc(s.source)}</a>)`;

export default (c) => ({
  path: '/about/',
  title: 'About the company, mission and team',
  crumb: 'About',
  description: `${c.name} was founded in ${c.foundedYear} as an early-stage Nigerian automotive-trade startup building software that helps car dealers decide which US auction vehicles are worth importing.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">About</span>
    <h1>Buying a car abroad <em>shouldn't be a guess.</em></h1>
    <p class="lede">${c.name} is an early-stage Nigerian automotive-trade company building software that helps car dealers and importers decide which US auction vehicles are worth importing, by joining damage, import rules, landed cost and local resale price into one decision before the bid.</p>
  </div>
</section>

<section class="section">
  <div class="container split" style="align-items:start">
    <div>
      <h2>Why we started</h2>
      <p>Nigeria's used-car imports are growing fast: ${esc(STATS[0].figure)} of used cars came in during the first nine months of 2026, 95.3% more than a year earlier ${src(STATS[0])}, and the ports handled ${esc(STATS[1].figure)} vehicles in the first quarter alone ${src(STATS[1])}.</p>
      <p>Many of those cars come from US auctions, often with damage.${esc(SALVAGE.text.replace(/^In a 2022 interview, a/, 'In 2022 a'))} ${src(SALVAGE)}. That makes every purchase a sum of guesses: the repair, the rules, the duty, the shipping and the resale price. In 2026 the rules moved too, with a cut in the used-vehicle levy and a new green surcharge on larger engines ${src(STATS[2])}.</p>
      <p class="mb-0">Dealers already use brokers to bid and agents to clear. What's missing is one tool that joins damage reading, Nigerian rules, full landed cost and local resale price into one decision before the bid. That's what ${c.name} is building. Brokers and clearing agents already serve parts of this market, so the approach has to prove itself in pilots.</p>
    </div>
    <div class="card reveal">
      <span class="label">Mission</span>
      <p class="lede" style="font-size:1.15rem">Give every Nigerian car dealer the real cost of a car before they bid, so fewer bad buys eat into good ones.</p>
      <hr class="rule" style="margin:20px 0">
      <dl class="dl-facts">
        <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
        <div><dt>First market</dt><dd>${esc(c.firstMarket)}</dd></div>
        <div><dt>Stage</dt><dd>Planning and prototype</dd></div>
        <div><dt>Company type</dt><dd>Privately held</dd></div>
        ${c.legalName ? `<div><dt>Legal entity</dt><dd>${esc(c.legalName)}${c.registrationCountry ? `, ${esc(c.registrationCountry)}` : ''}</dd></div>` : ''}
        ${c.address ? `<div><dt>Address</dt><dd>${esc(c.address)}</dd></div>` : ''}
        <div><dt>Email</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's next</span><h2>Where we are.</h2><p class="lede">Our plan may change based on what pilot partners teach us.</p></div>
    <ol class="roadmap reveal">
      <li><span class="when">Now</span><h3>Build</h3><p>Damage reading, the rule check, the landed-cost calculator, resale and maximum bid, and watchlists; the architecture on AWS; and the in-browser demo.</p></li>
      <li><span class="when">Next</span><h3>Pilot</h3><p>Check real lots with dealers in Lagos, Abuja and Port Harcourt; compare estimates with what the cars really cost and sold for; agree lot-data access with brokers.</p></li>
      <li><span class="when">Then</span><h3>Grow</h3><p>A white-label version and API for brokers and lounges, and price checks for car-loan lenders and fleet buyers.</p></li>
    </ol>
  </div>
</section>

<section class="section" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>The people building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? `${founderCards(c)}<p class="mt-2 muted">To reach the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>` : `<p class="lede">To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How we work</span><h2>Three rules.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('doc')}</div><h3>Show the working</h3><p>Every landed cost lists each fee, tax and rate, with the date it was checked.</p></div>
      <div class="card reveal"><div class="ico">${icon('camera')}</div><h3>Say what we can't see</h3><p>Hidden damage is shown as hidden. A wide range is safer than a confident guess.</p></div>
      <div class="card reveal"><div class="ico">${icon('user')}</div><h3>The bid is yours</h3><p>We suggest a limit and explain it. You decide, you bid and you pay.</p></div>
    </div>
  </div>
</section>

${ctaBand('Work with us', 'We are looking for dealers, importers, brokers and lounges in Nigeria to pilot with.')}
`
});

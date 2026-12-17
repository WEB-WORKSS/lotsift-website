import { icon, esc, badge, yes, no, part, ctaBand, founderCards, heroCard, damageVisual, ruleVisual, marginVisual, floodVisual } from '../lib.mjs';
import { STATS, SOURCE_NOTE, SALVAGE } from './shared.mjs';

export default (c) => ({
  path: '/',
  title: `${c.name}: know the real cost of every car before you bid`,
  description: `${c.name} is building software for Nigerian car dealers and importers: paste a US auction lot and get the damage and repair cost in Nigeria, an import-rule check, the full landed cost, the resale margin and a maximum bid. In development; pilot partners wanted.`,
  body: `
<section class="hero">
  <div class="container hero-grid">
    <div>
      <span class="pill"><span class="dot" aria-hidden="true"></span>In development · pilot partners wanted</span>
      <h1>Know the real cost of every car <em>before you bid.</em></h1>
      <p class="lede">${c.name} helps Nigerian car dealers and importers decide which US auction lots are worth bidding on. Paste a lot link and it reads the photos and condition report, estimates the damage and what the repair costs in Nigeria, checks the import rules, and adds up the landed cost: fees, shipping, duty, levies and clearing. Then it compares that with what the car sells for here and gives you a maximum bid that still leaves a profit.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contact/">Join the pilot ${icon('arrow')}</a>
        <a class="btn btn-line" href="/demo/">Try the live demo</a>
      </div>
      <p class="hero-note">${c.name} has no customers yet. The card shows the demo: a fictional lot, sample rates and sample prices.</p>
    </div>
    <div class="hero-cards">
      ${heroCard()}
    </div>
  </div>
</section>

<section class="strip" aria-label="Who it's for">
  <div class="container strip-inner">
    <span class="strip-label">Built for</span>
    <ul class="strip-list">
      <li>${icon('car')}Used-car dealers</li>
      <li>${icon('ship')}Independent importers</li>
      <li>${icon('gavel')}Auction brokers &amp; lounges</li>
      <li>${icon('scale')}Car-loan lenders &amp; fleet buyers</li>
    </ul>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="hl-grid reveal">
      <div class="hl"><b>Damage, priced here</b><p>Repairs estimated at Nigerian parts and labour prices. ${badge('dev')}</p></div>
      <div class="hl"><b>Rules first</b><p>Too old or right-hand drive? You'll know before you spend. ${badge('dev')}</p></div>
      <div class="hl"><b>Every naira in</b><p>Bid to clearing, in one landed cost. ${badge('dev')}</p></div>
      <div class="hl"><b>A number to stop at</b><p>A maximum bid that keeps your margin. ${badge('dev')}</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">The market</span><h2>More cars are coming in, <em>and the sums keep changing.</em></h2>
      <p class="lede">Many of Nigeria's imported used cars are bought at US auctions, often with damage. Dealers judge repair costs, duties and resale prices by hand, often from a few photos, while the rates they depend on changed several times in 2026.</p></div>
    <div class="facts-grid f4">
      ${STATS.map((s) => `<article class="fact reveal"><b>${esc(s.figure)}</b><p>${esc(s.text)}</p><span class="src">Source: <a href="${s.url}" rel="noopener" target="_blank">${esc(s.source)}</a></span></article>`).join('')}
    </div>
    <p class="src-note">${SOURCE_NOTE}</p>
    <div class="grid g-2 mt-3">
      <div><h3>Damaged cars are the trade</h3><p class="muted">${esc(SALVAGE.text)} (<a class="text-link" href="${SALVAGE.url}" rel="noopener" target="_blank">${esc(SALVAGE.source)}</a>). That makes the repair estimate as important as the bid.</p></div>
      <div><h3>One bad car costs several good ones</h3><p class="muted">A car that turns out to be flooded, too old to clear, or simply unprofitable can wipe out the margin on several good buys. ${esc(c.name)} is built to catch those before the bid, not after the car lands.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head center"><span class="label">Today vs. with ${esc(c.name)}</span><h2>One decision, <em>with the numbers in one place.</em></h2></div>
    <div class="ba reveal">
      <div class="b"><h3>Today</h3><ul>
        <li>${icon('x')}<span>Repair costs are guessed from photos, or from a mechanic's word.</span></li>
        <li>${icon('x')}<span>Age and drive-side rules are checked after the car is won, if at all.</span></li>
        <li>${icon('x')}<span>Shipping comes from the broker, duty from the clearing agent, and the rest from a spreadsheet.</span></li>
        <li>${icon('x')}<span>Resale prices come from memory and a few listings.</span></li>
        <li>${icon('x')}<span>You bid on feel, and find out the real cost when the car clears.</span></li>
      </ul></div>
      <div class="a"><h3>With ${esc(c.name)}</h3><ul>
        <li>${icon('check')}<span>Damage read from the lot photos and notes, with a repair range in naira.</span></li>
        <li>${icon('check')}<span>Import rules checked the moment you paste the lot.</span></li>
        <li>${icon('check')}<span>Fees, shipping, duty, levy, surcharge, VAT and clearing in one landed cost.</span></li>
        <li>${icon('check')}<span>Landed cost compared with Nigerian prices for the same model and year.</span></li>
        <li>${icon('check')}<span>A maximum bid, and an alert when a profitable lot appears.</span></li>
      </ul></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Product</span><h2>Five checks, one bid decision.</h2><p class="lede">All five are in development. See each one on the <a class="text-link" href="/product/">product page</a>.</p></div>
    <div class="grid g-3">
      <a class="card card-link reveal" href="/product/#damage-reading"><div class="ico">${icon('camera')}</div><h3>Damage reading</h3><p class="muted">AI reviews the lot photos and auction notes for front, rear, side, flood, fire and frame damage, and estimates the repair at Nigerian prices.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#rule-check"><div class="ico c">${icon('ban')}</div><h3>Rule check</h3><p class="muted">Flags cars Nigeria won't accept, such as cars more than 12 years old or right-hand drive, before any money is spent.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#landed-cost"><div class="ico">${icon('calc')}</div><h3>Landed-cost calculator</h3><p class="muted">Adds the bid, auction and broker fees, shipping, duty, levy, VAT, green surcharge and clearing, at current rates and exchange rates.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#resale-margin"><div class="ico c">${icon('chart')}</div><h3>Resale and max bid</h3><p class="muted">Compares the landed cost with Nigerian prices for the same model and year, and suggests the most you can bid.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#watchlist"><div class="ico">${icon('bell')}</div><h3>Watchlist and alerts</h3><p class="muted">Save searches by model, budget and damage type, and get an alert when a lot that clears your margin appears.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/demo/"><div class="ico c">${icon('play')}</div><h3>Try it on sample lots</h3><p class="muted">Check eight fictional auction lots, change the bid, the exchange rate and your margin, and build a shortlist.</p><span class="arrow-link">Open the demo</span></a>
    </div>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How it works</span><h2>From a lot link <em>to a number you can bid.</em></h2></div>
    <ol class="steps reveal">
      <li><h3>Paste</h3><p>Paste a lot link or number from a US auction.</p></li>
      <li><h3>Read the damage</h3><p>Photos and the condition report become a repair range in naira.</p></li>
      <li><h3>Check the rules</h3><p>Age, drive side and engine size, before anything else.</p></li>
      <li><h3>Land it</h3><p>Every fee, freight charge, tax and clearing cost, added up.</p></li>
      <li><h3>Set your limit</h3><p>Compared with resale prices, a maximum bid for your margin.</p></li>
    </ol>
    <p class="mt-2"><a class="arrow-link" href="/how-it-works/">See each step in detail</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Damage reading</span>
      <h2>What the photos show, <em>and what they can't.</em></h2>
      <p class="lede">Each damaged part is listed with what the photos show, what is likely, and what can't be seen. The repair estimate is a range in naira, with a confidence level, because a bumper is easy to price and a radiator behind it isn't.</p>
      <a class="arrow-link" href="/demo/">Read the damage on sample lots</a>
    </div>
    <div class="reveal">${damageVisual()}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container split">
    <div class="reveal">${ruleVisual()}</div>
    <div>
      <span class="label">Rule check</span>
      <h2>Some cars can't come in <em>at any price.</em></h2>
      <p class="lede">A car more than 12 years from its year of manufacture, or a right-hand-drive car, can't be cleared for normal registration. ${esc(c.name)} checks that first, and flags engines that attract the green surcharge, so it's already in the landed cost.</p>
      <a class="arrow-link" href="/product/#rule-check">How the rule check will work</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Resale and max bid</span>
      <h2>A price to stop at, <em>decided before the auction.</em></h2>
      <p class="lede">${esc(c.name)} works backwards from what the car sells for in Nigeria, after landing and repairs, to the most you can bid and still make your margin. When the bidding passes that number, you know to let it go.</p>
      <a class="arrow-link" href="/demo/">Change the bid in the demo</a>
    </div>
    <div class="reveal">${marginVisual()}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Compared</span><h2>How dealers work out a bid today.</h2></div>
    <div class="table-wrap reveal">
      <table>
        <caption class="sr-only">How ${esc(c.name)} compares with common ways of pricing a US auction car for Nigeria</caption>
        <thead><tr><th scope="col">Capability</th><th scope="col">Broker lot pages</th><th scope="col">Clearing agents and spreadsheets</th><th scope="col">US vehicle history reports</th><th scope="col" class="col-us">${esc(c.name)} (in development)</th></tr></thead>
        <tbody>
          <tr><th scope="row">Damage turned into a repair cost in Nigeria</th><td>${no()}</td><td>${part('By hand, if at all')}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Nigerian age and drive-side rules checked before the bid</th><td>${part('Varies')}</td><td>${part('Often after purchase')}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Shipping cost</th><td>${yes()}</td><td>${part('From the broker')}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Duty, levy, surcharge, VAT and clearing</th><td>${no()}</td><td>${yes()}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Past titles and accidents</th><td>${part('Varies')}</td><td>${no()}</td><td>${yes()}</td><td class="col-us">${part('Not planned at first')}</td></tr>
          <tr><th scope="row">Nigerian resale price and a maximum bid</th><td>${no()}</td><td>${part('By hand')}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">Compares common ways of working, not named companies; individual services differ. ${esc(c.name)}'s column describes the product being built.</p>
  </div>
</section>

<section class="section">
  <div class="container ai-grid">
    <div>
      <span class="label">How the AI is used</span>
      <h2>AI reads the lot. <em>You make the bid.</em></h2>
      <div class="dd mt-2">
        <div class="card"><h3>${icon('check')}What it does</h3><ul><li>Reads lot photos for damaged areas, water lines and missing parts.</li><li>Reads condition reports, invoices and shipping documents.</li><li>Turns damage into a repair range at Nigerian parts and labour prices.</li><li>Explains the cost breakdown and the maximum bid in plain words.</li></ul></div>
        <div class="card"><h3>${icon('ban')}What it never does</h3><ul><li>Bid, buy or pay for you: the decision and the money stay with you.</li><li>Promise a profit: resale prices and repairs are estimates.</li><li>Hide uncertainty: flood, fire and engine damage show a wide range and low confidence.</li><li>Guess a tax rate: duties and fees come from a dated rate table, not from the AI.</li></ul></div>
      </div>
      <p class="mt-2"><a class="arrow-link" href="/technology/">See the proposed architecture</a></p>
    </div>
    <div class="reveal">${floodVisual()}<p class="mock-caption">Sample data: a fictional lot, sample rates and sample prices.</p></div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Your data</span><h2>Your bids are your business.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('lock')}</div><h3>Private to your account</h3><p class="muted">Your searches, shortlists and maximum bids are visible only to the people you invite. Other dealers never see them.</p></div>
      <div class="card reveal"><div class="ico c">${icon('doc')}</div><h3>Dated rates</h3><p class="muted">Every landed cost shows the rate table and exchange rate it used, and the date they were last checked.</p></div>
      <div class="card reveal"><div class="ico">${icon('scale')}</div><h3>Reviewed under Nigerian law</h3><p class="muted">Obligations under the Nigeria Data Protection Act 2023 will be reviewed before the first pilot.</p></div>
    </div>
    <p class="mt-2"><a class="arrow-link" href="/security/">Read about security and data</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal"><div class="plans" style="grid-template-columns:1fr"><div class="plan featured"><span class="ribbon">Pricing model</span><h3>Monthly, with lot checks</h3><p class="for">For dealers and importers, with pay-per-check for occasional buyers and a white-label version for brokers.</p><p class="small muted mb-0">${icon('info')} Prices aren't set yet and will be tested in pilots.</p></div></div></div>
    <div>
      <span class="label">Pricing</span>
      <h2>Cheaper than <em>one bad bid.</em></h2>
      <p class="lede">${esc(c.name)} plans to charge dealers a monthly subscription with a set number of lot checks, and occasional buyers per check. Brokers and auction lounges could add ${esc(c.name)} estimates to their own lot pages.</p>
      <a class="arrow-link" href="/pricing/">See the pricing model</a>
    </div>
  </div>
</section>

<section class="section section-white" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>Who is building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? founderCards(c) : `<p class="lede">${esc(c.name)} is an early-stage company founded in ${c.foundedYear}. To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
    <dl class="dl-facts mt-3">
      <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
      <div><dt>First market</dt><dd>${esc(c.firstMarket)}</dd></div>
      <div><dt>Stage</dt><dd>Product in development</dd></div>
      ${c.founders.map((f) => `<div><dt>${esc(f.title)}</dt><dd>${esc(f.name)}</dd></div>`).join('')}
    </dl>
    <p class="mt-2"><a class="arrow-link" href="/about/#team">More about the company</a></p>
  </div>
</section>

${ctaBand()}
`
});

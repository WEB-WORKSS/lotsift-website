import { icon, esc, badge, ctaBand } from '../lib.mjs';

const li = (t) => `<li>${icon('check')}<span>${t}</span></li>`;

export default (c) => ({
  path: '/pricing/',
  title: 'Pricing: monthly lot checks, pay per check, and white-label for brokers',
  crumb: 'Pricing',
  description: `How ${c.name} plans to charge: a monthly subscription with a set number of lot checks for dealers and importers, pay-per-check for occasional buyers, and a white-label version or API for brokers and lounges. Prices are not set yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Pricing</span>
    <h1>Priced per lot check, <em>not per car you buy.</em></h1>
    <p class="lede">This is the model we plan to test. Prices aren't set yet, and pilot terms are agreed in writing with each early partner.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <p class="notice">${icon('info')}<span><b>Prices are not set yet.</b> Everything below is a working assumption that pilots will test, and it may change. Nothing is charged today.</span></p>
    <div class="plans mt-3">
      <article class="plan featured">
        <span class="ribbon">First pilots</span>
        <h3>Dealer subscription</h3>
        <p class="for">Used-car dealers and small dealer groups who bid every month.</p>
        <p><b>A monthly subscription with a set number of lot checks</b>, and saved searches with alerts.</p>
        <ul>${li('Damage reading and repair range for each lot')}${li('Rule check and full landed cost')}${li('Resale range and maximum bid')}${li('Watchlist alerts and shortlists')}</ul>
        <a class="btn btn-primary" href="/contact/?plan=dealer">Pilot it on your next run</a>
      </article>
      <article class="plan">
        <h3>Pay per check</h3>
        <p class="for">Independent importers and occasional buyers.</p>
        <p><b>A price for each lot checked</b>, with no monthly fee.</p>
        <ul>${li('The same full check on each lot')}${li('A landed cost you can show a customer')}${li('Buy checks only when you need them')}</ul>
        <a class="btn btn-line" href="/contact/?plan=check">Ask about pay-per-check</a>
      </article>
      <article class="plan">
        <h3>Brokers &amp; lounges ${badge('roadmap')}</h3>
        <p class="for">Auction brokers and lounges serving Nigerian buyers.</p>
        <p><b>Per check or per month</b>, for a white-label version or an API on your own lot pages.</p>
        <ul>${li('Estimates under your own brand')}${li('Landed cost, rules and resale on each lot page')}${li('Planned after the first dealer pilots')}</ul>
        <a class="btn btn-line" href="/contact/?plan=broker">Talk to us</a>
      </article>
      <article class="plan">
        <h3>Lenders &amp; fleet buyers ${badge('roadmap')}</h3>
        <p class="for">Car-loan lenders and companies buying fleet vehicles.</p>
        <p><b>Terms to be agreed</b> for checking whether an import price is fair.</p>
        <ul>${li('Landed cost and resale range for a given car')}${li('Compared with the price you are asked to finance or pay')}${li('Planned after the first dealer pilots')}</ul>
        <a class="btn btn-line" href="/contact/?plan=lender">Register interest</a>
      </article>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Who pays what</span><h2>Where the money comes from.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">${esc(c.name)} revenue streams</caption>
        <thead><tr><th scope="col">Stream</th><th scope="col">Who pays</th><th scope="col">Basis</th><th scope="col">Price</th></tr></thead>
        <tbody>
          <tr><th scope="row">Dealer subscription</th><td>Dealers and importers</td><td>Per month, with a set number of lot checks</td><td>Not set</td></tr>
          <tr><th scope="row">Pay per check</th><td>Occasional buyers</td><td>Per lot checked</td><td>Not set</td></tr>
          <tr><th scope="row">White-label or API</th><td>Brokers and lounges</td><td>Per check or per month</td><td>Not set</td></tr>
          <tr><th scope="row">Price checks</th><td>Lenders and fleet buyers</td><td>To be agreed</td><td>Not set</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">The planned model charges for checks, not a commission on the cars you buy.</p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Why it's worth paying for</span>
      <h2>Cheaper than <em>one bad bid.</em></h2>
    </div>
    <p class="lede">This is our assumption, which pilots will test: one bid on a car that turns out to be flooded, too old to clear, or simply unprofitable can wipe out the margin on several good ones. A month of lot checks has to cost far less than that.</p>
  </div>
</section>

${ctaBand()}
`
});

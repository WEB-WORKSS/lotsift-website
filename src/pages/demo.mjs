import { icon } from '../lib.mjs';
import { URLS } from './shared.mjs';

export default (c) => ({
  path: '/demo/',
  title: 'Live demo on sample auction lots',
  crumb: 'Live demo',
  description: `Try ${c.name} in your browser on sample data: check eight fictional US auction lots for damage, Nigerian import rules, landed cost and resale margin, change the bid, exchange rate and your margin, save searches and build a shortlist.`,
  styles: '<link rel="stylesheet" href="/assets/css/demo.css">',
  scripts: '<script type="module" src="/assets/js/demo.js"></script>',
  body: `
<section class="page-hero demo-hero">
  <div class="container">
    <span class="label">Live demo</span>
    <h1>Price eight auction cars. <em>On sample data.</em></h1>
    <p class="lede">Check eight fictional US auction lots for Nigeria. Open a lot to see the damage reading, the rule check and the landed cost; move the bid and watch the margin change; set your exchange rate and target; save searches; and build a shortlist with a maximum bid for each car.</p>
  </div>
</section>

<section class="demo-section">
  <div class="container">
    <div class="demo-note" role="note">${icon('info')}<p><b>Demo · Sample data.</b> The lots are fictional, and the US auction locations are used only for setting. Fees, shipping, insurance, duty, levy, VAT, clearing charges, repair prices and resale prices are sample figures for illustration, not quotes and not current tariffs. The green surcharge bands and the age and drive-side rules follow 2026 reporting by Legit.ng (<a href="${URLS.legitDuty}" rel="noopener" target="_blank">duties</a>, <a href="${URLS.legitRules}" rel="noopener" target="_blank">rules</a>). No photo is analysed, no auction is queried and no AI runs: every damage reading is pre-set and every explanation comes from a fixed template. Nothing is bid, bought or sent. ${c.name} itself is in development. Your settings and choices are saved only in this browser until you reset.</p></div>
    <div class="demo-app" id="demo-app" aria-live="polite">
      <noscript><div class="card"><h2>The demo needs JavaScript</h2><p>Turn on JavaScript to run it, or read <a href="/how-it-works/">how ${c.name} works</a>.</p></div></noscript>
    </div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="cta">
      <div><h2>Try it on real lots?</h2><p>We're looking for dealers, importers and brokers in Nigeria for our first pilots.</p></div>
      <div class="btn-row"><a class="btn btn-accent" href="/contact/?plan=dealer">Join the pilot ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/contact/?plan=broker">Ask about white-label</a></div>
    </div>
  </div>
</section>
`
});

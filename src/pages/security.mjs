import { icon, esc, badge, ctaBand } from '../lib.mjs';

export default (c) => ({
  path: '/security/',
  title: 'Security, data and honest estimates',
  crumb: 'Security',
  description: `How ${c.name} is designed to keep dealers' searches and bids private, show the rates and dates behind every landed cost, show uncertainty instead of hiding it, and never bid or buy for anyone, with an honest list of what isn't settled yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Security &amp; data</span>
    <h1>Your bids stay yours. <em>Our numbers show their working.</em></h1>
    <p class="lede">Dealers will trust ${esc(c.name)} with what they plan to buy and how much they'll pay, and will spend real money on its estimates. These are the rules it is being designed around. The product is in development, so this page also says plainly what isn't built or settled yet.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Principles</span><h2>Six commitments.</h2><p class="lede">These are design commitments for the product being built, not claims about a running service.</p></div>
    <div class="grid g-2">
      <div class="card"><div class="ico">${icon('lock')}</div><h3>Your bids are private</h3><p>Searches, shortlists and maximum bids belong to your account and are visible only to the people you invite. They are never shown to other dealers, brokers or auctions.</p></div>
      <div class="card"><div class="ico c">${icon('doc')}</div><h3>Every number shows its working</h3><p>Each landed cost lists every fee and tax, the rate used, the exchange rate and the date each was last checked.</p></div>
      <div class="card"><div class="ico">${icon('camera')}</div><h3>Uncertainty is shown</h3><p>Damage that can't be seen is marked as not visible, and lots with flood, fire or engine damage get a wide range and a low-confidence warning.</p></div>
      <div class="card"><div class="ico c">${icon('scale')}</div><h3>You decide and you pay</h3><p>${esc(c.name)} never bids, buys or pays for you, and never holds your money.</p></div>
      <div class="card"><div class="ico">${icon('link')}</div><h3>Auction data used within the rules</h3><p>Lot data will come through brokers or permitted data feeds, in line with the terms of the auctions and brokers involved.</p></div>
      <div class="card"><div class="ico c">${icon('ban')}</div><h3>Not used to train models</h3><p>Your searches, shortlists and bids are not used to train AI models, ours or anyone else's.</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container ai-grid">
    <div>
      <span class="label">The AI</span>
      <h2>What the AI is allowed to do.</h2>
      <p class="lede">We plan to use Amazon Rekognition and Amazon Bedrock to read lot photos and notes, and Amazon Textract to read condition reports and documents. Their jobs are narrow.</p>
    </div>
    <div class="dd">
      <div class="card"><h3>${icon('check')}Allowed</h3><ul><li>Find damaged areas, water lines and missing parts in lot photos.</li><li>Read condition reports, invoices and shipping documents.</li><li>Suggest a repair range from the damage found, using our price tables.</li><li>Explain the cost breakdown and maximum bid in plain words.</li></ul></div>
      <div class="card"><h3>${icon('ban')}Not allowed</h3><ul><li>Set a duty, levy, fee or exchange rate: those come from the dated rate table.</li><li>Decide whether a car passes the import rules: that is a fixed rule.</li><li>Fill in a photo, report or price it doesn't have.</li><li>Bid, buy or promise a profit.</li></ul></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Data handling</span><h2>How data will be handled.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Planned data handling</caption>
        <thead><tr><th scope="col">Data</th><th scope="col">Why it's needed</th><th scope="col">Plan</th></tr></thead>
        <tbody>
          <tr><th scope="row">Account holders' names, emails and phone numbers</th><td>Sign-in and alerts</td><td>Used only to run the service; reviewed under the Nigeria Data Protection Act 2023 before any pilot</td></tr>
          <tr><th scope="row">Searches, shortlists and maximum bids</th><td>Checks, watchlists and alerts</td><td>Private to the account; not shared or used to train models</td></tr>
          <tr><th scope="row">Lot photos and condition reports</th><td>Damage reading</td><td>Obtained through brokers or permitted feeds and stored as received</td></tr>
          <tr><th scope="row">Invoices and shipping documents you upload</th><td>Checking actual costs against estimates</td><td>Private to the account and encrypted</td></tr>
          <tr><th scope="row">Rates, repair prices and resale prices</th><td>Landed cost and margin</td><td>Kept with their source and the date each was checked</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Honest status</span><h2>What isn't built or settled yet.</h2></div>
    <ul class="list-check">
      <li>${icon('clock')}<span><b>The product itself.</b> All features are ${badge('dev')}. ${esc(c.name)} has no customers and has not priced a real lot; only this website and the in-browser demo exist today.</span></li>
      <li>${icon('clock')}<span><b>Accuracy.</b> How close repair and resale estimates come to what dealers really pay and earn hasn't been measured. Pilots will measure it.</span></li>
      <li>${icon('clock')}<span><b>Data sources.</b> Agreements with brokers or data providers for lot data are not in place yet.</span></li>
      <li>${icon('clock')}<span><b>Personal data obligations.</b> What the Nigeria Data Protection Act 2023 requires still has to be reviewed with legal advice.</span></li>
      <li>${icon('clock')}<span><b>Data location and certifications.</b> The AWS Region isn't chosen, and ${esc(c.name)} holds no security certifications today.</span></li>
    </ul>
  </div>
</section>

${ctaBand('Questions about your data?', `Email ${esc(c.email)}. We'd rather answer hard questions now than after launch.`)}
`
});

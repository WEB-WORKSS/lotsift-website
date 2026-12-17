import { icon, esc, badge, ctaBand } from '../lib.mjs';

// [service, purpose]
const SERVICES = [
  ['Amazon Bedrock', 'Reads lot photos and auction notes alongside the other checks, estimates the damage, and explains the cost breakdown and maximum bid in plain words.'],
  ['Amazon Rekognition', 'Detects damaged areas, water lines and missing parts in lot photos.'],
  ['Amazon Textract', 'Reads condition reports, invoices and shipping documents.'],
  ['AWS Lambda', 'Runs the rule check, the landed-cost and margin calculations, the maximum bid and the watchlist alerts.'],
  ['Amazon DynamoDB', 'Stores lots, duty and fee rates, exchange rates, repair price tables and resale prices, each with the date it was checked.'],
  ['Amazon S3', 'Stores lot photos and reports as received.'],
  ['Amazon API Gateway', 'Serves the dealer web app, and later the white-label version and API for brokers.'],
  ['Amazon Cognito', 'Sign-in for dealers and their staff, with each account\'s searches and bids kept private.'],
  ['AWS KMS', 'Manages the keys that encrypt stored data.'],
  ['Amazon EventBridge Scheduler', 'Runs regular rate-table checks and watchlist matching on new lots.'],
  ['Amazon SES', 'Sends watchlist alerts and account emails.'],
  ['Amazon CloudWatch + AWS CloudTrail', 'Monitoring and alarms for the service, and a record of administrative actions.']
];
const FROM_CONCEPT = 7;

export default (c) => ({
  path: '/technology/',
  title: 'Technology: proposed architecture on AWS',
  crumb: 'Technology',
  description: `The architecture ${c.name} proposes to build on AWS: Amazon Bedrock and Amazon Rekognition to read lot photos and estimate damage, Amazon Textract for condition reports, AWS Lambda for landed cost and margin, and DynamoDB, S3 and API Gateway behind the dealer app. Nothing is deployed yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Technology</span>
    <h1>A proposed architecture <em>for pricing auction cars.</em></h1>
    <p class="lede">${esc(c.name)} is in development. This is the architecture we plan to build on AWS. Every service below is proposed: none is deployed or tested yet, and we'll update this page as that changes.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Status</span><h2>Where each piece stands.</h2></div>
    <div class="grid g-3">
      <div class="card"><h3>Deployed and tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Configured, not yet tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Proposed</h3><p class="muted mb-0">All ${SERVICES.length} services listed on this page.</p></div>
    </div>
    <p class="table-note">This public website is a static site and does not run on the architecture below. The demo runs entirely in your browser: no photo is analysed, no auction is queried, no AI runs, and nothing is uploaded or sent.</p>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Architecture</span><h2>How a lot would be checked.</h2></div>
    <figure class="arch">
      <svg viewBox="0 0 980 520" role="img" aria-labelledby="arch-t arch-d" font-family="IBM Plex Sans, sans-serif">
        <title id="arch-t">Proposed ${esc(c.name)} architecture on AWS</title>
        <desc id="arch-d">Dealers use a web app, and later brokers' lot pages connect, through Amazon API Gateway with sign-in through Amazon Cognito. AWS Lambda runs the checks. Lot data comes from brokers or permitted data feeds. Lambda uses Amazon Rekognition to find damage in lot photos, Amazon Textract to read condition reports and documents, and Amazon Bedrock to estimate damage and explain costs. Photos and reports are stored in Amazon S3, encrypted with AWS KMS, and lots, rates, repair prices and resale prices are kept in Amazon DynamoDB. Amazon EventBridge Scheduler runs rate checks and watchlist matching, and Amazon SES emails alerts to dealers. CloudWatch and CloudTrail provide monitoring and audit.</desc>
        <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="#5d6878"/></marker></defs>
        <g fill="#fff" stroke="#b8bfb6" stroke-width="1.5">
          <rect x="20" y="40" width="160" height="66" rx="10"/><rect x="20" y="150" width="160" height="66" rx="10"/><rect x="20" y="260" width="160" height="66" rx="10" stroke-dasharray="5 4"/><rect x="20" y="380" width="160" height="66" rx="10"/>
          <rect x="220" y="150" width="170" height="66" rx="10"/>
          <rect x="425" y="20" width="170" height="66" rx="10" fill="#e3e9fb"/>
          <rect x="425" y="146" width="170" height="70" rx="10"/>
          <rect x="640" y="10" width="320" height="62" rx="10"/><rect x="640" y="84" width="320" height="62" rx="10"/><rect x="640" y="158" width="320" height="62" rx="10"/><rect x="640" y="232" width="320" height="62" rx="10"/><rect x="640" y="306" width="320" height="62" rx="10"/>
          <rect x="220" y="400" width="375" height="62" rx="10"/><rect x="640" y="400" width="320" height="62" rx="10"/>
        </g>
        <g font-size="14" font-weight="700" fill="#121a26">
          <text x="100" y="70" text-anchor="middle">Dealer web app</text><text x="100" y="180" text-anchor="middle">Paste a lot</text><text x="100" y="290" text-anchor="middle">Broker lot pages</text><text x="100" y="410" text-anchor="middle">Dealers</text>
          <text x="305" y="180" text-anchor="middle">API Gateway</text>
          <text x="510" y="48" text-anchor="middle">Lot data</text>
          <text x="510" y="178" text-anchor="middle">AWS Lambda</text>
          <text x="800" y="38" text-anchor="middle">Amazon Rekognition</text>
          <text x="800" y="112" text-anchor="middle">Amazon Textract</text>
          <text x="800" y="186" text-anchor="middle">Amazon Bedrock</text>
          <text x="800" y="260" text-anchor="middle">Amazon S3 + AWS KMS</text>
          <text x="800" y="334" text-anchor="middle">Amazon DynamoDB</text>
          <text x="407" y="428" text-anchor="middle">EventBridge Scheduler + Amazon SES</text>
          <text x="800" y="428" text-anchor="middle">Cognito · CloudWatch · CloudTrail</text>
        </g>
        <g font-size="12" fill="#5d6878">
          <text x="100" y="90" text-anchor="middle">checks, shortlists, watchlists</text>
          <text x="100" y="200" text-anchor="middle">lot link or lot number</text>
          <text x="100" y="310" text-anchor="middle">white-label or API, later</text>
          <text x="100" y="430" text-anchor="middle">alerts by email</text>
          <text x="305" y="200" text-anchor="middle">app and API access</text>
          <text x="510" y="68" text-anchor="middle">via brokers or permitted feeds</text>
          <text x="510" y="198" text-anchor="middle">rules · landed cost · max bid</text>
          <text x="800" y="58" text-anchor="middle">damage areas, water lines, missing parts</text>
          <text x="800" y="132" text-anchor="middle">condition reports, invoices, shipping docs</text>
          <text x="800" y="206" text-anchor="middle">damage estimate, plain-words explanation</text>
          <text x="800" y="280" text-anchor="middle">lot photos and reports</text>
          <text x="800" y="354" text-anchor="middle">lots, rates, repair and resale prices</text>
          <text x="407" y="448" text-anchor="middle">rate checks, watchlist matching, alerts</text>
          <text x="800" y="448" text-anchor="middle">sign-in, monitoring, audit</text>
        </g>
        <g stroke="#5d6878" stroke-width="1.6" fill="none" marker-end="url(#ah)">
          <path d="M180 73 C200 73 200 170 218 172"/>
          <path d="M180 183 L218 183"/>
          <path d="M180 293 C200 293 200 196 218 194" stroke-dasharray="5 4"/>
          <path d="M390 183 L423 181"/>
          <path d="M510 86 L510 144"/>
          <path d="M595 160 C618 160 618 41 638 41"/><path d="M595 168 C620 168 620 115 638 115"/><path d="M595 181 L638 189"/><path d="M595 194 C620 194 620 263 638 263"/><path d="M595 206 C618 206 618 337 638 337"/>
          <path d="M510 398 L510 218"/>
          <path d="M220 431 C200 431 200 415 182 413"/>
        </g>
        <g fill="#2346b8" font-size="11" font-weight="700"><text x="20" y="500">All services: Proposed · Shaded: outside data source · Dashed: future connection · Region to be confirmed</text></g>
      </svg>
    </figure>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Services</span><h2>What each service is for.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Proposed AWS services and their purpose</caption>
        <thead><tr><th scope="col">Service</th><th scope="col">Purpose in ${esc(c.name)}</th><th scope="col">Status</th></tr></thead>
        <tbody>${SERVICES.map(([s, p]) => `<tr><th scope="row">${esc(s)}</th><td>${esc(p)}</td><td>${badge('proposed')}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    <p class="table-note">The first ${FROM_CONCEPT} services are the core of the plan. The rest cover sign-in, encryption, scheduling, email and monitoring.</p>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">Design choices</span><h2>Why it's shaped this way.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('calc')}</div><h3>Arithmetic isn't AI</h3><p>Duties, fees, exchange rates and the maximum bid are worked out in Lambda from a dated rate table. Bedrock explains the result; it doesn't set a tax rate.</p></div>
      <div class="card reveal"><div class="ico">${icon('camera')}</div><h3>Show what can't be seen</h3><p>Each damage reading is marked as seen, likely or not visible, and the repair estimate is a range with a confidence level.</p></div>
      <div class="card reveal"><div class="ico">${icon('user')}</div><h3>You make the bid</h3><p>${esc(c.name)} suggests a limit and explains it. It never bids, buys or pays on anyone's behalf.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Open questions</span><h2>What we still have to prove.</h2></div>
    <div class="grid g-2">
      <div class="card"><h3>Damage accuracy</h3><p class="muted mb-0">Auction photos hide some damage, especially engine, electrics and flood. We haven't measured how close the repair estimates come to what dealers really pay; pilots will.</p></div>
      <div class="card"><h3>Auction data access</h3><p class="muted mb-0">Auction houses' terms may limit automated reading of lot pages. We plan to partner with brokers or use permitted data feeds rather than scrape.</p></div>
      <div class="card"><h3>Rates that move</h3><p class="muted mb-0">Duties, levies and exchange rates changed several times in 2026. Keeping the rate table current, and dated, is ongoing work.</p></div>
      <div class="card"><h3>A Nigerian price index</h3><p class="muted mb-0">Resale prices are scattered across listings and dealers. Building a reliable index for each model and year is core work, and the AWS Region for data isn't chosen yet.</p></div>
    </div>
  </div>
</section>

${ctaBand('Build it with us', 'We are looking for dealers, importers and brokers in Nigeria willing to compare our estimates with what their cars really cost and sold for.')}
`
});

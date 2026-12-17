import { esc } from '../lib.mjs';

export default (c) => ({
  path: '/contact/',
  title: 'Join the pilot',
  crumb: 'Contact',
  description: `Pilot ${c.name} on your next US auction run, ask about pay-per-check, talk to us about a white-label version for brokers and lounges, or register interest in price checks for lenders and fleet buyers. Get in touch.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Contact</span>
    <h1>Join the pilot.</h1>
    <p class="lede">Tell us how you buy cars from US auctions and what you need to know before you bid. ${c.name} is in development, so we're talking now with the dealers, importers and brokers for our first pilots in Nigeria.</p>
  </div>
</section>

<section class="section">
  <div class="container contact-grid">
    <form class="card" id="contact-form" novalidate data-email="${esc(c.email)}" data-endpoint="${esc(c.formEndpoint)}" aria-describedby="form-intro">
      <p id="form-intro" class="small muted" style="margin-bottom:22px">Fields marked * are required. We use your details only to reply to you. See our <a href="/privacy/">Privacy Policy</a>.</p>
      <div class="form-grid">
        <div class="field"><label for="f-name">Your name *</label><input id="f-name" name="name" autocomplete="name" required data-err="Please enter your name."><span class="err" id="f-name-err" aria-live="polite"></span></div>
        <div class="field"><label for="f-email">Email *</label><input id="f-email" name="email" type="email" autocomplete="email" required data-err="Please enter a valid email address."><span class="err" id="f-email-err" aria-live="polite"></span></div>
        <div class="field"><label for="f-company">Business name *</label><input id="f-company" name="company" autocomplete="organization" required data-err="Please enter your business name."><span class="err" id="f-company-err" aria-live="polite"></span></div>
        <div class="field"><label for="f-role">You are</label>
          <select id="f-role" name="role"><option value="">Choose one</option><option>Used-car dealer</option><option>Independent importer</option><option>Small dealer group</option><option>Auction broker or lounge</option><option>Car-loan lender</option><option>Fleet buyer</option><option>Other</option></select></div>
        <div class="field"><label for="f-plan">Interested in</label>
          <select id="f-plan" name="plan"><option value="dealer">A dealer subscription pilot</option><option value="check">Pay per check</option><option value="broker">White-label or API for brokers</option><option value="lender">Price checks for lenders or fleets</option><option value="other">Something else</option></select></div>
        <div class="field"><label for="f-segment">Where you're based</label>
          <select id="f-segment" name="segment"><option value="">Choose one</option><option>Lagos</option><option>Abuja</option><option>Port Harcourt</option><option>Elsewhere in Nigeria</option><option>Elsewhere in West Africa</option><option>Outside West Africa</option></select></div>
        <div class="field full"><label for="f-sites">How many cars do you import a month? <span class="hint">(optional)</span></label>
          <select id="f-sites" name="sites"><option value="">Choose one</option><option>1 to 3</option><option>4 to 10</option><option>11 to 30</option><option>More than 30</option><option>We broker or finance rather than import</option></select></div>
        <div class="field full"><label for="f-message">Anything else? <span class="hint">(optional)</span></label><textarea id="f-message" name="message"></textarea></div>
        <div class="hp" aria-hidden="true"><label for="f-hp">Leave this empty</label><input id="f-hp" name="company_website" tabindex="-1" autocomplete="off"></div>
        <div class="field full"><label class="check"><input type="checkbox" id="f-consent" name="consent" value="yes" required data-err="Please agree so we can reply to you."><span>I agree that ${esc(c.name)} may use these details to reply to my request, as described in the <a href="/privacy/">Privacy Policy</a>. *</span></label><span class="err" id="f-consent-err" aria-live="polite"></span></div>
      </div>
      <div class="btn-row mt-2"><button class="btn btn-primary" type="submit">Send request</button></div>
      <div class="form-status" id="form-status" role="status" tabindex="-1"></div>
    </form>
    <aside>
      <div class="card">
        <h2 style="font-size:1.6rem">Email us directly</h2>
        <p><a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
        ${c.address ? `<p class="muted">${esc(c.address)}</p>` : ''}
        <hr class="rule" style="margin:20px 0">
        <h3 style="font-size:1.05rem">What happens next</h3>
        <ol style="padding-left:1.2em;color:var(--ink-2);margin:0">
          <li style="margin-bottom:8px">We reply by email and arrange a call.</li>
          <li style="margin-bottom:8px">We agree which lots a pilot would check, and how we'll compare the estimates with what your cars really cost and sold for.</li>
          <li>If it's a fit, we agree pilot terms in writing. Prices aren't set yet.</li>
        </ol>
      </div>
      <div class="card mt-2"><h3 style="font-size:1.05rem">Please don't send payment or customer details</h3><p class="muted">Auction account logins, payment details and your customers' personal details don't belong in this form or a first email. Lot numbers and cars you're interested in are fine.</p><a class="arrow-link" href="/demo/">Try the demo on sample lots</a></div>
    </aside>
  </div>
</section>
`
});

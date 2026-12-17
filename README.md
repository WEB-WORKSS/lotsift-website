# Lotsift website

A static multi-page site, plus an in-browser demo that prices eight fictional US auction cars for import to Nigeria. There is no framework and there are no dependencies. The build needs Node 18 or later.

```
npm run build     # writes dist/ and runs QA checks (links, anchors, one h1 per page, no placeholder text)
npm run preview   # serves dist/ at http://localhost:4332 with clean URLs and the 404 page
```

## Where things live

| Path | What |
|---|---|
| `src/config.json` | **All company facts**: name, domain, email, founders, legal name, address and form endpoint. Blank fields are left off the site; nothing is filled in for them. A founder added here appears on the home page, the About page, the footer and the structured data. |
| `src/pages/*.mjs` | One file per route. The published industry figures and their sources are in `src/pages/shared.mjs`. |
| `src/lib.mjs` | The layout (head, SEO, JSON-LD, header, footer), icons, logo and product visuals. |
| `src/assets/js/model.js` | The sample data and calculations: eight fictional lots (S-40118 to S-40954) with pre-set damage readings, the rule check (12-year age limit, left-hand drive, engine-size surcharge), sample fees, shipping, duty, levy, VAT and clearing rates, repair and resale ranges, the landed-cost and maximum-bid calculation, two sample saved searches and the plain-words explanation template. It is shared by the build (for the page visuals) and the demo. No photo is analysed, no auction is queried and no AI runs. |
| `src/assets/js/demo.js` | The `/demo` app, with four views:<ul><li>lots (`#/lots`): all eight lots with verdicts, settings (exchange rate, target margin, cautious or typical view) and a box to paste a lot number</li><li>one lot (`#/lot/L1` to `#/lot/L8`): damage reading, rule check, bid slider, landed-cost ledger, shortlist or pass</li><li>watchlist (`#/watch`): saved searches and the lots that match them</li><li>shortlist (`#/shortlist`): chosen lots with max bid, all-in cost and expected profit</li></ul>State is kept in `localStorage` under `lotsift-demo-v1`. |
| `src/assets/css/` | `site.css` (the design system) and `demo.css`. |
| `infra/contact-form/` | An optional AWS Lambda + Amazon SES handler for the contact form. |
| `tools/og.html` | The source for `og-image.png` (1200×630). |

## Routes

| Route | Anchors or parameters |
|---|---|
| `/` | `#team` |
| `/product/` | `#damage-reading`, `#rule-check`, `#landed-cost`, `#resale-margin`, `#watchlist` |
| `/how-it-works/` | |
| `/solutions/` | `#dealers`, `#importers`, `#brokers`, `#lenders-fleets` |
| `/technology/` | |
| `/security/` | |
| `/pricing/` | |
| `/about/` | `#team` |
| `/demo/` | `#/lots`, `#/lot/L1`…`#/lot/L8`, `#/watch`, `#/shortlist` |
| `/contact/` | `?plan=dealer`, `check`, `broker`, `lender` or `other` |
| `/privacy/` | |
| `/terms/` | |
| `404.html` | |

## Rebuilding the share image

Open `tools/og.html` in a headless browser at 1200×630 and save a screenshot to `src/assets/img/og-image.png`. With Microsoft Edge on Windows:

```
msedge --headless=new --disable-gpu --hide-scrollbars --window-size=1200,630 --virtual-time-budget=4000 --screenshot=<full path>\src\assets\img\og-image.png file:///<full path>/tools/og.html
```

The figures on the card are those of sample lot S-40118 at the demo's default settings. If you change the sample rates in `model.js`, update the card too.

## Deploying

### Vercel

1. Import the repo. `vercel.json` already sets the build command (`node build.mjs`) and the output directory (`dist`), so there is nothing else to configure.
2. Under Project → Settings → Domains, add **both** `www.<domain>` and `<domain>`.
3. Wait until both show a valid certificate.

If your DNS is on Cloudflare, keep these records set to **DNS only** (grey cloud).

### AWS Amplify Hosting

- Build command: `node build.mjs`
- Output directory: `dist`
- Add a 404 rewrite: source `/<*>`, target `/404.html`, type 404.

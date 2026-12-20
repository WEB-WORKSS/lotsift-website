# Lotsift website: handoff

This site was built from *Lotsift: Business concept*. The items below each need a real fact, a decision or a check before the site goes live or before you apply to AWS Activate.

## 1. Must confirm before publishing

Change these in `src/config.json`, then run `node build.mjs`.

| Item | Current value | Why it matters |
|---|---|---|
| **Founders** | Ayodeji Ayodele, Founder & CEO | You named the founder; the title "Founder & CEO" is my default, so correct it if needed. The name appears on the home page, About (`#team`), the footer and the structured data. A LinkedIn URL, photo and short bio are optional; add them in `src/config.json`. |
| **Domain** | `lotsift.site` | Registered in your Spaceship account on 17 Dec 2026 (an earlier check had shown it as taken, before it reached your account). Auto-renew is **off**; it expires 17 Dec 2027. It has no web records yet, so the address does not open a site until it is connected to Vercel. |
| **Business email** | `ayodeji@lotsift.site` | Chosen by you on 20 Dec 2026. Not set up yet: create the mailbox (or forwarding) on `lotsift.site` before using it on forms or the AWS application. |
| **Company LinkedIn** | https://www.linkedin.com/company/lotsift/ | Shown under the founder's name, in the footer and in the structured data. Make sure the page exists at exactly this URL. |
| **Legal entity and country** | none | These are shown once provided. Until a country is set, the Terms have no governing-law clause. |
| **Name** | Lotsift | Similar names exist in nearby fields (for example Sift, LotLinx and LeadSift). A trademark check is advisable. |

## 2. Decisions and checks

- **Estimates, not advice (most important).** Dealers will put real money on the maximum bid. The site says throughout that damage readings, repair ranges, landed cost and resale prices are estimates with a stated confidence, that flood, fire and hidden-damage lots should be inspected, that rates change and are shown with the date they were checked, and that the bid is always the dealer's own decision. The Terms have a section "Estimates are a guide; the bid is yours". Have a lawyer review this, along with the Privacy Policy and the rest of the Terms.
- **Rules and rates change often.** Nigeria's import levy, the green surcharge and the age limit all changed or were announced in 2026. The site gives the rules as reported by Legit.ng and says the product will keep a dated rate table. Before launch, confirm current rates with the Nigeria Customs Service or a licensed clearing agent.
- **Auction data access.** The concept assumes lot photos and condition reports can be read from pasted lot links. Check each auction's and broker's terms of use (scraping, photo reuse and account sharing) before building this; the site names no auction company.
- **Accuracy.** The site claims no accuracy figure. It says how close the damage, repair and resale estimates come to real outcomes has not been measured and will be measured in pilots. The open questions on `/technology` say the same.
- **Prices.** The concept's prices are assumptions, and the site says **prices are not set**. Four plans are shown:
  - dealer subscription (`?plan=dealer`), the featured plan
  - pay per check (`?plan=check`)
  - brokers and lounges, white-label and API, marked *Roadmap* (`?plan=broker`)
  - lenders and fleet buyers, price check, marked *Roadmap* (`?plan=lender`)
- **AWS status.** The concept's services are all marked *Proposed*:
  - Bedrock
  - Rekognition
  - Textract
  - Lambda
  - DynamoDB
  - S3
  - API Gateway

  I added five more, also *Proposed*:
  - Cognito (sign-in for dealers and staff)
  - KMS (encryption keys)
  - EventBridge Scheduler (rate-table checks and watchlist matching)
  - SES (watchlist alerts and account emails)
  - CloudWatch + CloudTrail (monitoring and audit)

  Make your Activate application match this list, or tell me what to change. The data Region is listed as an open question.
- **Commitments not in the concept.** These are labelled on `/security` as design commitments. Confirm you are happy to stand behind them:
  - searches, shortlists and maximum bids are private to the account and never shown to other dealers, brokers or auctions
  - Lotsift never bids, buys or pays for a dealer, and never holds their money
  - every landed cost shows each fee, rate, exchange rate and the date each was checked
  - lot data comes only through brokers or permitted feeds, within the auctions' and brokers' terms
  - searches, shortlists and bids are not used to train AI models
  - the AI never sets a rate, decides the import rules, fills in missing data, or promises a profit
- **Roadmap items.** White-label and API for brokers, a price check for lenders, and document reading are marked *Roadmap*.
- **Vercel domains.** Add both `www.` and the bare domain, and confirm that both certificates are issued.

## 3. Content choices made for accuracy

**Figures used.** Each was checked against the linked page on 17 Dec 2026, and the site says they describe the industry, not Lotsift:

- **₦972.96bn** of vehicle imports in the first nine months of 2026, up 95.3% (Nairametrics, Dec 2026).
- **58,870** vehicles imported in Q1 2026, up from 35,262 (BusinessDay, May 2026).
- The import levy cut from **15% to 5%**, announced in June 2026, and the green surcharge of **2%** for 2,000–3,999cc and **4%** for 4,000cc and above (Legit.ng, Jul 2026).
- The **12-year** age limit counted from the year of manufacture, and the left-hand-drive requirement (Legit.ng, Aug 2026).
- A 2022 BusinessDay interview about salvage imports, quoted as that person's view, with the year shown.

**Not used:**

- An 87.1% US share of imports: it applies to one sub-category only, so it was left out.
- A Guardian article that could not be opened for checking.
- Competitor names. The comparison table compares ways of working instead: broker lot pages, clearing agents and spreadsheets, and US vehicle history reports.

**The demo** says on screen that everything in it is fictional:

- eight fictional lots, with US auction locations (Houston, Newark, Savannah, Atlanta) used only for setting
- **sample rates**: auction fees, US$100 gate fee, US$250 broker fee, towing US$200–350, shipping US$1,150 (sedan) and US$1,450 (SUV), 1% insurance, 10% duty, 5% levy, 7.5% VAT, clearing ₦850k–₦1m, and an exchange rate of ₦1,450 to $1 the user can change; none are quotes or current tariffs
- repair and resale ranges that are samples, not market data
- damage readings that are pre-set, with no photo analysed, no auction queried and no AI; the explanations come from a fixed template
- nothing bid, bought or sent

## 4. Consistency across pages

Every page and all the metadata read from `config.json`. These facts are the same everywhere:

- Lotsift · www.lotsift.site · ayodeji@lotsift.site
- founded 2026 · product in development · no customers · first market Nigeria
- AWS services proposed only · prices not set · estimates are a guide; the bid is the dealer's

The build fails if it finds a broken internal link, a missing anchor, more than one `<h1>` on a page, or placeholder text.

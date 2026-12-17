// Lotsift demo model, shared by the site build (Node) and the in-browser demo.
// Everything here is SAMPLE DATA. The lots are fictional. The auction fees,
// towing, shipping, insurance, tax rates, clearing charges, exchange rate,
// repair prices and resale prices are illustrative assumptions, not quotes and
// not current Customs tariffs. No photo is analysed and no auction is queried.

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const YEAR = 2026;
export const MAX_AGE = 12;
export const DEFAULTS = { fx: 1450, margin: 12, basis: 'cautious' };

/* ---------------- Sample rates ---------------- */
export const RATES = {
  gate: 100, broker: 250, insurance: 0.01,
  tow: { 'Houston, TX': 250, 'Newark, NJ': 300, 'Savannah, GA': 200, 'Atlanta, GA': 350 },
  ship: { sedan: 1150, suv: 1450 },
  duty: 0.10, levy: 0.05, vat: 0.075,
  clearing: { sedan: 850000, suv: 1000000 }
};
export function auctionFee(bid) {
  if (bid < 1000) return 300;
  if (bid < 3000) return 500;
  if (bid < 6000) return 650;
  if (bid < 10000) return 800;
  return Math.round(bid * 0.08);
}
// Green surcharge as reported for 2026: 2% for 2,000-3,999cc, 4% for 4,000cc and above.
export const surchargeRate = (cc) => (cc >= 4000 ? 0.04 : cc >= 2000 ? 0.02 : 0);

/* ---------------- Sample lots ---------------- */
// damage.areas: [part, what the reading says, confidence: seen | likely | hidden]
export const LOTS = [
  { id: 'L1', lot: 'S-40118', year: 2017, make: 'Toyota', model: 'Camry SE', body: 'sedan', cc: 2494, lhd: true, loc: 'Houston, TX', odo: '68,214 mi', run: 'Starts and drives, per the seller', photos: 14, bid: 3200,
    damage: { type: 'front', label: 'Front end', conf: 'medium', areas: [['Front bumper cover', 'Cracked, replace', 'seen'], ['Bonnet', 'Buckled, replace', 'seen'], ['Left headlight', 'Broken, replace', 'seen'], ['Radiator support', 'Bent at the left corner', 'likely'], ['Radiator and condenser', 'Behind the bumper, not visible', 'hidden']] },
    repair: [1200000, 2000000], resale: [15500000, 17000000] },
  { id: 'L2', lot: 'S-40542', year: 2018, make: 'Lexus', model: 'RX 350', body: 'suv', cc: 3456, lhd: true, loc: 'Newark, NJ', odo: '54,930 mi', run: 'Starts and drives, per the seller', photos: 16, bid: 9800,
    damage: { type: 'rear', label: 'Rear end', conf: 'high', areas: [['Rear bumper cover', 'Pushed in, replace', 'seen'], ['Tailgate', 'Dented, repair', 'seen'], ['Right tail light', 'Cracked, replace', 'seen'], ['Rear body panel', 'Minor, repair', 'likely']] },
    repair: [1600000, 2600000], resale: [35000000, 38500000] },
  { id: 'L3', lot: 'S-40731', year: 2016, make: 'Honda', model: 'Accord EX', body: 'sedan', cc: 2356, lhd: true, loc: 'Houston, TX', odo: '91,580 mi', run: 'Does not start, per the seller', photos: 11, bid: 2100,
    damage: { type: 'flood', label: 'Flood', conf: 'low', areas: [['Water line on door cards', 'About 40 cm up the doors', 'seen'], ['Carpets and seats', 'Stained, replace', 'seen'], ['Wiring and control units', 'Water damage likely, not visible', 'hidden'], ['Engine and gearbox', 'Unknown until inspected', 'hidden']] },
    repair: [1500000, 5500000], resale: [13500000, 15500000] },
  { id: 'L4', lot: 'S-40209', year: 2012, make: 'Toyota', model: 'Sienna LE', body: 'suv', cc: 3456, lhd: true, loc: 'Atlanta, GA', odo: '142,700 mi', run: 'Starts and drives, per the seller', photos: 12, bid: 1900,
    damage: { type: 'rear', label: 'Rear end', conf: 'high', areas: [['Rear bumper cover', 'Cracked, replace', 'seen'], ['Tailgate', 'Dented, repair', 'seen']] },
    repair: [800000, 1300000], resale: [12000000, 14000000] },
  { id: 'L5', lot: 'S-40866', year: 2019, make: 'Toyota', model: 'Corolla LE', body: 'sedan', cc: 1798, lhd: true, loc: 'Savannah, GA', odo: '47,105 mi', run: 'Starts and drives, per the seller', photos: 15, bid: 3900,
    damage: { type: 'side', label: 'Left side', conf: 'high', areas: [['Front left door', 'Dented, replace skin', 'seen'], ['Rear left door', 'Scraped, repair', 'seen'], ['Left mirror', 'Broken, replace', 'seen'], ['Door hinge pillar', 'No sign of damage', 'likely']] },
    repair: [700000, 1200000], resale: [15200000, 16400000] },
  { id: 'L6', lot: 'S-40377', year: 2020, make: 'Ford', model: 'Explorer XLT', body: 'suv', cc: 2261, lhd: true, loc: 'Atlanta, GA', odo: '38,460 mi', run: 'Does not start, per the seller', photos: 10, bid: 2600,
    damage: { type: 'fire', label: 'Engine fire', conf: 'low', areas: [['Engine bay', 'Burnt hoses and wiring', 'seen'], ['Bonnet', 'Paint blistered, replace', 'seen'], ['Engine', 'May need replacing, not visible', 'hidden'], ['Dashboard wiring', 'Heat damage possible', 'hidden']] },
    repair: [5500000, 10000000], resale: [18000000, 22000000] },
  { id: 'L7', lot: 'S-40954', year: 2016, make: 'Jeep', model: 'Wrangler Unlimited (right-hand drive)', body: 'suv', cc: 3604, lhd: false, loc: 'Newark, NJ', odo: '73,300 mi', run: 'Starts and drives, per the seller', photos: 13, bid: 4700,
    damage: { type: 'front', label: 'Front end', conf: 'medium', areas: [['Front bumper', 'Bent, replace', 'seen'], ['Grille', 'Cracked, replace', 'seen'], ['Radiator', 'Not visible', 'hidden']] },
    repair: [1100000, 1800000], resale: [21000000, 24000000] },
  { id: 'L8', lot: 'S-40613', year: 2017, make: 'Honda', model: 'CR-V EX', body: 'suv', cc: 1498, lhd: true, loc: 'Savannah, GA', odo: '61,870 mi', run: 'Starts and drives, per the seller', photos: 15, bid: 7400,
    damage: { type: 'hail', label: 'Hail dents', conf: 'high', areas: [['Roof', 'Many small dents, paintless repair', 'seen'], ['Bonnet', 'Small dents, paintless repair', 'seen'], ['Glass', 'No cracks seen', 'seen']] },
    repair: [400000, 800000], resale: [19000000, 21000000] }
];
export const lotById = (id) => LOTS.find((l) => l.id === id);
export const lotName = (l) => `${l.year} ${l.make} ${l.model}`;
export const DAMAGE_TYPES = [['front', 'Front'], ['rear', 'Rear'], ['side', 'Side'], ['hail', 'Hail'], ['flood', 'Flood'], ['fire', 'Fire']];
export const MAKES = [...new Set(LOTS.map((l) => l.make))].sort();

/* ---------------- Formatting ---------------- */
const commas = (n) => String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
export const usd = (n) => `${n < 0 ? '−' : ''}$${commas(n)}`;
export const ngnFull = (n) => `${n < 0 ? '−' : ''}₦${commas(n)}`;
export const ngn = (n) => {
  const a = Math.abs(n), s = n < 0 ? '−' : '';
  if (a >= 1e6) return `${s}₦${(a / 1e6).toFixed(2)}m`;
  return `${s}₦${Math.round(a / 1000)}k`;
};
const r1k = (n) => Math.round(n / 1000) * 1000;
export const fmtPct = (m) => `${m < 0 ? '−' : ''}${Math.abs(Math.round(m * 10) / 10)}%`;
const pct = (x) => `${Math.round(x * 1000) / 10}%`.replace('.0%', '%');

/* ---------------- Rule check ---------------- */
export function rules(l) {
  const age = YEAR - l.year, sr = surchargeRate(l.cc);
  const out = [
    { key: 'age', state: age <= MAX_AGE ? 'ok' : 'fail', title: 'Age limit',
      text: age <= MAX_AGE ? `${l.year} model, ${age} years from its year of manufacture: inside the ${MAX_AGE}-year limit.` : `${l.year} model, ${age} years from its year of manufacture. Used cars more than ${MAX_AGE} years old are on the import prohibition list.` },
    { key: 'drive', state: l.lhd ? 'ok' : 'fail', title: 'Drive side',
      text: l.lhd ? 'Left-hand drive.' : 'Right-hand drive. Cars for normal registration in Nigeria generally have to be left-hand drive.' },
    { key: 'engine', state: sr ? 'info' : 'ok', title: 'Engine size',
      text: sr ? `${commas(l.cc)}cc engine: a ${pct(sr)} green surcharge applies and is in the landed cost.` : `${commas(l.cc)}cc engine: under 2,000cc, so no green surcharge.` }
  ];
  if (l.damage.conf === 'low') out.push({ key: 'hidden', state: 'warn', title: 'Hidden damage',
    text: `${l.damage.label} damage often hides problems photos can't show. The repair range is wide and the estimate has low confidence.` });
  return out;
}
export const importable = (l) => rules(l).every((r) => r.state !== 'fail');

/* ---------------- Landed cost, margin and maximum bid ---------------- */
export function costs(l, s, bid) {
  const fee = auctionFee(bid) + RATES.gate;
  const ins = Math.round(bid * RATES.insurance);
  const tow = RATES.tow[l.loc], ship = RATES.ship[l.body];
  const cifUsd = bid + fee + RATES.broker + tow + ship + ins;
  const cif = r1k(cifUsd * s.fx);
  const sr = surchargeRate(l.cc);
  const duty = r1k(cif * RATES.duty), levy = r1k(cif * RATES.levy), surcharge = r1k(cif * sr);
  const vat = r1k((cif + duty + levy + surcharge) * RATES.vat);
  const clearing = RATES.clearing[l.body];
  const landed = cif + duty + levy + surcharge + vat + clearing;
  const cautious = s.basis === 'cautious';
  const repair = cautious ? l.repair[1] : r1k((l.repair[0] + l.repair[1]) / 2);
  const resale = cautious ? l.resale[0] : r1k((l.resale[0] + l.resale[1]) / 2);
  const total = landed + repair, profit = resale - total;
  return { bid, fee, ins, tow, ship, cifUsd, cif, sr, duty, levy, surcharge, vat, clearing, landed, repair, resale, total, profit, margin: (profit / total) * 100 };
}

export function maxBid(l, s) {
  if (!importable(l)) return null;
  let best = null;
  for (let b = 0; b <= 40000; b += 25) if (costs(l, s, b).margin >= s.margin) best = b;
  return best !== null && best >= 500 ? best : null;
}

export const VERDICT = {
  bid: ['v-pass', 'Worth bidding'],
  over: ['v-warn', 'Over your max bid'],
  pass: ['v-fail', 'Pass'],
  blocked: ['v-fail', 'Not importable']
};
export function verdict(l, s, bid = l.bid) {
  if (!importable(l)) return 'blocked';
  const m = maxBid(l, s);
  if (m === null) return 'pass';
  return bid <= m ? 'bid' : 'over';
}
export const verdictChip = (k) => `<span class="verdict ${VERDICT[k][0]}">${VERDICT[k][1]}</span>`;
export const basisLabel = (s) => (s.basis === 'cautious' ? 'cautious: highest repair, lowest resale' : 'typical: middle of each range');

/* ---------------- Watchlist ---------------- */
export const SAMPLE_WATCH = [
  { id: 'W1', name: 'Toyota sedans, light damage', make: 'Toyota', body: 'sedan', minYear: 2015, damage: ['front', 'rear', 'side', 'hail'], maxTotal: 18000000 },
  { id: 'W2', name: 'SUVs under ₦45m all-in', make: 'any', body: 'suv', minYear: 2016, damage: ['front', 'rear', 'side', 'hail'], maxTotal: 45000000 }
];
export function watchMatches(w, s) {
  return LOTS.filter((l) => (w.make === 'any' || l.make === w.make) && (w.body === 'any' || l.body === w.body) && l.year >= w.minYear && w.damage.includes(l.damage.type))
    .map((l) => { const v = verdict(l, s), c = costs(l, s, l.bid); return { l, v, c, alert: v === 'bid' && c.total <= w.maxTotal }; });
}
export const watchText = (w) => `${w.make === 'any' ? 'Any make' : w.make} · ${w.body === 'any' ? 'any body' : w.body === 'suv' ? 'SUVs' : 'sedans'} · ${w.minYear} or newer · ${w.damage.map((d) => DAMAGE_TYPES.find((x) => x[0] === d)[1].toLowerCase()).join(', ')} damage · up to ${ngn(w.maxTotal)} all-in`;

/* ---------------- Visual helpers (HTML strings) ---------------- */
const CONF = { seen: ['c-ok', 'Seen in photos'], likely: ['c-warn', 'Likely'], hidden: ['c-muted', 'Can\'t see'] };
const CONF_LEVEL = { high: 'High', medium: 'Medium', low: 'Low' };

export function carDiagram(l) {
  const t = l.damage.type;
  const zone = {
    front: '<path class="z" d="M196 22h12a30 30 0 0 1 30 30v16a30 30 0 0 1-30 30h-12z"/>',
    rear: '<path class="z" d="M64 22H52a30 30 0 0 0-30 30v16a30 30 0 0 0 30 30h12z"/>',
    side: '<path class="z" d="M70 22h120v13H70z"/>',
    hail: '<g class="z-dots">' + [92, 110, 128, 146, 164].map((x) => [44, 60, 76].map((y) => `<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')).join('') + '</g>',
    flood: '<path class="z-water" d="M22 52a30 30 0 0 1 30-30h156a30 30 0 0 1 30 30v16a30 30 0 0 1-30 30H52a30 30 0 0 1-30-30z"/>',
    fire: '<path class="z z-fire" d="M196 22h12a30 30 0 0 1 30 30v16a30 30 0 0 1-30 30h-12z"/>'
  }[t] || '';
  return `<svg class="car" viewBox="0 0 260 120" role="img" aria-label="Damage diagram, top view, front to the right: ${esc(l.damage.label.toLowerCase())} damage highlighted">
    <rect x="48" y="12" width="26" height="10" rx="3" class="w"/><rect x="186" y="12" width="26" height="10" rx="3" class="w"/><rect x="48" y="98" width="26" height="10" rx="3" class="w"/><rect x="186" y="98" width="26" height="10" rx="3" class="w"/>
    <path class="b" d="M22 52a30 30 0 0 1 30-30h156a30 30 0 0 1 30 30v16a30 30 0 0 1-30 30H52a30 30 0 0 1-30-30z"/>
    <rect class="cab" x="84" y="32" width="96" height="56" rx="14"/><path class="gl" d="M180 36l12 6v36l-12 6zM84 38l-8 5v34l8 5z"/>
    ${zone}
    <text x="246" y="64" class="lbl" text-anchor="middle" transform="rotate(90 246 64)">FRONT</text>
  </svg>`;
}

export function damageList(l) {
  return `<ul class="dmg">${l.damage.areas.map(([part, what, c]) => `<li><span><b>${esc(part)}</b><span class="meta">${esc(what)}</span></span><span class="chip ${CONF[c][0]}">${CONF[c][1]}</span></li>`).join('')}</ul>`;
}

export function damageCard(l) {
  return `<div class="dmg-top">${carDiagram(l)}<div class="dmg-sum"><span class="k">Damage</span><b>${esc(l.damage.label)}</b><span class="k">Repair in Nigeria</span><b class="num">${ngn(l.repair[0])} – ${ngn(l.repair[1])}</b><span class="k">Confidence</span><b class="conf-${l.damage.conf}">${CONF_LEVEL[l.damage.conf]}</b></div></div>${damageList(l)}`;
}

export function ruleList(l) {
  const ico = { ok: '✓', fail: '✕', info: 'i', warn: '!' };
  return `<ul class="rules">${rules(l).map((r) => `<li class="r-${r.state}"><span class="ri" aria-hidden="true">${ico[r.state]}</span><span><b>${r.title}</b> ${esc(r.text)}</span></li>`).join('')}</ul>`;
}

export function costLedger(l, s, bid) {
  const c = costs(l, s, bid);
  const row = (label, val, cls = '') => `<tr${cls ? ` class="${cls}"` : ''}><th scope="row">${label}</th><td class="num">${val}</td></tr>`;
  return `<table class="ledger cost"><caption class="sr-only">Landed cost and margin for ${esc(lotName(l))} at a ${usd(bid)} bid</caption><tbody>
    ${row('Winning bid', usd(c.bid))}
    ${row('Auction and gate fees', usd(c.fee))}
    ${row('Broker fee', usd(RATES.broker))}
    ${row(`Tow to port from ${esc(l.loc)}`, usd(c.tow))}
    ${row(`Shipping to Lagos (${l.body === 'suv' ? 'SUV' : 'sedan'})`, usd(c.ship))}
    ${row('Marine insurance', usd(c.ins))}
    ${row(`Cost at the port, at ₦${commas(s.fx)} to $1`, `${usd(c.cifUsd)} · ${ngn(c.cif)}`, 'sub')}
    ${row(`Import duty (${pct(RATES.duty)})`, ngn(c.duty))}
    ${row(`Levy (${pct(RATES.levy)})`, ngn(c.levy))}
    ${row(`Green surcharge (${c.sr ? pct(c.sr) : 'none'})`, c.sr ? ngn(c.surcharge) : '—')}
    ${row(`VAT (${pct(RATES.vat)})`, ngn(c.vat))}
    ${row('Clearing and port charges', ngn(c.clearing))}
    ${row('Landed in Lagos', ngn(c.landed), 'sub')}
    ${row(`Repairs (${s.basis === 'cautious' ? 'high end' : 'middle'} of ${ngn(l.repair[0])}–${ngn(l.repair[1])})`, ngn(c.repair))}
    ${row('All-in cost', ngn(c.total), 'sub')}
    ${row(`Resale (${s.basis === 'cautious' ? 'low end' : 'middle'} of ${ngn(l.resale[0])}–${ngn(l.resale[1])})`, ngn(c.resale))}
    ${row('Expected profit', `${ngn(c.profit)} · ${fmtPct(c.margin)}`, `total ${c.profit < 0 ? 'neg' : c.margin >= s.margin ? 'pos' : 'thin'}`)}
  </tbody></table>`;
}

export function marginBar(l, s, bid) {
  const c = costs(l, s, bid);
  const top = Math.max(l.resale[1], c.total) * 1.06, W = 320, x = (v) => Math.max(0, Math.min(W, (v / top) * W));
  const target = c.total * (1 + s.margin / 100);
  return `<svg class="mbar" viewBox="0 0 ${W} 60" role="img" aria-label="All-in cost ${ngn(c.total)} against a resale range of ${ngn(l.resale[0])} to ${ngn(l.resale[1])}">
    <rect x="0" y="10" width="${x(c.landed).toFixed(1)}" height="18" rx="3" class="m-landed"/>
    <rect x="${x(c.landed).toFixed(1)}" y="10" width="${(x(c.total) - x(c.landed)).toFixed(1)}" height="18" class="m-repair"/>
    <rect x="${x(l.resale[0]).toFixed(1)}" y="40" width="${(x(l.resale[1]) - x(l.resale[0])).toFixed(1)}" height="12" rx="3" class="m-resale"/>
    <line x1="${x(target).toFixed(1)}" x2="${x(target).toFixed(1)}" y1="4" y2="58" class="m-target"/>
  </svg><div class="key"><span><i class="m-landed"></i>Landed cost</span><span><i class="m-repair"></i>Repairs</span><span><i class="m-resale"></i>Resale range</span><span><i class="m-target-k"></i>Cost + ${s.margin}% target</span></div>`;
}

export function explain(l, s, bid) {
  const v = verdict(l, s, bid), m = maxBid(l, s), c = costs(l, s, bid);
  if (v === 'blocked') return `Don't bid. ${rules(l).filter((r) => r.state === 'fail').map((r) => r.text).join(' ')} Whatever the price, this car can't be cleared for normal registration.`;
  const base = `At ${usd(bid)}, this ${lotName(l)} lands in Lagos for about ${ngn(c.landed)}. With repairs at ${s.basis === 'cautious' ? 'the high end' : 'the middle'} of the estimate, ${ngn(c.repair)}, the all-in cost is ${ngn(c.total)} against a resale of ${ngn(c.resale)}: ${c.profit >= 0 ? 'a profit of' : 'a loss of'} ${ngn(Math.abs(c.profit))} (${fmtPct(c.margin)}).`;
  const hid = l.damage.conf === 'low' ? ` ${l.damage.label} damage can hide engine and wiring problems, so treat this as a rough guide and inspect before you bid.` : '';
  if (v === 'pass') return `${base} No bid leaves your ${s.margin}% target, so pass on this one.${hid}`;
  if (v === 'over') return `${base} That's below your ${s.margin}% target. Your maximum bid is ${usd(m)}; if the price goes past it, let it go.${hid}`;
  return `${base} That clears your ${s.margin}% target. You could go up to ${usd(m)} and still make it.${hid}`;
}

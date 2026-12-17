// Lotsift in-browser demo. Runs entirely on sample data from model.js.
// Nothing is fetched, analysed, bid or sent. State lives in localStorage only.
import { DEFAULTS, LOTS, SAMPLE_WATCH, MAKES, DAMAGE_TYPES, lotById, lotName, costs, maxBid, verdict, verdictChip, rules, usd, ngn, damageCard, ruleList, costLedger, marginBar, explain, watchMatches, watchText, basisLabel } from './model.js';

const KEY = 'lotsift-demo-v1';
const app = document.getElementById('demo-app');
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const ICON = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/></svg>'
};

/* ---------------- State ---------------- */
const fresh = () => ({ v: 1, fx: DEFAULTS.fx, margin: DEFAULTS.margin, basis: DEFAULTS.basis, bids: {}, short: {}, pass: {}, watch: SAMPLE_WATCH.map((w) => ({ ...w, damage: [...w.damage] })), nextW: 3 });
let st = load();
let flash = null;
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return { ...fresh(), ...s }; } catch (e) { /* ignore */ }
  return fresh();
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* ignore */ } }
const S = () => ({ fx: st.fx, margin: st.margin, basis: st.basis });
const bidFor = (l) => (st.bids[l.id] ?? l.bid);
function say(msg, bad = false) { flash = { msg, bad }; }

/* ---------------- Routing ---------------- */
function route() {
  const h = location.hash.replace(/^#\/?/, '');
  const [view, id] = h.split('/');
  if (view === 'lot' && lotById(id)) return { view: 'lot', id };
  if (view === 'watch') return { view: 'watch' };
  if (view === 'shortlist') return { view: 'shortlist' };
  return { view: 'lots' };
}
function go(hash) { if (location.hash === hash) render(true); else location.hash = hash; }

/* ---------------- Shared pieces ---------------- */
function alertsAll() {
  const out = [];
  for (const w of st.watch) for (const m of watchMatches(w, S())) if (m.alert && !st.pass[m.l.id]) out.push({ w, ...m });
  return out;
}
function tabs(r) {
  const a = alertsAll().length, s = Object.keys(st.short).length;
  const t = (hash, label, on, n) => `<a href="${hash}"${on ? ' aria-current="page"' : ''}>${label}${n ? `<span class="count" aria-label="${n} items">${n}</span>` : ''}</a>`;
  return `<div class="demo-top"><nav class="demo-tabs" aria-label="Demo views">${t('#/lots', 'Lots', r.view === 'lots' || r.view === 'lot', 0)}${t('#/watch', 'Watchlist', r.view === 'watch', a)}${t('#/shortlist', 'Shortlist', r.view === 'shortlist', s)}</nav>
    <button class="btn btn-line btn-sm" type="button" data-act="reset">Reset demo</button></div>`;
}
function settings() {
  return `<div class="card settings" aria-label="Your settings">
    <div class="set"><label for="s-fx">Exchange rate <span class="hint">₦ to $1</span></label><input id="s-fx" type="number" inputmode="numeric" min="800" max="3000" step="10" value="${st.fx}"></div>
    <div class="set"><label for="s-margin">Target margin <output id="s-margin-out" for="s-margin">${st.margin}%</output></label><input id="s-margin" type="range" min="5" max="30" step="1" value="${st.margin}"></div>
    <div class="set"><span class="lbl" id="s-basis-l">Plan on</span><div class="seg-btns" role="group" aria-labelledby="s-basis-l"><button type="button" class="btn btn-line btn-sm" data-basis="cautious" aria-pressed="${st.basis === 'cautious'}">Cautious</button><button type="button" class="btn btn-line btn-sm" data-basis="typical" aria-pressed="${st.basis === 'typical'}">Typical</button></div></div>
    <p class="small muted set-note">Cautious uses the highest repair estimate and the lowest resale price; typical uses the middle of each. Sample rates throughout.</p>
  </div>`;
}
const flashHtml = () => (flash ? `<p class="flash${flash.bad ? ' bad' : ''}" role="status">${esc(flash.msg)}</p>` : '');
const confText = { high: 'high', medium: 'medium', low: 'low' };

/* ---------------- Views ---------------- */
function viewLots() {
  const s = S();
  const vs = LOTS.map((l) => verdict(l, s));
  const n = (k) => vs.filter((v) => v === k).length;
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">Auction lots</h2><p class="muted">Eight fictional lots at US auctions, checked for shipping to Lagos.</p></div></div>
    ${flashHtml()}
    <form class="card paste" id="paste" novalidate><label for="paste-in"><b>Paste a lot link or lot number</b></label><div class="paste-row"><input id="paste-in" name="q" autocomplete="off" placeholder="For example S-40118"><button class="btn btn-primary btn-sm" type="submit">Check lot</button></div><p class="small muted mb-0">In the demo only the eight sample lots below can be opened.</p></form>
    ${settings()}
    <div class="kpis"><div class="kpi"><span class="k">Lots checked</span><b>${LOTS.length}</b><span>sample lots</span></div><div class="kpi good"><span class="k">Worth bidding</span><b>${n('bid')}</b><span>at the current bid</span></div><div class="kpi warn"><span class="k">Over max or pass</span><b>${n('over') + n('pass')}</b><span>at your ${st.margin}% target</span></div><div class="kpi alert"><span class="k">Not importable</span><b>${n('blocked')}</b><span>fail the rule check</span></div></div>
    <div class="card flush"><div class="card-h"><h3>Lots</h3><p class="small muted mb-0">Costs at each lot's current bid, ${esc(basisLabel(s))}.</p></div><div class="scroll"><table class="dtable"><caption class="sr-only">Sample auction lots with landed cost, resale and maximum bid</caption>
      <thead><tr><th scope="col">Lot</th><th scope="col">Damage</th><th scope="col">Bid now</th><th scope="col" class="num">All-in</th><th scope="col" class="num">Resale</th><th scope="col" class="num">Max bid</th><th scope="col">Verdict</th><th scope="col"><span class="sr-only">Open</span></th></tr></thead>
      <tbody>${LOTS.map((l, i) => { const c = costs(l, s, l.bid), m = maxBid(l, s); return `<tr${st.short[l.id] !== undefined ? ' class="on"' : ''}><th scope="row"><span class="mono">${l.lot}</span> ${esc(lotName(l))}<span class="reg">${esc(l.loc)}${st.short[l.id] !== undefined ? ' · on your shortlist' : ''}${st.pass[l.id] ? ' · passed' : ''}</span></th><td>${esc(l.damage.label)}<span class="reg">${confText[l.damage.conf]} confidence</span></td><td class="num">${usd(l.bid)}</td><td class="num">${vs[i] === 'blocked' ? '—' : ngn(c.total)}</td><td class="num">${ngn(c.resale)}</td><td class="num">${m === null ? '—' : usd(m)}</td><td>${verdictChip(vs[i])}</td><td><a class="btn btn-line btn-sm" href="#/lot/${l.id}">Open<span class="sr-only"> lot ${l.lot}</span></a></td></tr>`; }).join('')}</tbody></table></div></div>`;
}

function costBox(l) {
  const s = S(), b = bidFor(l), v = verdict(l, s, b), m = maxBid(l, s);
  if (v === 'blocked') return `<div class="bid-line">${verdictChip(v)}<span class="small muted">No landed cost: this car can't be cleared for normal registration.</span></div><p class="plain"><b>In plain words</b>${esc(explain(l, s, b))}</p>`;
  return `<div class="bid-line">${verdictChip(v)}<span>Max bid <b class="num">${m === null ? 'none' : usd(m)}</b></span><span class="small muted">at your ${st.margin}% target</span></div>
    ${marginBar(l, s, b)}
    <p class="plain"><b>In plain words</b>${esc(explain(l, s, b))}</p>
    <details class="ledger-wrap" open><summary>Full landed cost at ${usd(b)}</summary>${costLedger(l, s, b)}</details>`;
}

function viewLot(id) {
  const l = lotById(id), s = S(), i = LOTS.indexOf(l), b = bidFor(l), m = maxBid(l, s), blocked = verdict(l, s) === 'blocked';
  const top = Math.max(l.bid * 2, (m || 0) * 1.5, 2000);
  const maxR = Math.ceil(top / 500) * 500;
  const prev = LOTS[(i + LOTS.length - 1) % LOTS.length], next = LOTS[(i + 1) % LOTS.length];
  const onShort = st.short[l.id] !== undefined, passed = !!st.pass[l.id];
  return `<div class="demo-head"><a class="arrow-back" href="#/lots">${ICON.back}All lots</a><div class="btn-row"><a class="btn btn-line btn-sm" href="#/lot/${prev.id}">Previous lot</a><a class="btn btn-line btn-sm" href="#/lot/${next.id}">Next lot</a></div></div>
    ${flashHtml()}
    <div class="lot-title"><span class="lot-no">Lot ${l.lot}</span><div><h2 class="demo-h" tabindex="-1">${esc(lotName(l))}</h2><p class="muted">${esc(l.loc)} · ${l.odo} · ${esc(l.run)} · ${l.photos} photos · ${l.body === 'suv' ? 'SUV' : 'sedan'} · bid now ${usd(l.bid)}</p></div></div>
    <div class="demo-grid">
      <div class="col">
        <div class="card"><h3>Damage reading</h3><p class="small muted">Pre-set for the demo. In the product, read from the lot photos and condition report.</p>${damageCard(l)}</div>
        <div class="card"><h3>Rule check</h3>${ruleList(l)}</div>
      </div>
      <div class="col">
        <div class="card">
          <h3>Your bid</h3>
          ${blocked ? '<p class="small muted">The bid doesn\'t matter for a car that fails the rule check.</p>' : `<div class="bid-ctl"><label for="bid" class="sr-only">Bid in US dollars</label><input id="bid" type="range" min="0" max="${maxR}" step="25" value="${Math.min(b, maxR)}" aria-valuetext="${usd(b)}"><output id="bid-out" for="bid" class="num">${usd(b)}</output></div>
          <div class="btn-row"><button type="button" class="btn btn-line btn-sm" data-setbid="${l.bid}">Bid now: ${usd(l.bid)}</button>${m !== null ? `<button type="button" class="btn btn-line btn-sm" data-setbid="${m}">Your max: ${usd(m)}</button>` : ''}</div>`}
          <div id="cost-box" class="mt-1">${costBox(l)}</div>
        </div>
        <div class="card act-card">
          <h3>Decide</h3>
          ${onShort ? `<p class="small">${ICON.check} On your shortlist with a maximum bid of <b>${usd(st.short[l.id])}</b>.</p><div class="btn-row"><button class="btn btn-line btn-sm" type="button" data-act="unshort">Remove from shortlist</button><a class="btn btn-line btn-sm" href="#/shortlist">View shortlist</a></div>`
            : passed ? `<p class="small">You passed on this lot.</p><button class="btn btn-line btn-sm" type="button" data-act="unpass">Undo pass</button>`
            : `<div class="btn-row"><button class="btn btn-primary btn-sm" type="button" data-act="short"${blocked || m === null ? ' disabled' : ''}>Shortlist at ${m === null ? 'max bid' : usd(m)}</button><button class="btn btn-line btn-sm" type="button" data-act="pass">Pass on this lot</button></div>${blocked ? '<p class="small muted mt-1 mb-0">Cars that fail the rule check can\'t be shortlisted.</p>' : m === null ? '<p class="small muted mt-1 mb-0">No bid reaches your target, so there\'s no maximum to shortlist at.</p>' : ''}`}
          <p class="small muted mt-1 mb-0">Nothing is bid or bought. In the product, the bid is yours to place through your broker.</p>
        </div>
      </div>
    </div>`;
}

function viewWatch() {
  const s = S(), al = alertsAll();
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">Watchlist</h2><p class="muted">Saved searches are matched against the sample lots. An alert means a lot matches, passes the rule check and clears your ${st.margin}% target at its current bid.</p></div></div>
    ${flashHtml()}
    <div class="demo-grid">
      <div class="col">
        <div class="card"><h3>${ICON.bell} Alerts</h3>${al.length ? `<ul class="alerts mt-1">${al.map(({ w, l, c }) => `<li class="medium"><span><b class="t">${esc(lotName(l))}</b><span class="meta">Lot ${l.lot} · matched “${esc(w.name)}” · bid now ${usd(l.bid)}</span></span>${verdictChip('bid')}<span class="txt">All-in ${ngn(c.total)} · resale ${ngn(c.resale)} · max bid ${usd(maxBid(l, s))}</span><span class="act"><a class="btn btn-line btn-sm" href="#/lot/${l.id}">Open lot</a></span></li>`).join('')}</ul>` : '<p class="muted mt-1 mb-0">No alerts right now. Try a wider search, or a lower margin target on the Lots tab.</p>'}<p class="small muted mt-1 mb-0">In the demo nothing is sent. In the product, alerts would arrive by email as new lots are listed.</p></div>
        <form class="card" id="watch-form" novalidate><h3>Save a search</h3>
          <div class="form-grid mt-1">
            <div class="field full"><label for="w-name">Name *</label><input id="w-name" name="wname" maxlength="60" required placeholder="For example Corollas for Abuja"><span class="err" id="w-name-err" aria-live="polite"></span></div>
            <div class="field"><label for="w-make">Make</label><select id="w-make" name="make"><option value="any">Any make</option>${MAKES.map((m) => `<option>${esc(m)}</option>`).join('')}</select></div>
            <div class="field"><label for="w-body">Body</label><select id="w-body" name="body"><option value="any">Any</option><option value="sedan">Sedan</option><option value="suv">SUV</option></select></div>
            <div class="field"><label for="w-year">Year from</label><input id="w-year" name="minYear" type="number" min="2010" max="2026" value="2015"></div>
            <div class="field"><label for="w-max">All-in budget <span class="hint">₦ millions</span></label><input id="w-max" name="max" type="number" min="1" max="200" step="0.5" value="20"></div>
            <fieldset class="field full dmg-pick"><legend>Damage types</legend>${DAMAGE_TYPES.map(([k, t]) => `<label class="check"><input type="checkbox" name="damage" value="${k}"${['front', 'rear', 'side', 'hail'].includes(k) ? ' checked' : ''}><span>${t}</span></label>`).join('')}<span class="err" id="w-dmg-err" aria-live="polite"></span></fieldset>
          </div>
          <div class="btn-row mt-1"><button class="btn btn-primary btn-sm" type="submit">Save search</button></div>
        </form>
      </div>
      <div class="col">
        ${st.watch.length ? st.watch.map((w) => { const ms = watchMatches(w, s); return `<div class="card"><div class="plot-head"><div><b>${esc(w.name)}</b><span class="reg">${esc(watchText(w))}</span></div><button class="btn btn-line btn-sm" type="button" data-delw="${w.id}">Delete<span class="sr-only"> ${esc(w.name)}</span></button></div>
          ${ms.length ? `<div class="scroll"><table class="dtable"><caption class="sr-only">Lots matching ${esc(w.name)}</caption><thead><tr><th scope="col">Lot</th><th scope="col" class="num">All-in</th><th scope="col">Verdict</th></tr></thead><tbody>${ms.map(({ l, v, c, alert }) => `<tr${alert ? ' class="on"' : ''}><th scope="row"><a href="#/lot/${l.id}">${esc(lotName(l))}</a><span class="reg">Lot ${l.lot}${alert ? ' · alert' : v === 'bid' ? ' · over budget' : ''}</span></th><td class="num">${v === 'blocked' ? '—' : ngn(c.total)}</td><td>${verdictChip(v)}</td></tr>`).join('')}</tbody></table></div>` : '<p class="small muted mb-0">No sample lots match this search.</p>'}</div>`; }).join('') : '<div class="card"><p class="muted mb-0">No saved searches. Save one with the form.</p></div>'}
      </div>
    </div>`;
}

function viewShort() {
  const s = S(), ids = Object.keys(st.short), passed = Object.keys(st.pass);
  let tUsd = 0, tAll = 0, tProfit = 0;
  const rows = ids.map((id) => {
    const l = lotById(id), b = st.short[id], c = costs(l, s, b), v = verdict(l, s, b);
    tUsd += b; tAll += c.total; tProfit += c.profit;
    return `<tr><th scope="row"><a href="#/lot/${l.id}">${esc(lotName(l))}</a><span class="reg">Lot ${l.lot} · bid now ${usd(l.bid)}</span></th><td class="num">${usd(b)}</td><td class="num">${ngn(c.total)}</td><td class="num">${ngn(c.resale)}</td><td class="num">${ngn(c.profit)}</td><td>${verdictChip(v)}</td><td><button class="btn btn-line btn-sm" type="button" data-unshort="${l.id}">Remove<span class="sr-only"> ${esc(lotName(l))}</span></button></td></tr>`;
  }).join('');
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">Shortlist</h2><p class="muted">The lots you'd bid on, each at its maximum bid. Costs update if you change your settings.</p></div></div>
    ${flashHtml()}
    ${ids.length ? `<div class="kpis"><div class="kpi"><span class="k">Cars</span><b>${ids.length}</b><span>on the shortlist</span></div><div class="kpi"><span class="k">Most you'd bid</span><b>${usd(tUsd)}</b><span>if you win all at your max</span></div><div class="kpi"><span class="k">All-in cost</span><b>${ngn(tAll)}</b><span>landed plus repairs</span></div><div class="kpi ${tProfit >= 0 ? 'good' : 'alert'}"><span class="k">Expected profit</span><b>${ngn(tProfit)}</b><span>${esc(st.basis)} view</span></div></div>
    <div class="card flush"><div class="card-h"><h3>Lots to bid on</h3></div><div class="scroll"><table class="dtable"><caption class="sr-only">Shortlisted lots with maximum bid, all-in cost, resale and expected profit</caption><thead><tr><th scope="col">Lot</th><th scope="col" class="num">Max bid</th><th scope="col" class="num">All-in</th><th scope="col" class="num">Resale</th><th scope="col" class="num">Profit</th><th scope="col">At max bid</th><th scope="col"><span class="sr-only">Remove</span></th></tr></thead><tbody>${rows}</tbody></table></div></div>`
    : `<div class="card"><p class="mb-0">Your shortlist is empty. Open a lot and choose <b>Shortlist</b> to add it at its maximum bid. <a class="text-link" href="#/lots">Go to the lots</a>.</p></div>`}
    ${passed.length ? `<div class="card"><h3>Passed</h3><ul class="passed">${passed.map((id) => { const l = lotById(id); return `<li><span>${esc(lotName(l))} <span class="reg">Lot ${l.lot}</span></span><button class="btn btn-line btn-sm" type="button" data-unpass="${id}">Undo<span class="sr-only"> pass on ${esc(lotName(l))}</span></button></li>`; }).join('')}</ul></div>` : ''}`;
}

/* ---------------- Render & events ---------------- */
function render(focus) {
  const r = route();
  const body = r.view === 'lot' ? viewLot(r.id) : r.view === 'watch' ? viewWatch() : r.view === 'shortlist' ? viewShort() : viewLots();
  app.innerHTML = `${tabs(r)}<div class="demo-body">${body}</div>`;
  flash = null;
  if (focus) { const h = app.querySelector('.demo-h'); if (h) h.focus({ preventScroll: true }); const top = app.getBoundingClientRect().top; if (top < 0 || top > window.innerHeight * 0.6) app.scrollIntoView({ block: 'start' }); }
}

app.addEventListener('click', (e) => {
  const t = e.target.closest('button, [data-basis]');
  if (!t) return;
  const r = route();
  if (t.dataset.act === 'reset') { st = fresh(); save(); say('Demo reset. Settings, bids, searches and your shortlist are back to the start.'); render(true); return; }
  if (t.dataset.basis) { st.basis = t.dataset.basis; save(); render(); return; }
  if (t.dataset.setbid !== undefined && r.view === 'lot') { st.bids[r.id] = Number(t.dataset.setbid); save(); render(); return; }
  if (t.dataset.act === 'short' && r.view === 'lot') { const l = lotById(r.id), m = maxBid(l, S()); if (m === null) return; st.short[l.id] = m; delete st.pass[l.id]; save(); say(`${lotName(l)} added to your shortlist at ${usd(m)}.`); render(true); return; }
  if (t.dataset.act === 'unshort' && r.view === 'lot') { delete st.short[r.id]; save(); say('Removed from your shortlist.'); render(true); return; }
  if (t.dataset.act === 'pass' && r.view === 'lot') { const l = lotById(r.id); st.pass[l.id] = true; delete st.short[l.id]; save(); say(`You passed on ${lotName(l)}.`); render(true); return; }
  if (t.dataset.act === 'unpass' && r.view === 'lot') { delete st.pass[r.id]; save(); say('Pass undone.'); render(true); return; }
  if (t.dataset.unshort) { const l = lotById(t.dataset.unshort); delete st.short[l.id]; save(); say(`${lotName(l)} removed from your shortlist.`); render(true); return; }
  if (t.dataset.unpass) { const l = lotById(t.dataset.unpass); delete st.pass[l.id]; save(); say(`Pass on ${lotName(l)} undone.`); render(true); return; }
  if (t.dataset.delw) { const w = st.watch.find((x) => x.id === t.dataset.delw); st.watch = st.watch.filter((x) => x.id !== t.dataset.delw); save(); say(`Deleted the search “${w ? w.name : ''}”.`); render(true); }
});

app.addEventListener('input', (e) => {
  const t = e.target;
  if (t.id === 'bid') {
    const r = route(), l = lotById(r.id), v = Number(t.value);
    st.bids[l.id] = v;
    t.setAttribute('aria-valuetext', usd(v));
    app.querySelector('#bid-out').textContent = usd(v);
    app.querySelector('#cost-box').innerHTML = costBox(l);
  }
  if (t.id === 's-margin') app.querySelector('#s-margin-out').textContent = `${t.value}%`;
});

app.addEventListener('change', (e) => {
  const t = e.target;
  if (t.id === 'bid') { save(); return; }
  if (t.id === 's-margin') { st.margin = Number(t.value); save(); render(); app.querySelector('#s-margin')?.focus(); return; }
  if (t.id === 's-fx') {
    const v = Math.round(Number(t.value));
    if (!(v >= 800 && v <= 3000)) { say('Enter an exchange rate between ₦800 and ₦3,000 to $1.', true); render(); app.querySelector('#s-fx')?.focus(); return; }
    st.fx = v; save(); say(`Exchange rate set to ₦${v.toLocaleString('en-US')} to $1. Every landed cost has been recalculated.`); render(); app.querySelector('#s-fx')?.focus();
  }
});

app.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  if (f.id === 'paste') {
    const q = f.q.value.trim(), m = q.match(/s-?\s*(\d{5})/i);
    const l = m && LOTS.find((x) => x.lot === `S-${m[1]}`);
    if (l) { say(`Lot ${l.lot} checked.`); go(`#/lot/${l.id}`); return; }
    say(q ? 'That lot isn\'t one of the eight sample lots. Try S-40118 or S-40731. In the product, you\'d paste any lot link from a supported broker.' : 'Paste a lot link or lot number first, for example S-40118.', true);
    render(); app.querySelector('#paste-in')?.focus();
    return;
  }
  if (f.id === 'watch-form') {
    const name = f.wname.value.trim(), dmg = [...f.querySelectorAll('[name="damage"]:checked')].map((x) => x.value);
    const nErr = f.querySelector('#w-name-err'), dErr = f.querySelector('#w-dmg-err');
    nErr.textContent = name ? '' : 'Please name the search.'; f.wname.setAttribute('aria-invalid', name ? 'false' : 'true');
    dErr.textContent = dmg.length ? '' : 'Choose at least one damage type.';
    if (!name) { f.wname.focus(); return; }
    if (!dmg.length) { f.querySelector('[name="damage"]').focus(); return; }
    const year = Math.min(2026, Math.max(2010, Math.round(Number(f.minYear.value) || 2015)));
    const max = Math.max(1, Math.min(200, Number(f.max.value) || 20));
    st.watch.push({ id: `W${st.nextW++}`, name: name.slice(0, 60), make: f.make.value, body: f.body.value, minYear: year, damage: dmg, maxTotal: Math.round(max * 1e6) });
    save(); say(`Saved “${name.slice(0, 60)}”. Matches are listed on the right.`); render(true);
  }
});

window.addEventListener('hashchange', () => render(true));
render(false);

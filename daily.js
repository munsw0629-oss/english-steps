/* Dad English — Daily reading (route #/m/daily): one new short reading every day at each level.
   Separate from the Reading lessons and never used in exams or quizzes.
   Texts: content/daily/B.json, I.json, F.json = [{t: title, p: text, q: [[sentence with ____, answer, wrong, wrong]], w: words to look up, u: Wikipedia page, s: 0 Simple English / 1 English}].
   The date picks the reading, so everyone gets the same one, offline too. After the last text the list starts again.
   Finished readings: state.daily = {'YYYY-MM-DD|B': best score}. */
'use strict';
const DAILY = {}, DAILY_START = Date.UTC(2026, 11, 23), DAILY_BACK = 14;
function dailyLoad(lv) {
  if (DAILY[lv]) return Array.isArray(DAILY[lv]) ? DAILY[lv] : null;
  DAILY[lv] = 'loading';
  fetch(`content/daily/${lv}.json`).then(r => { if (!r.ok) throw 0; return r.json(); }).then(d => { DAILY[lv] = d; dailyRedraw(); })
    .catch(() => { DAILY[lv] = null; S.dailyErr = true; dailyRedraw(); });
  return null;
}
const dailyRedraw = () => { const r = route(); if (r[1] === 'daily' || (r[0] || 'today') === 'today') render(); };
const dailyDayNo = k => { const [y, m, d] = k.split('-').map(Number); return Math.round((Date.UTC(y, m - 1, d) - DAILY_START) / 864e5); };
const dailyFor = (lv, k) => { const L = dailyLoad(lv); return L && L[((dailyDayNo(k) % L.length) + L.length) % L.length]; };
const dailyScore = (lv, k) => (state.daily || {})[k + '|' + lv];
const dailyDate = (k, o = {weekday: 'long', month: 'long', day: 'numeric'}) => new Date(k + 'T12:00').toLocaleDateString(HLOC(), o);
const dailyMins = x => Math.max(1, Math.round(x.p.split(/\s+/).length / 90));
const dailyOk = k => /^\d{4}-\d\d-\d\d$/.test(k || '') && k <= today() && k >= addDays(today(), -DAILY_BACK);
// The card on the Today screen
function dailyCard() {
  const lv = state.profile.level, k = today(), x = dailyFor(lv, k), sc = dailyScore(lv, k);
  if (!x) return '';
  return `<button class="listbtn" data-act="dailyOpen" style="margin:0 0 16px"><span style="font-size:1.6rem" aria-hidden="true">${sc == null ? '📰' : '✅'}</span><span class="grow"><span>Daily reading</span>: <span class="notr">${esc(x.t)}</span><small>${sc == null ? `About ${dailyMins(x)} min · new every day` : 'Done for today. A new one comes tomorrow.'}</small></span>›</button>`;
}
ACT.dailyOpen = () => { S.lv_daily = state.profile.level; go('#/m/daily'); };
VIEWS.daily = ([kk]) => {
  const lv = modLv('daily'), k = dailyOk(kk) ? kk : today(), isT = k === today(), x = dailyFor(lv, k), head = `${levelTabs('daily')}<div class="row between" style="margin-bottom:10px"><span class="muted small notr">${dailyDate(k)}</span>${todayBadge('daily')}</div>`;
  if (!x) return {title: 'Daily reading', back: '#/practice', html: head + (S.dailyErr && !DAILY[lv] ? '<div class="panel"><p>Could not load the reading. Connect to the internet once, then try again.</p><button class="primary" data-act="dailyRetry" style="margin-top:10px">Try again</button></div>' : '<div class="panel"><p class="muted">Loading…</p></div>')};
  const id = k + '|' + lv, R = (S.dailyR || (S.dailyR = {}))[id] || (S.dailyR[id] = {ans: {}, checked: false, order: x.q.map(q => shuffle(q.slice(1)))});
  const P = passageHtml(x.p), tap = !!S.reading_tap, right = x.q.filter((q, i) => R.ans[i] === q[1]).length, best = dailyScore(lv, k);
  const past = []; for (let i = 1; i <= DAILY_BACK; i++) { const d = addDays(today(), -i), y = dailyFor(lv, d); if (y && d !== k) past.push([d, y]); }
  return {title: 'Daily reading', back: isT ? '#/practice' : '#/m/daily', html: `${head}
    <div class="hero"><span class="badge">${isT ? 'Today’s reading' : 'Earlier reading'}</span>${best != null ? ` <span class="badge good">✅ ${best}%</span>` : ''}<h1 class="notr" style="margin-top:6px">${esc(x.t)}</h1>${typeof trHtml === 'function' ? trHtml(x.t.toLowerCase(), 'noun') : ''}</div>
    <div class="panel"><div class="row" style="margin-bottom:12px"><button class="primary" data-act="readAll">▶ Read aloud</button><button data-act="readAll" data-slow="1">🐢 Slowly</button><button class="${tap ? 'on' : ''}" data-act="readTap" aria-pressed="${tap}">👆 Tap a word</button></div>
      <div class="passage ${tap ? 'tap' : ''}" id="passage">${P.html}</div>
      <p class="note">${tap ? 'Tap any word to hear it and see its meaning.' : 'Tip: highlight a word to look it up, or a sentence to hear just that part.'}</p>
      <p class="small muted" style="margin-top:6px"><span>Shortened from Wikipedia:</span> <a class="notr" href="https://${x.s ? 'en' : 'simple'}.wikipedia.org/wiki/${esc(x.u)}" target="_blank" rel="noopener">${esc(x.t)}</a> · <a class="notr" href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a></p></div>
    ${x.w.length ? `<div class="panel"><h2>Words to look up</h2><p class="small muted">Tap a word to see its meaning.</p><div class="chips notr" style="margin-top:8px">${x.w.map(w => `<button data-act="dailyWord" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div></div>` : ''}
    <div class="panel"><h2>Which word is missing?</h2><p class="small muted">Each sentence comes from the reading.</p>${x.q.map((q, i) => `<div class="q"><b class="notr">${i + 1}. ${esc(q[0]).replace('____', R.checked ? `<u>${esc(q[1])}</u>` : '_____')}</b>${R.order[i].map(o => `<button class="opt ${R.checked ? (o === q[1] ? 'right' : o === R.ans[i] ? 'wrong' : '') : R.ans[i] === o ? 'on' : ''}" data-act="dailyPick" data-i="${i}" data-o="${esc(o)}" data-id="${id}" ${R.checked ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>`).join('')}
      ${R.checked ? `<div class="fb ${right === x.q.length ? 'good' : ''}"><b>Score: ${right} / ${x.q.length}</b></div><button style="width:100%;margin-top:10px" data-act="dailyAgain" data-id="${id}">Try again</button>${isT ? '<p class="center" style="margin-top:10px">🎉 <span>Done for today. A new one comes tomorrow.</span></p>' : ''}`
      : `<button class="primary" style="width:100%;margin-top:14px" data-act="dailyCheck" data-k="${k}" data-lv="${lv}" ${Object.keys(R.ans).length < x.q.length ? 'disabled' : ''}>Check answers</button>`}</div>
    <h2 style="margin:18px 0 4px">Earlier readings</h2>${isT ? '' : `<button class="listbtn primary" data-go="#/m/daily"><span aria-hidden="true">📰</span><span class="grow">Today’s reading</span>›</button>`}${past.map(([d, y]) => { const s = dailyScore(lv, d); return `<button class="listbtn" data-go="#/m/daily/${d}"><span aria-hidden="true">${s == null ? '📄' : '✅'}</span><span class="grow"><span class="notr">${esc(y.t)}</span><small class="notr">${dailyDate(d, {weekday: 'short', month: 'short', day: 'numeric'})}${s == null ? '' : ` · ${s}%`}</small></span>›</button>`; }).join('')}`,
    after() { S.reading_plain = P.plain; }};
};
ACT.dailyRetry = () => { S.dailyErr = false; render(); };
ACT.dailyWord = b => openDict(b.dataset.w);
ACT.dailyPick = b => { S.dailyR[b.dataset.id].ans[+b.dataset.i] = b.dataset.o; render(); };
ACT.dailyCheck = b => {
  const {k, lv} = b.dataset, id = k + '|' + lv, x = dailyFor(lv, k), R = S.dailyR[id]; if (!x || !R) return;
  R.checked = true;
  const first = dailyScore(lv, k) == null, sc = pct(x.q.filter((q, i) => R.ans[i] === q[1]).length, x.q.length);
  (state.daily || (state.daily = {}))[id] = Math.max(state.daily[id] || 0, sc);
  if (first) addUnits('daily');   // each reading counts once
  save(); render();
};
ACT.dailyAgain = b => { delete S.dailyR[b.dataset.id]; render(); };

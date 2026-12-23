/* Dad English — Level check (adaptive).
   20 questions: grammar, vocabulary, reading and listening in turn.
   It starts with an Intermediate question. A right answer moves the next question up, a wrong answer
   (or "I don't know") moves it down. The steps get smaller as the test goes on, so it settles at the
   learner's level. After each answer the learner sees right/wrong, a short explanation, and whether
   the next question is harder or easier.
   Ability is a number from 0 to 3: 0–1 Beginner, 1–2 Intermediate, 2–3 Fluent.
   Result = the highest level where the learner answered at least 3 questions and got 60% or more
   right (40%+ at the next level = "close to" it). The result page shows the path, scores by level and
   by skill, and every question for review. */
'use strict';
const PL_N = 20, PL_IDK = '__idk__', PL_START = 1.5, PL_STEP0 = 0.6, PL_STEP_MIN = 0.25, PL_LAST = 8, PL_MINQ = 3, PL_PASS = 0.6, PL_NEAR = 0.4;
const PL_ORDER = ['grammar', 'vocab', 'reading', 'listening'];
const PL_SKILL = {grammar: '🧩 Grammar', vocab: '🗂️ Vocabulary', reading: '📖 Reading', listening: '🎧 Listening'};
const plLv = th => LVS[Math.max(0, Math.min(2, Math.floor(th)))];
const plOk = (q, a) => a != null && a !== PL_IDK && a === q.a;

// ---------- Question builders (one level at a time; null if nothing new is left) ----------
function plGrammar(lv, P) {
  const items = shuffle(SECTION_ITEMS.grammar().filter(it => it.lv === lv));
  for (const it of items) for (let t = 0; t < 4; t++) {
    let q = null; try { q = grammarQuizQ(it); } catch (e) { q = null; }
    if (!q || q.fill || P.seen.has(q.q)) continue;
    const g = C.grammar.find(x => x.id === it.id);
    return {q: q.q, a: q.a, o: q.o, key: q.q, why: `<b>${esc(g ? g.title : 'Grammar')}</b>: ${q.why}`};
  }
  return null;
}
// Vocabulary: everyday words for Beginner and Intermediate; harder Word Library words (Levels 6–7) for Fluent.
function plVocabPool(lv) {
  if (lv === 'F' && WL.data[6] && WL.data[7]) return WL.data[6].concat(WL.data[7]);
  return C.vocab[lv] || [];
}
function plVocab(lv, P) {
  const pool = plVocabPool(lv), w = shuffle(pool).find(x => !P.seen.has(x[0]) && !defLeaks(x[0], x[2]));
  if (!w) return null;
  const others = pool.filter(x => x[0] !== w[0] && x[2] !== w[2]), same = others.filter(x => x[1] === w[1]), near = same.length >= 3 ? same : others;
  const why = `<b>${esc(w[0])}</b> (${esc(w[1])}): ${esc(w[2])}${w[3] ? `<br><i>${esc(w[3])}</i>` : ''}`;
  const re = new RegExp('\\b' + w[0].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(s|es|d|ed|ing)?\\b', 'i'), m = w[3] && w[3].match(re);
  if (m && Math.random() < .4 && w[3].split(/\s+/).length >= 6) {
    const ans = m[0], opts = qgLookalikes(w[0], near.map(x => x[0]), 3).map(x => m[1] && !/\s/.test(x) ? qgInflect(x, m[1]) : x).map(x => qgCase(x, ans));
    return {q: `<span class="eyebrow">Which word completes the sentence?</span><div style="margin-top:4px"><i>${esc(w[3].replace(re, '_____'))}</i></div>`, a: ans, o: shuffle(qgUniq([ans, ...opts])), key: w[0], why};
  }
  const defs = shuffle(near).slice(0, 12).sort((a, b) => Math.abs(a[2].length - w[2].length) - Math.abs(b[2].length - w[2].length)).slice(0, 3).map(x => x[2]);
  return {q: `<span class="eyebrow">What does this word mean?</span><div class="row" style="margin-top:4px"><b style="font-size:1.3rem">${esc(w[0])}</b>${sayBtn(w[0])}</div>`, a: w[2], o: shuffle(qgUniq([w[2], ...defs])), key: w[0], why};
}
function plReading(lv, P) {
  const r = shuffle(C.plRead[lv] || []).find(x => !P.seen.has(x.t));
  if (!r) return null;
  return {q: `<span class="eyebrow">Read, then answer</span><div class="qpassage notr">${esc(r.t)}</div><div style="margin-top:10px"><b>${esc(r.q)}</b></div>`, a: r.o[0], o: shuffle(r.o.slice()), key: r.t, why: esc(r.why)};
}
function plListening(lv, P) {
  const s = shuffle(C.listening.dictation[lv] || []).find(x => !P.seen.has(x));
  if (!s) return null;
  let q = null; try { q = listenQuizQ({id: 'd:' + s, lv}); } catch (e) { q = null; }
  if (!q) return null;
  return {q: '<span class="eyebrow">🎧 Listen, then choose the sentence you heard</span><div class="small muted" style="margin-top:4px">The choices differ by only a word or two.</div>', a: q.a, o: q.o, play: s, key: s, why: `You heard: <i>${esc(s)}</i> ${sayBtn(s)}`};
}
const PL_BUILD = {grammar: plGrammar, vocab: plVocab, reading: plReading, listening: plListening};
function plNext(P) {
  const sec = PL_ORDER[P.i % PL_ORDER.length], want = plLv(P.th), order = [want, ...LVS.filter(l => l !== want).sort((a, b) => Math.abs(LVS.indexOf(a) - LVS.indexOf(want)) - Math.abs(LVS.indexOf(b) - LVS.indexOf(want)))];
  for (const lv of order) {
    const q = PL_BUILD[sec](lv, P);
    if (q) { q.lv = lv; q.sec = sec; q.th0 = P.th; P.seen.add(q.key); P.cur = q; P.pick = null; return; }
  }
  P.cur = null;
}
function plResult(P) {
  const last = P.hist.slice(-PL_LAST), th = last.reduce((s, h) => s + h.th1, 0) / last.length;
  const by = {}, sk = {};
  P.hist.forEach(h => { (by[h.lv] || (by[h.lv] = [0, 0]))[1]++; (sk[h.sec] || (sk[h.sec] = [0, 0]))[1]++; if (h.ok) { by[h.lv][0]++; sk[h.sec][0]++; } });
  // The level = the highest level where you answered at least 3 questions and got 60% or more right.
  const acc = l => by[l] ? by[l][0] / by[l][1] : 0;
  let rec = 'B'; for (const l of LVS) if (by[l] && by[l][1] >= PL_MINQ && acc(l) >= PL_PASS) rec = l;
  const i = LVS.indexOf(rec), up = LVS[i + 1], near = up && by[up] && acc(up) >= PL_NEAR ? up : '';
  const f = l => by[l] ? `${by[l][0]} of ${by[l][1]} ${lvName(l)} questions` : '';
  let why = rec === 'B' && !(by.B && acc('B') >= PL_PASS) ? 'Beginner material will build a strong base.' : `You answered most ${lvName(rec)} questions correctly.`;
  if (up && by[up]) why += near ? ` You also got ${Math.round(acc(up) * 100)}% of the ${lvName(up)} questions, so you are close to ${lvName(up)}.` : ` The ${lvName(up)} questions were still hard for you.`;
  why += ` Results: ${[f('B'), f('I'), f('F')].filter(Boolean).join(', ')} correct.`;
  return {th, rec, by, sk, why, near, wth: i + (near ? .85 : .45)};
}

// ---------- Screens ----------
SHELL.placement = () => {
  const back = state.profile.setup ? '#/settings' : '#/welcome';
  const P = S.pl;
  if (!P) return {title: 'Level check', back, html: `<div class="hero hero-dad"><div class="grow"><h1>🎯 Level check</h1><p class="muted">${PL_N} questions · about 8 minutes · grammar, words, reading and listening</p></div>${dadImg('dad-hero')}</div>
    <div class="panel"><h2>How it works</h2>
      <div class="howto"><div><span>✅</span>Right answer → the next question is <b>harder</b>.</div><div><span>❌</span>Wrong answer → the next question is <b>easier</b>.</div>
      <div><span>💡</span>After each answer you see if you were right, and why.</div>
      <div><span>🤷</span>Not sure? Tap <b>I don't know</b>. Don't guess: a lucky guess gives you questions that are too hard.</div>
      <div><span>🔊</span>Turn your sound on for the listening questions.</div></div>
    <button class="primary" style="width:100%;margin-top:14px;font-size:1.1rem" data-act="plStart">Start</button></div>`};
  if (P.loading) return {title: 'Level check', back, html: `<div class="panel center"><div style="font-size:2rem">⏳</div><p>Getting your questions ready…</p></div>`};
  if (P.done) return {title: 'Level check', back, html: plResultHtml(P)};
  const q = P.cur, a = P.pick, ok = plOk(q, a), answered = a != null;
  const meter = LVS.map(l => `<span class="${l === q.lv ? 'on' : ''}">${lvName(l)}</span>`).join('');
  const nextLv = plLv(P.th), was = LVS.indexOf(q.lv), now = LVS.indexOf(nextLv);
  return {title: 'Level check', back, html: `
    <div class="row between insession"><span class="muted">Question ${P.i + 1} of ${PL_N}</span><button class="small ghost" data-act="plQuit">Quit</button></div>
    <div class="bar" style="margin:8px 0 10px"><span style="width:${pct(P.i + (answered ? 1 : 0), PL_N)}%"></span></div>
    <div class="lvmeter" aria-label="Level of this question">${meter}</div>
    <div class="panel"><div class="eyebrow">${PL_SKILL[q.sec]}</div>
      ${q.play ? `<div class="grid2" style="margin:8px 0"><button class="primary" data-act="plPlay">▶ Play</button><button data-act="plPlay" data-slow="1">🐢 Slowly</button></div>` : ''}
      <div class="big" style="font-size:1.15rem;margin-top:6px">${q.q}</div>${qHelp(q.q)}
      ${q.o.map(o => `<button class="opt ${answered ? (o === q.a ? 'right' : o === a ? 'wrong' : '') : ''}" data-act="plPick" data-o="${esc(o)}" ${answered ? 'disabled' : ''}>${esc(o)}</button>`).join('')}
      <button class="opt idk ${a === PL_IDK ? 'wrong' : ''}" data-act="plPick" data-o="${PL_IDK}" ${answered ? 'disabled' : ''}>🤷 I don't know</button>
      ${answered ? fbBox(ok, ok ? '' : `${a === PL_IDK ? 'No problem. ' : ''}The answer is: <b class="notr">${esc(q.a)}</b>`, q.why, P.i + 1 < PL_N ? nextHint(was, now, n => lvName(LVS[n])) : '') +
        `<button class="primary" style="width:100%;margin-top:12px" data-act="plNext">${P.i + 1 < PL_N ? 'Continue' : 'See my result'}</button>` : ''}
    </div>`};
};
function plResultHtml(P) {
  const R = plResult(P);
  const bar = (label, [r, t]) => { const v = pct(r, t); return `<div style="margin:10px 0"><div class="row between"><b>${label}</b><span class="small">${r} / ${t} · ${v}%</span></div><div class="bar" style="margin-top:5px"><span style="width:${v}%;${v < 60 ? 'background:var(--warn)' : ''}"></span></div></div>`; };
  const path = [PL_START, ...P.hist.map(h => h.th1)];
  const bands = [[0, 1, 'Beg.', 'var(--accent)'], [1, 2, 'Int.', 'var(--good)'], [2, 3, 'Flu.', 'var(--accent)']];
  const f = S.plRv || (P.hist.some(h => !h.ok) ? 'wrong' : 'all'), list = P.hist.map((h, i) => [h, i]).filter(([h]) => f === 'all' || !h.ok);
  return `<div class="panel center">${dadPop('🎯')}<h1>Your level: ${lvName(R.rec)}</h1><p style="margin-top:6px">${R.why}</p><p class="small muted" style="margin-top:6px">${LV[R.rec].desc}</p>
      <button class="primary" style="width:100%;margin-top:14px" data-act="plUse" data-lv="${R.rec}">Use ${lvName(R.rec)}</button>
      <div class="row" style="justify-content:center;margin-top:10px">${LVS.filter(l => l !== R.rec).map(l => `<button class="small" data-act="plUse" data-lv="${l}">Choose ${lvName(l)} instead</button>`).join('')}</div></div>
    <div class="panel"><h2>Your path</h2><p class="small muted">The line goes up after a right answer and down after a wrong one. Your level is the highest one where you got most questions right.</p>${pathSvg(path, 0, 3, null, bands)}</div>
    <div class="panel"><h2>By level</h2>${LVS.filter(l => R.by[l]).map(l => bar(lvName(l) + ' questions', R.by[l])).join('')}</div>
    <div class="panel"><h2>By skill</h2>${Object.keys(PL_SKILL).filter(k => R.sk[k]).map(k => bar(PL_SKILL[k], R.sk[k])).join('')}</div>
    <div class="panel"><h2>Review the questions</h2>
      <div class="chips" role="group" aria-label="Show"><button class="${f === 'wrong' ? 'on' : ''}" data-act="plRv" data-f="wrong">✗ Wrong (${P.hist.filter(h => !h.ok).length})</button><button class="${f === 'all' ? 'on' : ''}" data-act="plRv" data-f="all">All (${P.hist.length})</button></div>
      ${list.length ? list.map(([h, i]) => `<div class="rvq"><div class="row between"><b>${i + 1}. ${PL_SKILL[h.sec]}</b><span class="badge">${lvName(h.lv)}</span></div>
        <div class="notr" style="margin-top:6px">${h.q.q}</div>
        ${h.ok ? `<div class="fb good">✓ ${esc(h.q.a)}</div>` : `<div class="fb bad">${h.a === PL_IDK ? '🤷 You chose “I don\'t know”.' : `✗ Your answer: <span class="notr">${esc(h.a)}</span>`}<br>✓ Correct answer: <b class="notr">${esc(h.q.a)}</b>${h.q.why ? `<div class="notr" style="margin-top:6px">${h.q.why}</div>` : ''}</div>`}</div>`).join('') : '<p class="muted">No wrong answers. Excellent!</p>'}</div>
    <button class="ghost" style="width:100%" data-act="plAgain">Take it again</button>`;
}
ACT.plStart = async () => {
  S.pl = {loading: true}; render();
  await Promise.all([wlGet(6), wlGet(7)]).catch(() => null);   // harder words for Fluent vocabulary questions
  const P = S.pl = {th: PL_START, step: PL_STEP0, i: 0, hist: [], seen: new Set(), cur: null, pick: null, done: false};
  plNext(P); render(); scrollTo(0, 0);
};
ACT.plPick = b => {
  const P = S.pl; if (!P || P.pick != null) return;
  const q = P.cur, a = b.dataset.o, ok = plOk(q, a); P.pick = a;
  P.th = Math.max(0, Math.min(2.99, P.th + (ok ? P.step : -P.step)));
  P.step = Math.max(PL_STEP_MIN, P.step * 0.85);
  P.hist.push({q, a, ok, lv: q.lv, sec: q.sec, th1: P.th});
  sfx(ok); TTS.stop(true); render();
  const fb = document.querySelector('.fb.duo'); if (fb && fb.scrollIntoView) fb.scrollIntoView({behavior: 'smooth', block: 'center'});
};
ACT.plNext = () => {
  const P = S.pl; P.i++;
  if (P.i >= PL_N) P.done = true; else { plNext(P); if (!P.cur) P.done = true; }
  if (P.done && !state.placedOnce) { state.placedOnce = 1; save(); }
  render(); scrollTo(0, 0);
};
ACT.plPlay = b => { const P = S.pl, q = P && P.cur; if (q) qzPlayQ(q, b.dataset.slow === '1'); };
ACT.plQuit = () => { if (confirm('Quit the level check? Your answers will not be saved.')) { delete S.pl; TTS.stop(true); render(); } };
ACT.plRv = b => { S.plRv = b.dataset.f; render(); };
ACT.plAgain = () => { delete S.pl; delete S.plRv; render(); };
ACT.plUse = b => {
  const P = S.pl; if (P && P.done) wlFromPlacement(plResult(P).wth);
  state.profile.level = b.dataset.lv; save(); delete S.pl; delete S.plRv; toast('Level set to ' + lvName(b.dataset.lv));
  if (state.profile.setup) go('#/today'); else { S.wz = 3; go('#/welcome'); }
};

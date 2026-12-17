/* Dad English — Level check.
   30 questions: 10 per level (3 grammar, 3 vocabulary, 2 reading, 2 listening), easiest level first.
   "I don't know" is allowed, so guesses don't inflate the score.
   Placement = the highest level the learner clearly passes:
     Fluent        if Fluent ≥ 70% and Intermediate ≥ 60%
     Intermediate  if Intermediate ≥ 70%
     Beginner      otherwise
   Misses at an easier level are treated as slips, not as a ceiling. */
'use strict';
const PL_MIX = [['grammar', 3], ['vocab', 3], ['reading', 2], ['listening', 2]];
const PL_PASS = 70, PL_NEAR = 60, PL_IDK = '__idk__';
const PL_SKILL = {grammar: '🧩 Grammar', vocab: '🗂️ Vocabulary', reading: '📖 Reading', listening: '🎧 Listening'};
function plItems(sec, lv) {
  const all = SECTION_ITEMS[sec]().filter(it => it.lv === lv);
  if (sec === 'vocab') return all.filter(it => /^[BIF]:/.test(it.id));          // everyday words, not topic decks
  if (sec === 'listening') return all.filter(it => it.id.startsWith('d:'));     // short sentences
  return all;
}
const plGen = sec => ({grammar: grammarQuizQ, vocab: vocabQuizQ, reading: readingQuizQ, listening: listenQuizQ})[sec];
function buildPlacement() {
  const qs = [], seen = new Set();
  for (const lv of LVS) for (const [sec, n] of PL_MIX) {
    const pool = shuffle(plItems(sec, lv)); let got = 0;
    for (let t = 0; got < n && t < pool.length * 3; t++) {
      let q = null; try { q = plGen(sec)(pool[t % pool.length]); } catch (e) { q = null; }
      if (!q || seen.has(q.q + q.a)) continue;
      seen.add(q.q + q.a); q.lv = lv; q.sec = sec; delete q.autoplay; qs.push(q); got++;
    }
  }
  return {qs, ans: {}, i: 0, done: false};
}
const plOk = (q, a) => a != null && a !== PL_IDK && a !== '' && (q.fill ? q.accept.some(x => normAns(x) === normAns(a)) : a === q.a);
function plResult(P) {
  const by = {}, sk = {};
  P.qs.forEach((q, i) => { const ok = plOk(q, P.ans[i]); (by[q.lv] || (by[q.lv] = [0, 0]))[1]++; (sk[q.sec] || (sk[q.sec] = [0, 0]))[1]++; if (ok) { by[q.lv][0]++; sk[q.sec][0]++; } });
  const p = l => pct((by[l] || [0, 0])[0], (by[l] || [0, 1])[1]);
  let rec = 'B', why;
  if (p('F') >= PL_PASS && p('I') >= PL_NEAR) { rec = 'F'; why = `You answered ${p('F')}% of the Fluent questions correctly, and your Intermediate score (${p('I')}%) supports it.`; }
  else if (p('I') >= PL_PASS) { rec = 'I'; why = `You answered ${p('I')}% of the Intermediate questions correctly.${p('F') >= PL_NEAR ? ` Your Fluent score (${p('F')}%) is close to passing, so Fluent may be right soon.` : ''}`; }
  else { why = p('I') >= PL_NEAR ? `Your Intermediate score (${p('I')}%) is close to passing (${PL_PASS}%). Beginner will build a strong base, and you can move up when it feels easy.` : `Beginner material will build a strong base. You can change your level any time in Settings.`; }
  return {by, sk, p, rec, why};
}
SHELL.placement = () => {
  const back = state.profile.setup ? '#/settings' : '#/welcome';
  if (!S.pl) return {title: 'Level check', back, html: `<div class="hero"><h1>Level check</h1><p class="muted">30 questions from easy to hard: grammar, vocabulary, reading and listening. It takes about 12–15 minutes.</p></div>
    <div class="panel"><ul><li>Questions get harder as you go. It's normal to find the last ones difficult.</li><li>If you really don't know, tap <b>I don't know</b> instead of guessing. That makes the result more accurate.</li><li>Listening questions have a ▶ Play button. Turn your sound on.</li></ul>
    <button class="primary" style="width:100%;margin-top:12px" data-act="plStart">Start the level check</button></div>`};
  const P = S.pl;
  if (P.done) {
    const R = plResult(P);
    const bar = (label, [r, t]) => { const v = pct(r, t); return `<div style="margin:10px 0"><div class="row between"><b>${label}</b><span class="small">${r} / ${t} · ${v}%</span></div><div class="bar" style="margin-top:5px"><span style="width:${v}%;${v < PL_PASS ? 'background:var(--warn)' : ''}"></span></div></div>`; };
    return {title: 'Level check', back, html: `<div class="panel center"><div style="font-size:2.6rem">🎯</div><h1>Suggested level: ${lvName(R.rec)}</h1><p style="margin-top:6px">${R.why}</p><p class="small muted" style="margin-top:6px">${LV[R.rec].desc}</p>
      <button class="primary" style="width:100%;margin-top:14px" data-act="plUse" data-lv="${R.rec}">Use ${lvName(R.rec)}</button>
      <div class="row" style="justify-content:center;margin-top:10px">${LVS.filter(l => l !== R.rec).map(l => `<button class="small" data-act="plUse" data-lv="${l}">Choose ${lvName(l)} instead</button>`).join('')}</div></div>
      <div class="panel"><h2>By level</h2>${LVS.map(l => bar(lvName(l), R.by[l] || [0, 0])).join('')}<p class="small muted">A level counts as passed at ${PL_PASS}%. Fluent also needs ${PL_NEAR}% at Intermediate.</p></div>
      <div class="panel"><h2>By skill</h2>${Object.keys(PL_SKILL).filter(k => R.sk[k]).map(k => bar(PL_SKILL[k], R.sk[k])).join('')}</div>
      <button class="ghost" style="width:100%" data-act="plAgain">Take it again</button>`};
  }
  const q = P.qs[P.i], a = P.ans[P.i], n = Object.keys(P.ans).length;
  return {title: 'Level check', back, html: `
    <div class="row between"><span class="muted">Question ${P.i + 1} of ${P.qs.length}</span><span class="small muted">${n} answered</span></div>
    <div class="bar" style="margin:8px 0 12px"><span style="width:${pct(n, P.qs.length)}%"></span></div>
    <div class="panel"><div class="eyebrow">${PL_SKILL[q.sec]}</div>
      ${q.play ? `<div class="grid2" style="margin:8px 0"><button class="primary" data-act="plPlay">▶ Play</button><button data-act="plPlay" data-slow="1">🐢 Slowly</button></div>` : ''}
      <div class="big" style="font-size:1.15rem;margin-top:6px">${q.q}</div>
      ${q.fill ? `<input type="text" id="plIn" data-inp="plFill" style="margin-top:10px" value="${esc(a && a !== PL_IDK ? a : '')}" placeholder="Type your answer" autocapitalize="off" autocomplete="off" spellcheck="false">`
        : q.o.map(o => `<button class="opt ${a === o ? 'on' : ''}" data-act="plPick" data-o="${esc(o)}" aria-pressed="${a === o}">${esc(o)}</button>`).join('')}
      <button class="opt ${a === PL_IDK ? 'on' : ''}" data-act="plPick" data-o="${PL_IDK}" style="font-style:italic">🤷 I don't know</button></div>
    <div class="navrow"><button data-act="plMove" data-d="-1" ${P.i ? '' : 'disabled'}>‹ Previous</button>${P.i + 1 < P.qs.length ? `<button class="primary" data-act="plMove" data-d="1" ${a == null || a === '' ? 'disabled' : ''}>Next ›</button>` : `<button class="primary" data-act="plDone" ${n < P.qs.length ? 'disabled' : ''}>See my result</button>`}</div>
    ${P.i + 1 === P.qs.length && n < P.qs.length ? `<p class="note center">${P.qs.length - n} questions still unanswered. Go back to answer them (or choose "I don't know").</p>` : ''}`};
};
ACT.plStart = () => { S.pl = buildPlacement(); render(); };
ACT.plPick = b => { const P = S.pl; P.ans[P.i] = b.dataset.o; render(); };
INP.plFill = el => { const P = S.pl; if (!P) return; if (el.value.trim()) P.ans[P.i] = el.value; else delete P.ans[P.i]; const nx = document.querySelector('[data-act=plMove][data-d="1"],[data-act=plDone]'); if (nx) nx.disabled = !el.value.trim() && nx.dataset.act === 'plMove'; };
ACT.plMove = b => { const P = S.pl; P.i = Math.max(0, Math.min(P.qs.length - 1, P.i + +b.dataset.d)); TTS.stop(true); render(); scrollTo(0, 0); };
ACT.plPlay = b => { const P = S.pl, q = P && P.qs[P.i]; if (q) qzPlayQ(q, b.dataset.slow === '1'); };
ACT.plDone = () => { S.pl.done = true; TTS.stop(true); render(); scrollTo(0, 0); };
ACT.plAgain = () => { delete S.pl; render(); };
ACT.plUse = b => { state.profile.level = b.dataset.lv; save(); delete S.pl; toast('Level set to ' + lvName(b.dataset.lv)); if (state.profile.setup) go('#/today'); else { S.wz = 3; go('#/welcome'); } };

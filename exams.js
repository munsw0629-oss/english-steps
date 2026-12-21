/* Dad English — Exams.
   Each level has Exam 1–5 and a Final exam. Exam 1 covers the first fifth of that level's material
   (in course order), Exam 2 the next fifth, and so on; the Final covers the whole level.
   Every exam mixes all eight areas and has a 30-minute timer that only runs while the exam is on screen.
   An exam in progress is saved, so it can be left and resumed. Results go to state.exams (score history).
   Exams don't change practice marks: they only measure. */
'use strict';
const EXAM_MIN = 30, EXAM_PASS = 70, EXAM_KEEP_REVIEW = 10;
const EXAM_ORDER = ['vocab', 'roots', 'grammar', 'reading', 'smalltalk', 'speaking', 'listening', 'writing'];
const EXAM_MIX = {
  part: {vocab: 10, roots: 6, grammar: 7, reading: 4, smalltalk: 3, speaking: 3, listening: 5, writing: 2},   // 40 questions
  final: {vocab: 12, roots: 8, grammar: 9, reading: 5, smalltalk: 4, speaking: 4, listening: 6, writing: 2}  // 50 questions
};
const examGen = sec => ({vocab: vocabQuizQ, roots: rootQuizQ, grammar: grammarQuizQ, reading: readingQuizQ, smalltalk: stQuizQ, speaking: speakQuizQ, listening: listenQuizQ, writing: writingQuizQ})[sec];
const examName = n => +n === 6 ? 'Final exam' : 'Exam ' + n;
const EXAMS = [1, 2, 3, 4, 5, 6];

function examPool(sec, lv, n) {
  const items = SECTION_ITEMS[sec]().filter(it => it.lv === lv);
  return +n === 6 ? items : items.filter((it, i) => Math.floor(i * 5 / items.length) === n - 1);
}
// The question bank for an exam part: the part's material, plus (vocabulary) the My words placed in that part.
const examBank = (sec, lv, n) => examPool(sec, lv, n).concat(sec === 'vocab' && typeof myInRange === 'function' ? myInRange(lv, n) : []);
// Up to `want` different questions from one area. If this part of the level is small, the exam also
// uses material from the earlier parts (review), then from the rest of the level.
function examQs(sec, lv, n, want, seen) {
  const gen = examGen(sec), out = [], all = SECTION_ITEMS[sec]().filter(it => it.lv === lv);
  const part = shuffle(examBank(sec, lv, n)), before = shuffle(all.filter((it, i) => Math.floor(i * 5 / all.length) < n - 1)), after = shuffle(all.filter(it => !part.includes(it) && !before.includes(it)));
  for (const pool of [part, before, after]) {
    if (!pool.length) continue;
    for (let t = 0; out.length < want && t < want * 4; t++) {
      const it = pool[t % pool.length]; let q = null;
      try { q = gen(it); } catch (e) { q = null; }
      if (!q) continue;
      const sig = q.q + '|' + q.a; if (seen.has(sig)) continue;
      seen.add(sig); q.sec = sec; delete q.autoplay; out.push(q);
    }
    if (out.length >= want) break;
  }
  return out;
}
function buildExam(lv, n) {
  const mix = EXAM_MIX[+n === 6 ? 'final' : 'part'], total = Object.values(mix).reduce((a, b) => a + b, 0), seen = new Set(), by = {};
  for (const sec of EXAM_ORDER) by[sec] = examQs(sec, lv, n, mix[sec], seen);
  // If an area had too few questions, fill up from vocabulary, grammar and root words.
  let have = Object.values(by).reduce((a, x) => a + x.length, 0);
  for (const sec of ['grammar', 'roots', 'reading', 'vocab']) { if (have >= total) break; const more = examQs(sec, lv, n, total - have, seen); by[sec] = by[sec].concat(more); have += more.length; }
  const qs = EXAM_ORDER.flatMap(sec => by[sec]);
  return {lv, n: +n, qs, ans: {}, i: 0, secs: 0, started: today()};
}
const examLeft = L => Math.max(0, EXAM_MIN * 60 - (L.secs || 0));
const fmtMin = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
const examOk = (q, a) => a != null && a !== '' && (q.fill ? q.accept.some(x => normAns(x) === normAns(a)) : a === q.a);
const examHist = (lv, n) => state.exams.filter(x => x.lv === lv && (n == null || x.n === +n));

// ---------- Exams home ----------
SHELL.exams = ([sub, arg]) => {
  if (sub === 'take') return examTake();
  if (sub === 'r') return examResult(+arg);
  if (sub === 'rv') return examReview(+arg);
  if (sub === 'part') return examPart(arg, +route()[3]);
  if (sub === 'h') return examHistPage(arg, +route()[3]);
  const lv = S.exam_lv || state.profile.level, L = state.examLive;
  const card = n => {
    const h = examHist(lv, n), best = h.length ? Math.max(...h.map(x => x.pct)) : null, last = h[h.length - 1];
    const live = L && L.lv === lv && L.n === n;
    return `<div class="item exam ${best != null && best >= EXAM_PASS ? 'done' : ''}"><div class="ic" aria-hidden="true">${n === 6 ? '🎓' : best != null && best >= EXAM_PASS ? '✅' : '📝'}</div>
      <div class="grow"><b>${examName(n)}</b><div class="small muted">${n === 6 ? 'Everything at this level' : `Part ${n} of 5 of this level`} · ${n === 6 ? 50 : 40} questions · ${EXAM_MIN} min</div>
        <div class="small" style="margin-top:3px">${h.length ? `Best <b>${best}%</b> · Last ${last.pct}% · ${h.length} ${h.length === 1 ? 'try' : 'tries'}${best >= EXAM_PASS ? ' · <span class="badge good">Passed</span>' : ''}` : '<span class="muted">Not taken yet</span>'}</div></div>
      <div class="exbtns"><button class="small ${live || !h.length ? 'primary' : ''}" data-act="${live ? 'exResume' : 'exStart'}" data-lv="${lv}" data-n="${n}">${live ? 'Resume' : h.length ? 'Retake' : 'Start'}</button>${h.length ? `<button class="small ghost" data-go="#/exams/h/${lv}/${n}">History</button>` : ''}</div></div>
      ${partBar(lv, n)}`;
  };
  const hist = examHist(lv).slice().reverse();
  return {title: 'Exams', back: '#/practice', html: `
    <div class="hero"><h1>Exams</h1><p class="muted">Each exam mixes all eight areas: vocabulary, root words, grammar, reading, small talk, speaking, listening and writing. It takes up to ${EXAM_MIN} minutes. ${EXAM_PASS}% or more is a pass.</p></div>
    ${L ? `<div class="panel soft"><div class="row between"><div><b>⏸ ${examName(L.n)} · ${lvName(L.lv)} is paused</b><div class="small muted">${Object.keys(L.ans).length} of ${L.qs.length} answered · ${fmtMin(examLeft(L))} left</div></div><button class="primary small" data-act="exResume">Resume</button></div></div>` : ''}
    <div class="chips" role="group" aria-label="Level">${LVS.map(l => `<button class="${lv === l ? 'on' : ''}" data-act="exLv" data-lv="${l}">${lvName(l)}</button>`).join('')}</div>
    <div class="panel">${EXAMS.map(card).join('')}</div>
    <div class="panel"><h2>Score history · ${lvName(lv)}</h2>${hist.length ? examChart(lv) + `<div style="margin-top:10px">${hist.map(x => `<button class="listbtn" data-go="#/exams/r/${state.exams.indexOf(x)}"><span class="grow"><b>${examName(x.n)}</b><small>${fmtDate(x.date)} · ${x.score} / ${x.total} · ${fmtMin(x.secs)} min</small></span><span class="badge ${x.pct >= EXAM_PASS ? 'good' : 'warn'}">${x.pct}%</span></button>`).join('')}</div>`
      : '<p class="muted">Your scores will appear here after your first exam.</p>'}</div>
    <p class="note">Tip: take Exam 1 after working through the first part of your level, and come back to retake an exam later to see how much you have improved. The timer pauses when you leave the exam.</p>`};
};
function fmtDate(k) { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString(ES() ? 'es' : 'en-US', {month: 'short', day: 'numeric', year: 'numeric'}); }
// Line chart of every attempt at this level (oldest → newest), with the pass line.
function examChart(lv) {
  const h = examHist(lv); if (!h.length) return '';
  const W = 320, Ht = 150, px = 28, py = 14, n = h.length, x = i => n === 1 ? W / 2 : px + i * (W - px - 10) / (n - 1), y = p => py + (100 - p) * (Ht - py * 2) / 100;
  const pts = h.map((e, i) => `${x(i).toFixed(1)},${y(e.pct).toFixed(1)}`).join(' ');
  return `<svg class="exchart" viewBox="0 0 ${W} ${Ht}" role="img" aria-label="Exam scores over time">
    ${[0, 50, 100].map(p => `<line x1="${px}" x2="${W - 6}" y1="${y(p)}" y2="${y(p)}" class="gl"/><text x="${px - 4}" y="${y(p) + 4}" text-anchor="end">${p}</text>`).join('')}
    <line x1="${px}" x2="${W - 6}" y1="${y(EXAM_PASS)}" y2="${y(EXAM_PASS)}" class="pass"/><text x="${W - 6}" y="${y(EXAM_PASS) - 4}" text-anchor="end" class="passt">pass ${EXAM_PASS}%</text>
    ${n > 1 ? `<polyline points="${pts}" class="ln"/>` : ''}
    ${h.map((e, i) => `<circle cx="${x(i)}" cy="${y(e.pct)}" r="${e.n === 6 ? 6 : 4.5}" class="${e.pct >= EXAM_PASS ? 'ok' : 'no'}"><title>${examName(e.n)}: ${e.pct}% (${e.date})</title></circle><text x="${x(i)}" y="${Ht - 1}" text-anchor="middle">${e.n === 6 ? 'F' : e.n}</text>`).join('')}
  </svg><p class="small muted center">Each dot is one try (the number shows which exam, F = final). Green dots passed.</p>`;
}

// ---------- Taking an exam ----------
let exTimer = null;
function examTick() {
  clearInterval(exTimer);
  exTimer = setInterval(() => {
    const L = state.examLive, r = route();
    if (!L || r[0] !== 'exams' || r[1] !== 'take') { clearInterval(exTimer); return; }
    if (document.hidden) return;
    L.secs++; const left = examLeft(L), el = $('exTime');
    if (el) { el.textContent = fmtMin(left); el.classList.toggle('low', left <= 300); }
    if (L.secs % 10 === 0) save();
    if (left <= 0) { clearInterval(exTimer); toast('Time is up. Your exam was submitted.', 4000); examSubmit(); }
  }, 1000);
}
function examTake() {
  const L = state.examLive;
  if (!L) return {title: 'Exams', back: '#/exams', html: '<div class="panel">No exam in progress. <button class="primary" data-go="#/exams">Go to exams</button></div>'};
  const q = L.qs[L.i], a = L.ans[L.i], answered = Object.keys(L.ans).filter(k => L.ans[k] !== '' && L.ans[k] != null).length;
  const play = q.play ? `<div class="grid2" style="margin:8px 0"><button class="primary" data-act="exPlay">▶ Play</button><button data-act="exPlay" data-slow="1">🐢 Slowly</button></div>` : '';
  const secStart = L.qs.findIndex(x => x.sec === q.sec), secN = L.qs.filter(x => x.sec === q.sec).length;
  return {title: `${examName(L.n)} · ${lvName(L.lv)}`, back: '#/exams', after: examTick, html: `
    <div class="row between exhead insession"><span class="muted">Question ${L.i + 1} of ${L.qs.length}</span><span class="extime" aria-label="Time left">⏱ <b id="exTime" class="${examLeft(L) <= 300 ? 'low' : ''}">${fmtMin(examLeft(L))}</b></span></div>
    <div class="bar" style="margin:8px 0 12px"><span style="width:${pct(answered, L.qs.length)}%"></span></div>
    <div class="panel"><div class="eyebrow">${MODS[q.sec].icon} ${MODS[q.sec].name} · ${L.i - secStart + 1} of ${secN}</div>${play}
      <div class="big" style="font-size:1.15rem;margin-top:6px">${q.q}</div>
      ${q.fill ? `<input type="text" id="exIn" data-inp="exFill" style="margin-top:10px" value="${esc(a || '')}" placeholder="Type your answer" autocapitalize="off" autocomplete="off" spellcheck="false">`
        : q.o.map(o => `<button class="opt ${a === o ? 'on' : ''}" data-act="exPick" data-o="${esc(o)}" aria-pressed="${a === o}">${esc(o)}</button>`).join('')}
    </div>
    <div class="navrow"><button data-act="exMove" data-d="-1" ${L.i ? '' : 'disabled'}>‹ Previous</button>${L.i + 1 < L.qs.length ? `<button class="primary" data-act="exMove" data-d="1">Next ›</button>` : `<button class="primary" data-act="exFinish">Finish ✓</button>`}</div>
    <details class="panel soft" style="margin-top:14px"><summary><b>All questions</b> <span class="small muted">(${answered} of ${L.qs.length} answered)</span></summary>
      <div class="exmap">${L.qs.map((x, i) => `<button class="${i === L.i ? 'cur' : ''} ${L.ans[i] != null && L.ans[i] !== '' ? 'ans' : ''}" data-act="exGo" data-i="${i}" aria-label="Question ${i + 1}">${i + 1}</button>`).join('')}</div>
      <p class="small muted" style="margin-top:8px">Filled squares are answered. You can change any answer before you finish.</p></details>
    <div class="row" style="margin-top:12px;justify-content:space-between"><button class="small ghost" data-go="#/exams">⏸ Pause and leave</button><button class="small" data-act="exFinish">Finish and see my score</button></div>`};
}
ACT.exLv = b => { S.exam_lv = b.dataset.lv; render(); };
ACT.exStart = b => {
  const {lv, n} = b.dataset, L = state.examLive;
  if (L && !confirm(`You have a paused ${examName(L.n)} (${lvName(L.lv)}). Start a new exam instead? The paused one will be dropped.`)) return;
  const E = buildExam(lv, +n);
  if (E.qs.length < 10) { toast('There is not enough material at this level for an exam yet.'); return; }
  state.examLive = E; save(); go('#/exams/take');
};
ACT.exResume = () => go('#/exams/take');
ACT.exPick = b => { const L = state.examLive; L.ans[L.i] = b.dataset.o; save(); render(); };
INP.exFill = el => { const L = state.examLive; if (L) { L.ans[L.i] = el.value; save(); } };
ACT.exMove = b => { const L = state.examLive; L.i = Math.max(0, Math.min(L.qs.length - 1, L.i + +b.dataset.d)); TTS.stop(true); save(); render(); scrollTo(0, 0); };
ACT.exGo = b => { const L = state.examLive; L.i = +b.dataset.i; TTS.stop(true); save(); render(); scrollTo(0, 0); };
ACT.exPlay = b => { const L = state.examLive, q = L && L.qs[L.i]; if (q) qzPlayQ(q, b.dataset.slow === '1'); };
ACT.exFinish = () => {
  const L = state.examLive, left = L.qs.length - Object.keys(L.ans).filter(k => L.ans[k] !== '' && L.ans[k] != null).length;
  if (!confirm(left ? `${left} question${left === 1 ? ' is' : 's are'} not answered yet. Finish anyway?` : 'Finish the exam and see your score?')) return;
  examSubmit();
};
function examSubmit() {
  const L = state.examLive; if (!L) return;
  clearInterval(exTimer); TTS.stop(true);
  const by = {}, wrong = []; let score = 0;
  L.qs.forEach((q, i) => {
    const ok = examOk(q, L.ans[i]); (by[q.sec] || (by[q.sec] = [0, 0]))[1]++;
    if (ok) { score++; by[q.sec][0]++; } else wrong.push({sec: q.sec, q: q.q, a: q.a, g: L.ans[i] == null ? '' : String(L.ans[i]), why: q.why || ''});
  });
  const entry = {lv: L.lv, n: L.n, score, total: L.qs.length, pct: pct(score, L.qs.length), secs: Math.min(L.secs, EXAM_MIN * 60), date: today(), at: Date.now(), by, qs: L.qs, ans: L.ans};
  state.exams.push(entry);
  // keep the full question review only for the most recent tries (scores are always kept)
  const withReview = state.exams.filter(x => x.qs || x.wrong); if (withReview.length > EXAM_KEEP_REVIEW) withReview.slice(0, withReview.length - EXAM_KEEP_REVIEW).forEach(x => { delete x.qs; delete x.ans; delete x.wrong; });
  const D = dayLog(), first = !D.exam; D.exam = (D.exam || 0) + 1; // an exam completes the day
  state.examLive = null; save();
  if (first) toast('🎉 Exam finished! Today counts as a complete day.', 4000); // (the plan still shows what was really done)
  go('#/exams/r/' + (state.exams.length - 1));
}

// ---------- Result ----------
function examResult(idx) {
  const x = state.exams[idx];
  if (!x) return {title: 'Exams', back: '#/exams', html: '<div class="panel">Result not found.</div>'};
  const prev = state.exams.slice(0, idx).filter(e => e.lv === x.lv && e.n === x.n).pop(), pass = x.pct >= EXAM_PASS;
  const weak = EXAM_ORDER.filter(s => x.by[s] && pct(x.by[s][0], x.by[s][1]) < EXAM_PASS);
  const diff = prev ? x.pct - prev.pct : null;
  return {title: `${examName(x.n)} · ${lvName(x.lv)}`, back: '#/exams', html: `
    <div class="panel center">${dadPop(pass ? (x.pct >= 90 ? '🌟' : '🎉') : '💪')}<h1>${x.pct}%</h1>
      <p class="big" style="font-size:1.1rem">${x.score} of ${x.total} correct · ${fmtMin(x.secs)} min</p>
      <p style="margin-top:6px">${pass ? `<span class="badge good">Passed</span> Great work!` : `<span class="badge warn">Not passed yet</span> You need ${EXAM_PASS}% to pass. Practice a little more and try again.`}</p>
      ${diff != null ? `<p class="small muted" style="margin-top:6px">${diff > 0 ? `⬆ ${diff} points better than last time (${prev.pct}%)` : diff < 0 ? `⬇ ${-diff} points lower than last time (${prev.pct}%)` : `Same as last time (${prev.pct}%)`}</p>` : ''}
      <p class="small muted">${fmtDate(x.date)}</p></div>
    <div class="panel"><h2>By area</h2>${EXAM_ORDER.filter(s => x.by[s]).map(s => { const [r, t] = x.by[s], p = pct(r, t); return `<div style="margin:10px 0"><div class="row between"><b>${MODS[s].icon} ${MODS[s].name}</b><span class="small">${r} / ${t} · ${p}%</span></div><div class="bar" style="margin-top:5px"><span style="width:${p}%;${p < EXAM_PASS ? 'background:var(--warn,#c58b2a)' : ''}"></span></div></div>`; }).join('')}
      ${weak.length ? `<p class="small" style="margin-top:10px"><b>Practice next:</b></p><div class="chips">${weak.map(s => `<button data-go="#/m/${s}">${MODS[s].icon} ${MODS[s].name}</button>`).join('')}</div>` : '<p class="small muted" style="margin-top:8px">Strong in every area. 👏</p>'}</div>
    ${x.qs ? `<button class="listbtn primary" data-go="#/exams/rv/${idx}" style="margin-bottom:18px"><span style="font-size:1.5rem">📋</span><span class="grow">Review all ${x.total} questions<small>See every question with your answer and the correct answer</small></span>›</button>` : ''}
    ${!x.qs && x.wrong && x.wrong.length ? `<details class="panel"><summary><b>Review your mistakes</b> <span class="small muted">(${x.wrong.length})</span></summary>${x.wrong.map(w => `<div class="exrev"><div class="eyebrow">${MODS[w.sec].icon} ${MODS[w.sec].name}</div><div style="margin-top:4px">${w.q}</div>
        <p class="small" style="margin-top:6px">Your answer: <b class="bad notr">${w.g ? esc(w.g) : '(no answer)'}</b></p><p class="small">Correct answer: <b class="good notr">${esc(w.a)}</b></p>${w.why ? `<div class="small muted notr" style="margin-top:4px">${w.why}</div>` : ''}</div>`).join('')}</details>` : ''}
    <div class="grid2"><button class="primary" data-act="exStart" data-lv="${x.lv}" data-n="${x.n}">Retake ${examName(x.n)}</button><button data-go="#/exams">All exams</button></div>`};
}

// ---------- Review: every question of one try, in one scroll ----------
function examReview(idx) {
  const x = state.exams[idx];
  if (!x || !x.qs) return {title: 'Exams', back: '#/exams/r/' + idx, html: '<div class="panel">The questions of this try are no longer saved. (The app keeps them for your 10 most recent exams.)</div>'};
  const f = S.exrv_f || 'all', ok = x.qs.map((q, i) => examOk(q, x.ans[i]));
  const nWrong = ok.filter(v => !v).length, shown = x.qs.map((q, i) => i).filter(i => f === 'all' || (f === 'wrong') === !ok[i]);
  const item = i => {
    const q = x.qs[i], g = x.ans[i], none = g == null || g === '';
    const opts = q.fill ? `<p style="margin-top:8px">Your answer: <b class="${ok[i] ? 'good' : 'bad'} notr">${none ? '(no answer)' : esc(g)}</b></p>${ok[i] ? '' : `<p>Correct answer: <b class="good notr">${esc(q.a)}</b></p>`}`
      : q.o.map(o => { const right = o === q.a, mine = o === g; return `<div class="opt rv ${right ? 'right' : mine ? 'wrong' : ''}"><span class="grow notr">${esc(o)}</span>${right ? '<b class="rvtag good">✓ correct</b>' : ''}${mine && !right ? '<b class="rvtag bad">✗ your answer</b>' : ''}</div>`; }).join('');
    return `<div class="panel exrv"><div class="row between"><span class="eyebrow">${i + 1}. ${MODS[q.sec].icon} ${MODS[q.sec].name}</span><span class="badge ${ok[i] ? 'good' : 'warn'}">${ok[i] ? '✓ Right' : none ? '— No answer' : '✗ Wrong'}</span></div>
      ${q.play ? `<div class="grid2" style="margin:8px 0"><button data-act="exRvPlay" data-x="${idx}" data-i="${i}">▶ Play</button><button data-act="exRvPlay" data-x="${idx}" data-i="${i}" data-slow="1">🐢 Slowly</button></div>` : ''}
      <div style="margin-top:6px">${q.q}</div>${none && !q.fill ? '<p class="small muted" style="margin:6px 0">You did not answer this one.</p>' : ''}${opts}${q.why ? `<div class="small muted notr" style="margin-top:8px">${q.why}</div>` : ''}</div>`;
  };
  return {title: `Review · ${examName(x.n)}`, back: '#/exams/r/' + idx, html: `
    <div class="hero"><h1>${x.score} / ${x.total} · ${x.pct}%</h1><p class="muted">${examName(x.n)} · ${lvName(x.lv)} · ${fmtDate(x.date)}</p></div>
    <div class="chips" role="group" aria-label="Show"><button class="${f === 'all' ? 'on' : ''}" data-act="exRvF" data-f="all">All (${x.total})</button><button class="${f === 'wrong' ? 'on' : ''}" data-act="exRvF" data-f="wrong">✗ Wrong (${nWrong})</button><button class="${f === 'right' ? 'on' : ''}" data-act="exRvF" data-f="right">✓ Right (${x.total - nWrong})</button></div>
    ${shown.map(item).join('') || '<p class="muted">Nothing here.</p>'}
    <div class="grid2"><button class="primary" data-act="exStart" data-lv="${x.lv}" data-n="${x.n}">Retake ${examName(x.n)}</button><button data-go="#/exams">All exams</button></div>`};
}
ACT.exRvF = b => { S.exrv_f = b.dataset.f; render(); };
ACT.exRvPlay = b => { const x = state.exams[+b.dataset.x], q = x && x.qs && x.qs[+b.dataset.i]; if (q) qzPlayQ(q, b.dataset.slow === '1'); };

// ---------- What each part covers, and how much of it is finished ----------
// "Completed" = marked ✅ Completed (or answered right in a quiz); "studied" = marked anything at all.
function partStats(lv, n) {
  const by = {}; let total = 0, done = 0, studied = 0;
  for (const sec of EXAM_ORDER) {
    const items = examPool(sec, lv, n), c = {items, total: items.length, done: 0, studied: 0};
    items.forEach(it => { const st = itemStatus(sec, it.id); if (st !== 'new') c.studied++; if (st === 'done') c.done++; });
    by[sec] = c; total += c.total; done += c.done; studied += c.studied;
  }
  return {by, total, done, studied};
}
function partBar(lv, n) {
  const p = partStats(lv, n), pd = pct(p.done, p.total), ps = pct(p.studied, p.total);
  return `<button class="exprog" data-go="#/exams/part/${lv}/${n}" aria-label="What's in ${n === 6 ? 'this level' : 'part ' + n}">
    <div class="row between small" style="flex-wrap:nowrap"><span><b>${n === 6 ? 'Whole level' : 'Part ' + n}:</b> ${pd}% ✅ · ${ps}% studied</span><span class="muted" style="white-space:nowrap">See all ›</span></div>
    <div class="bar stack" style="margin-top:5px"><span class="s-done" style="width:${pd}%"></span><span class="s-prac" style="width:${ps - pd}%"></span></div></button>`;
}
function examPart(lv, n) {
  if (!LVS.includes(lv) || !EXAMS.includes(n)) return {title: 'Exams', back: '#/exams', html: '<div class="panel">Not found.</div>'};
  const p = partStats(lv, n), open = S['exp_' + lv + n] || {};
  const row = it => `<button class="listbtn" data-go="${it.go}"><span class="grow"><span class="notr">${esc(it.title)}</span>${it.sub ? `<small class="notr">${esc(it.sub)}</small>` : ''}</span><span class="lbadges">${statusBadge(it.sec, it.id)}</span></button>`;
  return {title: `${n === 6 ? 'Final exam' : 'Part ' + n} · ${lvName(lv)}`, back: '#/exams', html: `
    <div class="hero"><h1>${n === 6 ? 'Everything at this level' : `Part ${n} of 5`}</h1><p class="muted">${n === 6 ? 'The Final exam covers all of this material.' : `${examName(n)} covers this material (plus a little review from earlier parts).`} Tap any item to practice it.</p></div>
    <div class="panel"><div class="row between"><b>${p.done} of ${p.total} completed</b><span class="small muted">${p.studied} studied</span></div>
      <div class="bar stack" style="margin:8px 0"><span class="s-done" style="width:${pct(p.done, p.total)}%"></span><span class="s-prac" style="width:${pct(p.studied - p.done, p.total)}%"></span></div>
      <p class="small muted">✅ completed · 📌 studied (marked Again, Need more practice or Confident) · ✨ not started yet</p></div>
    ${EXAM_ORDER.filter(sec => p.by[sec].total).map(sec => { const c = p.by[sec], items = c.items.map(it => Object.assign({sec}, it));
      const order = {new: 0, due: 1, wait: 2, conf: 3, done: 4}; items.sort((a, b) => order[itemStatus(sec, a.id)] - order[itemStatus(sec, b.id)]);
      return `<details class="panel" ${open[sec] ? 'open' : ''} data-sec="${sec}" data-key="exp_${lv}${n}"><summary><div class="row between" style="display:inline-flex;width:calc(100% - 24px)"><b>${MODS[sec].icon} ${MODS[sec].name}</b><span class="small">${c.done} / ${c.total} ✅${c.studied > c.done ? ` · ${c.studied - c.done} 📌` : ''}</span></div>
        <div class="bar stack" style="margin-top:6px"><span class="s-done" style="width:${pct(c.done, c.total)}%"></span><span class="s-prac" style="width:${pct(c.studied - c.done, c.total)}%"></span></div></summary>
        <div style="margin-top:8px">${items.map(row).join('')}</div></details>`; }).join('')}
    <div class="grid2"><button class="primary" data-act="exStart" data-lv="${lv}" data-n="${n}">Start ${examName(n)}</button><button data-go="#/exams">All exams</button></div>`};
}
// remember which areas are open on the part page
document.addEventListener('toggle', e => { const d = e.target; if (d.dataset && d.dataset.key && d.dataset.sec) { const o = S[d.dataset.key] || (S[d.dataset.key] = {}); o[d.dataset.sec] = d.open; } }, true);

// ---------- History of one exam ----------
function examHistPage(lv, n) {
  const h = examHist(lv, n);
  if (!h.length) return {title: 'Exams', back: '#/exams', html: '<div class="panel">No tries yet.</div>'};
  const best = Math.max(...h.map(x => x.pct)), avg = Math.round(h.reduce((a, x) => a + x.pct, 0) / h.length), first = h[0], last = h[h.length - 1];
  const W = 320, Ht = 140, px = 28, py = 14, N = h.length, X = i => N === 1 ? W / 2 : px + i * (W - px - 10) / (N - 1), Y = p => py + (100 - p) * (Ht - py * 2) / 100;
  const chart = `<svg class="exchart" viewBox="0 0 ${W} ${Ht}" role="img" aria-label="Scores for ${examName(n)}">
    ${[0, 50, 100].map(p => `<line x1="${px}" x2="${W - 6}" y1="${Y(p)}" y2="${Y(p)}" class="gl"/><text x="${px - 4}" y="${Y(p) + 4}" text-anchor="end">${p}</text>`).join('')}
    <line x1="${px}" x2="${W - 6}" y1="${Y(EXAM_PASS)}" y2="${Y(EXAM_PASS)}" class="pass"/><text x="${W - 6}" y="${Y(EXAM_PASS) - 4}" text-anchor="end" class="passt">pass ${EXAM_PASS}%</text>
    ${N > 1 ? `<polyline points="${h.map((e, i) => `${X(i).toFixed(1)},${Y(e.pct).toFixed(1)}`).join(' ')}" class="ln"/>` : ''}
    ${h.map((e, i) => `<circle cx="${X(i)}" cy="${Y(e.pct)}" r="5" class="${e.pct >= EXAM_PASS ? 'ok' : 'no'}"/><text x="${X(i)}" y="${Ht - 1}" text-anchor="middle">${i + 1}</text>`).join('')}</svg>`;
  // which areas improved from the first try to the latest
  const areas = EXAM_ORDER.filter(s => first.by[s] && last.by[s]).map(s => [s, pct(first.by[s][0], first.by[s][1]), pct(last.by[s][0], last.by[s][1])]);
  return {title: `${examName(n)} · ${lvName(lv)}`, back: '#/exams', html: `
    <div class="hero"><h1>${examName(n)} history</h1><p class="muted">${lvName(lv)} · ${h.length} ${h.length === 1 ? 'try' : 'tries'}</p></div>
    <div class="grid3" style="margin-bottom:14px"><div class="stat"><b>${best}%</b><small>best</small></div><div class="stat"><b>${avg}%</b><small>average</small></div><div class="stat"><b>${last.pct}%</b><small>latest</small></div></div>
    <div class="panel"><h2>Scores</h2>${chart}<p class="small muted center">Each dot is one try, in order. Green dots passed.</p></div>
    ${h.length > 1 && areas.length ? `<div class="panel"><h2>First try → latest try</h2>${areas.map(([s, a, b]) => `<div class="row between small" style="padding:6px 0;border-top:1px solid var(--line)"><span>${MODS[s].icon} ${MODS[s].name}</span><span>${a}% → <b>${b}%</b> ${b > a ? '⬆' : b < a ? '⬇' : ''}</span></div>`).join('')}</div>` : ''}
    <div class="panel"><h2>All tries</h2>${h.slice().reverse().map((x, j) => { const i = h.length - 1 - j, prev = h[i - 1], d = prev ? x.pct - prev.pct : null;
      return `<button class="listbtn" data-go="#/exams/r/${state.exams.indexOf(x)}"><span class="grow"><b>Try ${i + 1}</b> · ${fmtDate(x.date)}<small>${x.score} / ${x.total} correct · ${fmtMin(x.secs)} min${d != null ? ` · ${d > 0 ? '⬆ ' + d : d < 0 ? '⬇ ' + (-d) : '±0'} points` : ''}</small></span><span class="badge ${x.pct >= EXAM_PASS ? 'good' : 'warn'}">${x.pct}%</span></button>`; }).join('')}</div>
    <div class="grid2"><button class="primary" data-act="exStart" data-lv="${lv}" data-n="${n}">Retake ${examName(n)}</button><button data-go="#/exams">All exams</button></div>`};
}

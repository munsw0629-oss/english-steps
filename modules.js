/* English Steps — the seven practice areas. Lesson content lives in the content/ folder. */
'use strict';

// ============================================================
//   ROOT WORDS
// ============================================================
const rootsFor = lv => C.roots.filter(r => r[4] === lv).map(r => ({type: r[0], part: r[1], mean: r[2], origin: r[3], lv: r[4], ex: r[5]}));
const typeName = {prefix: 'prefix', root: 'root', suffix: 'suffix'};
VIEWS.roots = ([sub = 'learn']) => {
  const lv = modLv('roots'), list = rootsFor(lv);
  let body = '';
  if (sub === 'learn') {
    const f = S.roots_type || 'all', shown = list.filter(r => f === 'all' || r.type === f);
    body = `<div class="panel soft"><h2>How the root word method works</h2>
      <p>Many English words are built from parts. Learn the parts, and you can figure out words you've never seen.</p>
      <div class="diagram"><div><b>con</b><small>prefix: together</small></div><div class="plus">+</div><div><b>struct</b><small>root: build</small></div><div class="plus">+</div><div><b>ion</b><small>suffix: act of</small></div></div>
      <p class="small"><b>1.</b> Peel off the <b>prefix</b> (start) and <b>suffix</b> (end). <b>2.</b> Find the <b>root</b>, which carries the main meaning. <b>3.</b> Put the meanings together: <i>construction</i> = the act of building together.</p></div>
      <div class="chips">${[['all', 'All'], ['prefix', 'Prefixes'], ['root', 'Roots'], ['suffix', 'Suffixes']].map(([k, l]) => `<button class="${f === k ? 'on' : ''}" data-act="rootType" data-k="${k}">${l}</button>`).join('')}</div>
      ${shown.map(r => { const known = state.rootsKnown[r.part]; return `<div class="panel">
        <div class="row between"><div><span class="part">${esc(r.part)}</span> <span class="badge">${typeName[r.type]}</span></div>
        <button class="small ${known ? 'on' : ''}" data-act="rootKnown" data-p="${esc(r.part)}" aria-pressed="${!!known}">${known ? '★ Learned' : '☆ Mark learned'}</button></div>
        <p class="big" style="font-size:1.15rem;margin-top:6px">means “${esc(r.mean)}”</p>${esHtml(CES().roots && CES().roots[r.part] ? 'significa: ' + CES().roots[r.part] : '')}<p class="small muted">From ${esc(r.origin)}</p>
        <div style="margin-top:8px">${r.ex.map(([w, g]) => `<div class="example"><div class="grow"><b>${esc(w)}</b> — ${esc(g)}</div>${sayBtn(w)}</div>`).join('')}</div></div>`; }).join('')}`;
  } else {
    if (!S.roots_q) S.roots_q = makeRootQuiz(lv);
    const Q = S.roots_q;
    if (Q.i >= Q.qs.length) {
      const best = Math.max(state.scores['roots:' + lv] || 0, pct(Q.score, Q.qs.length));
      state.scores['roots:' + lv] = best; save();
      body = `<div class="panel center"><div style="font-size:2.6rem">${Q.score >= Q.qs.length * .8 ? '🌟' : '🌱'}</div><h1>${Q.score} / ${Q.qs.length}</h1><p class="muted">Best score at this level: ${best}%</p>
        <button class="primary" style="width:100%;margin-top:14px" data-act="rootAgain">Practice again</button></div>`;
    } else {
      const q = Q.qs[Q.i], a = Q.pick;
      body = `<div class="row between"><span class="muted">Question ${Q.i + 1} of ${Q.qs.length}</span><span class="badge">Score ${Q.score}</span></div>
        <div class="bar" style="margin:8px 0 14px"><span style="width:${pct(Q.i, Q.qs.length)}%"></span></div>
        <div class="panel"><p class="big" style="font-size:1.2rem">${q.q}</p>
        ${q.o.map(o => `<button class="opt ${a != null ? (o === q.a ? 'right' : o === a ? 'wrong' : '') : ''}" data-act="rootAns" data-o="${esc(o)}" ${a != null ? 'disabled' : ''}>${esc(o)}</button>`).join('')}
        ${a != null ? `<div class="fb ${a === q.a ? 'good' : 'bad'}">${a === q.a ? '✓ Correct!' : '✗ Not quite.'} ${q.why}</div>
        <button class="primary" style="width:100%;margin-top:12px" data-act="rootNext">${Q.i + 1 < Q.qs.length ? 'Next ›' : 'See score'}</button>` : ''}</div>`;
    }
  }
  return {title: 'Root words', back: '#/practice', html: `${levelTabs('roots')}${tabs([['learn', '📘 Learn'], ['practice', '✏️ Practice']], sub, '#/m/roots')}<div class="row between" style="margin-bottom:10px"><span class="muted small">${list.length} word parts at this level</span>${todayBadge('roots')}</div>${body}`};
};
function makeRootQuiz(lv) {
  const pool = rootsFor(lv), all = C.roots.map(r => ({type: r[0], part: r[1], mean: r[2], ex: r[5]}));
  const qs = [];
  for (const r of pick(pool, 8)) {
    const ex = pick(r.ex, 1)[0], others = shuffle(all.filter(x => !rootsClash(x, r))), t = Math.floor(Math.random() * 3);
    const why = `<b>${esc(r.part)}</b> means “${esc(r.mean)}” (${r.ex.map(x => esc(x[0])).join(', ')}).`;
    if (t === 0) qs.push({q: `In the word <b>${esc(ex[0])}</b>, what does the ${typeName[r.type]} <b>${esc(r.part)}</b> mean?`, a: r.mean, o: shuffle([r.mean, ...uniq(others.map(x => x.mean), r.mean).slice(0, 2)]), why});
    else if (t === 1) { const words = uniq(others.flatMap(x => x.ex.map(e => e[0])).filter(w => !r.ex.some(e => e[0] === w)), ex[0]); qs.push({q: `Which word means “${esc(ex[1])}”?`, a: ex[0], o: shuffle([ex[0], ...words.slice(0, 2)]), why: `${why} So <b>${esc(ex[0])}</b> = ${esc(ex[1])}.`}); }
    else { const same = uniq(others.filter(x => x.type === r.type).map(x => x.part), r.part); qs.push({q: `Which word part means “${esc(r.mean)}”?`, a: r.part, o: shuffle([r.part, ...same.slice(0, 2)]), why}); }
  }
  return {qs, i: 0, score: 0, pick: null};
}
// Two word parts "clash" if they share a meaning ("not", "water") or a spelling ("mis-" / "mis"),
// so a quiz never offers two answers that are both right.
function rootsClash(a, b) {
  const m = x => x.mean.toLowerCase().split(/;\s*/).map(t => t.trim());
  const p = x => x.part.toLowerCase().replace(/\(.*?\)/g, '').split('/').map(t => t.replace(/-/g, '').trim()).filter(Boolean);
  const ma = m(a), pa = p(a);
  return a.part === b.part || m(b).some(t => ma.includes(t)) || p(b).some(t => pa.includes(t));
}
function uniq(a, not) { return [...new Set(a)].filter(x => x !== not); }
ACT.rootType = b => { S.roots_type = b.dataset.k; render(); };
ACT.rootKnown = b => { const p = b.dataset.p; if (state.rootsKnown[p]) delete state.rootsKnown[p]; else { state.rootsKnown[p] = today(); } save(); render(); };
ACT.rootAns = b => { const Q = S.roots_q; if (Q.pick != null) return; Q.pick = b.dataset.o; if (Q.pick === Q.qs[Q.i].a) Q.score++; addUnits('roots'); render(); };
ACT.rootNext = () => { const Q = S.roots_q; Q.i++; Q.pick = null; render(); };
ACT.rootAgain = () => { delete S.roots_q; render(); };

// ============================================================
//   VOCABULARY (spaced review with 6 boxes)
// ============================================================
const BOX_DAYS = [0, 1, 2, 4, 8, 16, 32];
const dayWord = n => n === 1 ? '1 day' : n + ' days';
function word(id) {
  if (id.startsWith('my:')) { const w = state.myWords.find(x => 'my:' + x.id === id); return w && {id, w: w.w, pos: w.pos || 'my word', def: w.def, ex: w.ex, lv: 'my'}; }
  const i = id.indexOf(':'), head = id.slice(0, i), wd = id.slice(i + 1);
  const [deck, lv] = head.includes('/') ? head.split('/') : ['general', head];
  const x = deckWords(deck, lv).find(v => v[0] === wd);
  return x && {id, w: x[0], pos: x[1], def: x[2], ex: x[3], lv, deck};
}
// Word decks: "general" = everyday words in vocab.js; others come from topics.js (business, church, ...)
const DECKS = () => Object.assign({general: {name: 'Everyday', icon: '🏠'}}, C.topics || {}, ES() ? (CES().decks || {}) : {});
const deckWords = (deck, lv) => (deck === 'general' ? C.vocab[lv] : (Object.assign({}, C.topics || {}, CES().decks || {})[deck] || {})[lv]) || [];
const wid = (deck, lv, w) => deck === 'general' ? `${lv}:${w}` : `${deck}/${lv}:${w}`;
const curDeck = () => DECKS()[S.vdeck] ? S.vdeck : 'general';
function deckChips() { const d = curDeck(); return `<div class="chips" role="group" aria-label="Word deck">${Object.entries(DECKS()).map(([k, x]) => `<button class="${d === k ? 'on' : ''}" data-act="vDeck" data-k="${k}">${x.icon} ${esc(x.name)}</button>`).join('')}</div>`; }
ACT.vDeck = b => { S.vdeck = b.dataset.k; delete S.vocab_qz; delete S.vocab_s; render(); };
const dueIds = () => Object.entries(state.srs).filter(([id, s]) => s.d <= today() && word(id)).sort((a, b) => a[1].d < b[1].d ? -1 : 1).map(x => x[0]);
const newIds = (lv, deck = 'general') => deckWords(deck, lv).map(v => wid(deck, lv, v[0])).filter(id => !state.srs[id]);
VIEWS.vocab = ([sub = 'cards']) => {
  const lv = modLv('vocab'), deck = curDeck(), dk = DECKS()[deck], due = dueIds(), fresh = newIds(lv, deck);
  let body = '';
  if (sub === 'cards') {
    const V = S.vocab_s;
    if (!V) {
      const myNew = state.myWords.map(w => 'my:' + w.id).filter(id => !state.srs[id]);
      body = `<div class="panel"><h2>Flashcards</h2><p class="muted">Look at the word, try to remember the meaning, then check. Words you know come back less often; hard words come back soon.</p>
        <button class="${due.length ? 'primary ' : ''}listbtn" data-act="vStart" data-k="due" ${due.length ? '' : 'disabled'}><span style="font-size:1.5rem">🔁</span><span class="grow">Review due words<small>${due.length ? due.length + ' words ready to review' : 'Nothing due right now. Nice work!'}</small></span></button>
        <button class="listbtn" data-act="vStart" data-k="new" ${fresh.length ? '' : 'disabled'}><span style="font-size:1.5rem">✨</span><span class="grow">Learn new ${deck === 'general' ? '' : esc(dk.name) + ' '}words · ${lvName(lv)}<small>${fresh.length} of ${deckWords(deck, lv).length} still new</small></span></button>
        ${myNew.length ? `<button class="listbtn" data-act="vStart" data-k="my"><span style="font-size:1.5rem">📝</span><span class="grow">Learn my own words<small>${myNew.length} new</small></span></button>` : ''}</div>`;
    } else if (V.i >= V.q.length) {
      body = `<div class="panel center"><div style="font-size:2.6rem">🎉</div><h1>Session done</h1><p class="muted">You went through ${V.n} cards.</p><button class="primary" style="width:100%;margin-top:14px" data-act="vEnd">Back to flashcards</button></div>`;
    } else {
      const w = word(V.q[V.i]), box = (state.srs[w.id] || {}).b || 0;
      body = `<div class="row between"><span class="muted">Card ${V.i + 1} of ${V.q.length}</span><button class="small ghost" data-act="vEnd">End session</button></div>
        <div class="bar" style="margin:8px 0 14px"><span style="width:${pct(V.i, V.q.length)}%"></span></div>
        <div class="panel flash"><span class="badge">${w.lv === 'my' ? 'My word' : (w.deck !== 'general' ? DECKS()[w.deck].icon + ' ' + esc(DECKS()[w.deck].name) + ' · ' : '') + lvName(w.lv)}${box ? ' · box ' + box : ' · new'}</span>
          <div class="word">${esc(w.w)}</div><div class="row">${sayBtn(w.w)}<span class="muted">${esc(w.pos)}</span></div>
          ${V.flip ? `<p class="big" style="font-size:1.2rem;margin-top:8px">${esc(w.def)}</p>${esHtml(esFor(w.w, w.deck))}${w.ex ? `<div class="example" style="width:100%"><div class="grow"><i>${esc(w.ex)}</i></div>${sayBtn(w.ex)}</div>` : ''}` : ''}</div>
        ${V.flip ? `<p class="center small muted">How well did you know it?</p><div class="rate">
          <button data-act="vRate" data-r="0">Again<small>forgot</small></button><button data-act="vRate" data-r="1">Hard<small>1 day</small></button>
          <button data-act="vRate" data-r="2" class="primary">Good<small style="color:inherit;opacity:.8">${dayWord(BOX_DAYS[Math.min(6, box + 1)])}</small></button><button data-act="vRate" data-r="3">Easy<small>${dayWord(BOX_DAYS[Math.min(6, box + 2)])}</small></button></div>`
        : `<button class="primary" style="width:100%" data-act="vFlip">Show meaning</button>`}`;
    }
  } else if (sub === 'quiz') {
    if (!S.vocab_qz) S.vocab_qz = makeVocabQuiz(lv, deck);
    const Q = S.vocab_qz;
    if (Q.i >= Q.qs.length) body = `<div class="panel center"><div style="font-size:2.6rem">🗂️</div><h1>${Q.score} / ${Q.qs.length}</h1><button class="primary" style="width:100%;margin-top:14px" data-act="vqAgain">New quiz</button></div>`;
    else {
      const q = Q.qs[Q.i], a = Q.pick;
      body = `<div class="row between"><span class="muted">Question ${Q.i + 1} of ${Q.qs.length}</span><span class="badge">Score ${Q.score}</span></div>
      <div class="panel" style="margin-top:10px"><p class="eyebrow">${q.rev ? 'What does this word mean?' : 'Which word matches the meaning?'}</p><div class="row" style="margin:6px 0"><p class="big grow">${esc(q.q)}</p>${q.rev ? sayBtn(q.q) : ''}</div>
      ${q.o.map(o => `<button class="opt ${a != null ? (o === q.a ? 'right' : o === a ? 'wrong' : '') : ''}" data-act="vqAns" data-o="${esc(o)}" ${a != null ? 'disabled' : ''}>${esc(o)}</button>`).join('')}
      ${a != null ? `<div class="fb ${a === q.a ? 'good' : 'bad'}">${a === q.a ? '✓ Correct!' : '✗ The answer is: ' + esc(q.a)}<br><i>${esc(q.ex)}</i> ${sayBtn(q.ex)}${esHtml(esFor(q.w, q.deck))}</div><button class="primary" style="width:100%;margin-top:12px" data-act="vqNext">Next ›</button>` : ''}</div>`;
    }
  } else if (sub === 'list') {
    const f = (S.vocab_find || '').toLowerCase();
    const items = deckWords(deck, lv).filter(v => !f || v[0].toLowerCase().includes(f) || v[2].toLowerCase().includes(f));
    body = `<input type="search" placeholder="Search words…" value="${esc(S.vocab_find || '')}" data-inp="vFind" aria-label="Search words" id="vfind">
      <div class="panel" style="margin-top:12px" id="vlist">${vocabListHtml(lv, items, deck)}</div>`;
  } else if (sub === 'mine') {
    body = `<div class="panel"><h2>Add a word</h2><p class="small muted">Add words you meet in daily life. They join your flashcard reviews.</p>
      <input type="text" id="mw" placeholder="Word or phrase" style="margin-top:10px" autocomplete="off"><input type="text" id="md" placeholder="Meaning (in simple English)" style="margin-top:8px" autocomplete="off"><input type="text" id="me" placeholder="Example sentence (optional)" style="margin-top:8px" autocomplete="off">
      <button class="primary" style="width:100%;margin-top:10px" data-act="myAdd">＋ Add word</button></div>
      <div class="panel"><h2>My words (${state.myWords.length})</h2>${state.myWords.length ? state.myWords.slice().reverse().map(w => `<div class="example"><div class="grow"><b>${esc(w.w)}</b> — ${esc(w.def)}${w.ex ? `<br><i class="small">${esc(w.ex)}</i>` : ''}</div>${sayBtn(w.w)}<button class="say" data-act="myDel" data-id="${w.id}" aria-label="Delete ${esc(w.w)}">🗑</button></div>`).join('') : '<p class="muted">No words yet.</p>'}</div>`;
  }
  return {title: 'Vocabulary', back: '#/practice', html: `${levelTabs('vocab')}${sub === 'mine' ? '' : deckChips()}${tabs([['cards', '🔁 Flashcards'], ['quiz', '❓ Quiz'], ['list', '📋 Word list'], ['mine', '📝 My words']], sub, '#/m/vocab')}<div class="row between" style="margin-bottom:10px"><span class="muted small">${due.length} due · ${Object.keys(state.srs).length} in review</span>${todayBadge('vocab')}</div>${body}`};
};
function vocabListHtml(lv, items, deck = 'general') {
  return items.map(v => { const s = state.srs[wid(deck, lv, v[0])]; const st = !s ? '' : s.b >= 4 ? '<span class="badge good">known</span>' : '<span class="badge">learning</span>';
    return `<div class="example"><div class="grow"><b>${esc(v[0])}</b> <span class="small muted">${esc(v[1])}</span> ${st}<br>${esc(v[2])}<br><i class="small muted">${esc(v[3])}</i>${esHtml(esFor(v[0], deck))}</div>${sayBtn(v[0])}</div>`; }).join('') || '<p class="muted">No matching words.</p>';
}
INP.vFind = el => { S.vocab_find = el.value; const lv = modLv('vocab'), deck = curDeck(), f = el.value.toLowerCase(); $('vlist').innerHTML = vocabListHtml(lv, deckWords(deck, lv).filter(v => !f || v[0].toLowerCase().includes(f) || v[2].toLowerCase().includes(f)), deck); };
ACT.vStart = b => {
  const k = b.dataset.k, lv = modLv('vocab');
  const q = k === 'due' ? dueIds().slice(0, 25) : k === 'new' ? newIds(lv, curDeck()).slice(0, 10) : state.myWords.map(w => 'my:' + w.id).filter(id => !state.srs[id]).slice(0, 10);
  if (!q.length) return; S.vocab_s = {q, i: 0, flip: false, n: 0}; render();
};
ACT.vFlip = () => { S.vocab_s.flip = true; render(); };
ACT.vRate = b => {
  const V = S.vocab_s, id = V.q[V.i], r = +b.dataset.r, cur = state.srs[id] || {b: 0};
  let box = cur.b;
  if (r === 0) { box = 1; V.q.push(id); } else if (r === 1) box = Math.max(1, box); else if (r === 2) box = Math.min(6, box + 1); else box = Math.min(6, box + 2);
  const days = r === 0 ? 0 : r === 1 ? 1 : BOX_DAYS[box];
  state.srs[id] = {b: box, d: addDays(today(), days), n: (cur.n || 0) + 1};
  V.i++; V.n++; V.flip = false; addUnits('vocab'); render();
};
ACT.vEnd = () => { delete S.vocab_s; render(); };
function makeVocabQuiz(lv, deck = 'general') {
  const all = deckWords(deck, lv);
  return {i: 0, score: 0, pick: null, qs: pick(all, 10).map((w, n) => {
    const wrong = pick(all.filter(x => x !== w), 2), rev = n % 2 === 1;
    return rev ? {rev, q: w[0], a: w[2], o: shuffle([w[2], ...wrong.map(x => x[2])]), ex: w[3], w: w[0], deck} : {rev, q: w[2], a: w[0], o: shuffle([w[0], ...wrong.map(x => x[0])]), ex: w[3], w: w[0], deck};
  })};
}
ACT.vqAns = b => { const Q = S.vocab_qz; if (Q.pick != null) return; Q.pick = b.dataset.o; if (Q.pick === Q.qs[Q.i].a) Q.score++; addUnits('vocab'); render(); };
ACT.vqNext = () => { const Q = S.vocab_qz; Q.i++; Q.pick = null; render(); };
ACT.vqAgain = () => { delete S.vocab_qz; render(); };
ACT.myAdd = () => {
  const w = $('mw').value.trim(), d = $('md').value.trim(), e = $('me').value.trim();
  if (!w || !d) { toast('Please enter the word and its meaning.'); return; }
  if (state.myWords.some(x => x.w.toLowerCase() === w.toLowerCase())) { toast('That word is already in your list.'); return; }
  state.myWords.push({id: uid(), w: w.slice(0, 80), def: d.slice(0, 200), ex: e.slice(0, 300)}); save(); render(); toast('Added “' + w + '”');
};
ACT.myDel = b => { const w = state.myWords.find(x => x.id === b.dataset.id); if (!w || !confirm(`Delete “${w.w}”?`)) return; state.myWords = state.myWords.filter(x => x !== w); delete state.srs['my:' + w.id]; save(); render(); };

// ============================================================
//   GRAMMAR
// ============================================================
const normAns = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[.!?,]+$/, '').replace(/\s+/g, ' ').trim();
VIEWS.grammar = ([id]) => {
  const lv = modLv('grammar');
  if (!id) {
    const list = C.grammar.filter(g => g.lv === lv);
    return {title: 'Grammar', back: '#/practice', html: `${levelTabs('grammar')}<div class="row between" style="margin-bottom:6px"><span class="muted small">${list.length} lessons</span>${todayBadge('grammar')}</div>
      ${list.map((g, i) => { const sc = state.scores['g:' + g.id]; return `<button class="listbtn" data-go="#/m/grammar/${g.id}"><span class="badge">${i + 1}</span><span class="grow">${esc(g.title)}<small>${esc(g.summary)}</small></span>${sc != null ? `<span class="badge ${sc >= 80 ? 'good' : 'warn'}">${sc}%</span>` : ''}</button>`; }).join('')}`};
  }
  const g = C.grammar.find(x => x.id === id);
  if (!g) return {title: 'Grammar', back: '#/m/grammar', html: '<div class="panel">Lesson not found.</div>'};
  const G = S['grammar_' + id] || (S['grammar_' + id] = {ans: {}, checked: false, logged: false});
  const right = G.checked ? g.ex.filter((e, i) => isRight(e, G.ans[i])).length : 0;
  return {title: g.title, back: '#/m/grammar', html: `
    <div class="hero"><span class="badge">${lvName(g.lv)}</span><h1 style="margin-top:6px">${esc(g.title)}</h1><p class="muted">${esc(g.summary)}</p></div>
    ${ES() && CES().grammar && CES().grammar[g.id] ? (() => { const e = CES().grammar[g.id]; return `<div class="panel es-panel" lang="es"><h2>🇪🇸 En español</h2><p style="margin-top:6px">${esc(e.s)}</p><ul>${e.p.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${e.tip ? `<div class="es"><b>Consejo para hispanohablantes:</b> ${esc(e.tip)}</div>` : ''}</div>`; })() : ''}
    <div class="panel"><h2>Key points</h2><ul>${g.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>
    <div class="panel"><h2>Examples</h2>${g.examples.map(x => `<div class="example"><div class="grow">${esc(x)}</div>${sayBtn(x)}</div>`).join('')}</div>
    <div class="panel"><h2>Practice</h2>
    ${g.ex.map((e, i) => { const a = G.ans[i], ok = G.checked && isRight(e, a); return `<div class="q"><b>${i + 1}. ${esc(e[1])}</b>
      ${e[0] === 'mc' ? shuffleOnce(G, i, e.slice(2, 5)).map(o => `<button class="opt ${G.checked ? (o === e[2] ? 'right' : o === a ? 'wrong' : '') : a === o ? 'on' : ''}" data-act="gPick" data-id="${id}" data-i="${i}" data-o="${esc(o)}" ${G.checked ? 'disabled' : ''}>${esc(o)}</button>`).join('')
        : `<input type="text" style="margin-top:8px" value="${esc(a || '')}" data-inp="gFill" data-id="${id}" data-i="${i}" placeholder="Type your answer" autocapitalize="off" autocomplete="off" spellcheck="false" ${G.checked ? 'disabled' : ''}>`}
      ${G.checked ? `<div class="fb ${ok ? 'good' : 'bad'}">${ok ? '✓ Correct.' : `✗ Answer: <b>${esc(e[0] === 'mc' ? e[2] : e[2][0])}</b>.`} ${esc(e[0] === 'mc' ? e[5] : e[3])}</div>` : ''}</div>`; }).join('')}
    ${G.checked ? `<div class="fb ${right === g.ex.length ? 'good' : ''}" style="font-size:1.05rem"><b>Score: ${right} / ${g.ex.length}</b></div><button style="width:100%;margin-top:10px" data-act="gRetry" data-id="${id}">Try again</button>`
      : `<button class="primary" style="width:100%;margin-top:14px" data-act="gCheck" data-id="${id}">Check my answers</button>`}</div>
    ${nextLessonBtn(g)}`};
};
function isRight(e, a) { if (a == null) return false; return e[0] === 'mc' ? a === e[2] : e[2].some(x => normAns(x) === normAns(a)); }
function shuffleOnce(G, i, opts) { G.order = G.order || {}; return G.order[i] || (G.order[i] = shuffle(opts)); }
function nextLessonBtn(g) { const l = C.grammar.filter(x => x.lv === g.lv), i = l.indexOf(g), n = l[i + 1]; return n ? `<button class="listbtn" data-go="#/m/grammar/${n.id}"><span class="grow">Next lesson<small>${esc(n.title)}</small></span>›</button>` : ''; }
ACT.gPick = b => { S['grammar_' + b.dataset.id].ans[+b.dataset.i] = b.dataset.o; render(); };
INP.gFill = el => { S['grammar_' + el.dataset.id].ans[+el.dataset.i] = el.value; };
ACT.gCheck = b => {
  const id = b.dataset.id, G = S['grammar_' + id], g = C.grammar.find(x => x.id === id);
  G.checked = true; const sc = pct(g.ex.filter((e, i) => isRight(e, G.ans[i])).length, g.ex.length);
  state.scores['g:' + id] = Math.max(state.scores['g:' + id] || 0, sc);
  if (!G.logged) { G.logged = true; addUnits('grammar'); } save(); render();
};
ACT.gRetry = b => { S['grammar_' + b.dataset.id] = {ans: {}, checked: false, logged: true}; render(); };

// ============================================================
//   READING (with read-aloud word highlighting)
// ============================================================
function passageHtml(text, gloss = []) {
  // Wraps each word in a span that knows its position, so read-aloud can highlight it.
  const paras = text.split(/\n\s*\n/); let pos = 0, plain = '';
  const html = paras.map((p, pi) => {
    if (pi) { plain += '\n\n'; pos += 2; }
    const parts = p.split(/(\s+)/);
    const h = parts.map(t => { const at = pos; pos += t.length; plain += t; return /\S/.test(t) ? `<span class="w" data-at="${at}">${esc(t)}</span>` : t; }).join('');
    return `<p>${h}</p>`;
  }).join('');
  return {html, plain};
}
function highlightAt(container, at) {
  const ws = container.querySelectorAll('.w'); let hit = null;
  for (const w of ws) { if (+w.dataset.at <= at) hit = w; else break; }
  container.querySelectorAll('.w.hl').forEach(x => x.classList.remove('hl'));
  if (hit) { hit.classList.add('hl'); const r = hit.getBoundingClientRect(); if (r.top < 90 || r.bottom > innerHeight - 160) hit.scrollIntoView({block: 'center', behavior: 'smooth'}); }
}
VIEWS.reading = ([id]) => {
  const lv = modLv('reading');
  if (!id) {
    const list = C.reading.filter(r => r.lv === lv);
    return {title: 'Reading', back: '#/practice', html: `${levelTabs('reading')}<div class="row between" style="margin-bottom:6px"><span class="muted small">${list.length} passages</span>${todayBadge('reading')}</div>
      ${list.map(r => { const sc = state.scores['r:' + r.id]; const wc = r.text.split(/\s+/).length; return `<button class="listbtn" data-go="#/m/reading/${r.id}"><span style="font-size:1.5rem">📖</span><span class="grow">${esc(r.title)}<small>${wc} words · ${r.qs.length} questions</small></span>${sc != null ? `<span class="badge ${sc >= 75 ? 'good' : 'warn'}">${sc}%</span>` : ''}</button>`; }).join('')}`};
  }
  const r = C.reading.find(x => x.id === id);
  if (!r) return {title: 'Reading', back: '#/m/reading', html: '<div class="panel">Passage not found.</div>'};
  const R = S['reading_' + id] || (S['reading_' + id] = {ans: {}, checked: false, order: r.qs.map(q => shuffle(q.slice(1)))});
  const P = passageHtml(r.text), tap = !!S.reading_tap;
  const right = R.checked ? r.qs.filter((q, i) => R.ans[i] === q[1]).length : 0;
  return {title: r.title, back: '#/m/reading', html: `
    <div class="hero"><span class="badge">${lvName(r.lv)}</span><h1 style="margin-top:6px">${esc(r.title)}</h1>${esHtml(CES().titles && CES().titles[r.id], 'inline')}</div>
    <div class="panel"><div class="row" style="margin-bottom:12px"><button class="primary" data-act="readAll">▶ Read aloud</button><button data-act="readAll" data-slow="1">🐢 Slowly</button><button class="${tap ? 'on' : ''}" data-act="readTap" aria-pressed="${tap}">👆 Tap a word</button></div>
      <div class="passage ${tap ? 'tap' : ''}" id="passage">${P.html}</div>
      <p class="note">${tap ? 'Tap any word to hear it and see its meaning.' : 'Tip: highlight a word to look it up, or a sentence to hear just that part.'}</p></div>
    ${r.gloss.length ? `<div class="panel"><h2>Helpful words</h2>${r.gloss.map(([w, d]) => `<div class="example"><div class="grow"><b>${esc(w)}</b> — ${esc(d)}${esHtml(esFor(w), 'inline')}</div>${sayBtn(w)}</div>`).join('')}</div>` : ''}
    <div class="panel"><h2>Questions</h2>${r.qs.map((q, i) => `<div class="q"><b>${i + 1}. ${esc(q[0])}</b>${R.order[i].map(o => `<button class="opt ${R.checked ? (o === q[1] ? 'right' : o === R.ans[i] ? 'wrong' : '') : R.ans[i] === o ? 'on' : ''}" data-act="rPick" data-id="${id}" data-i="${i}" data-o="${esc(o)}" ${R.checked ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>`).join('')}
    ${R.checked ? `<div class="fb ${right === r.qs.length ? 'good' : ''}"><b>Score: ${right} / ${r.qs.length}</b></div><button style="width:100%;margin-top:10px" data-act="rRetry" data-id="${id}">Try again</button>`
      : `<button class="primary" style="width:100%;margin-top:14px" data-act="rCheck" data-id="${id}" ${Object.keys(R.ans).length < r.qs.length ? 'disabled' : ''}>Check answers</button>`}</div>`,
    after() { S.reading_plain = P.plain; }};
};
ACT.readAll = b => { const box = $('passage'); if (!box) return; say(S.reading_plain, {slow: b.dataset.slow === '1', onword: at => highlightAt(box, at), onend: () => box.querySelectorAll('.w.hl').forEach(x => x.classList.remove('hl'))}); };
ACT.readTap = () => { S.reading_tap = !S.reading_tap; render(); };
document.addEventListener('click', e => { const w = e.target.closest('.passage.tap .w'); if (w) { const word = w.textContent.replace(/[^\w'’-]/g, ''); say(word); w.classList.add('hl'); setTimeout(() => w.classList.remove('hl'), 700); openDict(word); } });
ACT.rPick = b => { S['reading_' + b.dataset.id].ans[+b.dataset.i] = b.dataset.o; render(); };
ACT.rCheck = b => {
  const id = b.dataset.id, R = S['reading_' + id], r = C.reading.find(x => x.id === id);
  R.checked = true; const sc = pct(r.qs.filter((q, i) => R.ans[i] === q[1]).length, r.qs.length);
  state.scores['r:' + id] = Math.max(state.scores['r:' + id] || 0, sc);
  if (!R.logged) { R.logged = true; addUnits('reading'); } save(); render();
};
ACT.rRetry = b => { const r = C.reading.find(x => x.id === b.dataset.id); S['reading_' + b.dataset.id] = {ans: {}, checked: false, logged: true, order: r.qs.map(q => shuffle(q.slice(1)))}; render(); };

// ============================================================
//   WRITING (automatic checks, sample answers, journal)
// ============================================================
const FREE = {id: 'free', lv: '', prompt: 'Free writing: write about anything you like today.', tip: 'Try to use a new word you learned this week.', words: [], min: 5, max: 400, model: ''};
VIEWS.writing = ([id]) => {
  const lv = modLv('writing');
  if (!id) {
    const list = C.writing.filter(w => w.lv === lv), doneIds = new Set(state.journal.map(j => j.pid));
    const range = {B: 'one to three short sentences', I: 'three to six sentences', F: 'a full paragraph'}[lv];
    return {title: 'Writing', back: '#/practice', html: `${levelTabs('writing')}<div class="row between" style="margin-bottom:6px"><span class="muted small">${lvName(lv)}: ${range}</span>${todayBadge('writing')}</div>
      <button class="listbtn" data-go="#/m/writing/journal"><span style="font-size:1.5rem">📓</span><span class="grow">My journal<small>${state.journal.length} saved pieces</small></span>›</button>
      <button class="listbtn" data-go="#/m/writing/free"><span style="font-size:1.5rem">🖊️</span><span class="grow">Free writing<small>Write about anything</small></span>›</button>
      <div class="eyebrow" style="margin-top:16px">Prompts · shortest first</div>
      ${list.map(w => `<button class="listbtn" data-go="#/m/writing/${w.id}"><span class="grow">${esc(w.prompt)}<small>${w.min}–${w.max} words</small></span>${doneIds.has(w.id) ? '<span class="badge good">✓ done</span>' : ''}</button>`).join('')}`};
  }
  if (id === 'journal') {
    return {title: 'My journal', back: '#/m/writing', html: `<div class="hero"><h1>My journal</h1><p class="muted">Everything you saved, newest first.</p></div>
      ${state.journal.length ? state.journal.slice().reverse().map(j => `<div class="panel"><div class="row between"><span class="small muted">${esc(j.date)} · ${j.words} words</span><div class="row"><button class="say" data-say="${esc(j.text)}" aria-label="Listen">🔊</button><button class="say" data-act="jDel" data-id="${j.id}" aria-label="Delete">🗑</button></div></div>
        <p class="small muted" style="margin-top:6px"><b>${esc(j.prompt)}</b></p><p style="white-space:pre-wrap;margin-top:6px">${esc(j.text)}</p></div>`).join('') : '<div class="panel muted">Nothing saved yet.</div>'}`};
  }
  const w = id === 'free' ? FREE : C.writing.find(x => x.id === id);
  if (!w) return {title: 'Writing', back: '#/m/writing', html: '<div class="panel">Prompt not found.</div>'};
  const W = S['writing_' + id] || (S['writing_' + id] = {res: null, model: false});
  const draft = state.drafts[id] || '';
  return {title: 'Writing', back: '#/m/writing', html: `
    <div class="panel soft">${w.lv ? `<span class="badge">${lvName(w.lv)}</span>` : ''}<p class="big" style="font-size:1.2rem;margin-top:6px">${esc(w.prompt)}</p><div class="row" style="margin-top:4px">${sayBtn(w.prompt)}<span class="small muted grow">💡 ${esc(w.tip)}</span></div>${ES() && CES().writing && CES().writing[id] ? esHtml(CES().writing[id][0] + ' — 💡 ' + CES().writing[id][1]) : ''}
      ${w.words.length ? `<div style="margin-top:10px"><span class="small muted">Try to use: </span><span id="targets">${targetChips(w, draft)}</span></div>` : ''}</div>
    <div class="panel"><label for="wtext" class="eyebrow">Your writing</label>
      <textarea id="wtext" data-inp="wType" data-id="${id}" placeholder="Start writing here…" autocapitalize="sentences" spellcheck="true">${esc(draft)}</textarea>
      <div class="counter" id="wcount">${countLine(draft, w)}</div>
      <div class="grid2" style="margin-top:12px"><button class="primary" data-act="wCheck" data-id="${id}">✔ Check grammar</button><button data-act="wListen">🔊 Listen to it</button>
      <button data-act="wSave" data-id="${id}">💾 Save to journal</button>${w.model ? `<button data-act="wModel" data-id="${id}">${W.model ? 'Hide' : 'Show'} sample answer</button>` : `<button data-act="wClear" data-id="${id}">Clear</button>`}</div></div>
    ${W.res ? checkResultHtml(W.res, id) : ''}
    ${W.model && w.model ? `<div class="panel"><div class="row between"><h2>Sample answer</h2>${sayBtn(w.model)}</div><p style="margin-top:8px">${esc(w.model)}</p></div>` : ''}`};
};
const wordsOf = t => t.match(/[A-Za-z0-9’']+(?:-[A-Za-z0-9’']+)*/g) || [];
const usesTarget = (text, t) => new RegExp('\\b' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+') + '\\w*', 'i').test(text);
function targetChips(w, text) { return w.words.map(t => `<span class="target ${usesTarget(text, t) ? 'used' : ''}">${usesTarget(text, t) ? '✓ ' : ''}${esc(t)}</span>`).join(''); }
function countLine(text, w) { const n = wordsOf(text).length; const ok = n >= w.min && n <= w.max; return `${n} words <span class="muted">· goal ${w.min}–${w.max}</span> ${n ? (ok ? '✅' : n < w.min ? '· keep going' : '· a bit long') : ''}`; }
INP.wType = el => {
  const id = el.dataset.id, w = id === 'free' ? FREE : C.writing.find(x => x.id === id);
  state.drafts[id] = el.value; clearTimeout(INP._wt); INP._wt = setTimeout(save, 600);
  $('wcount').innerHTML = countLine(el.value, w); if ($('targets')) $('targets').innerHTML = targetChips(w, el.value);
};
function writingChecks(text, w) { // basic goals: length and target words
  const c = [], n = wordsOf(text).length;
  c.push([n >= w.min && n <= w.max, n < w.min ? `Length: ${n} words. Aim for at least ${w.min}.` : n > w.max ? `Length: ${n} words. Try to keep it under ${w.max}.` : `Length: ${n} words. Good length.`]);
  if (w.words.length) { const used = w.words.filter(t => usesTarget(text, t)); c.push([used.length >= Math.min(w.words.length, w.lv === 'B' ? 1 : 2), `Target words: you used ${used.length} of ${w.words.length}${used.length ? ' (' + used.map(esc).join(', ') + ')' : ''}.`]); }
  if (/\b(email|letter)\b/i.test(w.prompt)) {
    const first = text.trim().split(/\n|[,.!]/)[0], last = text.trim().split('\n').pop();
    c.push([/^(hi|hello|dear|good (morning|afternoon|evening))\b/i.test(first), /^(hi|hello|dear|good (morning|afternoon|evening))\b/i.test(first) ? 'Greeting: good opening.' : 'Greeting: start an email or letter with "Hi …," or "Dear …,".']);
    c.push([/\b(thank you|thanks|sincerely|best|regards|love|take care|blessings|see you)\b/i.test(text.slice(-80)), 'Closing: ' + (/\b(thank you|thanks|sincerely|best|regards|love|take care|blessings|see you)\b/i.test(text.slice(-80)) ? 'good ending.' : 'finish with "Thank you," "Best regards," or "Sincerely," and your name.')]);
  }
  return c;
}
function runWritingCheck(id) {
  const w = id === 'free' ? FREE : C.writing.find(x => x.id === id), t = $('wtext') ? $('wtext').value : (state.drafts[id] || '');
  const lv = w.lv || state.profile.level, st = GC.style(t, lv);
  S['writing_' + id].res = {text: t, basics: writingChecks(t, w), issues: GC.check(t), style: st.fixes, tips: st.tips};
}
const contextHtml = (t, f) => { const a = Math.max(0, f.start - 28), b = Math.min(t.length, f.end + 28); return `${a ? '…' : ''}${esc(t.slice(a, f.start))}<mark>${esc(f.orig) || '␣'}</mark>${esc(t.slice(f.end, b))}${b < t.length ? '…' : ''}`; };
function issueHtml(t, f, i, kind) {
  return `<div class="issue"><div class="ctx">${contextHtml(t, f)}</div><div class="small" style="margin-top:4px">${f.k === 'spelling' ? '🔤' : f.k === 'style' ? '💡' : '📝'} ${esc(f.msg)}</div>
    ${f.repl != null ? `<button class="small" style="margin-top:6px" data-act="wFix" data-id="${kind.id}" data-kind="${kind.k}" data-i="${i}">Change to “${esc(f.repl.trim() || f.repl)}”</button>` : ''}</div>`;
}
function checkResultHtml(R, id) {
  const t = R.text, nFix = R.issues.filter(f => f.repl != null).length;
  return `<div class="panel"><div class="row between"><h2>Grammar & spelling</h2><span class="badge ${R.issues.length ? 'warn' : 'good'}">${R.issues.length ? R.issues.length + ' to check' : 'Looks good'}</span></div>
    ${R.issues.length ? (nFix > 1 ? `<button class="primary" style="width:100%;margin:10px 0 4px" data-act="wFixAll" data-id="${id}">✨ Fix all ${nFix}</button>` : '') + R.issues.map((f, i) => issueHtml(t, f, i, {id, k: 'issues'})).join('')
      : '<p class="muted" style="margin-top:6px">✅ No common grammar or spelling problems found.</p>'}
    </div>
  <div class="panel"><h2>Suggestions to improve</h2>
    ${R.style.map((f, i) => issueHtml(t, f, i, {id, k: 'style'})).join('')}
    ${R.tips.map(x => `<div class="check"><span>💡</span><span>${esc(x)}</span></div>`).join('')}
    ${!R.style.length && !R.tips.length ? '<p class="muted" style="margin-top:6px">Nice work! No style suggestions.</p>' : ''}</div>
  <div class="panel"><h2>Goals</h2>${R.basics.map(c => `<div class="check"><span>${c[0] ? '✅' : '⬜'}</span><span>${c[1]}</span></div>`).join('')}
    <p class="note">The checker works offline and catches common learner mistakes, but not every error. It can't judge meaning, so also compare with the sample answer.</p></div>`;
}
function setDraft(id, text) { state.drafts[id] = text; save(); const ta = $('wtext'); if (ta) ta.value = text; }
ACT.wFix = b => {
  const id = b.dataset.id, W = S['writing_' + id], R = W.res, f = R[b.dataset.kind][+b.dataset.i], cur = $('wtext').value;
  if (cur !== R.text) { runWritingCheck(id); render(); toast('Your text changed, so it was checked again.'); return; }
  setDraft(id, cur.slice(0, f.start) + f.repl + cur.slice(f.end)); runWritingCheck(id); render();
};
ACT.wFixAll = b => {
  const id = b.dataset.id, R = S['writing_' + id].res, cur = $('wtext').value;
  if (cur !== R.text) { runWritingCheck(id); render(); toast('Your text changed, so it was checked again.'); return; }
  setDraft(id, GC.applyAll(cur, R.issues)); runWritingCheck(id); render(); toast('Fixed. Read it again to be sure it says what you mean.');
};
ACT.wCheck = b => { const id = b.dataset.id; if (!$('wtext').value.trim()) { toast('Write something first.'); return; } runWritingCheck(id); render(); };
ACT.wListen = () => { const t = $('wtext').value.trim(); if (t) say(t); else toast('Write something first.'); };
ACT.wModel = b => { const W = S['writing_' + b.dataset.id]; W.model = !W.model; render(); };
ACT.wClear = b => { if (!confirm('Clear this writing?')) return; state.drafts[b.dataset.id] = ''; S['writing_' + b.dataset.id].res = null; save(); render(); };
ACT.wSave = b => {
  const id = b.dataset.id, w = id === 'free' ? FREE : C.writing.find(x => x.id === id), t = $('wtext').value.trim();
  if (wordsOf(t).length < 3) { toast('Write a little more before saving.'); return; }
  state.journal.push({id: uid(), pid: id, date: today(), prompt: w.prompt, text: t, words: wordsOf(t).length});
  delete state.drafts[id]; S['writing_' + id] = {res: null, model: false}; addUnits('writing'); save(); toast('Saved to your journal'); render();
};
ACT.jDel = b => { if (!confirm('Delete this journal entry?')) return; state.journal = state.journal.filter(j => j.id !== b.dataset.id); save(); render(); };

// ============================================================
//   SPEAKING (listen, repeat, check, record)
// ============================================================
let recog = null, talkTimer = null;
function stopMic() { if (recog) { recog.stop(); recog = null; } if (Rec.on) Rec.stop(); clearInterval(talkTimer); }
addEventListener('hashchange', stopMic);
VIEWS.speaking = ([sub = 'repeat']) => {
  const lv = modLv('speaking');
  const support = (IOS && !usingDevice() && canRecognize && (STANDALONE || srBlocked || srFailStreak >= 2)) ? `<div class="warnbox">📱 On iPhone, the built-in speech checker sometimes misses. For a more reliable checker that also works offline, turn on <a href="#/settings/speech">Settings › Speech checker › On-phone</a>.</div>` : !canCheckSpeech() && !canRecord ? `<div class="warnbox">This browser can't use the microphone here. You can still listen and repeat out loud. For speech checking, open the app in Chrome (Android) or Safari (iPhone).</div>` : !canCheckSpeech() ? `<div class="warnbox">Speech checking isn't available in this browser, but you can record yourself and compare.${DeviceASR.supported() ? ' Or turn on <a href="#/settings/speech">Settings › Speech checker › On-phone</a>.' : ''}</div>` : '';
  let body = '';
  if (sub === 'repeat') {
    const list = C.speaking.phrases[lv], i = Math.min(S.speaking_i || 0, list.length - 1), ph = list[i], SP = S.speaking_r || {};
    body = `<div class="row between"><span class="muted">Phrase ${i + 1} of ${list.length}</span><button class="small ${S.speaking_hide ? 'on' : ''}" data-act="spHide">${S.speaking_hide ? '👁 Show text' : '🙈 Hide text'}</button></div>
      <div class="panel flash" style="min-height:180px"><p class="big">${S.speaking_hide && !SP.heard ? '<span class="muted">Listen, then say what you heard.</span>' : esc(ph)}</p>${S.speaking_hide && !SP.heard ? '' : esHtml(CES().phrases && CES().phrases[ph])}</div>
      <div class="grid2"><button class="primary" data-say="${esc(ph)}">🔊 Listen</button><button data-say="${esc(ph)}" data-slow="1">🐢 Slowly</button>
      ${canCheckSpeech() ? `<button class="${SP.listening ? 'on' : ''}" data-act="spSay" style="grid-column:span 2">${micLabel(SP, '🎤 Say it — check my speech')}</button>` : ''}
      ${canRecord ? `<button data-act="spRec">${SP.rec ? '<span class="rec">Recording… tap to stop</span>' : '⏺ Record myself'}</button><button data-act="spPlay" ${SP.url ? '' : 'disabled'}>▶ My recording</button>` : ''}</div>
      ${SP.heard != null ? `<div class="panel" style="margin-top:14px"><div class="row between"><h2>${SP.score >= 85 ? '🌟 Excellent' : SP.score >= 60 ? '👍 Good try' : '🔁 Try again'}</h2><span class="badge ${SP.score >= 85 ? 'good' : 'warn'}">${SP.score}%</span></div>
        <p class="small muted" style="margin-top:6px">We heard: “${esc(SP.heard || '(nothing)')}”</p><p style="margin-top:8px">${SP.tokens}</p>
        <p class="note">Green = matched · <u>underlined red</u> = missed · crossed out = extra word. Speech recognition isn't perfect; if it keeps missing a word, listen again and try slowly.</p></div>` : ''}
      <div class="row between" style="margin-top:14px"><button data-act="spMove" data-d="-1" ${i ? '' : 'disabled'}>‹ Previous</button><button class="primary" data-act="spMove" data-d="1" ${i < list.length - 1 ? '' : 'disabled'}>Next ›</button></div>`;
  } else {
    const prompts = C.speaking.talk.filter(t => t.lv === lv), T = S.speaking_t || {}, sel = prompts[T.p || 0] || prompts[0];
    const dur = S.speaking_dur || 60;
    body = `<div class="panel"><h2>Talk for a minute</h2><p class="small muted">Choose a topic, start the timer and speak. You can listen to your recording afterward${canCheckSpeech() ? ' and see what the app understood' : ''}.</p>
      ${prompts.map((t, i) => `<button class="opt ${(T.p || 0) === i ? 'on' : ''}" data-act="tkPick" data-i="${i}">${esc(t.prompt)}${esHtml(CES().phrases && CES().phrases[t.prompt], 'inline')}</button>`).join('')}</div>
      ${sel ? `<div class="panel soft"><p class="big" style="font-size:1.15rem">${esc(sel.prompt)}</p>${esHtml(CES().phrases && CES().phrases[sel.prompt])}<p class="small" style="margin-top:6px">Ideas: ${sel.ideas.map(esc).join(' · ')}</p></div>
      <div class="panel center"><div class="chips" style="justify-content:center">${[30, 60, 90, 120].map(s => `<button class="${dur === s ? 'on' : ''}" data-act="tkDur" data-s="${s}" ${T.on ? 'disabled' : ''}>${s < 60 ? s + ' sec' : s / 60 + ' min'}</button>`).join('')}</div>
        <div class="timer" id="tkTime">${fmtTime(T.on ? T.left : dur)}</div>
        ${T.on ? `<p class="rec">${T.mode === 'recog' ? 'Listening' : 'Recording'}</p><p class="small muted" id="tkLive">${esc(T.text || '')}</p><button class="primary" style="width:100%;margin-top:10px" data-act="tkStop">⏹ Stop</button>`
          : `<button class="primary" style="width:100%;margin-top:10px" data-act="tkStart" ${canRecord || canRecognize ? '' : 'disabled'}>🎙 Start speaking</button>`}</div>
      ${T.checking ? `<div class="panel center"><p>${micLabel({listening: true, phase: T.phase || 'checking'}, '')}</p><p class="small muted">Longer talks take longer to check.</p></div>` : ''}
      ${T.done ? `<div class="panel"><h2>How it went</h2><ul><li>You spoke for <b>${T.secs}</b> seconds.</li>${T.mode !== 'rec' && !T.checking ? `<li>The app understood about <b>${wordsOf(T.text).length}</b> words (${T.secs ? Math.round(wordsOf(T.text).length / T.secs * 60) : 0} words per minute). Natural conversation is often around 110–150.</li>` : ''}</ul>
        ${T.url ? '<button data-act="tkPlay">▶ Play my recording</button>' : ''}${IOS && T.mode === 'recog' ? '<p class="note">On iPhone the microphone can either check your speech or record it, not both at once, so this talk was checked but not recorded.</p>' : ''}${T.text ? `<p class="small muted" style="margin-top:10px">What the app heard:</p><p>${esc(T.text)}</p>` : ''}</div>` : ''}` : ''}`;
  }
  return {title: 'Speaking', back: '#/practice', html: `${levelTabs('speaking')}${tabs([['repeat', '🔁 Listen & repeat'], ['talk', '🎙 Free talk']], sub, '#/m/speaking')}<div class="row between" style="margin-bottom:10px"><span></span>${todayBadge('speaking')}</div>${support}${body}`};
};
// Mic button text: idle / listening / loading the on-phone checker / checking what was said
function micLabel(P, idle) {
  if (!P.listening) return idle + (!usingDevice() && !navigator.onLine ? ' (needs internet)' : '');
  if (P.phase === 'checking') return '⏳ Checking what you said…';
  if (P.phase === 'loading') return DeviceASR.loading && !state.settings.deviceReady ? `⏳ Downloading checker… ${DeviceASR.pct}%` : '⏳ Getting the checker ready…';
  if (P.phase === 'starting') return '⏳ Starting…';
  return '<span class="rec">Listening… tap to stop</span>';
}
function noSpeechMsg(info = {}) {
  const streak = info.streak || srFailStreak;
  if (info.stall === 'nostart') return 'The microphone didn\'t start. Tap 🎤 again.';
  if (info.stall === 'nosound') return usingDevice() ? 'I didn\'t hear your voice. Tap 🎤 and speak a little louder, close to the phone.' : 'I didn\'t catch that. Tap 🎤 and start speaking right away.';
  if (info.engine === 'device') return 'I couldn\'t make out the words. Tap 🎤 and say it again, clearly and close to the phone.';
  if (IOS && streak >= 3) return 'iPhone\'s speech service seems stuck. Wait a few seconds and tap 🎤 again, or turn on the On-phone checker in Settings › Speech checker (more reliable on iPhone).';
  if (IOS && streak === 2) return 'Still nothing. iPhone sometimes misses a try. Tap 🎤 again and start speaking right away.';
  if (IOS) return 'I didn\'t catch that. Tap 🎤 and start speaking right away.';
  return 'I didn\'t hear anything. Tap 🎤 and speak clearly.';
}
const fmtTime = s => `${Math.floor(s / 60)}:${pad(s % 60)}`;
ACT.spHide = () => { S.speaking_hide = !S.speaking_hide; render(); };
ACT.spMove = b => { stopMic(); const n = C.speaking.phrases[modLv('speaking')].length; S.speaking_i = Math.max(0, Math.min(n - 1, (S.speaking_i || 0) + +b.dataset.d)); S.speaking_r = {}; render(); };
ACT.spSay = () => {
  const SP = S.speaking_r || (S.speaking_r = {});
  if (SP.listening) { if (!SP.phase || SP.phase === 'listening') recog && recog.stop(); return; }
  if (!usingDevice() && !navigator.onLine) { toast(offlineSpeechMsg, 5000); return; }
  if (!deviceReadyOrAsk()) return;
  TTS.stop(true);
  const ph = C.speaking.phrases[modLv('speaking')][Math.min(S.speaking_i || 0, C.speaking.phrases[modLv('speaking')].length - 1)];
  SP.listening = true; SP.phase = usingDevice() ? 'starting' : ''; render();
  recog = listen({
    onPhase: ph2 => { SP.phase = ph2; if (route()[1] === 'speaking') render(); },
    onEnd: (txt, info) => { SP.phase = ''; recog = null; SP.listening = false; if (txt) { const r = compareWords(ph, txt); SP.heard = txt; SP.score = r.score; SP.tokens = showTokens(r); addUnits('speaking'); } else toast(noSpeechMsg(info), 7000); if (route()[1] === 'speaking') render(); },
    onError: err => { SP.listening = false; SP.phase = ''; recog = null; micError(err); render(); }
  });
};
ACT.spRec = async () => {
  const SP = S.speaking_r || (S.speaking_r = {});
  if (SP.rec) { SP.url = await Rec.stop(); SP.rec = false; addUnits('speaking'); render(); return; }
  try { TTS.stop(true); await Rec.start(); SP.rec = true; render(); } catch (e) { micError(e); }
};
ACT.spPlay = () => { const SP = S.speaking_r; if (SP && SP.url) playUrl(SP.url); };
ACT.tkPick = b => { S.speaking_t = {p: +b.dataset.i}; render(); };
ACT.tkDur = b => { S.speaking_dur = +b.dataset.s; render(); };
ACT.tkStart = async () => {
  if (usingDevice()) {
    if (!deviceReadyOrAsk()) return;
    const T = S.speaking_t = {p: (S.speaking_t || {}).p || 0, on: true, left: S.speaking_dur || 60, text: '', start: Date.now(), mode: 'device'};
    recog = listen({continuous: true, maxMs: (T.left + 2) * 1000,
      onPhase: ph => { T.phase = ph; if (ph !== 'listening' && route()[1] === 'speaking') render(); },
      onEnd: (txt, info) => { T.text = txt; T.url = info.url; T.checking = false; recog = null; if (route()[1] === 'speaking') render(); },
      onError: err => { T.checking = false; recog = null; micError(err); render(); }});
    talkTimer = setInterval(() => { T.left--; const el = $('tkTime'); if (el) el.textContent = fmtTime(Math.max(0, T.left)); if (T.left <= 0) ACT.tkStop(); }, 1000);
    render(); return;
  }
  const T = S.speaking_t = {p: (S.speaking_t || {}).p || 0, on: true, left: S.speaking_dur || 60, text: '', start: Date.now()};
  TTS.stop(true);
  // iPhone gives the microphone to only one thing at a time: use speech recognition OR recording, not both.
  const useRecog = canRecognize && navigator.onLine && !srBlocked, useRec = canRecord && (!IOS || !useRecog);
  T.mode = useRecog && useRec ? 'both' : useRecog ? 'recog' : 'rec';
  if (useRec) { try { await Rec.start(); } catch (e) { micError(e); T.on = false; render(); return; } }
  if (useRecog) recog = recognize({continuous: true, onPartial: t => { T.text = t; const el = $('tkLive'); if (el) el.textContent = t; }, onError: err => micError(err)});
  talkTimer = setInterval(() => { T.left--; const el = $('tkTime'); if (el) el.textContent = fmtTime(Math.max(0, T.left)); if (T.left <= 0) ACT.tkStop(); }, 1000);
  render();
};
ACT.tkStop = async () => {
  const T = S.speaking_t; if (!T || !T.on) return;
  clearInterval(talkTimer); T.on = false; T.done = true; T.secs = Math.round((Date.now() - T.start) / 1000);
  if (T.mode === 'device') { T.checking = true; T.phase = 'checking'; if (recog) recog.stop(); addUnits('speaking', 3); render(); return; }
  if (recog) { recog.stop(); recog = null; }
  if (Rec.on) T.url = await Rec.stop();
  addUnits('speaking', 3); render();
};
ACT.tkPlay = () => { const T = S.speaking_t; if (T && T.url) playUrl(T.url); };

// ============================================================
//   SMALL TALK (phrases, choose the best reply, role-play)
// ============================================================
VIEWS.smalltalk = ([id, sub = 'choose']) => {
  const lv = modLv('smalltalk');
  if (!id) {
    const list = C.smalltalk.filter(x => x.lv === lv);
    return {title: 'Small talk', back: '#/practice', html: `${levelTabs('smalltalk')}<div class="row between" style="margin-bottom:6px"><span class="muted small">${list.length} conversations</span>${todayBadge('smalltalk')}</div>
      <details class="panel soft"><summary><b>💡 Small talk tips</b></summary><ul style="margin-top:8px">${(ES() && CES().smalltalkTips ? CES().smalltalkTips : C.smalltalkTips).map(t => `<li>${esc(t)}</li>`).join('')}</ul></details>
      ${list.map(x => { const sc = state.scores['st:' + x.id]; return `<button class="listbtn" data-go="#/m/smalltalk/${x.id}"><span style="font-size:1.6rem">${x.icon}</span><span class="grow">${esc(x.title)}<small>${esc(x.tip)}</small>${ES() && CES().smalltalk && CES().smalltalk[x.id] ? esHtml(CES().smalltalk[x.id][0] + ' — ' + CES().smalltalk[x.id][1], 'inline') : ''}</span>${sc != null ? `<span class="badge ${sc >= 75 ? 'good' : 'warn'}">${sc}%</span>` : ''}</button>`; }).join('')}`};
  }
  const x = C.smalltalk.find(z => z.id === id);
  if (!x) return {title: 'Small talk', back: '#/m/smalltalk', html: '<div class="panel">Not found.</div>'};
  let body = '';
  if (sub === 'phrases') {
    body = `<div class="panel"><h2>Useful phrases</h2><p class="small muted">Listen and repeat each one out loud.</p>${x.phrases.map(p => `<div class="example"><div class="grow">${esc(p)}</div>${sayBtn(p)}</div>`).join('')}</div>
      <div class="panel soft"><b>Tip:</b> ${esc(x.tip)}</div>`;
  } else if (sub === 'choose') {
    const Q = S['smalltalk_c_' + id] || (S['smalltalk_c_' + id] = {i: 0, pick: null, score: 0, order: x.turns.map(t => shuffle(t.slice(1, 4)))});
    if (Q.i >= x.turns.length) {
      const sc = pct(Q.score, x.turns.length); state.scores['st:' + id] = Math.max(state.scores['st:' + id] || 0, sc); save();
      body = `<div class="panel center"><div style="font-size:2.6rem">${Q.score === x.turns.length ? '🌟' : '💬'}</div><h1>${Q.score} / ${x.turns.length}</h1><p class="muted">Now try saying the replies out loud in Role-play.</p>
        <div class="grid2" style="margin-top:14px"><button data-act="stAgain" data-id="${id}">Try again</button><button class="primary" data-go="#/m/smalltalk/${id}/roleplay">Role-play ›</button></div></div>`;
    } else {
      const t = x.turns[Q.i], a = Q.pick;
      body = `<div class="row between"><span class="muted">Turn ${Q.i + 1} of ${x.turns.length}</span><span class="badge">Score ${Q.score}</span></div>
        <div class="panel" style="margin-top:10px"><p class="eyebrow">They say</p><div class="row" style="margin:4px 0 8px"><p class="big grow" style="font-size:1.2rem">“${esc(t[0])}”</p><button class="say" data-act="stHear" data-t="${esc(t[0])}" aria-label="Listen">🔊</button></div>
        <p class="eyebrow">What is the best reply?</p>
        ${Q.order[Q.i].map(o => `<button class="opt ${a != null ? (o === t[1] ? 'right' : o === a ? 'wrong' : '') : ''}" data-act="stPick" data-id="${id}" data-o="${esc(o)}" ${a != null ? 'disabled' : ''}>${esc(o)}</button>`).join('')}
        ${a != null ? `<div class="fb ${a === t[1] ? 'good' : 'bad'}">${a === t[1] ? '✓ Natural and friendly!' : '✗ The best reply is: “' + esc(t[1]) + '”'}<br>${esc(t[4])}</div>
          <div class="row" style="margin-top:10px"><button class="small" data-say="${esc(t[1])}">🔊 Hear the best reply</button></div>
          <button class="primary" style="width:100%;margin-top:12px" data-act="stNextC" data-id="${id}">${Q.i + 1 < x.turns.length ? 'Next ›' : 'See score'}</button>` : ''}</div>`;
    }
  } else {
    const P = S['smalltalk_r_' + id] || (S['smalltalk_r_' + id] = {i: 0});
    if (P.i >= x.turns.length) {
      body = `<div class="panel center"><div style="font-size:2.6rem">🎉</div><h1>Conversation complete</h1><p class="muted">Great practice! Try it again without looking at the hints.</p>
        <button class="primary" style="width:100%;margin-top:14px" data-act="stRpAgain" data-id="${id}">Start again</button></div>`;
    } else {
      const t = x.turns[P.i];
      body = `<div class="row between"><span class="muted">Turn ${P.i + 1} of ${x.turns.length}</span><button class="small ${S.smalltalk_hide ? 'on' : ''}" data-act="stHide">${S.smalltalk_hide ? '👁 Show their words' : '🙈 Listen only'}</button></div>
        <div class="panel soft" style="margin-top:10px"><p class="eyebrow">They say</p><div class="row" style="margin-top:4px"><p class="big grow" style="font-size:1.2rem">${S.smalltalk_hide ? '<span class="muted">🎧 Listen…</span>' : '“' + esc(t[0]) + '”'}</p><button class="say" data-act="stHear" data-t="${esc(t[0])}" aria-label="Listen">🔊</button></div></div>
        <div class="panel"><p class="eyebrow">Your turn: answer out loud</p>
          <div class="grid2" style="margin-top:8px">
          ${canCheckSpeech() ? `<button class="${P.listening ? 'on' : 'primary'}" data-act="stSay" data-id="${id}" style="grid-column:span 2">${micLabel(P, '🎤 Answer')}</button>` : ''}
          ${canRecord ? `<button data-act="stRec" data-id="${id}">${P.rec ? '<span class="rec">Recording… tap to stop</span>' : '⏺ Record'}</button><button data-act="stPlay" data-id="${id}" ${P.url ? '' : 'disabled'}>▶ My answer</button>` : ''}</div>
          ${P.heard ? `<div class="fb" style="margin-top:10px">You said: “${esc(P.heard)}”${wordsOf(P.heard).length < 3 ? '<br>💡 Try a longer answer: reply, add a detail, then ask a question back.' : ''}</div>` : ''}
          <button class="ghost" style="width:100%;margin-top:10px" data-act="stHint" data-id="${id}">${P.hint ? 'Hide example answer' : '💡 Show an example answer'}</button>
          ${P.hint ? `<div class="example"><div class="grow"><i>“${esc(t[1])}”</i><br><span class="small muted">${esc(t[4])}</span></div>${sayBtn(t[1])}</div>` : ''}
          <button class="primary" style="width:100%;margin-top:12px" data-act="stNextR" data-id="${id}">${P.i + 1 < x.turns.length ? 'Next ›' : 'Finish'}</button></div>`;
    }
  }
  return {title: x.title, back: '#/m/smalltalk', html: `<div class="hero"><span class="badge">${lvName(x.lv)}</span><h1 style="margin-top:6px">${x.icon} ${esc(x.title)}</h1>${ES() && CES().smalltalk && CES().smalltalk[x.id] ? esHtml(CES().smalltalk[x.id][0] + ' — 💡 ' + CES().smalltalk[x.id][1]) : ''}</div>
    ${tabs([['choose', '✅ Choose the reply'], ['roleplay', '🎭 Role-play'], ['phrases', '📋 Phrases']], sub, '#/m/smalltalk/' + id)}${todayBadge('smalltalk') ? `<div class="row between" style="margin-bottom:10px"><span></span>${todayBadge('smalltalk')}</div>` : ''}${body}`};
};
ACT.stHear = b => say(b.dataset.t, {speaker: 'B'});
ACT.stPick = b => { const Q = S['smalltalk_c_' + b.dataset.id]; if (Q.pick != null) return; Q.pick = b.dataset.o; const t = C.smalltalk.find(z => z.id === b.dataset.id).turns[Q.i]; if (Q.pick === t[1]) Q.score++; addUnits('smalltalk'); render(); };
ACT.stNextC = b => { const Q = S['smalltalk_c_' + b.dataset.id]; Q.i++; Q.pick = null; render(); const x = C.smalltalk.find(z => z.id === b.dataset.id); if (Q.i < x.turns.length) say(x.turns[Q.i][0], {speaker: 'B'}); };
ACT.stAgain = b => { delete S['smalltalk_c_' + b.dataset.id]; render(); };
ACT.stHide = () => { S.smalltalk_hide = !S.smalltalk_hide; render(); };
ACT.stHint = b => { const P = S['smalltalk_r_' + b.dataset.id]; P.hint = !P.hint; render(); };
ACT.stNextR = b => {
  stopMic(); const id = b.dataset.id, P = S['smalltalk_r_' + id], x = C.smalltalk.find(z => z.id === id);
  addUnits('smalltalk'); S['smalltalk_r_' + id] = {i: P.i + 1}; render();
  if (P.i + 1 < x.turns.length) say(x.turns[P.i + 1][0], {speaker: 'B'});
};
ACT.stRpAgain = b => { S['smalltalk_r_' + b.dataset.id] = {i: 0}; render(); const x = C.smalltalk.find(z => z.id === b.dataset.id); say(x.turns[0][0], {speaker: 'B'}); };
ACT.stSay = b => {
  const P = S['smalltalk_r_' + b.dataset.id];
  if (P.listening) { if (!P.phase || P.phase === 'listening') recog && recog.stop(); return; }
  if (!usingDevice() && !navigator.onLine) { toast(offlineSpeechMsg, 5000); return; }
  if (!deviceReadyOrAsk()) return;
  TTS.stop(true); P.listening = true; P.phase = usingDevice() ? 'starting' : ''; render();
  recog = listen({
    onPhase: ph => { P.phase = ph; if (route()[1] === 'smalltalk') render(); },
    onEnd: (txt, info) => { recog = null; P.listening = false; P.phase = ''; if (txt) P.heard = txt; else toast(noSpeechMsg(info), 7000); if (route()[1] === 'smalltalk') render(); },
    onError: err => { P.listening = false; P.phase = ''; recog = null; micError(err); render(); }
  });
};
ACT.stRec = async b => {
  const P = S['smalltalk_r_' + b.dataset.id];
  if (P.rec) { P.url = await Rec.stop(); P.rec = false; render(); return; }
  try { TTS.stop(true); await Rec.start(); P.rec = true; render(); } catch (e) { micError(e); }
};
ACT.stPlay = b => { const P = S['smalltalk_r_' + b.dataset.id]; if (P && P.url) playUrl(P.url); };

// ============================================================
//   LISTENING (dictation, conversations, free outside audio)
// ============================================================
VIEWS.listening = ([sub = 'dictation', id]) => {
  const lv = modLv('listening');
  let body = '';
  if (sub === 'dictation') {
    const list = C.listening.dictation[lv], i = Math.min(S.listening_i || 0, list.length - 1), s = list[i], D = S.listening_d || {};
    body = `<div class="panel"><p class="muted small">Listen to the sentence, then type exactly what you hear. Play it as many times as you need.</p>
      <div class="row between" style="margin-top:8px"><b>Sentence ${i + 1} of ${list.length}</b></div>
      <div class="grid2" style="margin-top:10px"><button class="primary" data-say="${esc(s)}">▶ Play</button><button data-say="${esc(s)}" data-slow="1">🐢 Slowly</button></div>
      <textarea id="dict" style="min-height:100px;margin-top:12px" placeholder="Type what you hear…" autocapitalize="sentences" autocomplete="off" spellcheck="false" ${D.res ? 'disabled' : ''}>${esc(D.typed || '')}</textarea>
      ${D.res ? `<div class="fb ${D.res.score >= 90 ? 'good' : ''}" style="margin-top:12px"><b>${D.res.score >= 90 ? '🌟' : D.res.score >= 60 ? '👍' : '🔁'} ${D.res.score}%</b><p style="margin-top:6px">${showTokens(D.res)}</p><p style="margin-top:8px"><b>Answer:</b> ${esc(s)}</p></div>
        <div class="grid2" style="margin-top:10px"><button data-act="dRetry">Try again</button><button class="primary" data-act="dMove" data-d="1" ${i < list.length - 1 ? '' : 'disabled'}>Next ›</button></div>`
      : `<button class="primary" style="width:100%;margin-top:10px" data-act="dCheck">Check</button>`}
      <div class="row between" style="margin-top:12px"><button class="small" data-act="dMove" data-d="-1" ${i ? '' : 'disabled'}>‹ Previous</button>${!D.res ? `<button class="small" data-act="dMove" data-d="1" ${i < list.length - 1 ? '' : 'disabled'}>Skip ›</button>` : ''}</div></div>`;
  } else if (sub === 'talks' && id) {
    const c = C.listening.clips.find(x => x.id === id);
    if (!c) return {title: 'Listening', back: '#/m/listening/talks', html: '<div class="panel">Not found.</div>'};
    const L = S['listening_' + id] || (S['listening_' + id] = {ans: {}, checked: false, show: false, order: c.qs.map(q => shuffle(q.slice(1)))});
    const right = L.checked ? c.qs.filter((q, i) => L.ans[i] === q[1]).length : 0;
    return {title: c.title, back: '#/m/listening/talks', html: `<div class="hero"><span class="badge">${lvName(c.lv)}</span><h1 style="margin-top:6px">${esc(c.title)}</h1><p class="muted">Listen first without reading. Then answer the questions.</p></div>
      <div class="panel"><div class="grid2"><button class="primary" data-act="clipPlay" data-id="${id}">▶ Play</button><button data-act="clipPlay" data-id="${id}" data-slow="1">🐢 Slowly</button></div>
        <button class="ghost" style="width:100%;margin-top:8px" data-act="clipShow" data-id="${id}">${L.show ? '🙈 Hide transcript' : '📄 Show transcript'}</button>
        ${L.show ? `<div style="margin-top:10px">${c.lines.map(([sp, t]) => `<div class="example"><div class="grow"><b>${c.lines.length > 1 ? (sp === 'A' ? 'Speaker 1' : 'Speaker 2') + ':' : ''}</b> ${esc(t)}</div>${sayBtn(t)}</div>`).join('')}</div>` : ''}</div>
      <div class="panel"><h2>Questions</h2>${c.qs.map((q, i) => `<div class="q"><b>${i + 1}. ${esc(q[0])}</b>${L.order[i].map(o => `<button class="opt ${L.checked ? (o === q[1] ? 'right' : o === L.ans[i] ? 'wrong' : '') : L.ans[i] === o ? 'on' : ''}" data-act="clipPick" data-id="${id}" data-i="${i}" data-o="${esc(o)}" ${L.checked ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>`).join('')}
      ${L.checked ? `<div class="fb"><b>Score: ${right} / ${c.qs.length}</b></div><button style="width:100%;margin-top:10px" data-act="clipRetry" data-id="${id}">Try again</button>` : `<button class="primary" style="width:100%;margin-top:14px" data-act="clipCheck" data-id="${id}" ${Object.keys(L.ans).length < c.qs.length ? 'disabled' : ''}>Check answers</button>`}</div>`};
  } else if (sub === 'talks') {
    const list = C.listening.clips.filter(c => c.lv === lv);
    body = list.map(c => { const sc = state.scores['l:' + c.id]; return `<button class="listbtn" data-go="#/m/listening/talks/${c.id}"><span style="font-size:1.5rem">🎧</span><span class="grow">${esc(c.title)}${esHtml(CES().titles && CES().titles[c.id], 'inline')}<small>${c.lines.length > 1 ? 'Conversation' : 'Announcement'} · ${c.qs.length} questions</small></span>${sc != null ? `<span class="badge ${sc >= 75 ? 'good' : 'warn'}">${sc}%</span>` : ''}</button>`; }).join('') +
      `<p class="note">Reading passages are good listening practice too: open one in Reading, tap ▶ Read aloud, and look away from the text.</p>`;
  } else {
    body = `<div class="panel"><h2>More free listening</h2><p class="muted">The voices in this app come from your own device and are free. For real human voices, these free programs are made for English learners:</p>
      <button class="listbtn" data-act="openLink" data-u="https://learningenglish.voanews.com/"><span style="font-size:1.5rem">📻</span><span class="grow">VOA Learning English<small>Slow, clear news and stories at Beginning, Intermediate and Advanced levels. Opens in your browser.</small></span>↗</button>
      <p class="note">Tip: listen once without text, then again with the transcript, then repeat sentences out loud.</p></div>`;
  }
  return {title: 'Listening', back: '#/practice', html: `${levelTabs('listening')}${tabs([['dictation', '⌨️ Dictation'], ['talks', '💬 Conversations'], ['more', '📻 More audio']], sub, '#/m/listening')}<div class="row between" style="margin-bottom:10px"><span></span>${todayBadge('listening')}</div>${TTS.ok ? '' : '<div class="warnbox">This browser has no text-to-speech, so listening exercises can\'t play. Try Chrome, Edge or Safari.</div>'}${body}`};
};
ACT.dCheck = () => { const t = $('dict').value; if (!t.trim()) { toast('Type what you heard first.'); return; } const list = C.listening.dictation[modLv('listening')], s = list[Math.min(S.listening_i || 0, list.length - 1)]; S.listening_d = {typed: t, res: compareWords(s, t)}; addUnits('listening'); render(); };
ACT.dRetry = () => { S.listening_d = {}; render(); };
ACT.dMove = b => { const n = C.listening.dictation[modLv('listening')].length; S.listening_i = Math.max(0, Math.min(n - 1, (S.listening_i || 0) + +b.dataset.d)); S.listening_d = {}; render(); };
ACT.clipPlay = b => { const c = C.listening.clips.find(x => x.id === b.dataset.id); say(c.lines.map(([sp, t]) => ({t, sp})), {slow: b.dataset.slow === '1'}); };
ACT.clipShow = b => { const L = S['listening_' + b.dataset.id]; L.show = !L.show; render(); };
ACT.clipPick = b => { S['listening_' + b.dataset.id].ans[+b.dataset.i] = b.dataset.o; render(); };
ACT.clipCheck = b => {
  const id = b.dataset.id, L = S['listening_' + id], c = C.listening.clips.find(x => x.id === id);
  L.checked = true; L.show = true; const sc = pct(c.qs.filter((q, i) => L.ans[i] === q[1]).length, c.qs.length);
  state.scores['l:' + id] = Math.max(state.scores['l:' + id] || 0, sc);
  if (!L.logged) { L.logged = true; addUnits('listening'); } save(); render();
};
ACT.clipRetry = b => { const c = C.listening.clips.find(x => x.id === b.dataset.id); S['listening_' + b.dataset.id] = {ans: {}, checked: false, show: false, logged: true, order: c.qs.map(q => shuffle(q.slice(1)))}; render(); };
ACT.openLink = b => window.open(b.dataset.u, '_blank', 'noopener');

boot();

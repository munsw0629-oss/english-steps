/* Dad English — choose what to quiz (Root words and Vocabulary), and My words in the exam ranges.
   Question bank: each level is split into Part 1–5 in course order (the same ranges as Exam 1–5; the
   Final exam covers the whole level). A quiz is built from the words you pick in one range:
   tick words one by one, Select all, or 🎲 a random number of them.
   My words: each word added with "＋ My words" remembers where it came from (section, level, part),
   so the exam for that part can ask about it. Words added from the dictionary or the Word Library
   go into the part you are studying now (the first exam at your level not passed yet). */
'use strict';

const QP_MAX = 50;   // questions in one quiz at most
// Which part (1–5) of a level an item belongs to
function partOfItem(sec, id, lv) {
  const items = SECTION_ITEMS[sec]().filter(it => it.lv === lv), i = items.findIndex(it => it.id === id);
  return i < 0 ? 1 : Math.floor(i * 5 / items.length) + 1;
}
// The part you are studying now: the first exam at the level that hasn't been passed
function curPart(lv) { for (let n = 1; n <= 5; n++) if (!examHist(lv, n).some(x => x.pct >= EXAM_PASS)) return n; return 5; }
function myRange(w) { return w.src && w.src.lv && LVS.includes(w.src.lv) ? w.src : {lv: state.profile.level, part: curPart(state.profile.level), auto: true}; }
// My words that belong to a level and part (n 1–5), or to the whole level (n 6)
function myInRange(lv, n) {
  return state.myWords.filter(w => { const r = myRange(w); return r.lv === lv && (+n === 6 || r.part === +n); }).map(w => ({id: 'my:' + w.id, lv: 'my', deck: myDeck(w), title: w.w, sub: w.def}));
}

// ---------- "＋ My words" buttons ----------
const myHasW = w => state.myWords.some(x => x.w.toLowerCase() === String(w).toLowerCase());
function myAddBtn(w, def, ex, pos, src) {
  if (myHasW(w)) return `<span class="myin small">✓ In My words</span>`;
  return `<button class="small ghost myadd" data-act="myAddW" data-w="${esc(w)}" data-d="${esc(def || '')}" data-e="${esc(ex || '')}" data-p="${esc(pos || '')}" data-src="${esc(JSON.stringify(src || {}))}">＋ My words</button>`;
}
ACT.myAddW = (b, e) => {
  e && e.stopPropagation();
  const d = b.dataset; if (myHasW(d.w)) return;
  let src = {}; try { src = JSON.parse(d.src || '{}'); } catch (_) {}
  state.myWords.push({id: uid(), w: d.w.slice(0, 80), pos: d.p || '', def: (d.d || '').slice(0, 200), ex: (d.e || '').slice(0, 300), src});
  save(); toast(`Added “${d.w}” to My words`);
  b.outerHTML = `<span class="myin small">✓ In My words</span>`;
};
const srcOf = (sec, id, lv) => { const m = VOC(sec) && /^([a-z]+)\//.exec(id); return {sec, lv, part: partOfItem(sec, id, lv), from: id, deck: m ? m[1] : 'general'}; };

// ---------- the quiz picker ----------
function qpState(sec) { const P = S['qp_' + sec] || (S['qp_' + sec] = {r: 'p' + curPart(modLv(sec)), sel: {}, find: '', n: 10}); const k = VOC(sec) ? curDeck() + modLv(sec) : modLv(sec); if (P.k !== k) { P.k = k; P.sel = {}; } return P; }
function qpItems(sec, r) {
  const lv = modLv(sec);
  if (r === 'my') return VOC(sec) ? myItems(curDeck()) : [];
  // Vocabulary: only the deck you chose (Everyday, Business, Church, Phrasal verbs…), plus your My words in that range
  const inDeck = it => !VOC(sec) || !it.deck || it.deck === curDeck();
  if (r === 'lv') return examPool(sec, lv, 6).filter(inDeck).concat(VOC(sec) ? myInRange(lv, 6).filter(inDeck) : []);
  const n = +r.slice(1); return examPool(sec, lv, n).filter(inDeck).concat(VOC(sec) ? myInRange(lv, n).filter(inDeck) : []);
}
function quizPicker(sec, makeQ, opts) {
  const P = qpState(sec), lv = modLv(sec), items = qpItems(sec, P.r), f = P.find.toLowerCase().trim();
  const shown = items.filter(it => !f || it.title.toLowerCase().includes(f) || (it.sub || '').toLowerCase().includes(f));
  const nSel = items.filter(it => P.sel[it.id]).length;
  const ranges = [1, 2, 3, 4, 5].map(n => ['p' + n, `Part ${n}`]).concat([['lv', `All ${lvName(lv)}`]], VOC(sec) ? [['my', `📝 My words (${myItems(curDeck()).length})`]] : []);
  const dk = VOC(sec) ? DECKS()[curDeck()] : null;
  return `<div class="panel"><h2>🏁 Choose what to quiz${dk ? ` <span class="badge">${dk.icon} ${esc(dk.name)}</span>` : ''}</h2>
      <p class="small muted">${sec === 'phrasal' ? 'Pick a range, then choose verbs: tick them, select all, or pick some at random. Parts 1–5 split your level into five parts, in study order; your own phrasal verbs from that part are included.' : `Pick a range, then choose words: tick them, select all, or pick some at random. Parts 1–5 are the same ranges as Exams 1–5${VOC(sec) ? '; your My words from that part are included' : ''}.`}</p>
      <div class="chips" style="margin-top:10px">${ranges.map(([k, l]) => `<button class="${P.r === k ? 'on' : ''}" data-act="qpRange" data-sec="${sec}" data-k="${k}">${l}</button>`).join('')}</div>
      <div class="qpbar"><button data-act="qpAll" data-sec="${sec}">☑ Select all</button><button data-act="qpNone" data-sec="${sec}">☐ Clear</button>
        <span class="qprand"><button data-act="qpRand" data-sec="${sec}">🎲 Random</button><input type="number" id="qpN" min="1" max="${Math.max(1, items.length)}" value="${Math.min(P.n, Math.max(1, items.length))}" data-inp="qpN" data-sec="${sec}" aria-label="How many random words"></span></div>
      ${items.length > 12 ? `<input type="search" placeholder="Search…" value="${esc(P.find)}" data-inp="qpFind" data-sec="${sec}" aria-label="Search" style="margin-top:10px">` : ''}
      <div class="qplist" id="qplist">${shown.length ? shown.map(it => `<label class="qprow ${P.sel[it.id] ? 'on' : ''}"><input type="checkbox" data-chg="qpTick" data-sec="${sec}" data-id="${esc(it.id)}" ${P.sel[it.id] ? 'checked' : ''}>
          <span class="grow"><b>${esc(it.title)}</b>${it.sub ? `<small>${esc(it.sub)}</small>` : ''}</span>${statusBadge(sec, it.id)}</label>`).join('') : `<p class="muted center" style="padding:14px">${P.r === 'my' ? 'No words in My words yet. Tap “＋ My words” under any word to add it.' : 'Nothing here.'}</p>`}</div></div>
    <div class="qpstart"><button class="primary" style="width:100%" data-act="qpStart" data-sec="${sec}" ${nSel ? '' : 'disabled'}>▶ Start quiz · ${nSel} word${nSel === 1 ? '' : 's'}${nSel > QP_MAX ? ` (${QP_MAX} at random)` : ''}</button></div>`;
}
const QP_GEN = {vocab: () => vocabQuizQ, phrasal: () => vocabQuizQ, roots: () => rootQuizQ};
ACT.qpRange = b => { const P = qpState(b.dataset.sec); P.r = b.dataset.k; P.sel = {}; P.find = ''; render(); };
ACT.qpAll = b => { const sec = b.dataset.sec, P = qpState(sec); qpItems(sec, P.r).forEach(it => { P.sel[it.id] = 1; }); render(); };
ACT.qpNone = b => { qpState(b.dataset.sec).sel = {}; render(); };
ACT.qpRand = b => {
  const sec = b.dataset.sec, P = qpState(sec), items = qpItems(sec, P.r), n = Math.max(1, Math.min(items.length, +(($('qpN') || {}).value) || P.n));
  P.n = n; P.sel = {}; shuffle(items).slice(0, n).forEach(it => { P.sel[it.id] = 1; }); render();
};
INP.qpN = el => { qpState(el.dataset.sec).n = Math.max(1, +el.value || 1); };
INP.qpFind = el => { const P = qpState(el.dataset.sec); P.find = el.value; const pos = el.selectionStart; render(); const s = document.querySelector('[data-inp="qpFind"]'); if (s) { s.focus(); try { s.setSelectionRange(pos, pos); } catch (_) {} } };
INP.qpTick = el => { const P = qpState(el.dataset.sec); if (el.checked) P.sel[el.dataset.id] = 1; else delete P.sel[el.dataset.id]; el.closest('.qprow').classList.toggle('on', el.checked);
  const n = qpItems(el.dataset.sec, P.r).filter(it => P.sel[it.id]).length, btn = document.querySelector('[data-act="qpStart"]');
  if (btn) { btn.disabled = !n; btn.textContent = `▶ Start quiz · ${n} word${n === 1 ? '' : 's'}${n > QP_MAX ? ` (${QP_MAX} at random)` : ''}`; } };
ACT.qpStart = b => {
  const sec = b.dataset.sec, P = qpState(sec), gen = QP_GEN[sec](), pool = shuffle(qpItems(sec, P.r).filter(it => P.sel[it.id])), qs = [];
  for (const it of pool) { if (qs.length >= QP_MAX) break; const q = gen(it); if (q) { q.key = it.id; qs.push(q); } }
  if (!qs.length) { toast('No questions could be made from these words.'); return; }
  S['quiz_' + sec] = {qs, i: 0, score: 0, pick: null, done: 0, again: 0, picked: true}; render(); scrollTo(0, 0);
};

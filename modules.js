/* Dad English — the seven practice areas. Lesson content lives in the content/ folder. */
'use strict';

// ============================================================
//   SHARED: "all caught up" card
// ============================================================
function caughtUpHtml(sec, items, lv) {
  const n = quizCount(sec, items);
  return `<div class="panel center">${dadPop('🎉')}<h2>All caught up at this level</h2>
    <p class="muted" style="margin-top:6px">Nothing new or due right now. Items you marked will come back on their day.</p>
    <div class="grid2" style="margin-top:12px">${n ? `<button class="primary" data-go="#/m/${sec}/quiz">🏁 Take the quiz (${n})</button>` : ''}<button data-go="#/m/${sec}/list">📋 See the full list</button></div></div>`;
}
const qTab = (sec, items) => { if (sec === 'vocab' || sec === 'roots') return '🏁 Quiz'; const n = quizCount(sec, items); return n ? `🏁 Quiz (${n})` : '🏁 Quiz'; };
const counterLine = (c) => `${c.due ? c.due + ' ready again · ' : ''}${c.fresh} new`;

// ============================================================
//   ROOT WORDS
// ============================================================
const rootObj = r => ({type: r[0], part: r[1], mean: r[2], origin: r[3], lv: r[4], ex: r[5]});
const rootsFor = lv => C.roots.filter(r => r[4] === lv).map(rootObj);
const findRoot = id => { const r = C.roots.find(x => x[1] === id); return r && rootObj(r); };
const typeName = {prefix: 'prefix', root: 'root', suffix: 'suffix'};
const rootItems = () => C.roots.map(r => ({id: r[1], lv: r[4], type: r[0], title: `${r[1]} — ${r[2]}`, sub: r[5].map(e => e[0]).join(', '), go: '#/m/roots/i/' + encodeURIComponent(r[1]), es: CES().roots && CES().roots[r[1]]}));
function rootCard(r) {
  return `<div class="panel">
    <div class="row between"><div><span class="part">${esc(r.part)}</span> <span class="badge">${typeName[r.type]}</span></div>${statusBadge('roots', r.part)}</div>
    <p class="big" style="font-size:1.15rem;margin-top:6px">means “${esc(r.mean)}”</p>${esHtml(CES().roots && CES().roots[r.part] ? (KO() ? '뜻: ' : 'significa: ') + CES().roots[r.part] : '')}<p class="small muted">From ${esc(r.origin)}</p>
    <div style="margin-top:8px">${r.ex.map(([w, g]) => `<div class="example"><div class="grow"><b>${esc(w)}</b> — ${esc(g)}<div>${myAddBtn(w, g, '', '', srcOf('roots', r.part, r.lv))}</div></div>${sayBtn(w)}</div>`).join('')}</div></div>`;
}
const ROOT_METHOD = `<details class="panel soft"><summary><b>How the root word method works</b></summary>
  <p style="margin-top:8px">Many English words are built from parts. Learn the parts, and you can figure out words you've never seen.</p>
  <div class="diagram"><div><b>con</b><small>prefix: together</small></div><div class="plus">+</div><div><b>struct</b><small>root: build</small></div><div class="plus">+</div><div><b>ion</b><small>suffix: act of</small></div></div>
  <p class="small"><b>1.</b> Peel off the <b>prefix</b> (start) and <b>suffix</b> (end). <b>2.</b> Find the <b>root</b>, which carries the main meaning. <b>3.</b> Put the meanings together: <i>construction</i> = the act of building together.</p></details>`;
VIEWS.roots = ([sub = 'learn', id]) => {
  const lv = modLv('roots'), items = rootItems();
  let body = '';
  if (sub === 'i') {
    const r = findRoot(id);
    return {title: 'Root words', back: '#/m/roots/list', html: r ? rootCard(r) + `<div class="panel">${markBar('roots', id)}</div>` : '<div class="panel">Not found.</div>'};
  }
  if (sub === 'learn') {
    const f = S.roots_type || 'all', lvItems = items.filter(it => it.lv === lv && (f === 'all' || it.type === f));
    const q = practiceQueue('roots', lvItems), c = queueCounts('roots', lvItems), cur = sessCur('roots', q, lvItems, S.roots_cur);
    if (cur) S.roots_cur = cur.id;
    body = `${ROOT_METHOD}<div class="chips">${[['all', 'All'], ['prefix', 'Prefixes'], ['root', 'Roots'], ['suffix', 'Suffixes']].map(([k, l]) => `<button class="${f === k ? 'on' : ''}" data-act="rootType" data-k="${k}">${l}</button>`).join('')}</div>
      ${cur ? `<div class="row between" style="margin-bottom:8px"><span class="muted small">${counterLine(c)}</span></div>
        ${rootCard(findRoot(cur.id))}<div class="panel">${markBar('roots', cur.id, {noClear: true})}</div>` : caughtUpHtml('roots', items, lv)}`;
  } else if (sub === 'quiz' || sub === 'practice') body = quizHtml('roots', items, rootQuizQ, {back: '#/m/roots/learn', pick: true});
  else body = listHtml('roots', items, {lv});
  const tabSub = sub === 'practice' ? 'quiz' : sub;
  return {title: 'Root words', back: '#/practice', html: `${levelTabs('roots')}${tabs([['learn', '📘 Learn'], ['quiz', qTab('roots', items)], ['list', '📋 List']], tabSub, '#/m/roots')}<div class="row between" style="margin-bottom:10px"><span class="muted small">${items.filter(i => i.lv === lv).length} word parts at this level</span>${todayBadge('roots')}</div>${body}`};
};
MARK_AFTER.roots = (id, m, first) => { if (inSession('roots') && first) addUnits('roots'); render(); };
function rootQuizQ(it) {
  const r = findRoot(it.id); if (!r) return null;
  const all = C.roots.map(rootObj), ex = pick(r.ex, 1)[0], others = shuffle(all.filter(x => !rootsClash(x, r))), t = Math.floor(Math.random() * 3);
  const why = `<b>${esc(r.part)}</b> means “${esc(r.mean)}” (${r.ex.map(x => esc(x[0])).join(', ')}).`;
  if (t === 0) return {q: `In the word <b>${esc(ex[0])}</b>, what does the ${typeName[r.type]} <b>${esc(r.part)}</b> mean?`, a: r.mean, o: shuffle([r.mean, ...uniq(others.filter(x => x.type === r.type).map(x => x.mean), r.mean).slice(0, 3)]), why};
  if (t === 1) { const words = uniq(others.flatMap(x => x.ex.map(e => e[0])).filter(w => !r.ex.some(e => e[0] === w)), ex[0]); return {q: `Which word means “${esc(ex[1])}”?`, a: ex[0], o: shuffle([ex[0], ...uniq(r.ex.map(e => e[0]).filter(w => w !== ex[0]).concat(qgLookalikes(ex[0], words, 3)), ex[0]).slice(0, 3)]), why: `${why} So <b>${esc(ex[0])}</b> = ${esc(ex[1])}.`}; }
  const same = uniq(others.filter(x => x.type === r.type).map(x => x.part), r.part);
  return {q: `Which word part means “${esc(r.mean)}”?`, a: r.part, o: shuffle([r.part, ...same.slice(0, 3)]), why};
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
ACT.rootType = b => { S.roots_type = b.dataset.k; S.roots_cur = null; S.hold_roots = null; render(); };
// "Skip ›": move on without marking (the item goes to the back of today's line)
ACT.skip = b => { skipItem(b.dataset.sec, b.dataset.id); navOf(b.dataset.sec).back.push(b.dataset.id); S['hold_' + b.dataset.sec] = null; const s = b.dataset.sec; S[s + '_cur'] = null; if (s === 'speaking') { stopMic(); S.speaking_r = {}; } if (s === 'listening') S.listening_d = {}; render(); };

// ============================================================
//   VOCABULARY (flashcards marked Again / Need more practice / Confident / Completed)
// ============================================================
function word(id) {
  if (id.startsWith('my:')) { const w = state.myWords.find(x => 'my:' + x.id === id); return w && {id, w: w.w, pos: w.pos || 'my word', def: w.def, ex: w.ex, lv: 'my', deck: 'my'}; }
  const i = id.indexOf(':'), head = id.slice(0, i), wd = id.slice(i + 1);
  const [deck, lv] = head.includes('/') ? head.split('/') : ['general', head];
  const x = deckWords(deck, lv).find(v => v[0] === wd);
  return x && {id, w: x[0], pos: x[1], def: x[2], ex: x[3], lv, deck};
}
// Word decks: "general" = everyday words in vocab.js; others come from topics.js (business, church, ...)
const DECKS = () => Object.assign({general: {name: 'Everyday', icon: '🏠'}}, C.topics || {}, HELP() ? (CES().decks || {}) : {});
const deckWords = (deck, lv) => (deck === 'general' ? C.vocab[lv] : (Object.assign({}, C.topics || {}, CES().decks || {})[deck] || {})[lv]) || [];
const wid = (deck, lv, w) => deck === 'general' ? `${lv}:${w}` : `${deck}/${lv}:${w}`;
// Two studies share these flashcards: Vocabulary (decks Everyday, Business, Church…) and Phrasal verbs (its own page).
const vstudy = () => route()[1] === 'phrasal' ? 'phrasal' : 'vocab';
const VDECKS = () => { const d = Object.assign({}, DECKS()); delete d.phrasal; return d; };   // decks on the Vocabulary page
ACT.phrasalGo = () => go('#/m/phrasal/cards');
const curDeck = () => vstudy() === 'phrasal' ? 'phrasal' : VDECKS()[S.vdeck] ? S.vdeck : 'general';
const vhref = deck => deck === 'phrasal' ? '#/m/phrasal' : '#/m/vocab';
const vItem = (deck, lv, v) => { const id = wid(deck, lv, v[0]); return {id, lv, deck, title: v[0], sub: v[2], go: vhref(deck) + '/i/' + encodeURIComponent(id), es: esFor(v[0], deck)}; };
const vocabItems = deck => LVS.flatMap(lv => deckWords(deck, lv).map(v => vItem(deck, lv, v)));
// Which study (deck) a word in My words belongs to: where it was added (Everyday, Business, Church, Phrasal verbs…)
let PVSET = null;
const isPhrasal = w => { if (!PVSET) { PVSET = new Set(); ['B', 'I', 'F'].forEach(k => ((C.topics.phrasal || {})[k] || []).forEach(v => PVSET.add(v[0].toLowerCase()))); } return PVSET.has(String(w).toLowerCase()); };
function myDeck(w) {
  const s = w.src || {};
  if (s.deck) return s.deck;
  if (s.sec === 'vocab' && s.from) { const m = /^([a-z]+)\//.exec(s.from); return m && DECKS()[m[1]] ? m[1] : 'general'; }
  return isPhrasal(w.w) ? 'phrasal' : 'general';
}
// My words as items; with a deck, only the words of that study
const myItems = deck => state.myWords.filter(w => !deck || myDeck(w) === deck).map(w => ({id: 'my:' + w.id, lv: 'my', deck: myDeck(w), title: w.w, sub: w.def, go: vhref(myDeck(w)) + '/i/' + encodeURIComponent('my:' + w.id)}));
// Vocabulary study (no phrasal verbs) and the Phrasal verbs study
const allVocabItems = () => Object.keys(VDECKS()).flatMap(vocabItems).concat(myItems().filter(it => it.deck !== 'phrasal'));
const phrasalItems = () => vocabItems('phrasal').concat(myItems('phrasal'));
const studyItems = sec => sec === 'phrasal' ? phrasalItems() : allVocabItems();
function deckChips() { const d = curDeck(); return `<div class="chips" role="group" aria-label="Word deck">${Object.entries(VDECKS()).map(([k, x]) => `<button class="${d === k ? 'on' : ''}" data-act="vDeck" data-k="${k}">${x.icon} ${esc(x.name)}</button>`).join('')}</div>`; }
// What the chosen deck is (False friends, Konglish… need a word of explanation)
function deckInfo() { const k = curDeck(), d = DECKS()[k]; if (k === 'general' || !d) return ''; return `<p class="small deckinfo" style="margin:-4px 0 12px;padding:10px 12px;border-radius:12px;background:var(--soft)">${d.icon} <b>${esc(d.name)}</b><br><span>${esc(d.desc || '')}</span>${d.example ? `<br><span class="muted">${esc(d.example)}</span>` : ''}</p>`; }
ACT.vDeck = b => { S.vdeck = b.dataset.k; delete S.vocab_s; render(); };
const dueIds = deck => (deck === 'phrasal' ? phrasalItems() : allVocabItems()).filter(it => (!deck || (it.deck || 'general') === deck) && itemStatus('vocab', it.id) === 'due').sort((a, b) => markOf('vocab', a.id).due < markOf('vocab', b.id).due ? -1 : 1).map(it => it.id);
const newIds = (lv, deck = 'general') => deckWords(deck, lv).map(v => wid(deck, lv, v[0])).filter(id => itemStatus('vocab', id) === 'new');
function flashCard(w, flip) {
  return `<div class="panel flash"><span class="badge">${w.lv === 'my' ? 'My word' : (w.deck !== 'general' ? DECKS()[w.deck].icon + ' ' + esc(DECKS()[w.deck].name) + ' · ' : '') + lvName(w.lv)}</span> ${statusBadge('vocab', w.id)}
    <div class="word">${esc(w.w)}</div><div class="row">${sayBtn(w.w)}<span class="muted">${esc(w.pos)}</span></div>
    ${flip ? `<p class="big" style="font-size:1.2rem;margin-top:8px">${esc(w.def)}</p>${esHtml(esFor(w.w, w.deck))}${trHtml(w.w, w.pos)}${w.lv !== 'my' ? `<div>${myAddBtn(w.w, w.def, w.ex, w.pos, srcOf('vocab', w.id, w.lv))}</div>` : ''}${w.ex ? `<div class="example" style="width:100%"><div class="grow"><i>${esc(w.ex)}</i></div>${sayBtn(w.ex)}</div>` : ''}` : ''}</div>`;
}
// Flashcard that turns over when tapped (front: the word; back: meaning, help and example).
function flipCard(w, flip) {
  const badge = `<span class="badge">${w.lv === 'my' ? 'My word' : (w.deck !== 'general' ? DECKS()[w.deck].icon + ' ' + esc(DECKS()[w.deck].name) + ' · ' : '') + lvName(w.lv)}</span> ${statusBadge('vocab', w.id)}`;
  return `<div class="wlcard noswipe ${flip ? 'flipped' : ''}" id="vcard" data-act="vFlip" role="button" tabindex="0" aria-label="${esc(w.w)}. Tap to ${flip ? 'turn the card back' : 'see the meaning'}.">
    <div class="wlinner">
      <div class="wlface front"><div>${badge}</div><div class="word">${esc(w.w)}</div><div class="row" style="justify-content:center">${sayBtn(w.w)}<span class="muted">${esc(w.pos)}</span></div>
        <div class="wlhint">👆 Tap the card to see the meaning</div></div>
      <div class="wlface back"><div class="row" style="justify-content:center"><b style="font-size:1.5rem">${esc(w.w)}</b>${sayBtn(w.w)}</div><span class="muted small">${esc(w.pos)}</span>
        <p class="big" style="font-size:1.2rem;margin-top:8px">${esc(w.def)}</p>${esHtml(esFor(w.w, w.deck))}${trHtml(w.w, w.pos)}${w.lv !== 'my' ? `<div>${myAddBtn(w.w, w.def, w.ex, w.pos, srcOf('vocab', w.id, w.lv))}</div>` : ''}${w.ex ? `<div class="example" style="width:100%;text-align:left"><div class="grow"><i>${esc(w.ex)}</i></div>${sayBtn(w.ex)}</div>` : ''}</div>
    </div></div>`;
}
VIEWS.vocab = args => vocabView(args, 'vocab');
VIEWS.phrasal = args => vocabView(args, 'phrasal');
function vocabView([sub = 'cards', id], sec) {
  const PH = sec === 'phrasal', base = '#/m/' + sec, title = PH ? 'Phrasal verbs' : 'Vocabulary';
  if (PH && sub === 'lib') sub = 'cards';   // the Word Library is for Vocabulary only
  const lv = modLv(sec), deck = curDeck(), dk = DECKS()[deck];
  const vtabs = () => tabs([['cards', '🔁 Flashcards'], ['quiz', qTab('vocab', studyItems(sec))]].concat(PH ? [] : [['lib', '📚 Library']], [['list', PH ? '📋 Verb list' : '📋 Word list'], ['mine', PH ? '📝 My phrasal verbs' : '📝 My words']]), sub, base);
  let body = '';
  if (sub === 'i') {
    const w = word(id);
    return {title, back: base + '/list', html: w ? flashCard(w, true) + `<div class="panel">${markBar(sec, id)}</div>` : '<div class="panel">Word not found.</div>'};
  }
  if (sub === 'lib') {
    return {title, back: '#/practice', html: `${vtabs()}<div class="row between" style="margin-bottom:10px"><span class="muted small modinfo">8,800+ words · 10 levels · expert topics</span>${todayBadge('vocab')}</div>${wlHtml()}`};
  }
  if (sub === 'cards') {
    const V = S[sec + '_s'];
    if (!V) {
      const due = dueIds(deck), fresh = newIds(lv, deck), myNew = myItems(deck).filter(it => itemStatus('vocab', it.id) === 'new').map(it => it.id);
      const W = wlState();
      body = PH ? '' : `<button class="listbtn ${lv === 'F' ? 'primary' : ''}" data-go="#/m/vocab/lib" style="margin-bottom:12px"><span style="font-size:1.6rem">📚</span><span class="grow">Word Library · Level ${W.lv}<small>${lv === 'F' ? 'Harder words for you: ' : ''}8,800+ words from everyday to rare, plus Law, Medical, Business and Tech</small></span>›</button>`;
      body += `<div class="panel"><h2>Flashcards</h2>
        <div class="howto"><div><span>👀</span>See the word. Try to remember the meaning.</div><div><span>👆</span>Tap the card to turn it over and see the meaning.</div><div><span>🏷️</span>Mark it: <b>🔁 Again</b> (tomorrow) · <b>📌 Need practice</b> (in 2 days) · <b>💪 Confident</b> (goes to the quiz) · <b>✅ Completed</b> (done).</div></div>
        <button class="${due.length ? 'primary ' : ''}listbtn" data-act="vStart" data-k="due" ${due.length ? '' : 'disabled'}><span style="font-size:1.5rem">🔁</span><span class="grow">${PH ? 'Review phrasal verbs that are due' : 'Review words that are due'}<small>${due.length ? due.length + ' words ready to review' : 'Nothing due right now. Nice work!'}</small></span></button>
        <button class="listbtn" data-act="vStart" data-k="new" ${fresh.length ? '' : 'disabled'}><span style="font-size:1.5rem">✨</span><span class="grow">Learn new ${deck === 'general' ? 'words' : deck === 'phrasal' ? 'phrasal verbs' : esc(dk.name) + ' words'} · ${lvName(lv)}<small>${fresh.length} of ${deckWords(deck, lv).length} still new</small></span></button>
        ${myNew.length ? `<button class="listbtn" data-act="vStart" data-k="my"><span style="font-size:1.5rem">📝</span><span class="grow">Learn my own ${deck === 'phrasal' ? 'phrasal verbs' : deck === 'general' ? 'words' : esc(dk.name) + ' words'}<small>${myNew.length} new</small></span></button>` : ''}</div>`;
    } else if (V.i >= V.q.length) {
      const n = quizCount('vocab', studyItems(sec));
      body = `<div class="panel center">${dadPop('🎉')}<h1>Session done</h1><p class="muted">You went through ${V.n} cards.</p>${PH ? '' : '<p class="small" style="margin-top:6px">Too easy? <a href="#/m/vocab/lib">📚 Try the Word Library</a>. It moves up when you know the words.</p>'}<div class="grid2" style="margin-top:14px"><button class="primary" data-act="vEnd">Back to flashcards</button>${n ? `<button data-go="${base}/quiz">🏁 Quiz (${n})</button>` : ''}</div></div>`;
    } else {
      const w = word(V.q[V.i]);
      if (!w) { V.i++; return vocabView([sub], sec); }
      body = `<div class="row between insession"><span class="muted">Card ${V.i + 1} of ${V.q.length}</span><button class="small ghost" data-act="vEnd">End session</button></div>
        <div class="bar" style="margin:8px 0 14px"><span style="width:${pct(V.i, V.q.length)}%"></span></div>
        ${flipCard(w, V.flip)}
        <div class="flip-after" style="margin-top:12px">${markBar(sec, w.id, {compact: true, q: 'How well did you know it?', noClear: true})}</div>
        <div class="flip-before">${V.i > 0 ? `<button class="ghost" style="width:100%;margin-top:12px" data-act="navPrev" data-sec="${sec}" data-id="${esc(w.id)}">‹ Previous card</button>` : ''}</div>`;
    }
  } else if (sub === 'quiz') {
    body = quizHtml(sec, studyItems(sec), vocabQuizQ, {back: base + '/cards', pick: true});
  } else if (sub === 'list') {
    body = `<input type="search" placeholder="${PH ? 'Search phrasal verbs…' : 'Search words…'}" value="${esc(S[sec + '_find'] || '')}" data-inp="vFind" aria-label="Search words" id="vfind">
      <div style="margin-top:12px" id="vlist">${vocabListHtml()}</div>
      ${myItems(curDeck()).length ? `<h2 style="margin:18px 0 8px">${PH ? '📝 My phrasal verbs' : '📝 My words'} (${myItems(curDeck()).length}) <span class="small muted">· ${esc(DECKS()[curDeck()].name)} · all levels</span></h2>${listHtml('vocab', myItems(curDeck()), {})}` : ''}`;
  } else if (sub === 'mine') {
    const myMine = state.myWords.filter(w => myDeck(w) === curDeck());
    body = `<div class="panel"><h2>Add a word · ${esc(DECKS()[curDeck()].name)}</h2><p class="small muted">Add words you meet in daily life. They join the ${esc(DECKS()[curDeck()].name)} flashcards.</p>
      <input type="text" id="mw" placeholder="Word or phrase" style="margin-top:10px" autocomplete="off"><input type="text" id="md" placeholder="Meaning (in simple English)" style="margin-top:8px" autocomplete="off"><input type="text" id="me" placeholder="Example sentence (optional)" style="margin-top:8px" autocomplete="off">
      <button class="primary" style="width:100%;margin-top:10px" data-act="myAdd">＋ Add word</button></div>
      <div class="panel"><h2>My words · ${esc(DECKS()[curDeck()].name)} (${myMine.length})</h2>${myMine.length ? myMine.slice().reverse().map(w => `<div class="example"><div class="grow"><b>${esc(w.w)}</b> — ${esc(w.def)}${w.ex ? `<br><i class="small">${esc(w.ex)}</i>` : ''}<br>${w.from ? `<span class="badge">📚 ${esc(w.from)}</span> ` : ''}${statusBadge('vocab', 'my:' + w.id)}</div>${sayBtn(w.w)}<button class="say" data-act="myDel" data-id="${w.id}" aria-label="Delete ${esc(w.w)}">🗑</button></div>`).join('') : '<p class="muted">No words yet.</p>'}</div>`;
  }
  const all = studyItems(sec), cnt = {due: 0, conf: 0, done: 0}; all.forEach(it => { const s = itemStatus('vocab', it.id); if (cnt[s] != null) cnt[s]++; });
  return {title, back: '#/practice', html: `${levelTabs(sec)}${PH ? '' : deckChips() + deckInfo()}${vtabs()}<div class="row between" style="margin-bottom:10px"><span class="muted small">${cnt.due} due · ${cnt.conf} confident · ${cnt.done} completed</span>${todayBadge(sec)}</div>${body}`};
}
function vocabListHtml() {
  const lv = modLv(vstudy()), deck = curDeck(), f = (S[vstudy() + '_find'] || '').toLowerCase().trim();
  const items = vocabItems(deck).filter(it => !f || it.title.toLowerCase().includes(f) || it.sub.toLowerCase().includes(f));
  return listHtml(vstudy(), items, {lv});
}
INP.vFind = el => { S[vstudy() + '_find'] = el.value; const box = $('vlist'); box.innerHTML = vocabListHtml(); translateDom(box); };
ACT.vStart = b => {
  const k = b.dataset.k, sec = vstudy(), lv = modLv(sec);
  const q = k === 'due' ? dueIds(curDeck()).slice(0, 25) : k === 'new' ? newIds(lv, curDeck()).slice(0, 10) : myItems(curDeck()).filter(it => itemStatus('vocab', it.id) === 'new').map(it => it.id).slice(0, 10);
  if (!q.length) return; S[sec + '_s'] = {q, i: 0, flip: false, n: 0}; render();
};
ACT.vFlip = (b, e) => {
  const V = S[vstudy() + '_s']; if (!V) return;
  if (e && e.type === 'click' && (vLong || cardSel())) { vLong = false; return; }   // a long press selects a word instead of flipping
  V.flip = !V.flip;
  const c = $('vcard'); if (c) c.classList.toggle('flipped', V.flip); else render();
};
MARK_AFTER.vocab = MARK_AFTER.phrasal = id => { const sec = vstudy(), V = S[sec + '_s']; if (inSession(sec) && V && V.q[V.i] === id) { V.seen = V.seen || {}; if (!V.seen[id]) { V.seen[id] = 1; V.n++; addUnits(sec); } } render(); };
ACT.vEnd = () => { delete S[vstudy() + '_s']; render(); };
function vocabQuizQ(it) {
  const w = word(it.id); if (!w) return null;
  let pool = w.lv === 'my' ? state.myWords.map(x => [x.w, '', x.def, x.ex]) : deckWords(w.deck, w.lv);
  pool = pool.filter(x => x[0] !== w.w && x[2] !== w.def);
  if (pool.length < 2) pool = pool.concat((C.vocab[state.profile.level] || C.vocab.B).filter(x => x[0] !== w.w));
  const why = `${w.ex ? `<i>${esc(w.ex)}</i> ${sayBtn(w.ex)}` : ''}${esHtml(esFor(w.w, w.deck))}`;
  // wrong choices: the same part of speech, close in length (so only the meaning gives the answer)
  const same = pool.filter(x => !w.pos || x[1] === w.pos), near = (same.length >= 3 ? same : pool);
  const defs = near.slice().sort((a, b) => Math.abs(a[2].length - w.def.length) - Math.abs(b[2].length - w.def.length) + (Math.random() - .5) * 8).slice(0, 3).map(x => x[2]);
  const words = qgLookalikes(w.w, near.map(x => x[0]), 3);
  const re = new RegExp('\\b' + w.w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(s|es|d|ed|ing)?\\b', 'i'), m = w.ex && w.ex.match(re), t = Math.floor(Math.random() * 3);
  if (t === 2 && m && w.ex.split(/\s+/).length >= 7) { // the word in its example sentence: the context decides
    const ans = m[0], opts = qgLookalikes(w.w, near.map(x => x[0]), 3).map(x => m[1] && !/\s/.test(x) ? qgInflect(x, m[1]) : x).map(x => qgCase(x, ans));
    return {q: `<span class="eyebrow">Which word completes the sentence?</span><div style="margin-top:4px"><i>${esc(w.ex.replace(re, '_____'))}</i></div>`, a: ans, o: shuffle(qgUniq([ans, ...opts])), why: `<b>${esc(w.w)}</b>: ${esc(w.def)}${esHtml(esFor(w.w, w.deck))}`};
  }
  return t === 0 ? {q: `<span class="eyebrow">What does this word mean?</span><div class="row" style="margin-top:4px"><b>${esc(w.w)}</b>${sayBtn(w.w)}</div>`, a: w.def, o: shuffle(qgUniq([w.def, ...defs])), why}
    : {q: `<span class="eyebrow">Which word matches the meaning?</span><div style="margin-top:4px">${esc(w.def)}</div>`, a: w.w, o: shuffle(qgUniq([w.w, ...words])), why};
}
ACT.myAdd = () => {
  const w = $('mw').value.trim(), d = $('md').value.trim(), e = $('me').value.trim();
  if (!w || !d) { toast('Please enter the word and its meaning.'); return; }
  if (state.myWords.some(x => x.w.toLowerCase() === w.toLowerCase())) { toast('That word is already in your list.'); return; }
  state.myWords.push({id: uid(), w: w.slice(0, 80), def: d.slice(0, 200), ex: e.slice(0, 300), src: {deck: curDeck()}}); save(); render(); toast('Added “' + w + '” to My words · ' + DECKS()[curDeck()].name);
};
ACT.myDel = b => { const w = state.myWords.find(x => x.id === b.dataset.id); if (!w || !confirm(`Delete “${w.w}”?`)) return; state.myWords = state.myWords.filter(x => x !== w); delete state.srs['my:' + w.id]; setMark('vocab', 'my:' + w.id, null); save(); render(); };

// ============================================================
//   GRAMMAR
// ============================================================
const normAns = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/[.!?,]+$/, '').replace(/\s+/g, ' ').trim();
const grammarItems = () => C.grammar.map(g => ({id: g.id, lv: g.lv, title: g.title, sub: g.summary, go: '#/m/grammar/' + g.id}));
// Shown on a lesson / passage / prompt page once it is marked: the next thing in line
function nextBtnHtml(sec, items, lv, curId, base, noun) {
  return ''; // replaced by ‹ Previous / Next › under the mark buttons (marks.js navRow)
  if (!markOf(sec, curId)) return '';
  const n = nextAfter(sec, items, lv, curId);
  return n ? `<button class="listbtn primary" data-go="${base}/${encodeURIComponent(n.id)}"><span class="grow">${NEXT_LABEL[noun] || 'Next'}<small class="notr">${esc(n.title)}</small></span>›</button>` : `<button class="listbtn" data-go="${base}"><span class="grow">Back to the list<small>Nothing new or due at this level right now</small></span>›</button>`;
}
VIEWS.grammar = ([id]) => {
  const lv = modLv('grammar'), items = grammarItems();
  if (!id || id === 'list' || id === 'quiz') {
    const isQ = id === 'quiz';
    return {title: 'Grammar', back: '#/practice', html: `${levelTabs('grammar')}${tabs([['list', '📚 Lessons'], ['quiz', qTab('grammar', items)]], isQ ? 'quiz' : 'list', '#/m/grammar')}<div class="row between" style="margin-bottom:6px"><span class="muted small">${items.filter(i => i.lv === lv).length} lessons at this level</span>${todayBadge('grammar')}</div>
      ${isQ ? quizHtml('grammar', items, grammarQuizQ, {back: '#/m/grammar'}) : continueHtml('grammar', items, lv, 'lesson', '#/m/grammar') + listHtml('grammar', items, {lv})}`};
  }
  const g = C.grammar.find(x => x.id === id);
  if (!g) return {title: 'Grammar', back: '#/m/grammar', html: '<div class="panel">Lesson not found.</div>'};
  const G = S['grammar_' + id] || (S['grammar_' + id] = {ans: {}, checked: false, logged: false});
  const right = G.checked ? g.ex.filter((e, i) => isRight(e, G.ans[i])).length : 0;
  return {title: g.title, back: '#/m/grammar', html: `
    <div class="hero"><span class="badge">${lvName(g.lv)}</span> ${statusBadge('grammar', id)}<h1 style="margin-top:6px">${esc(g.title)}</h1><p class="muted">${esc(g.summary)}</p></div>
    ${HELP() && CES().grammar && CES().grammar[g.id] ? (() => { const e = CES().grammar[g.id]; return `<div class="panel es-panel" lang="${HL()}"><h2>${HTITLE()}</h2><p style="margin-top:6px">${esc(e.s)}</p><ul>${e.p.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${e.tip ? `<div class="es"><b>${HTIP()}</b> ${esc(e.tip)}</div>` : ''}</div>`; })() : ''}
    <div class="panel"><h2>Key points</h2><ul>${g.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>
    <div class="panel"><h2>Examples</h2>${g.examples.map(x => `<div class="example"><div class="grow">${esc(x)}</div>${sayBtn(x)}</div>`).join('')}</div>
    <div class="panel"><h2>Practice</h2>
    ${g.ex.map((e, i) => { const a = G.ans[i], ok = G.checked && isRight(e, a); return `<div class="q"><b>${i + 1}. ${esc(e[1])}</b>
      ${e[0] === 'mc' ? shuffleOnce(G, i, e.slice(2, 5)).map(o => `<button class="opt ${G.checked ? (o === e[2] ? 'right' : o === a ? 'wrong' : '') : a === o ? 'on' : ''}" data-act="gPick" data-id="${id}" data-i="${i}" data-o="${esc(o)}" ${G.checked ? 'disabled' : ''}>${esc(o)}</button>`).join('')
        : `<input type="text" style="margin-top:8px" value="${esc(a || '')}" data-inp="gFill" data-id="${id}" data-i="${i}" placeholder="Type your answer" autocapitalize="off" autocomplete="off" spellcheck="false" ${G.checked ? 'disabled' : ''}>`}
      ${G.checked ? `<div class="fb ${ok ? 'good' : 'bad'}">${ok ? '✓ Correct.' : `✗ Answer: <b>${esc(e[0] === 'mc' ? e[2] : e[2][0])}</b>.`} ${esc(e[0] === 'mc' ? e[5] : e[3])}</div>` : ''}</div>`; }).join('')}
    ${G.checked ? `<div class="fb ${right === g.ex.length ? 'good' : ''}" style="font-size:1.05rem"><b>Score: ${right} / ${g.ex.length}</b></div><button style="width:100%;margin-top:10px" data-act="gRetry" data-id="${id}">Try again</button>`
      : `<button class="primary" style="width:100%;margin-top:14px" data-act="gCheck" data-id="${id}">Check my answers</button>`}</div>
    ${G.checked || markOf('grammar', id) ? `<div class="panel">${markBar('grammar', id, {q: 'How did this lesson go?'})}</div>` : ''}
    ${nextBtnHtml('grammar', items, g.lv, id, '#/m/grammar', 'lesson')}`};
};
function grammarQuizQ(it) {
  const g = C.grammar.find(x => x.id === it.id); if (!g) return null;
  const mcs = g.ex.filter(e => e[0] === 'mc'), e = pick(mcs.length ? mcs : g.ex, 1)[0], head = `<span class="eyebrow">${esc(g.title)}</span><div style="margin-top:4px">${esc(e[1])}</div>`;
  return e[0] === 'mc' ? {q: head, a: e[2], o: shuffle(e.slice(2, 5)), why: esc(e[5])} : {q: head, fill: true, accept: e[2], a: e[2][0], why: esc(e[3])};
}
function isRight(e, a) { if (a == null) return false; return e[0] === 'mc' ? a === e[2] : e[2].some(x => normAns(x) === normAns(a)); }
function shuffleOnce(G, i, opts) { G.order = G.order || {}; return G.order[i] || (G.order[i] = shuffle(opts)); }
ACT.gPick = b => { S['grammar_' + b.dataset.id].ans[+b.dataset.i] = b.dataset.o; render(); };
INP.gFill = el => { S['grammar_' + el.dataset.id].ans[+el.dataset.i] = el.value; };
ACT.gCheck = b => {
  const id = b.dataset.id, G = S['grammar_' + id], g = C.grammar.find(x => x.id === id);
  G.checked = true; const sc = pct(g.ex.filter((e, i) => isRight(e, G.ans[i])).length, g.ex.length);
  state.scores['g:' + id] = Math.max(state.scores['g:' + id] || 0, sc);
  if (!G.logged) { G.logged = true; addUnits('grammar'); noteItem('grammar', id); } save(); render();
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
const readingItems = () => C.reading.map(r => ({id: r.id, lv: r.lv, title: r.title, sub: `${r.text.split(/\s+/).length} words · ${r.qs.length} questions`, go: '#/m/reading/' + r.id, es: CES().titles && CES().titles[r.id]}));
VIEWS.reading = ([id]) => {
  const lv = modLv('reading'), items = readingItems();
  if (!id || id === 'list' || id === 'quiz') {
    const isQ = id === 'quiz';
    return {title: 'Reading', back: '#/practice', html: `${levelTabs('reading')}${tabs([['list', '📖 Passages'], ['quiz', qTab('reading', items)]], isQ ? 'quiz' : 'list', '#/m/reading')}<div class="row between" style="margin-bottom:6px"><span class="muted small">${items.filter(i => i.lv === lv).length} passages at this level</span>${todayBadge('reading')}</div>
      ${isQ ? quizHtml('reading', items, readingQuizQ, {back: '#/m/reading'}) : continueHtml('reading', items, lv, 'passage', '#/m/reading') + listHtml('reading', items, {lv})}`};
  }
  const r = C.reading.find(x => x.id === id);
  if (!r) return {title: 'Reading', back: '#/m/reading', html: '<div class="panel">Passage not found.</div>'};
  const R = S['reading_' + id] || (S['reading_' + id] = {ans: {}, checked: false, order: r.qs.map(q => shuffle(q.slice(1)))});
  const P = passageHtml(r.text), tap = !!S.reading_tap;
  const right = R.checked ? r.qs.filter((q, i) => R.ans[i] === q[1]).length : 0;
  return {title: r.title, back: '#/m/reading', html: `
    <div class="hero"><span class="badge">${lvName(r.lv)}</span> ${statusBadge('reading', id)}<h1 style="margin-top:6px">${esc(r.title)}</h1>${esHtml(CES().titles && CES().titles[r.id], 'inline')}</div>
    <div class="panel"><div class="row" style="margin-bottom:12px"><button class="primary" data-act="readAll">▶ Read aloud</button><button data-act="readAll" data-slow="1">🐢 Slowly</button><button class="${tap ? 'on' : ''}" data-act="readTap" aria-pressed="${tap}">👆 Tap a word</button></div>
      <div class="passage ${tap ? 'tap' : ''}" id="passage">${P.html}</div>
      <p class="note">${tap ? 'Tap any word to hear it and see its meaning.' : 'Tip: highlight a word to look it up, or a sentence to hear just that part.'}</p>${r.source ? `<p class="small muted notr" style="margin-top:6px">📚 ${esc(r.source)}</p>` : ''}</div>
    ${r.gloss.length ? `<div class="panel"><h2>Helpful words</h2>${r.gloss.map(([w, d]) => `<div class="example"><div class="grow"><b>${esc(w)}</b> — ${esc(d)}${esHtml(esFor(w), 'inline')}</div>${sayBtn(w)}</div>`).join('')}</div>` : ''}
    <div class="panel"><h2>Questions</h2>${r.qs.map((q, i) => `<div class="q"><b>${i + 1}. ${esc(q[0])}</b>${R.order[i].map(o => `<button class="opt ${R.checked ? (o === q[1] ? 'right' : o === R.ans[i] ? 'wrong' : '') : R.ans[i] === o ? 'on' : ''}" data-act="rPick" data-id="${id}" data-i="${i}" data-o="${esc(o)}" ${R.checked ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>`).join('')}
    ${R.checked ? `<div class="fb ${right === r.qs.length ? 'good' : ''}"><b>Score: ${right} / ${r.qs.length}</b></div><button style="width:100%;margin-top:10px" data-act="rRetry" data-id="${id}">Try again</button>`
      : `<button class="primary" style="width:100%;margin-top:14px" data-act="rCheck" data-id="${id}" ${Object.keys(R.ans).length < r.qs.length ? 'disabled' : ''}>Check answers</button>`}</div>
    ${R.checked || markOf('reading', id) ? `<div class="panel">${markBar('reading', id, {q: 'How did this passage go?'})}</div>` : ''}
    ${nextBtnHtml('reading', items, r.lv, id, '#/m/reading', 'passage')}`,
    after() { S.reading_plain = P.plain; }};
};
function readingQuizQ(it) {
  const r = C.reading.find(x => x.id === it.id); if (!r) return null;
  const q = pick(r.qs, 1)[0], text = r.text.split(/\n\s*\n/).map(p => `<p>${esc(p)}</p>`).join('');
  return {q: `<span class="eyebrow">📖 ${esc(r.title)}</span><div class="qpassage notr" tabindex="0" aria-label="Passage">${text}${r.source ? `<p class="small muted">📚 ${esc(r.source)}</p>` : ''}</div><div style="margin-top:10px"><b>${esc(q[0])}</b></div>`, a: q[1], o: shuffle(q.slice(1)), why: ''};
}
ACT.readAll = b => { const box = $('passage'); if (!box) return; say(S.reading_plain, {slow: b.dataset.slow === '1', onword: at => highlightAt(box, at), onend: () => box.querySelectorAll('.w.hl').forEach(x => x.classList.remove('hl'))}); };
ACT.readTap = () => { S.reading_tap = !S.reading_tap; render(); };
document.addEventListener('click', e => { const w = e.target.closest('.passage.tap .w'); if (w) { const word = w.textContent.replace(/[^\w'’-]/g, ''); say(word); w.classList.add('hl'); setTimeout(() => w.classList.remove('hl'), 700); openDict(word); } });
ACT.rPick = b => { S['reading_' + b.dataset.id].ans[+b.dataset.i] = b.dataset.o; render(); };
ACT.rCheck = b => {
  const id = b.dataset.id, R = S['reading_' + id], r = C.reading.find(x => x.id === id);
  R.checked = true; const sc = pct(r.qs.filter((q, i) => R.ans[i] === q[1]).length, r.qs.length);
  state.scores['r:' + id] = Math.max(state.scores['r:' + id] || 0, sc);
  if (!R.logged) { R.logged = true; addUnits('reading'); noteItem('reading', id); } save(); render();
};
ACT.rRetry = b => { const r = C.reading.find(x => x.id === b.dataset.id); S['reading_' + b.dataset.id] = {ans: {}, checked: false, logged: true, order: r.qs.map(q => shuffle(q.slice(1)))}; render(); };

// ============================================================
//   WRITING (automatic checks, sample answers, journal)
// ============================================================
const FREE = {id: 'free', lv: '', prompt: 'Free writing: write about anything you like today.', tip: 'Try to use a new word you learned this week.', words: [], min: 5, max: 400, model: ''};
const writingItems = () => C.writing.map(w => ({id: w.id, lv: w.lv, title: w.prompt, sub: `${w.min}–${w.max} words`, go: '#/m/writing/' + w.id, es: HELP() && CES().writing && CES().writing[w.id] ? CES().writing[w.id][0] : ''}));
VIEWS.writing = ([id]) => {
  const lv = modLv('writing'), items = writingItems();
  if (!id || id === 'list' || id === 'quiz') {
    const isQ = id === 'quiz', range = {B: 'one to three short sentences', I: 'three to six sentences', F: 'a full paragraph'}[lv];
    return {title: 'Writing', back: '#/practice', html: `${levelTabs('writing')}${tabs([['list', '✍️ Prompts'], ['quiz', qTab('writing', items)]], isQ ? 'quiz' : 'list', '#/m/writing')}<div class="row between" style="margin-bottom:6px"><span class="muted small">${lvName(lv)}: ${range}</span>${todayBadge('writing')}</div>
      ${isQ ? `<p class="small muted" style="margin-bottom:8px">This quiz uses corrections you accepted in your own writing, and words from the prompts you practiced.</p>` + quizHtml('writing', items, writingQuizQ, {back: '#/m/writing'}) : `
      ${continueHtml('writing', items, lv, 'prompt', '#/m/writing')}
      <div class="grid2" style="margin-bottom:12px"><button class="listbtn" data-go="#/m/writing/journal"><span style="font-size:1.4rem">📓</span><span class="grow">My journal<small>${state.journal.length} saved pieces</small></span></button>
      <button class="listbtn" data-go="#/m/writing/free"><span style="font-size:1.4rem">🖊️</span><span class="grow">Free writing<small>Write about anything</small></span></button></div>
      ${listHtml('writing', items, {lv})}`}`};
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
    <div class="panel soft">${w.lv ? `<span class="badge">${lvName(w.lv)}</span> ${statusBadge('writing', id)}` : ''}<p class="big" style="font-size:1.2rem;margin-top:6px">${esc(w.prompt)}</p><div class="row" style="margin-top:4px">${sayBtn(w.prompt)}<span class="small muted grow">💡 ${esc(w.tip)}</span></div>${HELP() && CES().writing && CES().writing[id] ? esHtml(CES().writing[id][0] + ' — 💡 ' + CES().writing[id][1]) : ''}
      ${w.words.length ? `<div style="margin-top:10px"><span class="small muted">Try to use: </span><span id="targets">${targetChips(w, draft)}</span></div>` : ''}</div>
    ${W.saved ? `<div class="fb good">✓ Saved to your journal.</div>` : ''}
    <div class="panel"><label for="wtext" class="eyebrow">Your writing</label>
      <textarea id="wtext" data-inp="wType" data-id="${id}" placeholder="Start writing here…" autocapitalize="sentences" spellcheck="true">${esc(draft)}</textarea>
      <div class="counter" id="wcount">${countLine(draft, w)}</div>
      <div class="grid2" style="margin-top:12px"><button class="primary" data-act="wCheck" data-id="${id}">✔ Check grammar</button><button data-act="wListen">🔊 Listen to it</button>
      <button data-act="wSave" data-id="${id}">💾 Save to journal</button>${w.model ? `<button data-act="wModel" data-id="${id}">${W.model ? 'Hide' : 'Show'} sample answer</button>` : `<button data-act="wClear" data-id="${id}">Clear</button>`}</div></div>
    ${W.res ? checkResultHtml(W.res, id) : ''}
    ${W.model && w.model ? `<div class="panel"><div class="row between"><h2>Sample answer</h2>${sayBtn(w.model)}</div><p style="margin-top:8px">${esc(w.model)}</p></div>` : ''}
    ${id !== 'free' && (W.saved || W.res || markOf('writing', id)) ? `<div class="panel">${markBar('writing', id, {q: 'How did this prompt go?'})}</div>${nextBtnHtml('writing', items, w.lv, id, '#/m/writing', 'prompt')}` : ''}`};
};
// Writing quiz: a correction the learner accepted ("Which sentence is correct?"), or a target word from the prompt's sample answer.
function writingQuizQ(it) {
  const w = C.writing.find(x => x.id === it.id); if (!w) return null;
  const ms = state.wmist[it.id] || [];
  if (ms.length) { const m = pick(ms, 1)[0]; return {q: `<span class="eyebrow">✍️ From your writing</span><div style="margin-top:4px">Which is correct?</div>`, a: m.good, o: shuffle([m.good, m.bad]), why: esc(m.msg)}; }
  if (!w.model) return null;
  const b = qgLinkBlank(w.model, w.words); if (!b) return null;
  return {q: `<span class="eyebrow">✍️ ${esc(w.prompt)}</span><div style="margin-top:4px">Read the whole text. Which word fits the blank?</div><div class="qpassage notr"><i>${esc(b.text)}</i></div>`, a: b.a, o: b.o, why: `<i>${esc(w.model)}</i>`};
}
// Remember a correction the learner accepted (a short phrase: wrong → right) for the writing quiz.
// The phrase takes up to two words on each side, stopping at the sentence edge or at another problem.
function recordFix(id, text, f, others = []) {
  if (id === 'free' || f.repl == null || f.k === 'style') return;
  const blocked = others.filter(g => g !== f && g.end > g.start);
  let s = f.start, e = f.end;
  for (let n = 0; n < 2; n++) { const m = /(\S+\s+)$/.exec(text.slice(0, s)); if (!m || /[.!?]["”')]?\s+$/.test(m[1]) || /\n/.test(m[1])) break; const ns = s - m[1].length; if (blocked.some(g => g.start < s && g.end > ns)) break; s = ns; }
  for (let n = 0; n < 2; n++) { const m = /^(\s+[^\s.!?,;]+)/.exec(text.slice(e)); if (!m || /\n/.test(m[1])) break; const ne = e + m[1].length; if (blocked.some(g => g.start < ne && g.end > e)) break; e = ne; }
  const bad = text.slice(s, e).trim(), good = (text.slice(s, f.start) + f.repl + text.slice(f.end, e)).trim();
  if (!bad || bad === good || bad.length > 120) return;
  const list = state.wmist[id] || (state.wmist[id] = []);
  if (!list.some(x => x.bad === bad)) { list.push({bad, good, msg: f.msg}); if (list.length > 8) list.shift(); }
}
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
// ---------- Grammar check: the built-in offline checker, plus LanguageTool online (free public API) ----------
// LanguageTool (https://languagetool.org) is free and open source. Text is sent only when the learner taps
// "Check grammar" (or a fix), and only if "Online grammar check" is on in Settings.
const LT_URL = 'https://api.languagetool.org/v2/check';
const LT_SKIP = /^(EN_QUOTES|DASH_RULE|WHITESPACE_RULE|EN_UNPAIRED_QUOTES|EN_UNPAIRED_BRACKETS|ELLIPSIS|PUNCTUATION_PARAGRAPH_END|COMMA_PARENTHESIS_WHITESPACE|DOUBLE_PUNCTUATION|MULTIPLICATION_SIGN|PLUS_MINUS|WIKIPEDIA_\w+)$/;
const ltOn = () => state.settings.ltOn !== false;
async function ltFetch(text) {
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 12000);
  try {
    const r = await fetch(LT_URL, {method: 'POST', body: new URLSearchParams({text, language: 'en-US', level: 'default'}), signal: ctl.signal, headers: {Accept: 'application/json'}});
    if (r.status === 429) throw Object.assign(new Error('limit'), {code: 'limit'});
    if (!r.ok) throw new Error('HTTP ' + r.status);
    return (await r.json()).matches || [];
  } finally { clearTimeout(t); }
}
function ltIssue(m, text) {
  if (!m || !m.rule || LT_SKIP.test(m.rule.id) || typeof m.offset !== 'number') return null;
  const it = m.rule.issueType, cat = (m.rule.category || {}).id, start = m.offset, end = m.offset + m.length, orig = text.slice(start, end);
  const repl = m.replacements && m.replacements.length ? m.replacements[0].value : null;
  if (repl != null && repl === orig) return null;
  const k = it === 'misspelling' ? 'spelling' : (it === 'style' || it === 'locale-violation' || cat === 'STYLE' || cat === 'REDUNDANCY' || cat === 'PLAIN_ENGLISH') ? 'style' : 'grammar';
  const msg = String(m.message || m.shortMessage || 'Possible problem.').replace(/<\/?suggestion>/g, '"');
  return {k, start, end, orig, repl, msg, src: 'lt'};
}
const overlaps = (a, b) => a.start < b.end && b.start < a.end;
function mergeLT(R, matches) {
  for (const m of matches) {
    const f = ltIssue(m, R.text); if (!f) continue;
    if (R.issues.concat(R.style).some(g => overlaps(f, g) || (f.start === f.end && g.start === f.start))) continue;
    (f.k === 'style' ? R.style : R.issues).push(f);
  }
  R.issues.sort((a, b) => a.start - b.start); R.style.sort((a, b) => a.start - b.start);
}
function runWritingCheck(id, delayLT) {
  const w = id === 'free' ? FREE : C.writing.find(x => x.id === id), t = $('wtext') ? $('wtext').value : (state.drafts[id] || '');
  const lv = w.lv || state.profile.level, st = GC.style(t, lv);
  const R = S['writing_' + id].res = {text: t, basics: writingChecks(t, w), issues: GC.check(t), style: st.fixes, tips: st.tips, lt: ''};
  if (!ltOn()) return;
  if (!navigator.onLine) { R.lt = 'offline'; return; }
  R.lt = 'busy'; clearTimeout(S.lt_timer);
  const go = async () => {
    try { const ms = await ltFetch(t); if (S['writing_' + id].res !== R) return; mergeLT(R, ms); R.lt = 'ok'; }
    catch (e) { if (S['writing_' + id].res !== R) return; R.lt = e.code === 'limit' ? 'limit' : 'err'; }
    if (route()[1] === 'writing' && route()[2] === id) render();
  };
  if (delayLT) S.lt_timer = setTimeout(go, 1200); else go();
}
const LT_LINK = '<a href="https://languagetool.org" target="_blank" rel="noopener">LanguageTool</a>';
function ltStatusHtml(R) {
  return {busy: '<p class="note">🌐 Checking online with LanguageTool…</p>', ok: `<p class="note">🌐 Also checked online by ${LT_LINK}.</p>`, err: '<p class="note">🌐 The online check isn’t available right now, so this is the built-in check only.</p>',
    limit: '<p class="note">🌐 The online checker is busy (too many checks this minute). This is the built-in check only; try again in a minute.</p>', offline: '<p class="note">📴 No internet, so this is the built-in check only.</p>'}[R.lt] || '';
}
const contextHtml = (t, f) => { const a = Math.max(0, f.start - 28), b = Math.min(t.length, f.end + 28); return `${a ? '…' : ''}${esc(t.slice(a, f.start))}<mark>${esc(f.orig) || '␣'}</mark>${esc(t.slice(f.end, b))}${b < t.length ? '…' : ''}`; };
function issueHtml(t, f, i, kind) {
  return `<div class="issue"><div class="ctx">${contextHtml(t, f)}</div><div class="small" style="margin-top:4px">${f.k === 'spelling' ? '🔤' : f.k === 'style' ? '💡' : '📝'} ${esc(f.msg)}</div>
    ${f.repl != null ? `<button class="small" style="margin-top:6px" data-act="wFix" data-id="${kind.id}" data-kind="${kind.k}" data-i="${i}">Change to “${esc(f.repl.trim() || f.repl)}”</button>` : ''}</div>`;
}
function checkResultHtml(R, id) {
  const t = R.text, nFix = R.issues.filter(f => f.repl != null).length;
  return `<div class="panel"><div class="row between"><h2>Grammar & spelling</h2><span class="badge ${R.issues.length ? 'warn' : 'good'}">${R.issues.length ? R.issues.length + ' to check' : 'Looks good'}</span></div>
    ${ltStatusHtml(R)}${R.issues.length ? (nFix > 1 ? `<button class="primary" style="width:100%;margin:10px 0 4px" data-act="wFixAll" data-id="${id}">✨ Fix all ${nFix}</button>` : '') + R.issues.map((f, i) => issueHtml(t, f, i, {id, k: 'issues'})).join('')
      : '<p class="muted" style="margin-top:6px">✅ No common grammar or spelling problems found.</p>'}
    </div>
  <div class="panel"><h2>Suggestions to improve</h2>
    ${R.style.map((f, i) => issueHtml(t, f, i, {id, k: 'style'})).join('')}
    ${R.tips.map(x => `<div class="check"><span>💡</span><span>${esc(x)}</span></div>`).join('')}
    ${!R.style.length && !R.tips.length ? '<p class="muted" style="margin-top:6px">Nice work! No style suggestions.</p>' : ''}</div>
  <div class="panel"><h2>Goals</h2>${R.basics.map(c => `<div class="check"><span>${c[0] ? '✅' : '⬜'}</span><span>${c[1]}</span></div>`).join('')}
    <p class="note">${R.lt === 'ok' ? 'Checked by the built-in learner checker and LanguageTool.' : 'The built-in checker works offline and catches common learner mistakes, but not every error.'} Checkers can't judge meaning, so also compare with the sample answer.</p></div>`;
}
function setDraft(id, text) { state.drafts[id] = text; save(); const ta = $('wtext'); if (ta) ta.value = text; }
ACT.wFix = b => {
  const id = b.dataset.id, W = S['writing_' + id], R = W.res, f = R[b.dataset.kind][+b.dataset.i], cur = $('wtext').value;
  if (cur !== R.text) { runWritingCheck(id); render(); toast('Your text changed, so it was checked again.'); return; }
  recordFix(id, cur, f, R.issues); setDraft(id, cur.slice(0, f.start) + f.repl + cur.slice(f.end)); runWritingCheck(id, true); render();
};
ACT.wFixAll = b => {
  const id = b.dataset.id, R = S['writing_' + id].res, cur = $('wtext').value;
  if (cur !== R.text) { runWritingCheck(id); render(); toast('Your text changed, so it was checked again.'); return; }
  R.issues.filter(f => f.repl != null).slice(0, 4).forEach(f => recordFix(id, cur, f, R.issues));
  setDraft(id, GC.applyAll(cur, R.issues)); runWritingCheck(id, true); render(); toast('Fixed. Read it again to be sure it says what you mean.');
};
ACT.wCheck = b => { const id = b.dataset.id; if (!$('wtext').value.trim()) { toast('Write something first.'); return; } runWritingCheck(id); render(); };
ACT.wListen = () => { const t = $('wtext').value.trim(); if (t) say(t); else toast('Write something first.'); };
ACT.wModel = b => { const W = S['writing_' + b.dataset.id]; W.model = !W.model; render(); };
ACT.wClear = b => { if (!confirm('Clear this writing?')) return; state.drafts[b.dataset.id] = ''; S['writing_' + b.dataset.id].res = null; save(); render(); };
ACT.wSave = b => {
  const id = b.dataset.id, w = id === 'free' ? FREE : C.writing.find(x => x.id === id), t = $('wtext').value.trim();
  if (wordsOf(t).length < 3) { toast('Write a little more before saving.'); return; }
  state.journal.push({id: uid(), pid: id, date: today(), prompt: w.prompt, text: t, words: wordsOf(t).length});
  delete state.drafts[id]; S['writing_' + id] = {res: null, model: false, saved: true}; addUnits('writing'); noteItem('writing', id); save(); toast('Saved to your journal'); render();
};
ACT.jDel = b => { if (!confirm('Delete this journal entry?')) return; state.journal = state.journal.filter(j => j.id !== b.dataset.id); save(); render(); };

// ============================================================
//   SPEAKING (listen, repeat, check, record)
// ============================================================
let recog = null, talkTimer = null;
function stopMic() { if (recog) { recog.stop(); recog = null; } if (Rec.on) Rec.stop(); clearInterval(talkTimer); }
addEventListener('hashchange', stopMic);
const speakItems = () => LVS.flatMap(lv => C.speaking.phrases[lv].map(p => ({id: p, lv, title: p, go: '#/m/speaking/i/' + encodeURIComponent(p), es: CES().phrases && CES().phrases[p]})));
const curPhrase = () => S.speaking_cur;
const SP_PASS = 85;   // a phrase counts toward today only when the speech check scores this or more
VIEWS.speaking = ([sub = 'repeat', id]) => {
  const lv = modLv('speaking'), items = speakItems();
  const support = (IOS && !usingDevice() && canRecognize && (STANDALONE || srBlocked || srFailStreak >= 2)) ? `<div class="warnbox">📱 On iPhone, the built-in speech checker sometimes misses. For a more reliable checker that also works offline, turn on <a href="#/settings/speech">Settings › Speech checker › On-phone</a>.</div>` : !canCheckSpeech() && !canRecord ? `<div class="warnbox">This browser can't use the microphone here. You can still listen and repeat out loud. For speech checking, open the app in Chrome (Android) or Safari (iPhone).</div>` : !canCheckSpeech() ? `<div class="warnbox">Speech checking isn't available in this browser, but you can record yourself and compare.${DeviceASR.supported() ? ' Or turn on <a href="#/settings/speech">Settings › Speech checker › On-phone</a>.' : ''}</div>` : '';
  let body = '';
  if (sub === 'repeat' || sub === 'i') {
    const single = sub === 'i', lvItems = items.filter(it => it.lv === lv), q = practiceQueue('speaking', lvItems), c = queueCounts('speaking', lvItems);
    if (single) { if (S.speaking_cur !== id) { S.speaking_cur = id; S.speaking_r = {}; } }
    else { const cur = sessCur('speaking', q, lvItems, S.speaking_cur); if (!cur) S.speaking_cur = null; else if (cur.id !== S.speaking_cur) { S.speaking_cur = cur.id; S.speaking_r = {}; } }
    const ph = S.speaking_cur, SP = S.speaking_r || {};
    if (!ph) body = caughtUpHtml('speaking', items, lv);
    else body = `<div class="row between"><span class="muted small">${single ? statusBadge('speaking', ph) : counterLine(c)}</span><button class="small ${S.speaking_hide ? 'on' : ''}" data-act="spHide">${S.speaking_hide ? '👁 Show text' : '🙈 Hide text'}</button></div>
      <div class="panel flash" style="min-height:160px;margin-top:8px"><p class="big">${S.speaking_hide && !SP.heard ? '<span class="muted">Listen, then say what you heard.</span>' : esc(ph)}</p>${S.speaking_hide && !SP.heard ? '' : esHtml(CES().phrases && CES().phrases[ph])}</div>
      <div class="grid2"><button class="primary" data-say="${esc(ph)}">🔊 Listen</button><button data-say="${esc(ph)}" data-slow="1">🐢 Slowly</button>
      ${canCheckSpeech() ? `<button class="${SP.listening ? 'on' : ''}" data-act="spSay" style="grid-column:span 2">${micLabel(SP, '🎤 Say it — check my speech')}</button>` : ''}
      ${canRecord ? `<button data-act="spRec">${SP.rec ? '<span class="rec">Recording… tap to stop</span>' : '⏺ Record myself'}</button><button data-act="spPlay" ${SP.url ? '' : 'disabled'}>▶ My recording</button>` : ''}</div>
      ${SP.heard != null ? `<div class="panel" style="margin-top:14px"><div class="row between"><h2>${SP.score >= 85 ? '🌟 Excellent' : SP.score >= 60 ? '👍 Good try' : '🔁 Try again'}</h2><span class="badge ${SP.score >= 85 ? 'good' : 'warn'}">${SP.score}%</span></div>
        <p class="${SP.score >= SP_PASS ? 'goodline' : 'small muted'}" style="margin-top:6px">${SP.score >= SP_PASS ? '✓ Passed · this phrase counts toward today' : `Not passed yet · score ${SP_PASS}% or more to pass and count it for today`}</p><p class="small muted" style="margin-top:6px">We heard: “${esc(SP.heard || '(nothing)')}”</p><p style="margin-top:8px">${SP.tokens}</p>
        <p class="note">Green = matched · <u>underlined red</u> = missed · crossed out = extra word. Speech recognition isn't perfect; if it keeps missing a word, listen again and try slowly.</p></div>` : ''}
      <div class="panel" style="margin-top:14px">${markBar('speaking', ph, {q: 'How did you do with this phrase?', noClear: !single})}</div>
`;
    if (single) return {title: 'Speaking', back: '#/m/speaking/list', html: support + body};
  } else if (sub === 'quiz') {
    body = quizHtml('speaking', items, speakQuizQ, {back: '#/m/speaking/repeat'});
  } else if (sub === 'list') {
    body = listHtml('speaking', items, {lv});
  } else {
    const done = state.talkDone, prompts = talkList(lv);
    const T = S.speaking_t || {}, sel = prompts.find(p => p.prompt === T.p) || prompts[0];
    const dur = S.speaking_dur || 60;
    body = `<div class="panel"><h2>Talk for a minute</h2><p class="small muted">Choose a topic, start the timer and speak. Topics you haven't tried come first. You can listen to your recording afterward${canCheckSpeech() ? ' and see what the app understood' : ''}.</p>
      ${prompts.map(t => `<button class="opt ${sel === t ? 'on' : ''}" data-act="tkPick" data-p="${esc(t.prompt)}">${esc(t.prompt)}${done[t.prompt] ? ` <span class="badge good">✓ ${esc(done[t.prompt])}</span>` : ''}${esHtml(CES().phrases && CES().phrases[t.prompt], 'inline')}</button>`).join('')}</div>
      ${sel ? `<div class="panel soft"><p class="big" style="font-size:1.15rem">${esc(sel.prompt)}</p>${esHtml(CES().phrases && CES().phrases[sel.prompt])}<p class="small" style="margin-top:6px">Ideas: ${sel.ideas.map(esc).join(' · ')}</p></div>
      <div class="panel center"><div class="chips" style="justify-content:center">${[30, 60, 90, 120].map(s => `<button class="${dur === s ? 'on' : ''}" data-act="tkDur" data-s="${s}" ${T.on ? 'disabled' : ''}>${s < 60 ? s + ' sec' : s / 60 + ' min'}</button>`).join('')}</div>
        <div class="timer" id="tkTime">${fmtTime(T.on ? T.left : dur)}</div>
        ${T.on ? `<p class="rec">${T.mode === 'recog' ? 'Listening' : 'Recording'}</p><p class="small muted" id="tkLive">${esc(T.text || '')}</p><button class="primary" style="width:100%;margin-top:10px" data-act="tkStop">⏹ Stop</button>`
          : `<button class="primary" style="width:100%;margin-top:10px" data-act="tkStart" ${canRecord || canRecognize ? '' : 'disabled'}>🎙 Start speaking</button>`}</div>
      ${T.checking ? `<div class="panel center"><p>${micLabel({listening: true, phase: T.phase || 'checking'}, '')}</p><p class="small muted">Longer talks take longer to check.</p></div>` : ''}
      ${T.done ? `<div class="panel"><h2>How it went</h2><ul><li>You spoke for <b>${T.secs}</b> seconds.</li>${T.mode !== 'rec' && !T.checking ? `<li>The app understood about <b>${wordsOf(T.text).length}</b> words (${T.secs ? Math.round(wordsOf(T.text).length / T.secs * 60) : 0} words per minute). Natural conversation is often around 110–150.</li>` : ''}</ul>
        ${T.url ? '<button data-act="tkPlay">▶ Play my recording</button>' : ''}${IOS && T.mode === 'recog' ? '<p class="note">On iPhone the microphone can either check your speech or record it, not both at once, so this talk was checked but not recorded.</p>' : ''}${T.text ? `<p class="small muted" style="margin-top:10px">What the app heard:</p><p>${esc(T.text)}</p>` : ''}</div>` : ''}` : ''}`;
  }
  return {title: 'Speaking', back: '#/practice', html: `${levelTabs('speaking')}${tabs([['repeat', '🔁 Repeat'], ['talk', '🎙 Free talk'], ['quiz', qTab('speaking', items)], ['list', '📋 List']], sub, '#/m/speaking')}<div class="row between" style="margin-bottom:10px"><span class="muted small">${items.filter(i => i.lv === lv).length} phrases · ${C.speaking.talk.filter(t => t.lv === lv).length} talk topics</span>${todayBadge('speaking')}</div>${support}${body}`};
};
MARK_AFTER.speaking = () => { stopMic(); render(); };
// Speaking quiz: fill in the missing word of a phrase you practiced
function speakQuizQ(it) {
  const ph = it.id, ws = (ph.match(/[A-Za-z][A-Za-z’']*/g) || []).filter(w => w.length >= 4 && !/['’]/.test(w));
  if (!ws.length) return null;
  // prefer a word whose part of speech is known, so the wrong choices can be the same kind of word
  const known = ws.filter(w => qgPos(w) && !/^(have|that|this|with|from|your|what|when|there)$/i.test(w)), base = known.length ? known : ws;
  const target = base.slice().sort((a, b) => b.length - a.length)[Math.floor(Math.random() * Math.min(2, base.length))];
  const pool = uniq(C.speaking.phrases[it.lv].concat(C.speaking.phrases.B).flatMap(p => (p.match(/[A-Za-z]+/g) || [])).filter(w => w.length >= 4 && w.toLowerCase() !== target.toLowerCase() && !ph.toLowerCase().includes(w.toLowerCase())).map(w => /^[A-Z]/.test(target) ? w[0].toUpperCase() + w.slice(1) : w.toLowerCase()), target);
  const blank = ph.replace(new RegExp('\\b' + target + '\\b'), '_____');
  return {q: `<span class="eyebrow">🗣️ Fill in the missing word</span><div style="margin-top:4px">${esc(blank)}</div>`, a: target, o: shuffle([target, ...qgLookalikes(target, (qgPos(target) ? [] : pool).concat((C.vocab[it.lv] || []).concat(C.vocab.B).filter(v => !qgPos(target) || v[1] === qgPos(target)).map(v => v[0]).filter(w => /^[a-z]{3,}$/i.test(w) && !ph.toLowerCase().includes(w.toLowerCase()))), 3)]), why: `${esc(ph)} ${sayBtn(ph)}`};
}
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
ACT.spSay = () => {
  const SP = S.speaking_r || (S.speaking_r = {});
  if (SP.listening) { if (!SP.phase || SP.phase === 'listening') recog && recog.stop(); return; }
  if (!usingDevice() && !navigator.onLine) { toast(offlineSpeechMsg, 5000); return; }
  if (!deviceReadyOrAsk()) return;
  TTS.stop(true);
  const ph = curPhrase(); if (!ph) return;
  SP.listening = true; SP.phase = usingDevice() ? 'starting' : ''; render();
  recog = listen({
    onPhase: ph2 => { SP.phase = ph2; if (route()[1] === 'speaking') render(); },
    onEnd: (txt, info) => { SP.phase = ''; recog = null; SP.listening = false; if (txt) { const r = compareWords(ph, txt); SP.heard = txt; SP.score = r.score; SP.tokens = showTokens(r); if (r.score >= SP_PASS) countItem('speaking', ph); } else toast(noSpeechMsg(info), 7000); if (route()[1] === 'speaking') render(); },
    onError: err => { SP.listening = false; SP.phase = ''; recog = null; micError(err); render(); }
  });
};
ACT.spRec = async () => {
  const SP = S.speaking_r || (S.speaking_r = {});
  if (SP.rec) { SP.url = await Rec.stop(); SP.rec = false; render(); return; }
  try { TTS.stop(true); await Rec.start(); SP.rec = true; render(); } catch (e) { micError(e); }
};
ACT.spPlay = () => { const SP = S.speaking_r; if (SP && SP.url) playUrl(SP.url); };
ACT.tkPick = b => { S.speaking_t = {p: b.dataset.p}; render(); };
// The talk topic on screen: the one picked, or the first in the sorted list
// Talk topics: never-tried first, then the ones tried longest ago
function talkList(lv) { const d = state.talkDone; return C.speaking.talk.filter(t => t.lv === lv).map((t, i) => [t, i]).sort((a, b) => ((d[a[0].prompt] || '') < (d[b[0].prompt] || '') ? -1 : (d[a[0].prompt] || '') > (d[b[0].prompt] || '') ? 1 : a[1] - b[1])).map(x => x[0]); }
function curTalk() { const lv = modLv('speaking'), p = (S.speaking_t || {}).p, list = talkList(lv); if (list.some(t => t.prompt === p)) return p; return list[0] && list[0].prompt; }
ACT.tkDur = b => { S.speaking_dur = +b.dataset.s; render(); };
ACT.tkStart = async () => {
  if (usingDevice()) {
    if (!deviceReadyOrAsk()) return;
    const T = S.speaking_t = {p: curTalk(), on: true, left: S.speaking_dur || 60, text: '', start: Date.now(), mode: 'device'};
    recog = listen({continuous: true, maxMs: (T.left + 2) * 1000,
      onPhase: ph => { T.phase = ph; if (ph !== 'listening' && route()[1] === 'speaking') render(); },
      onEnd: (txt, info) => { T.text = txt; T.url = info.url; T.checking = false; recog = null; if (route()[1] === 'speaking') render(); },
      onError: err => { T.checking = false; recog = null; micError(err); render(); }});
    talkTimer = setInterval(() => { T.left--; const el = $('tkTime'); if (el) el.textContent = fmtTime(Math.max(0, T.left)); if (T.left <= 0) ACT.tkStop(); }, 1000);
    render(); return;
  }
  const T = S.speaking_t = {p: curTalk(), on: true, left: S.speaking_dur || 60, text: '', start: Date.now()};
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
  if (T.p && T.secs >= 10) { state.talkDone[T.p] = today(); save(); }
  if (T.mode === 'device') { T.checking = true; T.phase = 'checking'; if (recog) recog.stop(); addUnits('speaking', 3); render(); return; }
  if (recog) { recog.stop(); recog = null; }
  if (Rec.on) T.url = await Rec.stop();
  addUnits('speaking', 3); render();
};
ACT.tkPlay = () => { const T = S.speaking_t; if (T && T.url) playUrl(T.url); };

// ============================================================
//   SMALL TALK (phrases, choose the best reply, role-play)
// ============================================================
const stItems = () => C.smalltalk.map(x => ({id: x.id, lv: x.lv, title: `${x.icon} ${x.title}`, sub: x.tip, go: '#/m/smalltalk/' + x.id, es: HELP() && CES().smalltalk && CES().smalltalk[x.id] ? CES().smalltalk[x.id][0] : ''}));
VIEWS.smalltalk = ([id, sub = 'choose']) => {
  const lv = modLv('smalltalk'), items = stItems();
  if (!id || id === 'list' || id === 'quiz') {
    const isQ = id === 'quiz';
    return {title: 'Small talk', back: '#/practice', html: `${levelTabs('smalltalk')}${tabs([['list', '💬 Conversations'], ['quiz', qTab('smalltalk', items)]], isQ ? 'quiz' : 'list', '#/m/smalltalk')}<div class="row between" style="margin-bottom:6px"><span class="muted small">${items.filter(i => i.lv === lv).length} conversations at this level</span>${todayBadge('smalltalk')}</div>
      ${isQ ? quizHtml('smalltalk', items, stQuizQ, {back: '#/m/smalltalk'}) : `<details class="panel soft"><summary><b>💡 Small talk tips</b></summary><ul style="margin-top:8px">${(HELP() && CES().smalltalkTips ? CES().smalltalkTips : C.smalltalkTips).map(t => `<li>${esc(t)}</li>`).join('')}</ul></details>
      ${continueHtml('smalltalk', items, lv, 'conversation', '#/m/smalltalk')}${listHtml('smalltalk', items, {lv})}`}`};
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
      body = `<div class="panel center">${dadPop(Q.score === x.turns.length ? '🌟' : '💬')}<h1>${Q.score} / ${x.turns.length}</h1><p class="muted">Now try saying the replies out loud in Role-play.</p>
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
      body = `<div class="panel center">${dadPop('🎉')}<h1>Conversation complete</h1><p class="muted">Great practice! Try it again without looking at the hints.</p>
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
  return {title: x.title, back: '#/m/smalltalk', html: `<div class="hero"><span class="badge">${lvName(x.lv)}</span><h1 style="margin-top:6px">${x.icon} ${esc(x.title)}</h1>${HELP() && CES().smalltalk && CES().smalltalk[x.id] ? esHtml(CES().smalltalk[x.id][0] + ' — 💡 ' + CES().smalltalk[x.id][1]) : ''}</div>
    ${tabs([['choose', '✅ Choose the reply'], ['roleplay', '🎭 Role-play'], ['phrases', '📋 Phrases']], sub, '#/m/smalltalk/' + id)}${todayBadge('smalltalk') ? `<div class="row between" style="margin-bottom:10px"><span></span>${todayBadge('smalltalk')}</div>` : ''}${body}
    ${(S['smalltalk_c_' + id] || {}).i >= x.turns.length || (S['smalltalk_r_' + id] || {}).i >= x.turns.length || markOf('smalltalk', id) ? `<div class="panel">${markBar('smalltalk', id, {q: 'How did this conversation go?'})}</div>${nextBtnHtml('smalltalk', stItems(), x.lv, id, '#/m/smalltalk', 'conversation')}` : ''}`};
};
function stQuizQ(it) {
  const x = C.smalltalk.find(z => z.id === it.id); if (!x) return null;
  const ti = Math.floor(Math.random() * x.turns.length), t = x.turns[ti], tricky = ((C.stTricky || {})[x.id] || [])[ti];
  return {q: `<span class="eyebrow">${x.icon} ${esc(x.title)}</span><div class="small muted" style="margin-top:4px">They say:</div><div class="notr">“${esc(t[0])}”</div><div class="small muted" style="margin-top:4px">Which reply fits what they said?</div>`, a: t[1], o: shuffle(tricky ? [t[1], ...tricky] : t.slice(1, 4)), why: tricky ? `Read each reply carefully: the others sound polite but don't match what was said (the time, the person, or the facts). ${esc(x.tip)}` : esc(t[4]), play: t[0]};
}
ACT.stHear = b => say(b.dataset.t, {speaker: 'B'});
ACT.stPick = b => { const Q = S['smalltalk_c_' + b.dataset.id]; if (Q.pick != null) return; Q.pick = b.dataset.o; const t = C.smalltalk.find(z => z.id === b.dataset.id).turns[Q.i]; if (Q.pick === t[1]) Q.score++; addUnits('smalltalk'); noteItem('smalltalk', b.dataset.id); render(); };
ACT.stNextC = b => { const Q = S['smalltalk_c_' + b.dataset.id]; Q.i++; Q.pick = null; render(); const x = C.smalltalk.find(z => z.id === b.dataset.id); if (Q.i < x.turns.length) say(x.turns[Q.i][0], {speaker: 'B'}); };
ACT.stAgain = b => { delete S['smalltalk_c_' + b.dataset.id]; render(); };
ACT.stHide = () => { S.smalltalk_hide = !S.smalltalk_hide; render(); };
ACT.stHint = b => { const P = S['smalltalk_r_' + b.dataset.id]; P.hint = !P.hint; render(); };
ACT.stNextR = b => {
  stopMic(); const id = b.dataset.id, P = S['smalltalk_r_' + id], x = C.smalltalk.find(z => z.id === id);
  addUnits('smalltalk'); noteItem('smalltalk', id); S['smalltalk_r_' + id] = {i: P.i + 1}; render();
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
const dictItems = () => LVS.flatMap(lv => C.listening.dictation[lv].map(s => ({id: 'd:' + s, lv, title: s, go: '#/m/listening/i/' + encodeURIComponent('d:' + s)})));
const clipItems = () => C.listening.clips.map(c => ({id: 'c:' + c.id, lv: c.lv, title: c.title, sub: `${c.lines.length > 1 ? 'Conversation' : 'Announcement'} · ${c.qs.length} questions`, go: '#/m/listening/talks/' + c.id, es: CES().titles && CES().titles[c.id]}));
VIEWS.listening = ([sub = 'dictation', id]) => {
  if (sub === 'voices') return voicesView();
  const lv = modLv('listening'), dItems = dictItems(), cItems = clipItems(), all = dItems.concat(cItems);
  let body = '';
  if (sub === 'dictation' || sub === 'i') {
    const single = sub === 'i', lvItems = dItems.filter(it => it.lv === lv), q = practiceQueue('listening', lvItems), c = queueCounts('listening', lvItems);
    if (single) { if (S.listening_cur !== id) { S.listening_cur = id; S.listening_d = {}; } }
    else { const cur = sessCur('listening', q, lvItems, S.listening_cur); if (!cur) S.listening_cur = null; else if (cur.id !== S.listening_cur) { S.listening_cur = cur.id; S.listening_d = {}; } }
    const key = S.listening_cur, s = key && key.slice(2), D = S.listening_d || {};
    if (!key) body = caughtUpHtml('listening', all, lv);
    else body = `<div class="panel"><p class="muted small">Listen to the sentence, then type exactly what you hear. Play it as many times as you need.</p>
      <div class="row between" style="margin-top:8px"><span class="small muted">${single ? statusBadge('listening', key) : counterLine(c)}</span></div>
      <div class="grid2" style="margin-top:10px"><button class="primary" data-say="${esc(s)}">▶ Play</button><button data-say="${esc(s)}" data-slow="1">🐢 Slowly</button></div>
      <textarea id="dict" style="min-height:100px;margin-top:12px" placeholder="Type what you hear…" autocapitalize="sentences" autocomplete="off" spellcheck="false" ${D.res ? 'disabled' : ''}>${esc(D.typed || '')}</textarea>
      ${D.res ? `<div class="fb ${D.res.score >= 90 ? 'good' : ''}" style="margin-top:12px"><b>${D.res.score >= 90 ? '🌟' : D.res.score >= 60 ? '👍' : '🔁'} ${D.res.score}%</b><p style="margin-top:6px">${showTokens(D.res)}</p><p style="margin-top:8px"><b>Answer:</b> ${esc(s)}</p></div>
        <button style="width:100%;margin-top:10px" data-act="dRetry">Try again</button>`
      : `<button class="primary" style="width:100%;margin-top:10px" data-act="dCheck">Check</button>`}</div>
      ${D.res || single || markOf('listening', key) ? `<div class="panel">${markBar('listening', key, {q: 'How did you do with this sentence?', noClear: !single})}</div>` : ''}
      ${single || D.res || markOf('listening', key) ? '' : `<div class="panel">${navRow('listening', key)}</div>`}`;
    if (single) return {title: 'Listening', back: '#/m/listening/list', html: body};
  } else if (sub === 'talks' && id) {
    const c = C.listening.clips.find(x => x.id === id);
    if (!c) return {title: 'Listening', back: '#/m/listening/talks', html: '<div class="panel">Not found.</div>'};
    const L = S['listening_' + id] || (S['listening_' + id] = {ans: {}, checked: false, show: false, order: c.qs.map(q => shuffle(q.slice(1)))});
    const right = L.checked ? c.qs.filter((q, i) => L.ans[i] === q[1]).length : 0;
    return {title: c.title, back: '#/m/listening/talks', html: `<div class="hero"><span class="badge">${lvName(c.lv)}</span> ${statusBadge('listening', 'c:' + id)}<h1 style="margin-top:6px">${esc(c.title)}</h1><p class="muted">Listen first without reading. Then answer the questions.</p></div>
      <div class="panel"><div class="grid2"><button class="primary" data-act="clipPlay" data-id="${id}">▶ Play</button><button data-act="clipPlay" data-id="${id}" data-slow="1">🐢 Slowly</button></div>
        <button class="ghost" style="width:100%;margin-top:8px" data-act="clipShow" data-id="${id}">${L.show ? '🙈 Hide transcript' : '📄 Show transcript'}</button>
        ${vcButton('#/m/listening/talks/' + id)}
        ${L.show ? `<div style="margin-top:10px">${c.lines.map(([sp, t]) => `<div class="example"><div class="grow"><b>${c.lines.length > 1 ? (sp === 'A' ? 'Speaker 1' : 'Speaker 2') + ':' : ''}</b> ${esc(t)}</div>${sayBtn(t)}</div>`).join('')}</div>` : ''}</div>
      <div class="panel"><h2>Questions</h2>${c.qs.map((q, i) => `<div class="q"><b>${i + 1}. ${esc(q[0])}</b>${L.order[i].map(o => `<button class="opt ${L.checked ? (o === q[1] ? 'right' : o === L.ans[i] ? 'wrong' : '') : L.ans[i] === o ? 'on' : ''}" data-act="clipPick" data-id="${id}" data-i="${i}" data-o="${esc(o)}" ${L.checked ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>`).join('')}
      ${L.checked ? `<div class="fb"><b>Score: ${right} / ${c.qs.length}</b></div><button style="width:100%;margin-top:10px" data-act="clipRetry" data-id="${id}">Try again</button>` : `<button class="primary" style="width:100%;margin-top:14px" data-act="clipCheck" data-id="${id}" ${Object.keys(L.ans).length < c.qs.length ? 'disabled' : ''}>Check answers</button>`}</div>
      ${L.checked || markOf('listening', 'c:' + id) ? `<div class="panel">${markBar('listening', 'c:' + id, {q: 'How did this conversation go?'})}</div>` : ''}
`};
  } else if (sub === 'talks') {
    const lvC = cItems.filter(it => it.lv === lv), n = practiceQueue('listening', lvC)[0];
    body = (n ? `<button class="listbtn primary" data-go="${n.go}"><span style="font-size:1.5rem">▶</span><span class="grow">Next conversation: <span class="notr">${esc(n.title)}</span><small>${queueCounts('listening', lvC).fresh} new at this level</small></span>›</button>` : '') + listHtml('listening', cItems, {lv}) +
      `<p class="note">Reading passages are good listening practice too: open one in Reading, tap ▶ Read aloud, and look away from the text.</p>`;
  } else if (sub === 'quiz') {
    body = quizHtml('listening', all, listenQuizQ, {back: '#/m/listening/dictation'});
  } else if (sub === 'list') {
    body = `<h2 style="margin:4px 0 8px">⌨️ Dictation sentences</h2>${listHtml('listening', dItems, {lv})}<h2 style="margin:18px 0 8px">💬 Conversations</h2>${listHtml('listening', cItems, {lv})}`;
  } else {
    body = `<div class="panel"><h2>More free listening</h2><p class="muted">The voices in this app come from your own device and are free. For real human voices, these free programs are made for English learners:</p>
      <button class="listbtn" data-act="openLink" data-u="https://learningenglish.voanews.com/"><span style="font-size:1.5rem">📻</span><span class="grow">VOA Learning English<small>Slow, clear news and stories at Beginning, Intermediate and Advanced levels. Opens in your browser.</small></span>↗</button>
      <p class="note">Tip: listen once without text, then again with the transcript, then repeat sentences out loud.</p></div>`;
  }
  return {title: 'Listening', back: '#/practice', html: `${levelTabs('listening')}${tabs([['dictation', '⌨️ Dictation'], ['talks', '💬 Talks'], ['quiz', qTab('listening', all)], ['list', '📋 List'], ['more', '📻 More']], sub, '#/m/listening')}<div class="row between" style="margin-bottom:10px"><span class="muted small">${dItems.filter(i => i.lv === lv).length} sentences · ${cItems.filter(i => i.lv === lv).length} conversations</span>${todayBadge('listening')}</div>${TTS.ok ? '' : '<div class="warnbox">This browser has no text-to-speech, so listening exercises can\'t play. Try Chrome, Edge or Safari.</div>'}${body}${sub === 'dictation' || sub === 'talks' || sub === 'quiz' ? vcButton('#/m/listening/' + sub) : ''}`};
};
MARK_AFTER.listening = () => render();
// Listening quiz: hear a sentence and pick it; or answer a question about a conversation (with a Play button)
function listenQuizQ(it) {
  if (it.id.startsWith('d:')) {
    const s = it.id.slice(2); let near = qgNearSentences(s, 3);
    if (near.length < 3) near = near.concat(pick(C.listening.dictation[it.lv].filter(x => x !== s).sort((a, b) => Math.abs(a.length - s.length) - Math.abs(b.length - s.length)).slice(0, 4), 3 - near.length));
    return {q: '<span class="eyebrow">⌨️ Dictation</span><div style="margin-top:4px">Play it, then choose the sentence you heard. Listen closely: the choices differ by only a word or two.</div>', a: s, o: shuffle([s, ...near]), play: s, why: `<i>${esc(s)}</i>`};
  }
  const c = C.listening.clips.find(x => 'c:' + x.id === it.id); if (!c) return null;
  const q = pick(c.qs, 1)[0];
  return {q: `<span class="eyebrow">💬 ${esc(c.title)}</span><div style="margin-top:4px">${esc(q[0])}</div>`, a: q[1], o: shuffle(q.slice(1)), play: c.lines.map(([sp, t]) => ({t, sp})), why: ''};
}
ACT.dCheck = () => { const t = $('dict').value; if (!t.trim()) { toast('Type what you heard first.'); return; } const s = (S.listening_cur || '').slice(2); if (!s) return; S.listening_d = {typed: t, res: compareWords(s, t)}; addUnits('listening'); noteItem('listening', S.listening_cur); render(); };
ACT.dRetry = () => { S.listening_d = {}; render(); };
ACT.clipPlay = b => { const c = C.listening.clips.find(x => x.id === b.dataset.id); say(c.lines.map(([sp, t]) => ({t, sp})), {slow: b.dataset.slow === '1'}); };
ACT.clipShow = b => { const L = S['listening_' + b.dataset.id]; L.show = !L.show; render(); };
ACT.clipPick = b => { S['listening_' + b.dataset.id].ans[+b.dataset.i] = b.dataset.o; render(); };
ACT.clipCheck = b => {
  const id = b.dataset.id, L = S['listening_' + id], c = C.listening.clips.find(x => x.id === id);
  L.checked = true; L.show = true; const sc = pct(c.qs.filter((q, i) => L.ans[i] === q[1]).length, c.qs.length);
  state.scores['l:' + id] = Math.max(state.scores['l:' + id] || 0, sc);
  if (!L.logged) { L.logged = true; addUnits('listening'); noteItem('listening', 'c:' + id); } save(); render();
};
ACT.clipRetry = b => { const c = C.listening.clips.find(x => x.id === b.dataset.id); S['listening_' + b.dataset.id] = {ans: {}, checked: false, show: false, logged: true, order: c.qs.map(q => shuffle(q.slice(1)))}; render(); };
ACT.openLink = b => window.open(b.dataset.u, '_blank', 'noopener');

// Every section's material (all levels), used by Progress and the lists
window.SECTION_ITEMS = {roots: rootItems, vocab: allVocabItems, phrasal: phrasalItems, grammar: grammarItems, reading: readingItems, writing: writingItems, speaking: speakItems, smalltalk: stItems, listening: () => dictItems().concat(clipItems())};
// boot() runs at the end of grammar2.js (the last app script), so every screen is ready first.

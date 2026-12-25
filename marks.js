/* Dad English — marking, scheduling, section quizzes and sorted lists.
   Every piece of practice material (a word, a lesson, a phrase, a sentence…) can be marked:
     🔁 Again              → comes back tomorrow
     📌 Need more practice → comes back in 2 days
     💪 Confident          → goes into the section quiz
     ✅ Completed          → not shown in practice again (still in the list)
   A correct quiz answer marks the material Completed; a wrong one marks it Again.
   Saved in state.marks["section|itemId"] = {m, d: date marked, due: date it comes back}. */
'use strict';
const MARK = {
  again: {icon: '🔁', label: 'Again', hint: 'tomorrow', days: 1},
  more: {icon: '📌', label: 'Need more practice', hint: 'in 2 days', days: 2},
  conf: {icon: '💪', label: 'Confident', hint: 'goes to the quiz'},
  done: {icon: '✅', label: 'Completed', hint: 'won’t show again'}
};
const MARK_ORDER = ['again', 'more', 'conf', 'done'];
const LV_ORDER = {B: 0, I: 1, F: 2, my: 3};
// Phrasal verbs are their own study but keep their marks with vocabulary (same word ids as before)
const mkey = (sec, id) => (sec === 'phrasal' ? 'vocab' : sec) + '|' + id;
const VOC = sec => sec === 'vocab' || sec === 'phrasal';
function markOf(sec, id) { return state.marks[mkey(sec, id)] || null; }
function setMark(sec, id, m) {
  const k = mkey(sec, id);
  if (!m) delete state.marks[k];
  else state.marks[k] = {m, d: today(), due: MARK[m].days ? addDays(today(), MARK[m].days) : ''};
  save();
}
// new · due (Again/Need more, ready now) · wait (Again/Need more, comes back later) · conf · done
function itemStatus(sec, id) {
  const r = markOf(sec, id); if (!r) return 'new';
  if (r.m === 'again' || r.m === 'more') return r.due <= today() ? 'due' : 'wait';
  return r.m;
}
// What to practice next: items due again (oldest first), then new items in course order.
// Items skipped in this session go to the end.
function practiceQueue(sec, items) {
  const due = [], fresh = [], skipped = S['skip_' + sec] || new Set();
  for (const it of items) { const s = itemStatus(sec, it.id); if (s === 'due') due.push(it); else if (s === 'new') fresh.push(it); }
  due.sort((a, b) => markOf(sec, a.id).due < markOf(sec, b.id).due ? -1 : 1);
  const q = due.concat(fresh);
  return q.filter(x => !skipped.has(x.id)).concat(q.filter(x => skipped.has(x.id)));
}
function queueCounts(sec, items) { let due = 0, fresh = 0; for (const it of items) { const s = itemStatus(sec, it.id); if (s === 'due') due++; else if (s === 'new') fresh++; } return {due, fresh}; }
function skipItem(sec, id) { (S['skip_' + sec] || (S['skip_' + sec] = new Set())).add(id); }
const daysUntil = d => { if (!d) return 0; const a = new Date(d + 'T12:00'), b = new Date(today() + 'T12:00'); return Math.round((a - b) / 864e5); };
function statusBadge(sec, id) {
  const r = markOf(sec, id), s = itemStatus(sec, id);
  if (s === 'new') return '<span class="badge mk-new">✨ New</span>';
  const n = daysUntil(r.due), when = s === 'due' ? 'ready now' : n === 1 ? 'back tomorrow' : `back in ${n} days`;
  return `<span class="badge mk-${r.m}">${MARK[r.m].icon} ${MARK[r.m].label}${r.m === 'again' || r.m === 'more' ? ' · ' + when : ''}</span>`;
}

// Studying something again (completed items too) counts toward today, once per item per day.
// Shown on item pages for anything marked on an earlier day. Speaking counts when the phrase is passed, grammar when a part is finished.
function againHtml(sec, id, cur) {
  if (!cur || inSession(sec) || sec === 'grammar' || (sec === 'speaking' && canCheckSpeech())) return '';
  if ((dayLog().it || {})[sec + '|' + id]) return '<p class="small center againok">✓ Counted toward today</p>';
  return cur.d === today() ? '' : `<button class="againbtn" data-act="studyAgain" data-sec="${sec}" data-id="${esc(id)}">📚 I studied this again today</button>`;
}
ACT.studyAgain = b => { countItem(b.dataset.sec, b.dataset.id); render(); };

// ---------- The four mark buttons ----------
// opts.q: question above the buttons · opts.compact: smaller buttons (flashcards)
function markBar(sec, id, opts = {}) {
  const cur = markOf(sec, id);
  return `<div class="markbar ${opts.compact ? 'compact' : ''}" role="group" aria-label="Mark this">
    <p class="eyebrow center">${opts.q || 'How well do you know this?'}</p>
    <div class="marks">${MARK_ORDER.map(m => `<button class="mk mk-${m} ${cur && cur.m === m ? 'on' : ''}" data-act="mark" data-sec="${sec}" data-id="${esc(id)}" data-m="${m}" aria-pressed="${!!(cur && cur.m === m)}"><span class="mk-ic" aria-hidden="true">${MARK[m].icon}</span><b>${MARK[m].label}</b><small>${MARK[m].hint}</small></button>`).join('')}</div>
    ${againHtml(sec, id, cur)}
    ${cur && !opts.noClear ? `<button class="linkbtn" data-act="markClear" data-sec="${sec}" data-id="${esc(id)}">Clear mark (treat as new)</button>` : ''}
    ${opts.noNav ? '' : navRow(sec, id)}</div>`;
}

// ---------- ‹ Previous / Next › ----------
// Marking never jumps away by itself: the learner marks, sees the mark saved, then chooses where to go.
// Marks are saved the moment a button is tapped (setMark → save), so moving on, going back or leaving keeps them.
// Two kinds of screens:
//  • practice sessions (Root words › Learn, Speaking › Repeat, Listening › Dictation, Vocabulary flashcards):
//    Next takes the next item in the practice line, Previous goes back through the items seen in this session.
//  • item pages (anything opened from a list, a grammar lesson, reading passage, writing prompt, conversation):
//    Previous / Next go through that level's list in course order.
const SESSION_SUB = {roots: ['', 'learn'], speaking: ['', 'repeat'], listening: ['', 'dictation'], vocab: ['', 'cards'], phrasal: ['', 'cards']};
function inSession(sec) { const r = route(); return r[0] === 'm' && r[1] === sec && (SESSION_SUB[sec] || []).includes(r[2] || '') && !(VOC(sec) && !S[sec + '_s']); }
const navOf = sec => S['nav_' + sec] || (S['nav_' + sec] = {back: [], fwd: []});
// Used by the session screens to choose the item on screen: a held item (just marked, or reached with Previous) stays put.
function sessCur(sec, q, pool, curId) {
  const h = S['hold_' + sec];
  if (h) { const it = pool.find(x => x.id === h); if (it) return it; S['hold_' + sec] = null; }
  return q.find(x => x.id === curId) || q[0];
}
function pageList(sec, id) {
  const all = window.SECTION_ITEMS && SECTION_ITEMS[sec] ? SECTION_ITEMS[sec]() : [], me = all.find(x => x.id === id);
  if (!me) return {list: [], i: -1};
  const kind = x => sec === 'listening' ? x.id.slice(0, 2) : '';
  const list = all.filter(x => x.lv === me.lv && kind(x) === kind(me));
  return {list, i: list.indexOf(me)};
}
function navRow(sec, id) {
  const marked = !!markOf(sec, id);
  if (inSession(sec)) {
    let hasPrev, hasNext = true;
    if (VOC(sec)) { hasPrev = S[sec + '_s'].i > 0; } else hasPrev = navOf(sec).back.length > 0;
    return `<div class="navrow"><button data-act="navPrev" data-sec="${sec}" data-id="${esc(id)}" ${hasPrev ? '' : 'disabled'}>‹ Previous</button>
      ${marked ? `<button class="primary" data-act="navNext" data-sec="${sec}" data-id="${esc(id)}">Next ›</button>` : `<button data-act="navSkip" data-sec="${sec}" data-id="${esc(id)}">Skip ›</button>`}</div>
      ${marked ? `<p class="small muted center navnote">✓ Saved: ${MARK[markOf(sec, id).m].icon} ${MARK[markOf(sec, id).m].label}. Tap a different mark to change it.</p>` : `<p class="small muted center navnote">Mark it, then tap Next. Skip moves on without marking.</p>`}`;
  }
  const {list, i} = pageList(sec, id);
  if (i < 0) return '';
  const p = list[i - 1], n = list[i + 1];
  return `<div class="navrow"><button ${p ? `data-go="${p.go}"` : 'disabled'}>‹ Previous</button><button class="${marked ? 'primary' : ''}" ${n ? `data-go="${n.go}"` : 'disabled'}>Next ›</button></div>
    <p class="small muted center navnote">${marked ? `✓ Saved: ${MARK[markOf(sec, id).m].icon} ${MARK[markOf(sec, id).m].label} · ` : ''}${i + 1} of ${list.length} at this level</p>`;
}
// Section hooks: reset the screen when the item changes (stop the mic, clear typed answers…)
const NAV_RESET = {
  roots: () => {}, vocab: () => {}, phrasal: () => {},
  speaking: () => { if (typeof stopMic === 'function') stopMic(); S.speaking_r = {}; },
  listening: () => { S.listening_d = {}; }
};
function showHeld(sec, id) { S['hold_' + sec] = id || null; S[sec + '_cur'] = id || null; (NAV_RESET[sec] || (() => {}))(); }
ACT.navNext = b => {
  const {sec, id} = b.dataset;
  if (VOC(sec)) { const V = S[sec + '_s']; if (V) { V.i++; V.flip = V.i < V.q.length && !!markOf(sec, V.q[V.i]); } render(); scrollTo(0, 0); return; }
  const N = navOf(sec); N.back.push(id); showHeld(sec, N.fwd.pop()); render(); scrollTo(0, 0);
};
ACT.navPrev = b => {
  const {sec, id} = b.dataset;
  if (VOC(sec)) { const V = S[sec + '_s']; if (V && V.i > 0) { V.i--; V.flip = true; } render(); scrollTo(0, 0); return; }
  const N = navOf(sec); if (!N.back.length) return; N.fwd.push(id); showHeld(sec, N.back.pop()); render(); scrollTo(0, 0);
};
ACT.navSkip = b => {
  const {sec, id} = b.dataset;
  if (VOC(sec)) { const V = S[sec + '_s']; if (V) { V.i++; V.flip = false; } render(); return; }
  skipItem(sec, id); const N = navOf(sec); N.back.push(id); N.fwd = []; showHeld(sec, null); render(); scrollTo(0, 0);
};
const MARK_AFTER = {}; // section → function(id, mark) called after the learner marks something (to move on)
const markToast = m => ({again: 'Saved: Again. It comes back tomorrow.', more: 'Saved: Need more practice. It comes back in 2 days.', conf: 'Saved: Confident. It will be in the quiz.', done: 'Saved: Completed. It won’t show in practice again.'}[m]);
ACT.mark = b => {
  const {sec, id, m} = b.dataset, first = !markOf(sec, id) || markOf(sec, id).d !== today();
  setMark(sec, id, m); // no pop-up: the "✓ Saved" line under the marks shows it
  if (inSession(sec) && !VOC(sec)) S['hold_' + sec] = id;   // stay on this item until Next is tapped
  // Any mark counts once a day (roots/vocab count in MARK_AFTER). Speaking is different: a phrase counts only when it is
  // passed with the speech checker; on devices without a checker, marking it Confident or Completed counts.
  if (sec === 'speaking') { if (!canCheckSpeech() && (m === 'conf' || m === 'done')) countItem(sec, id); }
  else if (sec !== 'roots' && !VOC(sec) && MODS[sec]) countItem(sec, id);
  if (MARK_AFTER[sec]) MARK_AFTER[sec](id, m, first); else render();
};
ACT.markClear = b => { setMark(b.dataset.sec, b.dataset.id, null); render(); };

// ---------- Section quiz ----------
// Uses only material the learner has reviewed (marked and not completed), Confident first.
// Each section supplies quiz items (all levels) and a function that turns an item into a question:
//   {q: html, o: [options], a: answer, why: html, play: text | [{t, sp}], fill: true, accept: [answers]}
const QUIZ_MAX = 10;
function quizPool(sec, items) {
  const rank = {conf: 0, due: 1, wait: 2};
  return items.filter(it => rank[itemStatus(sec, it.id)] != null)
    .sort((a, b) => rank[itemStatus(sec, a.id)] - rank[itemStatus(sec, b.id)] || (markOf(sec, a.id).d < markOf(sec, b.id).d ? -1 : 1));
}
function quizHtml(sec, items, makeQ, opts = {}) {
  let Q = S['quiz_' + sec];
  if (!Q && opts.pick && typeof quizPicker === 'function') return quizPicker(sec, makeQ, opts);
  if (!Q) {
    const pool = quizPool(sec, items), qs = [];
    for (const it of pool) { if (qs.length >= QUIZ_MAX) break; const q = makeQ(it); if (q) { q.key = it.id; qs.push(q); } }
    if (!qs.length) return `<div class="panel center">${dadPop('🏁')}<h2>Nothing to quiz yet</h2>
      <p class="muted" style="margin-top:6px">The quiz only uses material you have reviewed. While you practice, mark items <b>💪 Confident</b> (or Again / Need more practice). They will show up here.</p>
      ${opts.back ? `<button class="primary" style="width:100%;margin-top:12px" data-go="${opts.back}">Go practice</button>` : ''}</div>`;
    Q = S['quiz_' + sec] = {qs, i: 0, score: 0, pick: null, done: 0, again: 0};
  }
  if (Q.i >= Q.qs.length) {
    const left = quizPool(sec, items).length;
    return `<div class="panel center">${dadPop(Q.score === Q.qs.length ? '🌟' : '🏁')}<h1>${Q.score} / ${Q.qs.length}</h1>
      <p style="margin-top:8px">✅ ${Q.done} moved to Completed</p>${Q.again ? `<p>🔁 ${Q.again} will come back tomorrow</p>` : ''}
      <div class="grid2" style="margin-top:14px">${Q.picked ? `<button class="primary" data-act="qzNew" data-sec="${sec}">Choose a new quiz</button>` : left ? `<button class="primary" data-act="qzNew" data-sec="${sec}">New quiz (${left})</button>` : ''}${opts.back ? `<button data-go="${opts.back}">Back to practice</button>` : ''}</div></div>`;
  }
  const q = Q.qs[Q.i], a = Q.pick, ok = a != null && (q.fill ? q.accept.some(x => normAns(x) === normAns(a)) : a === q.a);
  const play = q.play ? `<div class="grid2" style="margin:8px 0"><button class="primary" data-act="qzPlay" data-sec="${sec}">▶ Play</button><button data-act="qzPlay" data-sec="${sec}" data-slow="1">🐢 Slowly</button></div>` : '';
  return `<div class="row between insession"><span class="muted">Question ${Q.i + 1} of ${Q.qs.length}</span><span class="badge">Score ${Q.score}</span></div>
    <div class="bar" style="margin:8px 0 14px"><span style="width:${pct(Q.i, Q.qs.length)}%"></span></div>
    <div class="panel">${play}<div class="big" style="font-size:1.15rem">${q.q}</div>${qHelp(q.q)}
    ${q.fill ? `<input type="text" id="qzIn" style="margin-top:10px" value="${esc(a || '')}" placeholder="Type your answer" autocapitalize="off" autocomplete="off" spellcheck="false" ${a != null ? 'disabled' : ''}>${a == null ? `<button class="primary" style="width:100%;margin-top:10px" data-act="qzFill" data-sec="${sec}">Check</button>` : ''}`
      : q.o.map(o => `<button class="opt ${a != null ? (o === q.a ? 'right' : o === a ? 'wrong' : '') : ''}" data-act="qzAns" data-sec="${sec}" data-o="${esc(o)}" ${a != null ? 'disabled' : ''}>${esc(o)}</button>`).join('')}
    ${a != null ? `<div class="fb duo ${ok ? 'good' : 'bad'}">${ok ? '<div class="duo-h">✓ Correct!</div>Marked ✅ Completed.' : `<div class="duo-h">✗ Not quite</div>The answer is: <b class="notr">${esc(q.a)}</b><br>🔁 It comes back tomorrow.`}${q.why ? `<div class="notr" style="margin-top:6px">${q.why}</div>` : ''}</div>
      <button class="primary" style="width:100%;margin-top:12px" data-act="qzNext" data-sec="${sec}">${Q.i + 1 < Q.qs.length ? 'Next ›' : 'See score'}</button>` : ''}</div>`;
}
function qzAnswer(sec, given) {
  const Q = S['quiz_' + sec]; if (!Q || Q.pick != null) return;
  const q = Q.qs[Q.i]; Q.pick = given;
  const ok = q.fill ? q.accept.some(x => normAns(x) === normAns(given)) : given === q.a;
  if (ok) { Q.score++; Q.done++; setMark(sec, q.key, 'done'); } else { Q.again++; setMark(sec, q.key, 'again'); }
  if (typeof sfx === 'function') sfx(ok);
  addUnits(sec); render();
}
ACT.qzAns = b => qzAnswer(b.dataset.sec, b.dataset.o);
ACT.qzFill = b => { const v = ($('qzIn') || {}).value || ''; if (!v.trim()) { toast('Type your answer first.'); return; } qzAnswer(b.dataset.sec, v); };
ACT.qzNext = b => { const Q = S['quiz_' + b.dataset.sec]; Q.i++; Q.pick = null; render(); const n = Q.qs[Q.i]; if (n && n.play && n.autoplay) qzPlayQ(n); };
ACT.qzNew = b => { delete S['quiz_' + b.dataset.sec]; render(); };
function qzPlayQ(q, slow) { if (Array.isArray(q.play)) say(q.play, {slow}); else say(q.play, {slow}); }
ACT.qzPlay = b => { const Q = S['quiz_' + b.dataset.sec]; if (Q) qzPlayQ(Q.qs[Q.i], b.dataset.slow === '1'); };
const quizCount = (sec, items) => quizPool(sec, items).length;

// ---------- Full list, sorted by mark, then level ----------
// items: [{id, lv, title, sub, go}] for ALL levels. The list shows the current level, or all levels.
const GCHIP = {due: '🔁 Ready', new: '✨ New', wait: '⏳ Later', conf: '💪 Confident', done: '✅ Completed'};
const GROUPS = [
  ['due', '🔁 Ready to practice again'], ['new', '✨ New'], ['wait', '⏳ Coming back later'],
  ['conf', '💪 Confident · in the quiz'], ['done', '✅ Completed']
];
function listHtml(sec, items, opts = {}) {
  const all = S['lall_' + sec], lv = opts.lv, shown = all || !lv ? items : items.filter(it => it.lv === lv);
  const by = {}; shown.forEach((it, i) => { const s = itemStatus(sec, it.id); (by[s] || (by[s] = [])).push([it, i]); });
  for (const k in by) by[k].sort((a, b) => (LV_ORDER[a[0].lv] ?? 9) - (LV_ORDER[b[0].lv] ?? 9) || (k === 'wait' ? (markOf(sec, a[0].id).due < markOf(sec, b[0].id).due ? -1 : 1) : a[1] - b[1]));
  // Tapping a count shows only that group; tapping it again (or "All") shows everything.
  let only = S['lg_' + sec]; if (only && !by[only]) only = S['lg_' + sec] = null;
  const counts = (only ? `<button class="gchip" data-act="lGroup" data-sec="${sec}" data-g="">All</button>` : '') + GROUPS.map(([k]) => by[k] ? `<button class="gchip mk-${k === 'due' || k === 'wait' ? 'more' : k} ${only === k ? 'on' : ''}" data-act="lGroup" data-sec="${sec}" data-g="${k}" aria-pressed="${only === k}"><span>${GCHIP[k]}</span> <b>${by[k].length}</b></button>` : '').join('');
  return `${lv ? `<div class="chips" role="group" aria-label="Show"><button class="${all ? '' : 'on'}" data-act="lAll" data-sec="${sec}" data-v="0">${esc(lvName(lv))} only</button><button class="${all ? 'on' : ''}" data-act="lAll" data-sec="${sec}" data-v="1">All levels</button></div>` : ''}
    <div class="gchips" role="group" aria-label="Show a group">${counts}</div>
    ${GROUPS.map(([k, label]) => by[k] && (!only || only === k) ? `<details class="lgroup" ${k === 'done' && by[k].length > 8 && !only ? '' : 'open'}><summary><b>${label}</b> <span class="muted small">(${by[k].length})</span></summary>
      ${by[k].map(([it]) => `<button class="listbtn" data-go="${it.go}"><span class="grow"><span class="notr">${esc(it.title)}</span>${it.sub ? `<small class="notr">${esc(it.sub)}</small>` : ''}${it.es ? esHtml(it.es, 'inline') : ''}</span><span class="lbadges">${all || !lv ? `<span class="badge">${it.lv === 'my' ? 'My word' : lvName(it.lv)}</span>` : ''}${statusBadge(sec, it.id)}</span></button>`).join('')}</details>` : '').join('')}
    ${shown.length ? '' : '<p class="muted">Nothing here yet.</p>'}`;
}
ACT.lGroup = b => { const k = b.dataset.g || null; S['lg_' + b.dataset.sec] = S['lg_' + b.dataset.sec] === k ? null : k; render(); };
ACT.lAll = b => { S['lall_' + b.dataset.sec] = b.dataset.v === '1'; render(); };

// "Continue" card for sections where each item is its own page (grammar, reading, writing, small talk, conversations)
const NEXT_LABEL = {lesson: 'Next lesson', passage: 'Next passage', prompt: 'Next prompt', conversation: 'Next conversation'};
function continueHtml(sec, items, lv, noun, base) {
  const q = practiceQueue(sec, items.filter(it => it.lv === lv)), c = queueCounts(sec, items.filter(it => it.lv === lv)), n = q[0];
  return n ? `<button class="listbtn primary" data-go="${base}/${encodeURIComponent(n.id)}"><span style="font-size:1.5rem">▶</span><span class="grow">${NEXT_LABEL[noun] || 'Next'}: <span class="notr">${esc(n.title)}</span><small>${c.due ? c.due + ' ready again · ' : ''}${c.fresh} new at this level</small></span>›</button>`
    : `<div class="panel soft center"><b>🎉 Nothing new or due at this level right now.</b><p class="small muted" style="margin-top:4px">Take the quiz, try another level, or come back tomorrow.</p></div>`;
}
function nextAfter(sec, items, lv, curId) { return practiceQueue(sec, items.filter(it => it.lv === lv && it.id !== curId))[0]; }

// Counts for the Progress page (SECTION_ITEMS is defined in modules.js)
function markSummary(sec) {
  const items = (window.SECTION_ITEMS && SECTION_ITEMS[sec] ? SECTION_ITEMS[sec]() : []), c = {total: items.length, done: 0, conf: 0, prac: 0, fresh: 0};
  for (const it of items) { const st = itemStatus(sec, it.id); if (st === 'done') c.done++; else if (st === 'conf') c.conf++; else if (st === 'new') c.fresh++; else c.prac++; }
  return c;
}

// ---------- One-time move of older progress into marks ----------
(function migrateMarks() {
  if (state.marksV) return;
  const M = state.marks;
  const put = (k, m, due) => { if (!M[k]) M[k] = {m, d: today(), due: m === 'again' || m === 'more' ? (due || today()) : ''}; };
  for (const [id, s] of Object.entries(state.srs || {})) put('vocab|' + id, s.b >= 4 ? 'conf' : s.b >= 3 ? 'more' : 'again', s.d);
  for (const p of Object.keys(state.rootsKnown || {})) put('roots|' + p, 'conf');
  for (const [k, v] of Object.entries(state.scores || {})) {
    const m = /^(g|r|st|l):(.+)$/.exec(k); if (!m) continue;
    const sec = {g: 'grammar', r: 'reading', st: 'smalltalk', l: 'listening'}[m[1]], id = m[1] === 'l' ? 'c:' + m[2] : m[2];
    put(sec + '|' + id, v >= 80 ? 'conf' : 'more');
  }
  for (const j of state.journal || []) if (j.pid && j.pid !== 'free') put('writing|' + j.pid, 'conf');
  state.marksV = 1; save();
})();

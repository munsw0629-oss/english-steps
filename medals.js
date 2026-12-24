/* Dad English — medals for milestones (streaks, complete days, words, exams…).
   Each medal can be earned only once: state.medals = {id: 'YYYY-MM-DD'}.
   checkMedals() runs shortly after each screen is drawn and celebrates anything new. */
'use strict';
function medalStats() {
  const days = Object.keys(state.log).sort(), logs = days.map(k => state.log[k]);
  const sum = m => logs.reduce((a, L) => a + ((L.u || {})[m] || 0), 0);
  const marks = Object.entries(state.marks), good = r => r.m === 'conf' || r.m === 'done';
  const cnt = f => marks.filter(([k, r]) => f(k, r)).length;
  const ex = state.exams || [];
  let jump = 0; ex.forEach((x, i) => { const p = ex.slice(0, i).filter(e => e.lv === x.lv && e.n === x.n).pop(); if (p) jump = Math.max(jump, x.pct - p.pct); });
  // Weekend warrior: both Saturday and Sunday of one weekend complete
  const weekend = days.some(k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d).getDay() === 6 && dayComplete(k) && dayComplete(addDays(k, 1)); });
  // Welcome back: practice after 7 or more days away
  const act = days.filter(activeDay); let back = false; for (let i = 1; i < act.length; i++) { const a = new Date(act[i - 1]), b = new Date(act[i]); if ((b - a) / 864e5 >= 8) back = true; }
  const areasEver = new Set(); logs.forEach(L => Object.keys(L.u || {}).forEach(m => (L.u[m] > 0) && areasEver.add(m)));
  return {
    streak: streak(), complete: days.filter(dayComplete).length, mins: Math.round(logs.reduce((a, L) => a + (L.sec || 0), 0) / 60),
    words: cnt((k, r) => k.startsWith('vocab|') && !k.startsWith('vocab|phrasal/') && good(r)), phrasal: cnt((k, r) => k.startsWith('vocab|phrasal/') && good(r)),
    roots: cnt((k, r) => k.startsWith('roots|') && good(r)), grammar: cnt((k, r) => k.startsWith('grammar|') && r.m === 'done'), reading: cnt(k => k.startsWith('reading|')),
    speaking: sum('speaking'), listening: sum('listening'), smalltalk: sum('smalltalk'), journal: (state.journal || []).length, my: (state.myWords || []).length,
    exams: ex.length, passed: ex.some(x => x.pct >= EXAM_PASS), perfect: ex.some(x => x.pct === 100), jump,
    final: lv => ex.some(x => x.lv === lv && +x.n === 6 && x.pct >= EXAM_PASS), five: ['B', 'I', 'F'].some(lv => [1, 2, 3, 4, 5].every(n => ex.some(x => x.lv === lv && +x.n === n && x.pct >= EXAM_PASS))),
    early: logs.some(L => L.h0 != null && L.h0 < 7), owl: logs.some(L => L.h1 != null && L.h1 >= 22), weekend, back,
    explorer: logs.some(L => Object.values(L.u || {}).filter(v => v > 0).length >= 5), daily: Object.keys(state.daily || {}).length, allround: MODLIST.every(m => m === 'daily' || areasEver.has(m)), placed: !!state.placedOnce
  };
}
// [id, icon, name, what to do, tier (1 bronze · 2 silver · 3 gold · 4 special), test]
const MEDALS = [
  ['s3', '🔥', 'Warming Up', 'Practice 3 days in a row.', 1, s => s.streak >= 3],
  ['s7', '📅', 'One Week Strong', 'Practice 7 days in a row.', 1, s => s.streak >= 7],
  ['s14', '⚡', 'Two-Week Spark', 'Practice 14 days in a row.', 2, s => s.streak >= 14],
  ['s30', '🌙', 'Month of Practice', 'Practice 30 days in a row.', 2, s => s.streak >= 30],
  ['s50', '🥇', 'Fifty-Day Flame', 'Practice 50 days in a row.', 3, s => s.streak >= 50],
  ['s100', '💯', 'Century Club', 'Practice 100 days in a row.', 3, s => s.streak >= 100],
  ['s200', '🚀', 'Unstoppable', 'Practice 200 days in a row.', 3, s => s.streak >= 200],
  ['s365', '👑', 'A Year of English', 'Practice 365 days in a row.', 4, s => s.streak >= 365],
  ['c1', '🏁', 'First Finish', 'Complete your first full day.', 1, s => s.complete >= 1],
  ['c10', '🎯', 'Ten Good Days', 'Complete 10 days.', 1, s => s.complete >= 10],
  ['c25', '🌟', 'Twenty-Five Wins', 'Complete 25 days.', 2, s => s.complete >= 25],
  ['c50', '🏅', 'Half a Hundred', 'Complete 50 days.', 2, s => s.complete >= 50],
  ['c100', '🏆', 'Hundred-Day Hero', 'Complete 100 days.', 3, s => s.complete >= 100],
  ['t60', '⏱️', 'First Hour', 'Practice for 1 hour in total.', 1, s => s.mins >= 60],
  ['t600', '⌛', 'Ten Hours', 'Practice for 10 hours in total.', 2, s => s.mins >= 600],
  ['t3000', '🧠', 'Fifty Hours', 'Practice for 50 hours in total.', 3, s => s.mins >= 3000],
  ['w50', '🌱', 'Word Sprout', 'Mark 50 words Confident or Completed.', 1, s => s.words >= 50],
  ['w200', '🌿', 'Word Garden', 'Mark 200 words Confident or Completed.', 2, s => s.words >= 200],
  ['w500', '🌳', 'Word Forest', 'Mark 500 words Confident or Completed.', 3, s => s.words >= 500],
  ['w1000', '📚', 'Walking Dictionary', 'Mark 1,000 words Confident or Completed.', 4, s => s.words >= 1000],
  ['pv25', '🧗', 'Verb Climber', 'Mark 25 phrasal verbs Confident or Completed.', 1, s => s.phrasal >= 25],
  ['pv100', '🏔️', 'Phrasal Peak', 'Mark 100 phrasal verbs Confident or Completed.', 3, s => s.phrasal >= 100],
  ['r25', '🔍', 'Word Detective', 'Mark 25 word parts Confident or Completed.', 1, s => s.roots >= 25],
  ['g5', '🧩', 'Grammar Builder', 'Complete 5 grammar lessons.', 1, s => s.grammar >= 5],
  ['g24', '🏛️', 'Grammar Master', 'Complete all 24 grammar lessons.', 3, s => s.grammar >= 24],
  ['rd10', '📖', 'Bookworm', 'Read and mark 10 passages.', 2, s => s.reading >= 10],
  ['dr7', '📰', 'Daily Reader', 'Finish 7 daily readings.', 1, s => s.daily >= 7],
  ['dr30', '☕', 'Morning Paper', 'Finish 30 daily readings.', 2, s => s.daily >= 30],
  ['dr100', '🗞️', 'Front Page', 'Finish 100 daily readings.', 3, s => s.daily >= 100],
  ['sp25', '🗣️', 'Clear Voice', 'Pass 25 speaking phrases.', 1, s => s.speaking >= 25],
  ['sp100', '🎙️', 'Golden Voice', 'Pass 100 speaking phrases.', 3, s => s.speaking >= 100],
  ['li50', '🎧', 'Sharp Ears', 'Do 50 listening exercises.', 2, s => s.listening >= 50],
  ['st50', '💬', 'Good Company', 'Practice 50 small talk replies.', 2, s => s.smalltalk >= 50],
  ['j1', '📝', 'First Words', 'Save your first piece in the journal.', 1, s => s.journal >= 1],
  ['j10', '✍️', 'Journal Keeper', 'Save 10 pieces in the journal.', 2, s => s.journal >= 10],
  ['my10', '🧺', 'Word Collector', 'Add 10 words to My words.', 1, s => s.my >= 10],
  ['e1', '🎓', 'Test Taker', 'Take your first exam.', 1, s => s.exams >= 1],
  ['ep', '✅', 'Passed!', 'Score 70% or more on an exam.', 2, s => s.passed],
  ['e100', '⭐', 'Perfect Score', 'Score 100% on an exam.', 4, s => s.perfect],
  ['ejump', '📈', 'Big Jump', 'Beat your last score on an exam by 20 points.', 2, s => s.jump >= 20],
  ['e5', '🎖️', 'Five for Five', 'Pass Exams 1–5 at one level.', 3, s => s.five],
  ['fB', '🥉', 'Beginner Champion', 'Pass the Beginner Final exam.', 2, s => s.final('B')],
  ['fI', '🥈', 'Intermediate Champion', 'Pass the Intermediate Final exam.', 3, s => s.final('I')],
  ['fF', '🥇', 'Fluent Champion', 'Pass the Fluent Final exam.', 4, s => s.final('F')],
  ['early', '🌅', 'Early Bird', 'Practice before 7 a.m.', 1, s => s.early],
  ['owl', '🦉', 'Night Owl', 'Practice after 10 p.m.', 1, s => s.owl],
  ['wknd', '🎉', 'Weekend Warrior', 'Complete both Saturday and Sunday of one weekend.', 2, s => s.weekend],
  ['back', '🤗', 'Welcome Back', 'Come back and practice after a week away.', 1, s => s.back],
  ['explore', '🧭', 'Explorer', 'Practice 5 different areas in one day.', 2, s => s.explorer],
  ['all', '🌈', 'All-Rounder', 'Practice every area at least once.', 2, s => s.allround],
  ['place', '🎯', 'Know Yourself', 'Take the level check.', 1, s => s.placed]
];
const MEDAL_TIER = {1: 'bronze', 2: 'silver', 3: 'gold', 4: 'special'};
let medalTimer = null, medalQueue = [];
function checkMedals() {
  if (!state.profile.setup) return;
  const got = state.medals || (state.medals = {}), s = medalStats(), fresh = [];
  for (const m of MEDALS) if (!got[m[0]] && m[5](s)) { got[m[0]] = today(); fresh.push(m); }
  if (!fresh.length) return;
  save();
  // When the feature first arrives, medals already earned are added quietly with one note
  if (!state.medalsSeen && fresh.length > 1) { state.medalsSeen = 1; save(); setTimeout(() => toast(`🏅 ${fresh.length} medals for what you already did! See Progress › Medals.`, 6000), 5000); return; }
  state.medalsSeen = 1; medalQueue.push(...fresh); if (!$('medalpop')) showMedal();
}
function showMedal() {
  const m = medalQueue.shift(); if (!m) return;
  const d = document.createElement('div'); d.id = 'medalpop'; d.className = 'medalpop'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', T('New medal'));
  d.innerHTML = `<div class="medalcard"><div class="eyebrow">${esc(T('🏅 New medal!'))}</div><div class="medal big ${MEDAL_TIER[m[4]]}"><span>${m[1]}</span></div>
    <h2>${esc(T(m[2]))}</h2><p class="muted">${esc(T(m[3]))}</p><button class="primary" data-act="medalOk" style="width:100%;margin-top:14px">${esc(T('Hooray!'))}</button></div>`;
  document.body.appendChild(d); if (typeof sfx === 'function') try { sfx(true); } catch (e) {}
}
ACT.medalOk = () => { const d = $('medalpop'); if (d) d.remove(); if (medalQueue.length) setTimeout(showMedal, 250); };
const medalsSoon = () => { clearTimeout(medalTimer); medalTimer = setTimeout(() => { try { checkMedals(); } catch (e) { console.warn(e); } }, 600); };
function medalsPanel() {
  const got = state.medals || {}, n = MEDALS.filter(m => got[m[0]]).length;
  return `<div class="panel" id="medals"><h2>🏅 Medals <span class="small muted">${n} / ${MEDALS.length}</span></h2>
    <p class="small muted">Each medal can be earned once. Tap one to see how to get it.</p>
    <div class="medalgrid">${MEDALS.map(m => { const d = got[m[0]]; return `<button class="medalcell ${d ? '' : 'locked'}" data-act="medalInfo" data-k="${m[0]}" aria-label="${esc(m[2])}${d ? '' : ' (locked)'}"><div class="medal ${MEDAL_TIER[m[4]]}"><span>${d ? m[1] : '🔒'}</span></div><small>${esc(m[2])}</small></button>`; }).join('')}</div>
    ${S.medal ? (() => { const m = MEDALS.find(x => x[0] === S.medal), d = got[m[0]]; return `<div class="medalinfo"><b>${m[1]} ${esc(m[2])}</b><p class="small" style="margin-top:4px">${esc(m[3])}</p><p class="small muted">${d ? '✅ Earned on ' + new Date(d + 'T12:00').toLocaleDateString(HLOC(), {month: 'long', day: 'numeric', year: 'numeric'}) : 'Not earned yet'}</p></div>`; })() : ''}</div>`;
}
ACT.medalInfo = b => { S.medal = S.medal === b.dataset.k ? null : b.dataset.k; render(); };

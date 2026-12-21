/* Dad English — Word Library.
   8,800+ words in 10 levels (lib/L1.json … L10.json), graded by how often each word appears in real
   English (word-frequency data from the "wordfreq" project), with meanings and examples from WordNet.
   Meanings are written so they never repeat the word itself (no "unilaterally: in a unilateral manner").
   Plus hand-written Expert topics (content/expert.js): Law, Medical, Business & Finance, Computers & Tech.
   The level adapts: know 8+ of 10 words and you move up; know 2 or fewer and you move down.
   "New to me" words are added to My words, so they come back in flashcards and quizzes. */
'use strict';
const WL = {data: {}, loading: {}};
const WL_MAX = 10, WL_SESSION = 10;
const WL_BAND = n => n <= 2 ? 'Everyday words' : n <= 4 ? 'Common words' : n <= 6 ? 'Advanced words' : n <= 8 ? 'Expert-level words' : 'Rare words';
function wlState() {
  const w = state.wl || (state.wl = {lv: ({B: 1, I: 3, F: 5})[state.profile.level] || 1, seen: {}, tested: false});
  if (!w.seen) w.seen = {};
  return w;
}
// Load one level file (returns the words, or null while it is still loading).
function wlLoad(n) {
  if (WL.data[n]) return WL.data[n];
  if (!WL.loading[n]) WL.loading[n] = fetch('lib/L' + n + '.json').then(r => { if (!r.ok) throw new Error('http'); return r.json(); })
    .then(a => (WL.data[n] = a)).catch(() => { delete WL.loading[n]; return null; });
  return null;
}
const wlGet = n => WL.data[n] ? Promise.resolve(WL.data[n]) : (wlLoad(n), WL.loading[n] || Promise.resolve(null));
const wlClamp = n => Math.max(1, Math.min(WL_MAX, Math.round(n)));
// Sources: "L6" = level 6, "x:law:1" = Law core, "x:law:2" = Law advanced
function wlWords(src) {
  if (src[0] === 'L') return wlLoad(+src.slice(1));
  const [, t, part] = src.split(':'), T = (C.expert || {})[t];
  return T ? (part === '2' ? T.words.slice(25) : T.words.slice(0, 25)) : [];
}
function wlName(src) {
  if (src[0] === 'L') return 'Level ' + src.slice(1);
  const [, t, p] = src.split(':'), T = C.expert[t];
  return `${T.icon} ${T.name} · ${p === '2' ? 'Advanced' : 'Core'}`;
}
const wlSeen = src => wlState().seen[src] || [];
const wlTotal = src => src[0] === 'L' ? (WL.data[+src.slice(1)] || []).length || 887 : 25;
const myHas = w => state.myWords.some(x => x.w.toLowerCase() === w.toLowerCase());
// Called after the level check: a starting word level that matches the result.
function wlFromPlacement(th) { const w = wlState(); if (!w.tested) w.lv = wlClamp(1 + th * 1.7); }

function wlHtml() {
  const W = wlState();
  if (S.wlt) return wlTestHtml();
  if (S.wls) return wlCardHtml();
  if (S.wlLoading) return `<div class="panel center"><div style="font-size:2rem">⏳</div><p>Loading words…</p></div>`;
  const lv = W.lv, src = 'L' + lv, seen = wlSeen(src).length;
  const chip = n => `<button class="${n === lv ? 'on' : ''}" data-act="wlLevel" data-n="${n}" aria-label="Level ${n}">${n}</button>`;
  const ex = C.expert || {};
  return `<div class="panel">
      <div class="row between"><div><div class="eyebrow">Your word level</div><h1 style="margin-top:2px">Level ${lv} <span class="small muted">of 10</span></h1><div class="muted">${WL_BAND(lv)}</div></div>${dadImg('dad-sm')}</div>
      <div class="bar" style="margin:10px 0 4px"><span style="width:${pct(seen, wlTotal(src))}%"></span></div><div class="small muted">${seen} of ${wlTotal(src)} words seen at this level</div>
      <button class="primary" style="width:100%;margin-top:14px;font-size:1.1rem" data-act="wlStart" data-src="${src}">▶ Learn ${WL_SESSION} words</button>
      <button style="width:100%;margin-top:8px" data-act="wlTestStart">🎯 Find my word level <span class="small muted">· 15 questions</span></button>
    </div>
    <div class="panel"><h2>How it works</h2>
      <div class="howto"><div><span>👀</span>See a word.</div><div><span>👆</span>Tap the card to see the meaning.</div><div><span>⬆️</span>Knew it? Swipe the card <b>up</b>.</div><div><span>⬇️</span>New to you? Swipe it <b>down</b>. It goes to <b>My words</b> for practice.</div><div><span>🚀</span>Know 8 of 10? You move up a level.</div></div></div>
    <div class="panel"><h2>Choose a level</h2><p class="small muted">Level 1 has the most common words. Level 10 has rare words. Words are graded by how often they appear in real English.</p>
      <div class="chips lvchips" role="group" aria-label="Word level">${Array.from({length: WL_MAX}, (_, i) => chip(i + 1)).join('')}</div></div>
    <div class="panel"><h2>🎓 Expert words</h2><p class="small muted">Words for special fields. Core first, then Advanced.</p>
      ${Object.entries(ex).map(([k, T]) => `<div class="xrow"><div class="row"><span style="font-size:1.8rem" aria-hidden="true">${T.icon}</span><div class="grow"><b>${esc(T.name)}</b><div class="small muted">Core ${wlSeen('x:' + k + ':1').length}/25 · Advanced ${wlSeen('x:' + k + ':2').length}/25</div></div></div>
        <div class="grid2"><button class="primary" data-act="wlStart" data-src="x:${k}:1">Core words</button><button data-act="wlStart" data-src="x:${k}:2">Advanced words</button></div></div>`).join('')}</div>
    <p class="note center">Word data: WordNet (Princeton University) and wordfreq (frequency of words in real English).</p>`;
}
ACT.wlLevel = b => { wlState().lv = +b.dataset.n; save(); render(); };
ACT.wlStart = async b => {
  const src = b.dataset.src;
  delete S.wlt; delete S.wls;   // leave the word-level result or a finished session
  S.wlLoading = true; render();
  let all = wlWords(src); if (!all) all = src[0] === 'L' ? await wlGet(+src.slice(1)) : [];
  S.wlLoading = false;
  if (!all) { toast('Could not load the words. Connect to the internet once, then try again.'); render(); return; }
  const seen = new Set(wlSeen(src)); let fresh = all.filter(x => !seen.has(x[0]) && !myHas(x[0]));
  if (!fresh.length) { wlState().seen[src] = []; fresh = all.filter(x => !myHas(x[0])); toast('You have seen every word here. Starting again.'); }
  const items = src[0] === 'L' ? shuffle(fresh).slice(0, WL_SESSION) : fresh.slice(0, WL_SESSION);
  S.wls = {src, items, i: 0, flip: false, res: []}; render(); scrollTo(0, 0);
};
function wlCardHtml() {
  const V = S.wls;
  if (V.i >= V.items.length) {
    const k = V.res.filter(r => r.k).length, n = V.res.length, nw = n - k;
    return `<div class="panel center">${dadPop(V.moved > 0 ? '🚀' : '🎉')}<h1>You knew ${k} of ${n}</h1>
      ${V.msg ? `<p style="margin-top:8px"><b>${V.msg}</b></p>` : ''}
      ${nw ? `<p class="muted" style="margin-top:6px">${nw} new word${nw > 1 ? 's' : ''} added to <b>My words</b>. Practice them in Flashcards › Learn my own words.</p>` : ''}
      <div class="grid2" style="margin-top:14px"><button class="primary" data-act="wlStart" data-src="${V.src[0] === 'L' ? 'L' + wlState().lv : V.src}">▶ 10 more words</button><button data-act="wlEnd">Done</button></div>
      ${V.res.length ? `<div class="stack" style="margin-top:14px;text-align:left">${V.res.map(r => `<div class="example"><div class="grow">${r.k ? '✅' : '🆕'} <b>${esc(r.w[0])}</b> — ${esc(r.w[2])}</div>${sayBtn(r.w[0])}</div>`).join('')}</div>` : ''}</div>`;
  }
  const w = V.items[V.i], f = V.flip;
  return `<div class="row between insession"><span class="muted">Word ${V.i + 1} of ${V.items.length} · ${esc(wlName(V.src))}</span><button class="small ghost" data-act="wlEnd">End</button></div>
    <div class="bar" style="margin:8px 0 14px"><span style="width:${pct(V.i, V.items.length)}%"></span></div>
    <div class="wlcard ${f ? 'flipped' : ''}" id="wlcard" role="button" tabindex="0" aria-label="${f ? `${esc(w[0])}: ${esc(w[2])}. Swipe up if you knew it, down if it is new to you.` : `${esc(w[0])}. Tap to see the meaning.`}">
      <div class="wlswipe up" aria-hidden="true">✅ I knew it</div><div class="wlswipe down" aria-hidden="true">🆕 New to me</div>
      <div class="wlinner">
        <div class="wlface front"><span class="badge">${esc(wlName(V.src))}</span>
          <div class="word">${esc(w[0])}</div><div class="row" style="justify-content:center">${sayBtn(w[0])}<span class="muted">${esc(w[1])}</span></div>
          <div class="wlhint">👆 Tap the card to see the meaning</div></div>
        <div class="wlface back"><div class="row" style="justify-content:center"><b style="font-size:1.5rem">${esc(w[0])}</b>${sayBtn(w[0])}</div><span class="muted small">${esc(w[1])}</span>
          <p class="big" style="font-size:1.2rem;margin-top:10px">${esc(w[2])}</p>${trHtml(w[0], w[1])}${w[3] ? `<div class="example" style="width:100%;text-align:left"><div class="grow"><i>${esc(w[3])}</i></div>${sayBtn(w[3])}</div>` : ''}</div>
      </div></div>
    <div id="wlctl">${f ? WL_CTL : ''}</div>`;
}
const WL_CTL = `<div class="swipehelp"><div><span>⬆️</span><b>Swipe up</b><small>I knew it</small></div><div><span>⬇️</span><b>Swipe down</b><small>New to me</small></div></div>`;
// Flip in place (no full redraw) so the card visibly turns over.
ACT.wlFlip = () => {
  const V = S.wls; if (!V) return;
  V.flip = !V.flip;
  const c = $('wlcard'), ctl = $('wlctl'), w = V.items[V.i];
  if (!c || !ctl) { render(); return; }
  c.classList.toggle('flipped', V.flip); ctl.innerHTML = V.flip ? WL_CTL : '';
  c.setAttribute('aria-label', V.flip ? `${w[0]}: ${w[2]}. Swipe up if you knew it, down if it is new to you.` : `${w[0]}. Tap to see the meaning.`);
};
ACT.wlAns = b => wlAnswer(b.dataset.k === '1');
function wlAnswer(k) {
  const V = S.wls; if (!V || V.i >= V.items.length) return;
  const w = V.items[V.i], W = wlState();
  (W.seen[V.src] || (W.seen[V.src] = [])).push(w[0]);
  if (!k && !myHas(w[0])) state.myWords.push({id: uid(), w: w[0], pos: w[1], def: w[2], ex: w[3] || '', from: wlName(V.src)});
  V.res.push({w, k}); V.i++; V.flip = false; addUnits('vocab');
  if (V.i >= V.items.length && V.src === 'L' + W.lv) {
    const known = V.res.filter(r => r.k).length;
    if (known >= 8 && W.lv < WL_MAX) { W.lv++; V.moved = 1; V.msg = `⬆️ Too easy! You moved up to Level ${W.lv}.`; }
    else if (known <= 2 && W.lv > 1) { W.lv--; V.moved = -1; V.msg = `⬇️ Many new words. Next time we'll use Level ${W.lv}.`; }
  }
  save(); render(); scrollTo(0, 0);
}
// Card gestures: tap = flip; after flipping, swipe up = "I knew it", swipe down = "New to me".
// Arrow keys do the same on a keyboard (Enter/Space flips).
const LONGPRESS = 450;
// Text selected inside a flashcard (by a long press)
const cardSel = () => { try { const s = getSelection(); return !!(s && s.toString().trim() && s.anchorNode && s.anchorNode.parentElement && s.anchorNode.parentElement.closest('#wlcard, #vcard')); } catch (e) { return false; } };
// Vocabulary flashcards flip on click: remember how long the press was, so a long press doesn't flip.
let vPressAt = 0, vLong = false;
document.addEventListener('pointerdown', e => { if (e.target.closest && e.target.closest('#vcard')) { vPressAt = Date.now(); vLong = false; } }, true);
document.addEventListener('pointerup', e => { if (vPressAt && e.target.closest && e.target.closest('#vcard')) vLong = Date.now() - vPressAt > LONGPRESS; vPressAt = 0; }, true);
(function wlGestures() {
  const SWIPE = 70;
  let st = null;
  const card = t => t && t.closest && t.closest('#wlcard');
  document.addEventListener('pointerdown', e => {
    const c = card(e.target); if (!c || e.target.closest('button')) return;
    st = {y: e.clientY, x: e.clientX, c, dy: 0, id: e.pointerId, t: Date.now(), cap: false};
  });
  document.addEventListener('pointermove', e => {
    if (!st || e.pointerId !== st.id) return;
    st.dy = e.clientY - st.y;
    if (!st.cap && (Math.abs(st.dy) > 8 || Math.abs(e.clientX - st.x) > 8)) { st.cap = true; try { st.c.setPointerCapture(e.pointerId); } catch (_) {} }
    if (!S.wls || !S.wls.flip || cardSel()) return;
    st.c.style.transition = 'none'; st.c.style.transform = `translateY(${st.dy}px) rotate(${st.dy / 40}deg)`;
    st.c.classList.toggle('to-up', st.dy < -SWIPE / 2); st.c.classList.toggle('to-down', st.dy > SWIPE / 2);
  });
  const end = e => {
    if (!st || e.pointerId !== st.id) return;
    const {c, dy, x, y, t} = st; st = null;
    const held = Date.now() - t > LONGPRESS || cardSel();   // a long press selects a word (for Look up / Listen); it doesn't flip
    const moved = Math.abs(dy) > 12 || Math.abs(e.clientX - x) > 12;
    if (!S.wls) return;
    if (S.wls.flip && Math.abs(dy) >= SWIPE && !held) {
      const up = dy < 0;
      c.style.transition = 'transform .22s ease-in, opacity .22s'; c.style.transform = `translateY(${up ? -600 : 600}px)`; c.style.opacity = '0';
      setTimeout(() => wlAnswer(up), 200); return;
    }
    c.style.transition = ''; c.style.transform = ''; c.classList.remove('to-up', 'to-down');
    if (!moved && !held && e.type === 'pointerup') ACT.wlFlip();
  };
  document.addEventListener('pointerup', end);
  document.addEventListener('pointercancel', end);
  document.addEventListener('keydown', e => {
    const a = document.activeElement;
    if (a && a.id === 'vcard' && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); ACT.vFlip(); return; }   // vocabulary flashcards
    if (!card(a) || !S.wls) return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ACT.wlFlip(); setTimeout(() => { const c = $('wlcard'); if (c) c.focus(); }, 0); }
    else if (S.wls.flip && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { e.preventDefault(); wlAnswer(e.key === 'ArrowUp'); }
  });
})();
ACT.wlEnd = () => { delete S.wls; render(); };

// ---------- Find my word level (adaptive) ----------
// Start near the learner's course level. Right → harder level, wrong → easier level
// (big steps for the first 3 questions, then 1 level). Result = average of the last 8 questions, counting a right answer as that level and a wrong one as the level below.
const WLT_N = 15;
ACT.wlTestStart = async () => {
  S.wlLoading = true; render();
  const got = await Promise.all(Array.from({length: WL_MAX}, (_, i) => wlGet(i + 1)));
  S.wlLoading = false;
  if (got.some(x => !x)) { toast('Could not load the words. Connect to the internet once, then try again.'); render(); return; }
  S.wlt = {lv: ({B: 2, I: 4, F: 6})[state.profile.level] || 3, i: 0, hist: [], used: new Set(), pick: null};
  wltNext(); render(); scrollTo(0, 0);
};
function wltNext() {
  const T = S.wlt, all = WL.data[T.lv], same = x => x[0] !== w[0] && x[2] !== w[2];
  let w; do { w = all[Math.floor(Math.random() * all.length)]; } while (T.used.has(w[0]) || defLeaks(w[0], w[2]));
  T.used.add(w[0]);
  const pool = all.filter(x => x[1] === w[1] && same(x));
  const wrong = shuffle(pool).slice(0, 12).sort((a, b) => Math.abs(a[2].length - w[2].length) - Math.abs(b[2].length - w[2].length)).slice(0, 3).map(x => x[2]);
  T.cur = {w, lv: T.lv, o: shuffle([w[2], ...wrong])}; T.pick = null;
}
function wlTestHtml() {
  const T = S.wlt;
  if (T.done) {
    return `<div class="panel center">${dadPop('🎯')}<h1>Your word level: ${T.res}</h1><p class="muted">${WL_BAND(T.res)}</p>
      <p style="margin-top:8px">You answered ${T.hist.filter(h => h.ok).length} of ${T.hist.length} correctly. Your new words will start at Level ${T.res}.</p>
      <div class="grid2" style="margin-top:14px"><button class="primary" data-act="wlStart" data-src="L${T.res}">▶ Learn Level ${T.res} words</button><button data-act="wltEnd">Done</button></div></div>
      <div class="panel"><h2>Your path</h2>${pathSvg(T.hist.map(h => h.lv), 1, WL_MAX, n => 'L' + n)}</div>`;
  }
  const c = T.cur, a = T.pick, ok = a === c.w[2];
  return `<div class="row between insession"><span class="muted">Question ${T.i + 1} of ${WLT_N}</span><span class="badge">Level ${c.lv}</span></div>
    <div class="bar" style="margin:8px 0 14px"><span style="width:${pct(T.i, WLT_N)}%"></span></div>
    <div class="panel"><div class="eyebrow">What does this word mean?</div><div class="row" style="margin-top:6px"><div class="word" style="margin:0">${esc(c.w[0])}</div>${sayBtn(c.w[0])}<span class="muted">${esc(c.w[1])}</span></div>
      ${c.o.map(o => `<button class="opt ${a != null ? (o === c.w[2] ? 'right' : o === a ? 'wrong' : '') : ''}" data-act="wltPick" data-o="${esc(o)}" ${a != null ? 'disabled' : ''}>${esc(o)}</button>`).join('')}
      <button class="opt idk ${a === PL_IDK ? 'wrong' : ''}" data-act="wltPick" data-o="${PL_IDK}" ${a != null ? 'disabled' : ''}>🤷 I don't know</button>
      ${a != null ? fbBox(ok, ok ? '' : `The answer is: <b>${esc(c.w[2])}</b>`, c.w[3] ? `<i>${esc(c.w[3])}</i>` : '', T.i + 1 < WLT_N ? nextHint(c.lv, T.lv, n => 'Level ' + n) : '') + `<button class="primary" style="width:100%;margin-top:12px" data-act="wltNext">${T.i + 1 < WLT_N ? 'Continue' : 'See my word level'}</button>` : ''}</div>`;
}
ACT.wltPick = b => {
  const T = S.wlt; if (T.pick != null) return;
  T.pick = b.dataset.o; const ok = T.pick === T.cur.w[2];
  T.hist.push({lv: T.cur.lv, ok}); sfx(ok);
  const step = T.hist.length <= 3 ? 2 : 1; T.lv = wlClamp(T.lv + (ok ? step : -step));
  render();
};
ACT.wltNext = () => {
  const T = S.wlt; T.i++;
  if (T.i >= WLT_N) {
    const last = T.hist.slice(-8);
    T.res = wlClamp(last.reduce((s, h) => s + (h.ok ? h.lv : h.lv - 1), 0) / last.length);
    T.done = true; const W = wlState(); W.lv = T.res; W.tested = true; save();
  } else wltNext();
  render(); scrollTo(0, 0);
};
ACT.wltEnd = () => { delete S.wlt; render(); };

// ---------- Shared bits (also used by the level check) ----------
// Feedback box like a language-learning game: big ✓ or ✗, the answer, a short explanation.
function fbBox(ok, answer, why, hint) {
  return `<div class="fb duo ${ok ? 'good' : 'bad'}" role="status"><div class="duo-h">${ok ? '✓ Correct!' : '✗ Not quite'}</div>${answer ? `<div style="margin-top:4px">${answer}</div>` : ''}${why ? `<div class="notr" style="margin-top:6px">${why}</div>` : ''}${hint ? `<div class="duo-next">${hint}</div>` : ''}</div>`;
}
function nextHint(was, now, name) {
  return now > was ? `⬆️ Next question: harder (${name(now)})` : now < was ? `⬇️ Next question: easier (${name(now)})` : `➡️ Next question: same level (${name(now)})`;
}
// A small line chart of the levels a learner went through.
function pathSvg(vals, lo, hi, label, bands) {
  if (!vals.length) return '';
  const W = 320, H = 150, pl = 34, pr = 10, pt = 10, pb = 22, n = vals.length;
  const x = i => pl + (n === 1 ? 0 : i * (W - pl - pr) / (n - 1)), y = v => pt + (hi - v) * (H - pt - pb) / (hi - lo);
  const band = bands ? bands.map(([a, b, t, c]) => `<rect x="${pl}" y="${y(b)}" width="${W - pl - pr}" height="${y(a) - y(b)}" fill="${c}" opacity=".16"/><text x="${pl - 4}" y="${(y(a) + y(b)) / 2 + 4}" text-anchor="end" font-size="11" fill="currentColor">${t}</text>`).join('')
    : [lo, Math.round((lo + hi) / 2), hi].map(v => `<text x="${pl - 6}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="currentColor">${label(v)}</text><line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" opacity=".12"/>`).join('');
  const pts = vals.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;color:var(--muted)" role="img" aria-label="Your path through the levels">${band}<polyline points="${pts}" fill="none" stroke="var(--accent)" stroke-width="3" stroke-linejoin="round"/>${vals.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="var(--accent)"/>`).join('')}<text x="${pl}" y="${H - 4}" font-size="11" fill="currentColor">Question 1</text><text x="${W - pr}" y="${H - 4}" font-size="11" text-anchor="end" fill="currentColor">${n}</text></svg>`;
}
// Short sounds for right and wrong answers (Settings › Sound effects).
let sfxCtx = null;
function sfx(ok) {
  if (state.settings.sfx === false) return;
  try {
    sfxCtx = sfxCtx || new (window.AudioContext || window.webkitAudioContext)();
    const t0 = sfxCtx.currentTime, notes = ok ? [[660, 0], [880, .09]] : [[220, 0], [180, .12]];
    for (const [f, d] of notes) {
      const o = sfxCtx.createOscillator(), g = sfxCtx.createGain();
      o.type = ok ? 'sine' : 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t0 + d); g.gain.exponentialRampToValueAtTime(0.18, t0 + d + .02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d + .22);
      o.connect(g).connect(sfxCtx.destination); o.start(t0 + d); o.stop(t0 + d + .25);
    }
  } catch (e) { /* no sound support */ }
}

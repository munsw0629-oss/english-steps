/* Dad English — Grammar lessons in 5 parts (one or two parts a day).
     1 📘 Learn          rules, forms and key examples
     2 💡 Examples & tips a short dialogue, more examples, common mistakes, tips
     3 ✏️ Practice       exercises one at a time with instant feedback
     4 🗣️ Use it         build sentences, choose the natural sentence in real situations, write your own
     5 🏁 Quiz           8 mixed questions; 70% or more completes the lesson
   Lesson text lives in content/grammar.js (title, summary, points, examples, ex) and
   content/grammar-plus-*.js (CONTENT.grammarPlus[id]: the detailed parts). Every part finished counts
   as one "part" for the daily plan. Lessons follow VOA Learning English "Everyday Grammar" (public domain);
   each lesson links to its VOA article for more reading. */
'use strict';
const G_PARTS = [
  ['learn', '📘', 'Learn', 'The rules, step by step'],
  ['tips', '💡', 'Examples & tips', 'A dialogue, common mistakes, tips'],
  ['practice', '✏️', 'Practice', 'Exercises with instant feedback'],
  ['use', '🗣️', 'Use it', 'Build sentences and write your own'],
  ['quiz', '🏁', 'Quiz', '8 questions to finish the lesson']];
const GQ_N = 8, GQ_PASS = 70;
const GP = id => (C.grammarPlus || {})[id] || null;
/* Each Learn section shows the forms for its own type (no big table).
   G_TMAP[id] = [[section, rows (null = all), cols (null = all after the first), mode]]
   mode: auto ('pair' for one column, 'multi' for several), 'j' = join cells into one sentence, 'l' = list one column. */
const G_TMAP = {
  'b-be': [[0, null, [1]], [1, null, [2]], [2, null, [3]]],
  'b-present': [[1, null, [1]], [2, null, [2]], [3, null, [3]]],
  'b-articles': [[0, [0, 1]], [1, [2]], [2, [3]]],
  'b-plural': [[0, [0, 1]], [1, [2, 3]], [2, [4]]],
  'b-past': [[0, [0], [1]], [1, [0], [2]], [2, [1]], [3, [2]]],
  'b-prep': [[0, null, [1]], [1, [0], [2]], [2, [1, 2], [2]]],
  'b-can': [[0, [0]], [1, [4]], [2, [2, 3]], [3, [1]]],
  'b-questions': [[1, null]],
  'i-perfect': [[0, [0, 3], [1]], [3, [1, 2]], [3, [0, 3], [2]]],
  'i-continuous': [[0, null]],
  'i-future': [[0, [0, 1, 2], [2]], [1, [3, 4], [2]]],
  'i-compare': [[0, null, [1]], [1, null, [2]]],
  'i-modals': [[0, [0]], [1, [1, 2]], [2, [3, 4]]],
  'i-countable': [[0, null, [1]], [1, null, [2]]],
  'i-conditional1': [[0, [0, 1, 2], null, 'j'], [2, [3], null, 'j']],
  'i-passive': [[0, [0, 1]], [2, [2]], [3, [3]]],
  'f-cond23': [[0, [0, 1]], [2, [2, 3]], [3, [4]]],
  'f-relative': [[0, [0, 1, 2]], [3, [3, 4]]],
  'f-reported': [[0, null]],
  'f-gerund': [[0, [0, 1, 2], [0], 'l'], [1, [0, 1, 2], [1], 'l'], [1, [0, 1, 2], [2], 'l'], [2, [3], [0, 1], 'l']],
  'f-perfectcont': [[0, [0]], [2, [1]], [3, [2]]],
  'f-inversion': [[0, [0, 1, 3]], [1, [2]], [2, [4]]],
  'f-linkers': [[0, [0], [1]], [1, [0], [2]], [2, [0, 2, 3], [3]], [3, [1, 2], [1, 2]]],
  'f-wish': [[0, [0, 1]], [1, [2]], [2, [3]], [3, [4]]]
};
function gpForms(T, map, k) {
  if (!T || !map) return '';
  const H = T.head;
  return map.filter(m => m[0] === k).map(([, rows, cols, mode]) => {
    const R = (rows || T.rows.map((_, i) => i)).map(i => T.rows[i]).filter(Boolean);
    const C = cols || H.map((_, i) => i).slice(1);
    if (mode === 'j') return box(T.title, R.map(r => `<div class="gpair">${r.map((x, j) => (j && !/[,.]\s*(\(.*\))?$/.test(r[j - 1]) ? '→ ' : '') + gpTxt(x)).join(' ')}</div>`).join(''));
    if (mode === 'l') return C.map(c => box(H[c], `<div class="gpair">${R.map(r => r[c]).filter(Boolean).map(gpTxt).join(', ')}</div>`)).join('');
    if (C.length === 1) {
      const c = C[0], t = H[0] && H[c] ? `${H[0]} → ${H[c]}` : (H[c] || T.title);
      return box(t, R.map(r => `<div class="gpair"><span class="gpl">${gpTxt(r[0])}</span><span class="gpv">${gpTxt(r[c])}</span></div>`).join(''));
    }
    let html = '';
    R.forEach(r => {
      if (!r[0]) { html += `<div class="gex">${C.map(c => r[c]).filter(Boolean).map(gpTxt).join(' ')}</div>`; return; }
      html += `<div class="gfr"><div class="gch">${gpTxt(r[0])}</div>${C.filter(c => r[c]).map(c => `<div class="grw"><span class="gk">${esc(H[c] || '')}</span><span class="gv">${gpTxt(r[c])}</span></div>`).join('')}</div>`;
    });
    return box('Form', html);
  }).join('');
  function box(t, inner) { return `<div class="gform"><div class="gform-h">📐 ${esc(t || 'Form')}</div>${inner}</div>`; }
}
/* Tables: 2 columns stay a table; 3+ columns become stacked cards (easy to read on phones / large text). */
function gpTable(T) {
  const H = T.head;
  if (H.length < 3) return `<div class="gtable"><table><thead><tr>${H.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${T.rows.map(r => `<tr>${r.map(c => `<td>${gpTxt(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const cards = [];
  T.rows.forEach(r => {
    if (!r[0] && cards.length) { cards[cards.length - 1].push(`<div class="gex">${r.slice(1).filter(Boolean).map(gpTxt).join(' ')}</div>`); return; }
    const c = [`<div class="gch">${H[0] ? `<span class="gk">${esc(H[0])}</span>` : ''}${gpTxt(r[0])}</div>`];
    for (let i = 1; i < r.length; i++) if (r[i]) c.push(`<div class="grw"><span class="gk">${esc(H[i] || '')}</span><span class="gv">${gpTxt(r[i])}</span></div>`);
    cards.push(c);
  });
  return `<div class="gcards">${cards.map(c => `<div class="gcard">${c.join('')}</div>`).join('')}</div>`;
}

function gpState(id) { const a = state.gparts || (state.gparts = {}); return a[id] || (a[id] = {}); }
const gpDoneN = id => G_PARTS.filter(p => gpState(id)[p[0]]).length;
function gpFinish(id, part, score) {
  const s = gpState(id), first = !s[part];
  if (part === 'learn') { (GP(id).learn || []).forEach((_, k) => gpSecDone(id, k, true)); s.learn = 1; if (!markOf('grammar', id)) setMark('grammar', id, 'again'); save(); return; }
  s[part] = Math.max(s[part] || 0, score || 1);
  if (first) addUnits('grammar');
  if (part === 'quiz') {
    state.scores['g:' + id] = Math.max(state.scores['g:' + id] || 0, score);
    if (score >= GQ_PASS && markOf('grammar', id) !== 'done') setMark('grammar', id, 'done');
  } else if (!markOf('grammar', id)) setMark('grammar', id, 'again');
  save();
}
// Each numbered Learn section counts as one unit for today's grammar goal (first time only).
function gpSecDone(id, k, quiet) {
  const s = gpState(id), ls = s.ls || (s.ls = {});
  if (ls[k]) return false;
  ls[k] = 1; addUnits('grammar');
  const n = (GP(id).learn || []).length;
  if (Object.keys(ls).length >= n) s.learn = 1;
  if (!quiet && !markOf('grammar', id)) setMark('grammar', id, 'again');
  save(); return true;
}
const gpSecN = id => Object.keys(gpState(id).ls || {}).length;
ACT.gpSec = b => {
  const id = b.dataset.id, k = +b.dataset.k;
  gpSecDone(id, k); render();
  const nx = document.getElementById('gsec-' + (k + 1));
  if (nx) setTimeout(() => nx.scrollIntoView({behavior: 'smooth', block: 'start'}), 60);
};
// **bold** and line breaks in lesson text
const gpTxt = t => esc(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');
const gpEx = x => `<div class="example"><div class="grow">${gpTxt(x)}</div>${sayBtn(x.replace(/\*\*/g, ''))}</div>`;

// ---------- list + lesson overview ----------
const G_OLD_VIEW = VIEWS.grammar;
VIEWS.grammar = ([id, part]) => {
  if (!id || id === 'list' || id === 'quiz') {
    const v = G_OLD_VIEW([id]);
    if (!id || id === 'list') v.html = v.html.replace('<div class="row between" style="margin-bottom:6px">', `<div class="panel soft small" style="margin-bottom:10px">🧩 Each lesson has <b>5 short parts</b>: Learn, Examples &amp; tips, Practice, Use it and a Quiz. Do one or two parts a day.</div><div class="row between" style="margin-bottom:6px">`);
    return v;
  }
  const g = C.grammar.find(x => x.id === id);
  if (!g) return {title: 'Grammar', back: '#/m/grammar', html: '<div class="panel">Lesson not found.</div>'};
  if (!GP(id)) return G_OLD_VIEW([id]);
  if (part && G_PARTS.some(p => p[0] === part)) return gpPartView(g, part);
  return gpOverview(g);
};
function gpOverview(g) {
  const id = g.id, st = gpState(id), n = gpDoneN(id), next = G_PARTS.find(p => !st[p[0]]) || G_PARTS[0], P = GP(id), items = grammarItems();
  return {title: g.title, back: '#/m/grammar', html: `
    <div class="hero"><span class="badge">${lvName(g.lv)}</span> ${statusBadge('grammar', id)}<h1 style="margin-top:6px">${esc(g.title)}</h1><p class="muted">${esc(g.summary)}</p></div>
    <div class="panel"><div class="row between"><b>${n} of 5 parts done</b>${st.quiz ? `<span class="badge">Quiz best: ${st.quiz}%</span>` : ''}</div>
      <div class="bar" style="margin:8px 0 12px"><span style="width:${pct(n, 5)}%"></span></div>
      <div class="gparts">${G_PARTS.map(([k, ic, name, sub], i) => `<button class="listbtn ${st[k] ? 'done' : ''} ${k === next[0] && n < 5 ? 'primary' : ''}" data-go="#/m/grammar/${id}/${k}">
        <span class="gpnum">${st[k] ? '✓' : i + 1}</span><span style="font-size:1.4rem">${ic}</span><span class="grow"><b>${name}</b><small>${sub}${k === 'learn' && P.learn ? ` · ${gpSecN(id)} of ${P.learn.length} sections` : ''}${k === 'quiz' && st.quiz ? ` · best ${st.quiz}%` : k === 'practice' && st.practice > 1 ? ` · best ${st.practice}%` : ''}</small></span>›</button>`).join('')}</div>
      <p class="small muted" style="margin-top:10px">💡 Each Learn section and each other part counts as 1 toward today's grammar goal.</p></div>
    ${markOf('grammar', id) ? `<div class="panel">${markBar('grammar', id, {q: 'How well do you know this lesson?'})}</div>` : ''}
    ${P.src ? `<div class="panel soft small"><b>Learn more (free):</b> ${P.src.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join(' · ')}<br><span class="muted">VOA Learning English, Voice of America (public domain).</span></div>` : ''}
    ${nextBtnHtml('grammar', items, g.lv, id, '#/m/grammar', 'lesson')}`};
}
function gpStepper(id, part) {
  const st = gpState(id);
  return `<div class="gstep" aria-label="Lesson parts">${G_PARTS.map(([k, ic, name], i) => `<button class="${k === part ? 'on' : ''} ${st[k] ? 'done' : ''}" data-go="#/m/grammar/${id}/${k}" aria-label="Part ${i + 1}: ${name}${st[k] ? ' (done)' : ''}"><span>${st[k] && k !== part ? '✓' : ic}</span><small>${name.split(' ')[0]}</small></button>`).join('')}</div>`;
}
function gpNextPart(id, part) { const i = G_PARTS.findIndex(p => p[0] === part); return G_PARTS[i + 1]; }
function gpFoot(id, part, label) {
  const nx = gpNextPart(id, part);
  return `<button class="primary" style="width:100%;margin-top:6px;font-size:1.05rem" data-act="gpDone" data-id="${id}" data-part="${part}">${label || (nx ? `✓ Done · Next: ${nx[2]}` : '✓ Done')}</button>
    <button class="ghost" style="width:100%;margin-top:8px" data-go="#/m/grammar/${id}">Back to the lesson</button>`;
}
ACT.gpDone = b => {
  const id = b.dataset.id, part = b.dataset.part; gpFinish(id, part);
  const nx = gpNextPart(id, part); go(nx ? `#/m/grammar/${id}/${nx[0]}` : `#/m/grammar/${id}`);
};

// ---------- parts ----------
function gpPartView(g, part) {
  const id = g.id, P = GP(id), i = G_PARTS.findIndex(p => p[0] === part), [, ic, name] = G_PARTS[i];
  const head = `${gpStepper(id, part)}<div class="eyebrow" style="margin-top:12px">Part ${i + 1} of 5 · ${esc(g.title)}</div><h1 style="margin:4px 0 12px">${ic} ${name}</h1>`;
  let body = '';
  if (part === 'learn') {
    const es = ES() && CES().grammar && CES().grammar[id] ? (() => { const e = CES().grammar[id]; return `<div class="panel es-panel" lang="es"><h2>🇪🇸 En español</h2><p style="margin-top:6px">${esc(e.s)}</p><ul>${e.p.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${e.tip ? `<div class="es"><b>Consejo para hispanohablantes:</b> ${esc(e.tip)}</div>` : ''}</div>`; })() : '';
    body = `<div class="panel"><h2>Why learn this?</h2><p>${gpTxt(P.why)}</p></div>${es}
      ${P.table && !G_TMAP[id] ? `<div class="panel"><h2>${esc(P.table.title || 'The forms')}</h2>${gpTable(P.table)}</div>` : ''}
      ${P.learn.map((s, k) => { const dn = (gpState(id).ls || {})[k]; return `<div class="panel gsec ${dn ? 'sdone' : ''}" id="gsec-${k}"><div class="eyebrow">Section ${k + 1} of ${P.learn.length}${dn ? ' · ✓ done' : ''}</div><h2>${k + 1}. ${esc(s.h)}</h2><p>${gpTxt(s.t)}</p>${gpForms(P.table, G_TMAP[id], k)}${(s.ex || []).map(gpEx).join('')}
        ${dn ? `<div class="gsecok">✓ Section done</div>` : `<button class="primary gsecbtn" data-act="gpSec" data-id="${id}" data-k="${k}">✓ Got it · section ${k + 1} done</button>`}</div>`; }).join('')}
      <div class="panel"><h2>Remember</h2><ul>${g.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>${gpFoot(id, part)}`;
  } else if (part === 'tips') {
    body = `<div class="panel"><div class="row between"><h2>💬 Listen to a conversation</h2><button class="small" data-act="gpDialog" data-id="${id}">▶ Play all</button></div>
        <div class="gdialog">${P.dialog.map(([who, line]) => `<div class="gline ${who === P.dialog[0][0] ? 'a' : 'b'}"><span class="who">${esc(who)}</span><div class="grow">${gpTxt(line)}</div>${sayBtn(line.replace(/\*\*/g, ''))}</div>`).join('')}</div>
        <p class="small muted" style="margin-top:8px">The <b>bold</b> words use today's grammar.</p></div>
      <div class="panel"><h2>More examples</h2>${P.more.map(gpEx).join('')}</div>
      <div class="panel"><h2>⚠️ Common mistakes</h2>${P.mistakes.map(([w, r, why]) => `<div class="gmist"><div class="bad-line">✗ <s>${esc(w)}</s></div><div class="good-line">✓ ${esc(r)} ${sayBtn(r)}</div><div class="small muted">${gpTxt(why)}</div></div>`).join('')}</div>
      <div class="panel"><h2>💡 Tips</h2><ul>${P.tips.map(t => `<li>${gpTxt(t)}</li>`).join('')}</ul></div>${gpFoot(id, part)}`;
  } else if (part === 'practice' || part === 'use' || part === 'quiz') {
    body = gpRunHtml(g, part);
  }
  return {title: g.title, back: `#/m/grammar/${id}`, html: head + body};
}
ACT.gpDialog = b => { const P = GP(b.dataset.id), a0 = P.dialog[0][0]; say(P.dialog.map(([w, l]) => ({t: l.replace(/\*\*/g, '') + ' ', sp: w === a0 ? 'A' : 'B'}))); };

// ---------- one-question-at-a-time runner (practice, use, quiz) ----------
function gpItems(g, part) {
  const P = GP(g.id);
  if (part === 'practice') return g.ex.concat(P.practice || []);
  if (part === 'use') return (P.use || []).slice();
  const pool = (P.quiz || []).concat(shuffle(g.ex.concat(P.practice || [], (P.use || []).filter(e => e[0] !== 'order'))));
  const seen = new Set(), out = [];
  for (const e of pool) { if (out.length >= GQ_N) break; if (!seen.has(e[1])) { seen.add(e[1]); out.push(e); } }
  return shuffle(out);
}
function gpRun(g, part) {
  const k = g.id + ':' + part;
  if (!S.gp || S.gp.k !== k) S.gp = {k, items: gpItems(g, part), i: 0, res: [], ans: null, done: false, ord: [], typed: '', opts: {}};
  return S.gp;
}
function gpOk(e, a) {
  if (a == null) return false;
  if (e[0] === 'mc') return a === e[2];
  if (e[0] === 'fill') return e[2].some(x => normAns(x) === normAns(a));
  if (e[0] === 'order') return normAns(a.replace(/[.?!]$/, '')) === normAns(e[1].replace(/[.?!]$/, ''));
  return false;
}
const gpAnswer = e => e[0] === 'mc' ? e[2] : e[0] === 'fill' ? e[2][0] : e[1];
const gpWhy = e => e[0] === 'mc' ? e[5] : e[0] === 'fill' ? e[3] : e[2];
function gpRunHtml(g, part) {
  const R = gpRun(g, part), id = g.id, P = GP(id), n = R.items.length;
  if (R.done) {
    const r = R.res.filter(x => x).length, sc = pct(r, n);
    const task = part === 'use' && P.task ? `<div class="panel"><h2>✍️ Your turn</h2><p>${gpTxt(P.task.p)}</p>
        <textarea rows="4" placeholder="Write here…" data-inp="gpTask" data-id="${id}" style="width:100%;margin-top:8px">${esc((state.gtask || {})[id] || '')}</textarea>
        <details style="margin-top:10px"><summary><b>See example answers</b></summary>${P.task.models.map(gpEx).join('')}</details>
        <p class="small muted" style="margin-top:8px">Tip: read your sentences aloud, or check them in ✍️ Writing with the grammar checker.</p></div>` : '';
    const pass = part !== 'quiz' || sc >= GQ_PASS;
    return `<div class="panel center">${dadPop(sc === 100 ? '🌟' : pass ? '🎉' : '💪')}<h1>${r} / ${n}</h1>
        <p class="muted">${part === 'quiz' ? (pass ? 'You passed! This lesson is now marked ✅ Completed.' : `You need ${GQ_PASS}% to finish the lesson. Look at the lesson parts again, then try once more.`) : sc >= 80 ? 'Great work!' : 'Good practice. Mistakes help you learn.'}</p>
        <button style="width:100%;margin-top:12px" data-act="gpAgain">↻ Try again</button></div>
      ${R.res.some(x => !x) ? `<div class="panel"><h2>Review your mistakes</h2>${R.items.map((e, i) => R.res[i] ? '' : `<div class="rvq"><b>${esc(e[0] === 'order' ? (e.q || 'Put the words in order') : e[1])}</b><div class="fb good" style="margin-top:6px">✓ ${esc(gpAnswer(e))}</div><div class="small muted">${gpTxt(gpWhy(e) || '')}</div></div>`).join('')}</div>` : ''}
      ${task}${part === 'quiz' ? `<div class="panel">${markBar('grammar', id, {q: 'How well do you know this lesson?'})}</div><button class="ghost" style="width:100%" data-go="#/m/grammar/${id}">Back to the lesson</button>` : gpFoot(id, part, '✓ Finish this part')}`;
  }
  const e = R.items[R.i], a = R.ans, answered = a != null, ok = answered && gpOk(e, a);
  let qh = '';
  if (e[0] === 'mc') {
    const opts = R.opts[R.i] || (R.opts[R.i] = shuffle(e.slice(2, 5)));
    qh = `<div class="big" style="font-size:1.15rem">${gpTxt(e[1])}</div>${opts.map(o => `<button class="opt ${answered ? (o === e[2] ? 'right' : o === a ? 'wrong' : '') : ''}" data-act="gpPick" data-o="${esc(o)}" ${answered ? 'disabled' : ''}>${esc(o)}</button>`).join('')}`;
  } else if (e[0] === 'fill') {
    qh = `<div class="big" style="font-size:1.15rem">${gpTxt(e[1])}</div><input id="gpIn" type="text" style="margin-top:10px" value="${esc(answered ? a : R.typed)}" data-inp="gpType" placeholder="Type your answer" autocapitalize="off" autocomplete="off" spellcheck="false" ${answered ? 'disabled' : ''}>
      ${answered ? '' : `<button class="primary" style="width:100%;margin-top:10px" data-act="gpCheckFill">Check</button>`}`;
  } else if (e[0] === 'order') {
    const words = R.opts[R.i] || (R.opts[R.i] = shuffle(e[1].split(' ').map((w, k) => [k, w])));
    const picked = R.ord, used = new Set(picked);
    qh = `<div class="eyebrow">${esc(e.q || 'Put the words in order')}</div>${e[3] ? `<p class="small muted" style="margin-top:4px">${gpTxt(e[3])}</p>` : ''}
      <div class="ordline ${answered ? (ok ? 'good' : 'bad') : ''}">${picked.length ? picked.map(k => { const w = words.find(x => x[0] === k)[1]; return `<button class="chip on" data-act="gpOrd" data-k="${k}" ${answered ? 'disabled' : ''}>${esc(w)}</button>`; }).join('') : '<span class="muted small">Tap the words below in the right order.</span>'}</div>
      <div class="ordpool">${words.map(([k, w]) => `<button class="chip" data-act="gpOrd" data-k="${k}" ${used.has(k) || answered ? 'disabled' : ''} style="${used.has(k) ? 'visibility:hidden' : ''}">${esc(w)}</button>`).join('')}</div>
      ${answered ? '' : `<button class="primary" style="width:100%;margin-top:10px" data-act="gpCheckOrd" ${picked.length === words.length ? '' : 'disabled'}>Check</button>`}`;
  }
  return `<div class="row between"><span class="muted">Question ${R.i + 1} of ${n}</span><span class="badge">${part === 'quiz' ? '🏁 Quiz' : part === 'use' ? '🗣️ Use it' : '✏️ Practice'}</span></div>
    <div class="bar" style="margin:8px 0 12px"><span style="width:${pct(R.i + (answered ? 1 : 0), n)}%"></span></div>
    <div class="panel">${qh}
    ${answered ? fbBox(ok, ok ? '' : `The answer is: <b>${esc(gpAnswer(e))}</b>`, gpTxt(gpWhy(e) || '')) + `<div class="row" style="margin-top:8px">${sayBtn(e[0] === 'order' ? e[1] : (e[1].includes('___') ? e[1].replace(/_{2,}/, gpAnswer(e)).replace(/\s*\(.*?\)\s*$/, '') : gpAnswer(e)))}<span class="small muted">Listen</span></div>
      <button class="primary" style="width:100%;margin-top:12px" data-act="gpNext">${R.i + 1 < n ? 'Continue' : 'See my score'}</button>` : ''}</div>`;
}
function gpAnswered(a) {
  const R = S.gp, e = R.items[R.i]; R.ans = a; const ok = gpOk(e, a); R.res[R.i] = ok; sfx(ok); render();
  const fb = document.querySelector('.fb.duo'); if (fb && fb.scrollIntoView) fb.scrollIntoView({behavior: 'smooth', block: 'center'});
}
ACT.gpPick = b => { if (S.gp && S.gp.ans == null) gpAnswered(b.dataset.o); };
INP.gpType = el => { if (S.gp) S.gp.typed = el.value; };
ACT.gpCheckFill = () => { const v = ($('gpIn') || {}).value || ''; if (!v.trim()) { toast('Type your answer first.'); return; } gpAnswered(v); };
ACT.gpOrd = b => {
  const R = S.gp, k = +b.dataset.k; if (R.ans != null) return;
  const i = R.ord.indexOf(k); if (i >= 0) R.ord.splice(i, 1); else R.ord.push(k); render();
};
ACT.gpCheckOrd = () => {
  const R = S.gp, words = R.opts[R.i];
  gpAnswered(R.ord.map(k => words.find(x => x[0] === k)[1]).join(' '));
};
ACT.gpNext = () => {
  const R = S.gp, [id, part] = R.k.split(':');
  R.i++; R.ans = null; R.ord = []; R.typed = '';
  if (R.i >= R.items.length) {
    R.done = true; const sc = pct(R.res.filter(x => x).length, R.items.length);
    gpFinish(id, part, sc);   // finishing the questions completes the part (practice and quiz keep the best score)
  }
  render(); scrollTo(0, 0);
};
ACT.gpAgain = () => { delete S.gp; render(); scrollTo(0, 0); };
INP.gpTask = el => { (state.gtask || (state.gtask = {}))[el.dataset.id] = el.value; save(); };

// Section quiz (🏁 Quiz tab) and the level check/exams: use the extra practice questions too.
const G_OLD_Q = grammarQuizQ;
grammarQuizQ = function (it) {
  const g = C.grammar.find(x => x.id === it.id), P = g && GP(g.id);
  if (!P || Math.random() < .4) return G_OLD_Q(it);
  const pool = (P.practice || []).concat(P.quiz || []).filter(e => e[0] === 'mc' || e[0] === 'fill');
  if (!pool.length) return G_OLD_Q(it);
  const e = pool[Math.floor(Math.random() * pool.length)], head = `<span class="eyebrow">${esc(g.title)}</span><div style="margin-top:4px">${esc(e[1])}</div>`;
  return e[0] === 'mc' ? {q: head, a: e[2], o: shuffle(e.slice(2, 5)), why: gpTxt(e[5])} : {q: head, fill: true, accept: e[2], a: e[2][0], why: gpTxt(e[3])};
};

// Start the app (moved here from modules.js so the 5-part lessons are ready for the first screen).
boot();

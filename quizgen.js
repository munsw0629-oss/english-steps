/* Dad English — harder quiz and exam questions.
   Wrong answers should look right at first and only fail once you read or listen carefully:
   - writing: the blank is a linking word; the wrong choices fit the grammar but not the meaning
   - listening: the wrong sentences are the same sentence with one or two words changed
   - vocabulary / speaking: wrong choices are the same kind of word with a similar length
   Every option is written with the same capitalization, so capitals never give the answer away. */
'use strict';

// ---------- shared ----------
let QG_WORDS = null; // every word that appears anywhere in the course (to check made-up word forms)
function qgWords() {
  if (QG_WORDS) return QG_WORDS;
  const s = new Set(), add = t => String(t || '').toLowerCase().match(/[a-z’']+/g)?.forEach(w => s.add(w.replace(/’/g, "'")));
  for (const lv of LVS) { (C.vocab[lv] || []).forEach(v => { add(v[0]); add(v[3]); }); (C.listening.dictation[lv] || []).forEach(add); (C.speaking.phrases[lv] || []).forEach(add); }
  C.reading.forEach(r => add(r.text)); C.writing.forEach(w => add(w.model)); C.grammar.forEach(g => g.ex.forEach(e => add(e[1])));
  C.listening.clips.forEach(c => c.lines.forEach(l => add(l[1]))); C.smalltalk.forEach(x => x.turns.forEach(t => add(t.slice(0, 4).join(' '))));
  return QG_WORDS = s;
}
const qgCap = s => s.charAt(0).toUpperCase() + s.slice(1);
const qgCase = (w, ref) => /^[A-Z]/.test(ref) ? qgCap(w) : w.toLowerCase();
const qgUniq = a => [...new Set(a)];

// ---------- writing: linking words ----------
// For each linking word: wrong choices with the same grammar but a different meaning.
const QG_LINK = {
  'on the other hand': ['for example', 'similarly'], 'for example': ['however', 'instead'], 'for instance': ['however', 'instead'],
  'as a result': ['however', 'for example'], 'in conclusion': ['for example', 'firstly'], 'in my opinion': ['for example', 'in contrast'],
  'according to': ['instead of', 'because of'], 'after that': ['before that', 'instead'], 'in addition': ['however', 'instead'],
  however: ['for example', 'similarly', 'as a result'], therefore: ['for example', 'similarly', 'instead'], furthermore: ['however', 'instead', 'otherwise'],
  moreover: ['however', 'instead', 'otherwise'], firstly: ['finally', 'in conclusion'], first: ['finally', 'instead'], then: ['before', 'unless'],
  eventually: ['previously', 'firstly'], finally: ['previously', 'firstly'], overall: ['for example', 'firstly'], still: ['therefore', 'for example'],
  although: ['unless', 'in case'], though: ['unless', 'in case'], because: ['although', 'unless'], so: ['because', 'although', 'unless'],
  but: ['or', 'unless', 'so that'], and: ['but', 'or'], if: ['unless', 'although'], when: ['unless', 'so that'], while: ['unless', 'before']
};
// Mid-sentence adverbs need adverb choices instead
const QG_LINK_MID = {finally: ['never', 'already'], eventually: ['never', 'already'], also: ['never', 'already'], first: ['never', 'already']};
const QG_LINK_KEYS = Object.keys(QG_LINK).concat(Object.keys(QG_LINK_MID)).filter((k, i, a) => a.indexOf(k) === i).sort((a, b) => b.length - a.length);
// Fallback blanks when a text has no linking word: forms of "be" / "have" (only one fits the subject)
const QG_FORM = {is: ['are', 'am', 'be'], are: ['is', 'am', 'be'], am: ['is', 'are', 'be'], was: ['were', 'be', 'been'], has: ['have', 'having'], have: ['has', 'having']};
function qgFindAll(text, keys) {
  const hits = [];
  for (const k of keys) {
    const re = new RegExp('(^|[^A-Za-z’\'-])(' + k.replace(/ /g, '\\s+') + ')(?=[^A-Za-z’\'-]|$)', 'gi'); let m;
    while ((m = re.exec(text))) { const at = m.index + m[1].length; if (!hits.some(h => at < h.at + h.len && h.at < at + m[2].length)) hits.push({k, at, len: m[2].length, w: m[2]}); }
  }
  return hits;
}
// → {text with blank, answer, options} or null
function qgLinkBlank(text, prefer = []) {
  const CONJ = ['because', 'although', 'though', 'if', 'when', 'while', 'but', 'and', 'according to'];
  let hits = qgFindAll(text, QG_LINK_KEYS).map(h => {
    const kk = h.k.toLowerCase(), prev = text.slice(0, h.at);
    const start = /^\s*["“]?$/.test(prev) || /[.!?]["”]?\s+["“]?$/.test(prev), afterComma = /,\s*$/.test(prev);
    let wrong = null, cap = start;
    if (CONJ.includes(kk)) wrong = QG_LINK[kk];
    else if (kk === 'so') wrong = afterComma ? QG_LINK.so : null;                       // "…, so we had no map" (not "so hot")
    else if (start || afterComma) wrong = QG_LINK[kk];                                  // sentence adverbs: "However, …"
    else if (QG_LINK_MID[kk] && /\b(i|we|you|he|she|they|it|should|will|would|can|could|must|am|is|are|was|were)\s+$/i.test(prev)) wrong = QG_LINK_MID[kk]; // "When I first opened…"
    return wrong ? Object.assign(h, {start: cap, wrong}) : null;
  }).filter(Boolean);
  // "and" is everywhere: use it only when nothing better is there
  if (hits.some(h => h.k !== 'and')) hits = hits.filter(h => h.k !== 'and');
  if (!hits.length) {
    const f = qgFindAll(text, Object.keys(QG_FORM)); if (!f.length) return null;
    const h = pick(f, 1)[0]; const ans = h.w, wrong = QG_FORM[h.k.toLowerCase()];
    return {text: text.slice(0, h.at) + '_____' + text.slice(h.at + h.len), a: ans, o: shuffle([ans, ...wrong.map(x => qgCase(x, ans))])};
  }
  const pref = hits.filter(h => prefer.some(p => p.toLowerCase() === h.k.toLowerCase())), h = pick(pref.length ? pref : hits, 1)[0];
  const ans = h.start ? qgCap(h.w.toLowerCase()) : h.w.toLowerCase();
  const opts = qgUniq([ans, ...h.wrong.map(x => h.start ? qgCap(x) : x)]);
  return {text: text.slice(0, h.at) + '_____' + text.slice(h.at + h.len), a: ans, o: shuffle(opts)};
}

// ---------- listening: near-identical sentences ----------
const QG_SWAP = [['is', 'was'], ['are', 'were'], ['has', 'had'], ['can', "can't"], ['will', "won't"], ['would', "wouldn't"], ['could', "couldn't"], ['do', 'did'], ['does', 'did'],
  ['these', 'those'], ['his', 'her'], ['he', 'she'], ['we', 'they'], ['our', 'their'], ['my', 'your'], ['always', 'usually'], ['before', 'after'],
  ['here', 'there'], ['now', 'then'], ['more', 'less'], ['early', 'late'], ['first', 'last'], ['next', 'last'], ['up', 'down'], ['in', 'on'], ['to', 'from'],
  ['thirteen', 'thirty'], ['fourteen', 'forty'], ['fifteen', 'fifty'], ['sixteen', 'sixty'], ['seventeen', 'seventy'], ['eighteen', 'eighty'], ['nineteen', 'ninety'],
  ['one', 'two'], ['two', 'three'], ['three', 'four'], ['four', 'five'], ['five', 'nine'], ['six', 'seven'], ['eight', 'eighty'], ['ten', 'twelve'], ['twenty', 'twelve'],
  ['monday', 'sunday'], ['tuesday', 'thursday'], ['wednesday', 'monday'], ['friday', 'saturday'], ['morning', 'evening'], ['tonight', 'tomorrow'], ['today', 'tuesday'],
  ['walk', 'work'], ['live', 'leave'], ['want', "won't"], ['buy', 'bought'], ['think', 'thought'], ['sit', 'set'], ['ship', 'sheep'], ['full', 'fool'], ['each', 'every'],
  ['quiet', 'quite'], ['week', 'weekend'], ['a few', 'a little'], ['should', 'could'], ['must', 'might'], ['already', 'almost'], ['never', 'ever'],
  ['nearly', 'clearly'], ["isn't", 'is'], ["aren't", 'are'], ["wasn't", 'was'], ["don't", 'do'], ["doesn't", 'does'], ["didn't", 'did'], ['a lot', 'a little'], ['careful', 'careless'], ['accept', 'except'], ['affect', 'effect'], ['improve', 'approve'], ['suggests', 'suggested'], ['until', 'unless']];
const QG_SW = (() => { const m = {}; for (const [a, b] of QG_SWAP) { (m[a] || (m[a] = [])).push(b); (m[b] || (m[b] = [])).push(a); } return m; })();
// The ways one word can be changed so it sounds close but means something else
function qgWordEdits(w, prev = '', next = '') {
  const lw = w.toLowerCase().replace(/’/g, "'"), out = [], W = qgWords(), pv = prev.toLowerCase(), pos = qgPos(lw);
  const pron = /^(i|you|we|they|he|she|it)$/.test(pv), verbNext = /^(is|was|has|does|are|were|have|do|isn't|wasn't)$/i.test(next);
  if (lw === 'the' && next && !/s$/i.test(next)) out.push(/^[aeiou]/i.test(next) ? 'an' : 'a');
  if ((lw === 'a' || lw === 'an') && next) out.push('the');
  const nextVerb = qgPos(next) === 'verb' || /^(be|go|see|visit|call|make|do|get|have|take|find|buy|eat|drink|learn|help|meet|say|tell|ask|work|play)$/i.test(next);
  if (QG_SW[lw]) out.push(...QG_SW[lw].filter(x => !((lw === 'to' || lw === 'from') && nextVerb) && !(lw === 'have' && /^(haven't)$/.test(x)) && !(pv === 'i' && /^(is|are|were|has|does|isn't|aren't|weren't)$/.test(x)) && !(/^(we|they|you)$/.test(pv) && /^(is|was|has|does|isn't|wasn't|hasn't|doesn't)$/.test(x)) && !(/^(he|she|it)$/.test(pv) && /^(are|were|have|do|aren't|weren't|haven't|don't)$/.test(x))));
  if (/^\d+$/.test(lw)) out.push(String(+lw + (lw.length > 2 ? 10 : 1)), String(Math.max(0, +lw - 1)));
  // singular ↔ plural for nouns (never for verbs right after a pronoun: "I likes" would be a grammar giveaway)
  const nounish = pos === 'noun' || (!pron && pos !== 'verb' && !/^(the|a|an|to)$/.test(pv) === false);
  if (!pron && !verbNext && pos !== 'verb' && /^[a-z]{4,}s$/.test(lw) && !/(ss|us|is)$/.test(lw)) { const b = lw.endsWith('ies') ? lw.slice(0, -3) + 'y' : lw.slice(0, -1); if (qgPos(b) !== 'verb' && !/^(i|you|we|they|he|she|it)$/.test(pv) && (W.has(b) || qgPos(b) === 'noun')) out.push(b); }
  if (!pron && !verbNext && pos !== 'verb' && !/^(the|a|an|and|or|but|of|to|in|on|at|by|for|with|from|that|this|than|then|very|so|not|too)$/.test(lw) && /^[a-z]{3,}$/.test(lw) && !lw.endsWith('s') && (nounish || W.has(lw + 's'))) { const pl = /(s|x|ch|sh)$/.test(lw) ? lw + 'es' : /[^aeiou]y$/.test(lw) ? lw.slice(0, -1) + 'ies' : lw + 's'; if (W.has(pl) || pos === 'noun') out.push(pl); }
  return qgUniq(out).filter(x => x !== lw).map(x => qgCase(x, w));
}
// Up to `n` versions of the sentence that differ from it (and from each other) in one or two words
function qgNearSentences(s, n = 3) {
  const toks = s.split(/(\s+)/), spots = [];
  const words = toks.map((t, i) => { const m = /^([“"(]*)([A-Za-z0-9’'-]+)([^A-Za-z0-9]*)$/.exec(t); return m && {i, pre: m[1], w: m[2], suf: m[3]}; }).filter(Boolean);
  words.forEach((x, k) => { const prev = k && !words[k - 1].suf ? words[k - 1].w : '', next = words[k + 1] && !x.suf ? words[k + 1].w : ''; const e = qgWordEdits(x.w, prev, next); if (e.length) spots.push({i: x.i, pre: x.pre, suf: x.suf, e}); });
  if (!spots.length) return [];
  const make = picks => { const t = toks.slice(); picks.forEach(([sp, w]) => { t[sp.i] = sp.pre + w + sp.suf; }); return t.join(''); };
  const out = new Set(), sh = shuffle(spots);
  for (const sp of sh) { if (out.size >= n) break; out.add(make([[sp, pick(sp.e, 1)[0]]])); }
  for (let k = 0; out.size < n && k < 12 && sh.length > 1; k++) { const [a, b] = pick(sh, 2); out.add(make([[a, pick(a.e, 1)[0]], [b, pick(b.e, 1)[0]]])); }
  out.delete(s); return [...out].slice(0, n);
}

// ---------- vocabulary / speaking: same kind of word ----------
let QG_POS = null;
function qgPos(w) {
  if (!QG_POS) { QG_POS = {}; for (const lv of LVS) (C.vocab[lv] || []).forEach(v => { QG_POS[v[0].toLowerCase()] = v[1]; }); }
  return QG_POS[String(w).toLowerCase()] || '';
}
const qgShape = w => /ing$/i.test(w) ? 'ing' : /ed$/i.test(w) ? 'ed' : /ly$/i.test(w) ? 'ly' : /[^s]s$/i.test(w) ? 's' : '';
// Pick `n` words from `pool` that look like `target` (same part of speech / ending, similar length)
function qgLookalikes(target, pool, n) {
  const pos = qgPos(target), shape = qgShape(target), L = target.length;
  const cands = qgUniq(pool.filter(w => w && w.toLowerCase() !== target.toLowerCase()));
  const score = w => (pos && qgPos(w) === pos ? 0 : 3) + (qgShape(w) === shape ? 0 : 2) + Math.min(3, Math.abs(w.length - L) / 2) + Math.random();
  return cands.sort((a, b) => score(a) - score(b)).slice(0, n).map(w => qgCase(w, target));
}
// add the same ending the target word had (-s, -ed, -ing) to a look-alike word
function qgInflect(w, end) {
  if (end === 's' || end === 'es') return /(s|x|z|ch|sh)$/.test(w) ? w + 'es' : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : w + 's';
  if (end === 'd' || end === 'ed') return /e$/.test(w) ? w + 'd' : /[^aeiou]y$/.test(w) ? w.slice(0, -1) + 'ied' : w + 'ed';
  if (end === 'ing') return /[^e]e$/.test(w) ? w.slice(0, -1) + 'ing' : w + 'ing';
  return w;
}

// True if a meaning gives the word away (e.g. "unilaterally" → "in a unilateral manner").
// A word in the meaning shares 4+ first letters with the answer, and differs only in its ending.
function defLeaks(w, d) {
  const pre = (a, b) => { let n = 0; while (n < a.length && n < b.length && a[n] === b[n]) n++; return n; };
  for (const x of String(w).toLowerCase().split(/\s+/)) {
    if (x.length < 4) continue;
    for (const t of String(d).toLowerCase().match(/[a-z]+/g) || []) {
      if (t.length < 4) continue;
      const p = pre(x, t); if (p >= 4 && p >= Math.min(x.length, t.length) - 3) return true;
    }
  }
  return false;
}

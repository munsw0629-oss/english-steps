/* Dad English — word meanings in the learner's own language.
   The app reads the phone's language on first start (Settings › My language to change it) and shows a
   translation under the English meaning in the dictionary pop-up and on word cards.
   Data: translations from the English Wiktionary (CC BY-SA 4.0), extracted by Wiktextract (kaikki.org),
   for the ~33,000 words of the app's dictionary. One small file per language and letter:
   tr/<language>/<letter>.json  →  {"apple": [["n", ["사과", "애플"]]], ...}  (n noun, v verb, a adjective,
   r adverb, p other). Files load only for the chosen language and are kept for offline use. */
'use strict';

const TRL = {
  ko: ['한국어', 'Korean'], es: ['Español', 'Spanish'], zh: ['中文 (简体)', 'Chinese'], ja: ['日本語', 'Japanese'], vi: ['Tiếng Việt', 'Vietnamese'],
  tl: ['Tagalog / Filipino', 'Tagalog'], pt: ['Português', 'Portuguese'], fr: ['Français', 'French'], de: ['Deutsch', 'German'], it: ['Italiano', 'Italian'],
  ru: ['Русский', 'Russian'], uk: ['Українська', 'Ukrainian'], ar: ['العربية', 'Arabic'], fa: ['فارسی', 'Persian'], hi: ['हिन्दी', 'Hindi'],
  bn: ['বাংলা', 'Bengali'], ur: ['اردو', 'Urdu'], th: ['ไทย', 'Thai'], id: ['Bahasa Indonesia', 'Indonesian'], tr: ['Türkçe', 'Turkish'],
  pl: ['Polski', 'Polish'], sw: ['Kiswahili', 'Swahili'], my: ['မြန်မာ', 'Burmese']
};
const TR = {shards: {}, loading: {}};
const TRPOS = {noun: 'n', verb: 'v', adjective: 'a', adj: 'a', adverb: 'r', adv: 'r', n: 'n', v: 'v', a: 'a', r: 'r', s: 'a'};
const TRPOSNAME = {n: 'noun', v: 'verb', a: 'adjective', r: 'adverb', p: ''};
function detectLang() {
  for (const l of (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''])) {
    const c = String(l).toLowerCase().split('-')[0];
    if (c === 'en') return '';
    if (c === 'fil') return 'tl';
    if (c === 'in') return 'id';
    if (TRL[c]) return c;
  }
  return '';
}
if (!state.settings.trFix1) { state.settings.trFix1 = 1; const h = state.settings.help; if ((h === 'es' && state.settings.native === 'ko') || (h === 'ko' && state.settings.native === 'es')) { state.settings.native = h; state.settings.nativeAuto = true; save(); } }
if (state.settings.native === undefined) { state.settings.native = detectLang(); S.nativeNew = !!state.settings.native; save(); }
const myLang = () => (state.settings.native && TRL[state.settings.native] ? state.settings.native : '');

function trShard(L, ch) {
  const k = L + '/' + ch;
  if (TR.shards[k]) return Promise.resolve(TR.shards[k]);
  if (!TR.loading[k]) TR.loading[k] = fetch(`tr/${L}/${ch}.json`).then(r => (r.ok ? r.json() : {})).catch(() => null)
    .then(j => { if (j) TR.shards[k] = j; return j || {}; }).finally(() => { delete TR.loading[k]; });
  return TR.loading[k];
}
// The translation entry for a word, or undefined while its file is still loading.
function trEntry(word, L = myLang()) {
  const w = String(word || '').toLowerCase().trim(), ch = w[0];
  if (!L || !ch || !/[a-z]/.test(ch)) return null;
  const sh = TR.shards[L + '/' + ch];
  if (sh) return sh[w] || (w.endsWith('s') && sh[w.slice(0, -1)]) || null;
  trShard(L, ch).then(trFill);
  return undefined;
}
function trText(e, pos) {
  if (!e || !e.length) return '';
  const p = TRPOS[String(pos || '').toLowerCase().split(/[\s/,(]/)[0]];
  const g = (p && e.find(x => x[0] === p)) || e[0];
  return g[1].slice(0, 3).join(' · ');
}
// One line for a word card: "🌐 한국어 사과 · 애플"
// Languages for word meanings: the help language (Español / 한국어) and My language, each once.
const trLangs = () => [typeof HELP === 'function' && HELP() && TRL[HL()] ? HL() : '', myLang()].filter((x, i, a) => x && a.indexOf(x) === i);
function trLine(word, pos, L) {
  if (L === 'es' && typeof ES === 'function' && ES() && typeof esFor === 'function' && esFor(word)) return '';   // the Spanish helper already shows it
  const e = trEntry(word, L);
  const inner = e === undefined ? '…' : e ? esc(trText(e, pos)) : '';
  if (e === null || (e && !inner)) return '';
  return `<div class="trl notr" lang="${L}" dir="auto" data-trw="${esc(word)}" data-trp="${esc(pos || '')}"><span class="trlang">${esc(TRL[L][0])}</span> ${inner}</div>`;
}
function trHtml(word, pos) { return trLangs().map(L => trLine(word, pos, L)).join(''); }
// The block for the dictionary pop-up: every part of speech
function trPopOne(word, L) {
  const e = trEntry(word, L);
  if (e === undefined) return `<div class="trl notr" lang="${L}" dir="auto" data-trw="${esc(word)}" data-trall="1"><span class="trlang">${esc(TRL[L][0])}</span> …</div>`;
  if (!e) return `<p class="small muted notr" style="margin-top:6px">No ${esc(TRL[L][1])} translation for this word yet.</p>`;
  return `<div class="trl big notr" lang="${L}" dir="auto"><span class="trlang">${esc(TRL[L][0])}</span>${e.map(([p, ws]) => `<div>${TRPOSNAME[p] ? `<span class="badge">${TRPOSNAME[p]}</span> ` : ''}${esc(ws.join(' · '))}</div>`).join('')}</div>`;
}
function trPopHtml(word) { return trLangs().map(L => trPopOne(word, L)).join(''); }
// When a file arrives, fill the lines that were waiting for it (without redrawing the page).
function trFill() {
  document.querySelectorAll('[data-trw]').forEach(el => {
    const w = el.dataset.trw, L = el.lang || myLang(), e = trEntry(w, L);
    if (e === undefined) return;
    if (el.dataset.trall) { el.outerHTML = trPopOne(w, L); return; }
    if (!e) { el.remove(); return; }
    el.innerHTML = `<span class="trlang">${esc(TRL[L][0])}</span> ${esc(trText(e, el.dataset.trp))}`;
    delete el.dataset.trw;
  });
}
function trPanel() {
  const L = myLang(), det = detectLang();
  return `<div class="panel" id="mylang"><h2>🌐 My language</h2>
    <p class="small muted">Word meanings also show in your language: in the dictionary (📖 Look up) and on word cards. The English you practice stays in English.</p>
    <select id="nativeSel" data-chg="native" style="margin-top:10px" aria-label="My language">
      <option value="" ${!L ? 'selected' : ''}>English only (no translation)</option>
      ${Object.entries(TRL).sort((a, b) => a[1][1].localeCompare(b[1][1])).map(([k, v]) => `<option value="${k}" ${L === k ? 'selected' : ''}>${esc(v[0])}${v[0] !== v[1] ? ` · ${v[1]}` : ''}</option>`).join('')}
    </select>
    ${det && det !== L ? `<p class="small" style="margin-top:6px">Your phone's language is ${esc(TRL[det][0])}. <a href="#" data-act="useDetected">Use it</a></p>` : ''}
    <p class="note" style="margin-top:8px">Translations come from Wiktionary (CC BY-SA 4.0), made by volunteers${L === 'ko' ? ', and the National Institute of Korean Language\'s Korean-English Learners\' Dictionary (한국어기초사전, CC BY-SA 2.0 KR)' : ''}. Some words have no translation yet; common words are covered best.</p></div>`;
}
INP.native = el => { state.settings.native = el.value; state.settings.nativeAuto = false; save(); render(); toast(el.value ? `Word meanings will also show in ${TRL[el.value][0]}.` : 'Translations are off.'); };
ACT.useDetected = (b, e) => { e && e.preventDefault(); state.settings.native = detectLang(); state.settings.nativeAuto = false; save(); render(); };
// Save the user's language for offline use (with the dictionary's "Save for offline")
async function trSaveAll() { const L = myLang(); if (!L) return 0; let n = 0; for (const ch of 'abcdefghijklmnopqrstuvwxyz') { try { await fetch(`tr/${L}/${ch}.json`); n++; } catch (e) {} } return n; }

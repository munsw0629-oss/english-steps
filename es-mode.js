/* Dad English — help language mode (English only, Español or 한국어).
   When it is on: menus, buttons and instructions appear in Spanish, and lessons show Spanish help
   (translations, explanations). The English being practiced always stays in English.
   Translations of lesson content are in content/es-*.js; interface text is in ES_UI below. */
'use strict';

const HL = () => ({es: 'es', ko: 'ko'})[state.settings.help] || 'en';   // help language: en, es or ko
const ES = () => HL() === 'es';
const KO = () => HL() === 'ko';
const HELP = () => HL() !== 'en';
const HLOC = () => ({es: 'es', ko: 'ko-KR'})[HL()] || 'en-US';   // for dates
const HFLAG = () => ({es: '🇪🇸', ko: '🇰🇷'})[HL()] || '';
const HTITLE = () => ({es: '🇪🇸 En español', ko: '🇰🇷 한국어 설명'})[HL()] || '';
const HTIP = () => ({es: 'Consejo para hispanohablantes:', ko: '한국어 사용자를 위한 팁:'})[HL()] || '';
// Help content for the current help language (C.es or C.ko)
const CES = () => (KO() ? C.ko : ES() ? C.es : null) || {};
// Spanish for an English word or phrase from the lessons (or '' if none).
function esFor(w, deck) {
  if (!w) return '';
  const e = CES(), k = String(w).trim(), lk = k.toLowerCase();
  return (deck === 'falsefriends' && e.ff && e.ff[lk]) || (e.words && (e.words[k] || e.words[lk])) || (e.ff && e.ff[lk]) || (e.gloss && e.gloss[lk]) || (e.basics && e.basics[lk]) || '';
}
// A small Spanish help line (only in Spanish mode).
const esHtml = (txt, cls = '') => HELP() && txt ? `<div class="es ${cls}" lang="${HL()}">${HFLAG()} ${esc(txt)}</div>` : '';

// ---------- Interface translation ----------
// Exact interface strings (English → Spanish). Lesson content is never translated by this table.
// Generic patterns ("Remove …", "Delete …") go last so the more exact ones win.
const _gen = p => /^\^(Remove|Delete|Listen:|＋) /.test(p[0].source) && p[0].source.endsWith('(.+)$');
const _ord = a => a.filter(p => !_gen(p)).concat(a.filter(_gen));
const UI_TABLES = {es: window.ES_UI_TABLE || {}, ko: window.KO_UI_TABLE || {}};
// Interface strings with numbers or names in them.
const UI_PATS = {es: _ord(window.ES_UI_PATTERNS || []), ko: _ord(window.KO_UI_PATTERNS || [])};
function T(s) {
  if (!HELP() || s == null) return s;
  const ES_UI = UI_TABLES[HL()], ES_PAT = UI_PATS[HL()];
  const str = String(s), lead = str.match(/^\s*/)[0], trail = str.match(/\s*$/)[0], core = str.trim();
  if (!core) return str;
  if (ES_UI[core] != null) return lead + ES_UI[core] + trail;
  for (const [re, f] of ES_PAT) { const m = core.match(re); if (m) return lead + (typeof f === 'function' ? f(...m) : core.replace(re, f)) + trail; }
  // "📝 message" → translate the message after the emoji
  const em = core.match(/^([^A-Za-z0-9"“(¿¡‹'.]+?)\s+(\S.*)$/u);
  if (em) { const r = T(em[2]); if (r !== em[2]) return lead + em[1] + ' ' + r + trail; }
  // "Vocabulary, Grammar, Reading" → translate each item when all are known
  if (core.includes(', ')) { const parts = core.split(', '); if (parts.every(x => ES_UI[x] != null)) return lead + parts.map(x => ES_UI[x]).join(', ') + trail; }
  // Several sentences → translate each one when all are known
  const ss = core.split(/(?<=[.!?])\s+(?=[A-Z"“✓✗⬆⬇])/);
  if (ss.length > 1) { const tt = ss.map(x => T(x)); if (tt.every((x, i) => x !== ss[i])) return lead + tt.join(' ') + trail; }
  return str;
}
// A help line under a quiz question: the instruction part translated (the English being tested stays as is).
function qHelp(html) {
  if (!HELP() || !html) return '';
  const d = document.createElement('div'); d.innerHTML = html;
  d.querySelectorAll('button,.say').forEach(x => x.remove());
  const parts = [];
  d.querySelectorAll('.eyebrow').forEach(x => { parts.push(x.textContent.trim()); x.remove(); });
  const rest = [...d.childNodes].filter(n => n.nodeType === 3 || /^(B|I|EM|STRONG|SPAN)$/.test(n.nodeName)).map(n => n.textContent).join('').replace(/\s+/g, ' ').trim();
  if (rest) parts.push(rest);
  const out = parts.map(x => [x, T(x)]).filter(([a, b]) => b !== a).map(([, b]) => b);
  return out.length ? esHtml(out.join(' · ')) : '';
}
// Containers whose text is English lesson content: never translate inside them.
const ES_SKIP = '.passage,.opt,.word,.example,.tok,.ctx,.big,.target,mark,.notr,pre,textarea,.es,.es-panel,#tkLive';
function translateDom(root) {
  if (!HELP() || !root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode: n => (!n.nodeValue.trim() || (n.parentElement && n.parentElement.closest(ES_SKIP))) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT});
  const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const n of nodes) { const t = T(n.nodeValue); if (t !== n.nodeValue) n.nodeValue = t; }
  root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(el => {
    if (el.closest(ES_SKIP.replace(',textarea', '').replace(',.example', ''))) return;
    for (const a of ['placeholder', 'aria-label', 'title']) if (el.hasAttribute(a)) { const v = el.getAttribute(a), t = T(v); if (t !== v) el.setAttribute(a, t); }
  });
}
// Text that appears after the screen is drawn (status lines, results) is translated too.
let _esQueued = false;
new MutationObserver(() => {
  if (!HELP() || _esQueued) return; _esQueued = true;
  setTimeout(() => { _esQueued = false; ['app', 'top', 'nav', 'audiobar', 'dict', 'updbar', 'tipbox'].forEach(id => translateDom(document.getElementById(id))); }, 0);
}).observe(document.body, {childList: true, subtree: true, characterData: true});
// Dialog boxes in Spanish too
const _confirm = window.confirm.bind(window), _alert = window.alert.bind(window);
window.confirm = m => _confirm(T(m)); window.alert = m => _alert(T(m));
ACT.setHelp = b => {
  state.settings.help = b.dataset.k;
  // Word meanings follow the help language, unless the person picked My language themselves
  const s = state.settings, k = b.dataset.k;
  if (!s.native || s.nativeAuto) { s.native = k === 'en' ? (typeof detectLang === 'function' ? detectLang() : '') : k; s.nativeAuto = true; }
  save(); document.documentElement.lang = HL(); render();
};

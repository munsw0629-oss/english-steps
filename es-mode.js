/* English Steps — Spanish help mode ("Idioma de ayuda: Español").
   When it is on: menus, buttons and instructions appear in Spanish, and lessons show Spanish help
   (translations, explanations). The English being practiced always stays in English.
   Translations of lesson content are in content/es-*.js; interface text is in ES_UI below. */
'use strict';

const ES = () => state.settings.help === 'es';
const CES = () => C.es || {};
// Spanish for an English word or phrase from the lessons (or '' if none).
function esFor(w, deck) {
  if (!w) return '';
  const e = CES(), k = String(w).trim(), lk = k.toLowerCase();
  return (deck === 'falsefriends' && e.ff && e.ff[lk]) || (e.words && (e.words[k] || e.words[lk])) || (e.ff && e.ff[lk]) || (e.gloss && e.gloss[lk]) || (e.basics && e.basics[lk]) || '';
}
// A small Spanish help line (only in Spanish mode).
const esHtml = (txt, cls = '') => ES() && txt ? `<div class="es ${cls}" lang="es">🇪🇸 ${esc(txt)}</div>` : '';

// ---------- Interface translation ----------
// Exact interface strings (English → Spanish). Lesson content is never translated by this table.
const ES_UI = window.ES_UI_TABLE || {};
// Interface strings with numbers or names in them.
const ES_PAT = window.ES_UI_PATTERNS || [];
function T(s) {
  if (!ES() || s == null) return s;
  const str = String(s), lead = str.match(/^\s*/)[0], trail = str.match(/\s*$/)[0], core = str.trim();
  if (!core) return str;
  if (ES_UI[core] != null) return lead + ES_UI[core] + trail;
  for (const [re, f] of ES_PAT) { const m = core.match(re); if (m) return lead + (typeof f === 'function' ? f(...m) : core.replace(re, f)) + trail; }
  // "📝 message" → translate the message after the emoji
  const em = core.match(/^([^A-Za-z0-9"“(¿¡‹'.]+?)\s+(\S.*)$/u);
  if (em) { const r = T(em[2]); if (r !== em[2]) return lead + em[1] + ' ' + r + trail; }
  // "Vocabulary, Grammar, Reading" → translate each item when all are known
  if (core.includes(', ')) { const parts = core.split(', '); if (parts.every(x => ES_UI[x] != null)) return lead + parts.map(x => ES_UI[x]).join(', ') + trail; }
  return str;
}
// Containers whose text is English lesson content: never translate inside them.
const ES_SKIP = '.passage,.opt,.word,.example,.tok,.ctx,.big,.target,mark,.notr,pre,textarea,.es,.es-panel,#tkLive';
function translateDom(root) {
  if (!ES() || !root) return;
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
  if (!ES() || _esQueued) return; _esQueued = true;
  setTimeout(() => { _esQueued = false; ['app', 'top', 'nav', 'audiobar', 'dict'].forEach(id => translateDom(document.getElementById(id))); }, 0);
}).observe(document.body, {childList: true, subtree: true, characterData: true});
// Dialog boxes in Spanish too
const _confirm = window.confirm.bind(window), _alert = window.alert.bind(window);
window.confirm = m => _confirm(T(m)); window.alert = m => _alert(T(m));
ACT.setHelp = b => { state.settings.help = b.dataset.k; save(); document.documentElement.lang = ES() ? 'es' : 'en'; render(); };

/* Dad English — core: storage, themes, audio (text-to-speech, speech recognition, recording),
   routing, shared helpers, and the Today / Practice / Plan / Progress / Settings / Welcome screens.
   No accounts, no server: everything is saved in this browser's local storage. */
'use strict';
const APP_VERSION = '1.25.0';
const WHATS_NEW = 'New: 📰 Daily reading, a new short reading every day (Today or Practice). Listening voices now show 👨 Men and 👩 Women, with a “Deeper voice” switch.';
const KEY = 'english-steps-v1', PHOTO_KEY = 'english-steps-photo';
const C = window.CONTENT;

// ---------- Fixed definitions ----------
const LV = {
  B: {name: 'Beginner', desc: 'Everyday words, short sentences, simple present and past.'},
  I: {name: 'Intermediate', desc: 'Longer conversations, more tenses, emails and short paragraphs.'},
  F: {name: 'Fluent', desc: 'Advanced vocabulary, complex grammar, full paragraphs and opinions.'}
};
const LVS = ['B', 'I', 'F'];
const MODS = {
  roots:     {name: 'Root words', icon: '🌱', unit: 'questions', desc: 'Decode new words from their parts.'},
  vocab:     {name: 'Vocabulary', icon: '🗂️', unit: 'cards', desc: 'Flashcards that come back when you need them.'},
  phrasal:   {name: 'Phrasal verbs', icon: '🧗', unit: 'cards', desc: 'Verbs like give up, look after, find out.'},
  grammar:   {name: 'Grammar', icon: '🧩', unit: 'lesson parts', desc: 'Lessons in 5 short parts: learn, tips, practice, use it, quiz.'},
  reading:   {name: 'Reading', icon: '📖', unit: 'passages', desc: 'Read, listen and answer questions.'},
  daily:     {name: 'Daily reading', icon: '📰', unit: 'readings', desc: 'A new short reading every day.'},
  writing:   {name: 'Writing', icon: '✍️', unit: 'pieces', desc: 'From one sentence to full paragraphs.'},
  speaking:  {name: 'Speaking', icon: '🗣️', unit: 'phrases', desc: 'Listen, repeat and check your speech.'},
  smalltalk: {name: 'Small talk', icon: '💬', unit: 'replies', desc: 'Friendly everyday conversations.'},
  listening: {name: 'Listening', icon: '🎧', unit: 'exercises', desc: 'Dictation and conversations.'}
};
const MODLIST = Object.keys(MODS);
{ const n = ['B', 'I', 'F'].reduce((a, k) => a + ((C.topics.phrasal || {})[k] || []).length, 0); if (n) MODS.phrasal.desc = `${n.toLocaleString('en-US')} verbs like give up, look after, find out.`; }
const PRESETS = {
  light:    {name: 'Light', min: 15, items: {vocab: 8, speaking: 3, listening: 3}},
  balanced: {name: 'Balanced', min: 30, items: {vocab: 10, roots: 6, grammar: 2, reading: 1, speaking: 5, smalltalk: 4, listening: 5}},
  full:     {name: 'Intensive', min: 45, items: {vocab: 15, roots: 8, grammar: 2, reading: 1, writing: 1, speaking: 8, smalltalk: 4, listening: 6}}
};
const THEMES = {
  sage: {name: 'Sage', l: '#27665c', d: '#8fd1b8'}, ocean: {name: 'Ocean', l: '#1d5f9c', d: '#8cc2f5'},
  sunset: {name: 'Sunset', l: '#b3501f', d: '#f4a77f'}, plum: {name: 'Plum', l: '#743d8a', d: '#d3a4e6'},
  forest: {name: 'Forest', l: '#3f6b26', d: '#a9d48b'}, rose: {name: 'Rose', l: '#ad3558', d: '#f19ab2'},
  graphite: {name: 'Graphite', l: '#3b4550', d: '#c3ccd6'}, contrast: {name: 'High contrast', l: '#0000c8', d: '#ffd400', hc: true}
};
const BGS = {plain: 'Plain', dots: 'Dots', grid: 'Grid', notebook: 'Notebook', glow: 'Soft glow', photo: 'My photo'};
const FONTS = {
  sans: {name: 'Clean', css: 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif'},
  readable: {name: 'Wide & clear', css: 'Verdana,Tahoma,"DejaVu Sans",sans-serif'},
  serif: {name: 'Book', css: 'Georgia,"Times New Roman",serif'}
};
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// ---------- Helpers ----------
const $ = id => document.getElementById(id);
// Dad, the app's character (drawn by SW). dadPop() shows him with a small speech bubble.
const dadImg = (cls = '') => `<img class="dad ${cls}" src="dad.png" alt="" aria-hidden="true">`;
const dadPop = (emoji = '') => `<div class="dadpop">${dadImg()}${emoji ? `<span class="bubble">${emoji}</span>` : ''}</div>`;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const pad = n => String(n).padStart(2, '0');
const dateKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => dateKey();
const addDays = (key, n) => { const [y, m, d] = key.split('-').map(Number); return dateKey(new Date(y, m - 1, d + n)); };
const pct = (a, b) => b ? Math.max(0, Math.min(100, Math.round(a / b * 100))) : 0;
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const sayBtn = (text, label = '🔊') => `<button class="say" data-say="${esc(text)}" aria-label="Listen: ${esc(text)}">${label}</button>`;
const lvName = l => LV[l].name;

// ---------- Saved state ----------
function defaults() {
  return {
    v: 1, created: today(),
    profile: {name: '', level: 'B', setup: false},
    settings: {theme: 'sage', accent: '', bg: 'plain', mode: 'auto', scale: 1.15, font: 'sans', voice: '', voiceL: '', voiceB: '', deepL: false, deepB: false, rate: 0.9, lang: 'en-US', selTTS: true, ltOn: true, speech: 'browser', deviceReady: false, help: 'en', sfx: true},
    plan: {days: [true, true, true, true, true, true, true], goal: 30, items: presetItems('balanced'), custom: {}},
    log: {}, srs: {}, myWords: [], scores: {}, rootsKnown: {}, journal: [], drafts: {}, marks: {}, wmist: {}, talkDone: {}, exams: [], examLive: null
  };
}
function presetItems(k) { return MODLIST.filter(m => PRESETS[k].items[m]).map(m => ({m, n: PRESETS[k].items[m]})); }
let storageOK = true;
let state = load();
function load() {
  const d = defaults();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return d;
    return mergeState(JSON.parse(raw));
  } catch (e) { storageOK = false; return d; }
}
function mergeState(s) {
  const d = defaults();
  if (!s || typeof s !== 'object') return d;
  const out = Object.assign(d, s);
  for (const k of ['profile', 'settings', 'plan']) out[k] = Object.assign(defaults()[k], s[k] || {});
  for (const k of ['log', 'srs', 'scores', 'rootsKnown', 'drafts', 'marks', 'wmist', 'talkDone']) if (!out[k] || typeof out[k] !== 'object' || Array.isArray(out[k])) out[k] = {};
  for (const k of ['myWords', 'journal', 'exams']) if (!Array.isArray(out[k])) out[k] = [];
  if (out.examLive && (!Array.isArray(out.examLive.qs) || !out.examLive.qs.length)) out.examLive = null;
  if (!Array.isArray(out.plan.days) || out.plan.days.length !== 7) out.plan.days = d.plan.days;
  if (!Array.isArray(out.plan.items)) out.plan.items = d.plan.items;
  if (!out.plan.custom || typeof out.plan.custom !== 'object') out.plan.custom = {};
  if (!LV[out.profile.level]) out.profile.level = 'B';
  // 1.17.1: undo 1.17.0's grammar goal bump (4 → 2); the whole Learn part counts as 1 again
  if (out.gStepsV === 1) [out.plan.items, ...Object.values(out.plan.custom)].forEach(a => Array.isArray(a) && a.forEach(x => { if (x.m === 'grammar' && x.n === 4) x.n = 2; }));
  out.gStepsV = 2;
  out.pdV = out.pdV || 0;
  return out;
}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); storageOK = true; } catch (e) { storageOK = false; }
  if (typeof remSyncSoon === 'function') remSyncSoon();
}

// ---------- Daily log, plan and streak ----------
function dayLog(k = today()) { return state.log[k] || (state.log[k] = {sec: 0, u: {}}); }
function planItems(d = new Date()) { const c = state.plan.custom[d.getDay()]; return (c || state.plan.items).filter(x => MODS[x.m]); }
function isStudyDay(d = new Date()) { return !!state.plan.days[d.getDay()]; }
function targetFor(m) { const it = planItems().find(x => x.m === m); return it ? it.n : 0; }
function addUnits(m, n = 1) {
  const L = dayLog(), before = L.u[m] || 0;
  L.u[m] = before + n;
  const h = new Date().getHours(); L.h0 = Math.min(L.h0 ?? 24, h); L.h1 = Math.max(L.h1 ?? -1, h);   // for the Early bird / Night owl medals
  snapPlan();
  const t = targetFor(m);
  if (isStudyDay() && t && before < t && L.u[m] >= t) {
    const all = planItems().every(x => (L.u[x.m] || 0) >= x.n);
    toast(all ? '🎉 You finished today\'s whole plan!' : `${MODS[m].icon} ${MODS[m].name} goal done for today!`);
  }
  save();
}
// Today's plan is copied into the day's log, and a finished day stays finished:
// changing the goals later never takes away a day you already completed.
function snapPlan(k = today()) {
  const L = state.log[k]; if (!L || k !== today()) return;
  L.pl = planItems().map(x => ({m: x.m, n: x.n})); L.st = isStudyDay() ? 1 : 0;
  if (!L.pd && planDoneLive(k)) L.pd = 1;
}
// One item counts at most once a day from marking it (Again, Need more practice, Confident or Completed).
// noteItem() records that an activity already counted this item today, so marking it afterwards doesn't count twice.
function noteItem(sec, id) { if (id == null) return; const L = dayLog(); (L.it || (L.it = {}))[sec + '|' + id] = 1; }
function countItem(sec, id, n = 1) { const L = dayLog(), it = L.it || (L.it = {}), k = sec + '|' + id; if (it[k]) return false; it[k] = 1; addUnits(sec, n); return true; }
function activeDay(k) { const L = state.log[k]; return !!L && (!!L.exam || Object.values(L.u || {}).some(v => v > 0) || L.sec >= 120); }
// A day is complete when you took an exam, or finished the day's plan (or both).
// The plan itself always shows what you really did.
const examDay = (L = dayLog()) => !!L.exam;
// The plan a day was studied with (saved in the log; older days use the current plan)
function dayPlan(k) { const L = state.log[k] || {}, [y, m, d] = k.split('-').map(Number), dt = new Date(y, m - 1, d), now = k === today(); return {items: !now && L.pl ? L.pl : planItems(dt), study: !now && L.st != null ? !!L.st : isStudyDay(dt)}; }
function planDoneLive(k) {
  const L = state.log[k], P = dayPlan(k);
  return !!L && P.study && P.items.length > 0 && P.items.every(x => ((L.u || {})[x.m] || 0) >= x.n);
}
function planDone(k) {
  const L = state.log[k]; if (!L) return false;
  if (L.pd) return true;
  if (k === today() && planDoneLive(k)) { L.pd = 1; save(); return true; }
  return false;
}
// One time: keep the days that were already complete before day plans were saved
if (!state.pdV) { for (const k of Object.keys(state.log)) if (planDoneLive(k)) state.log[k].pd = 1; state.pdV = 1; save(); }
const dayComplete = k => !!((state.log[k] || {}).exam) || planDone(k);
function streak() {
  let k = today(), n = 0;
  if (!activeDay(k)) k = addDays(k, -1);
  // Rest days in the plan don't break the streak.
  for (let i = 0; i < 3650; i++) {
    const [y, m, d] = k.split('-').map(Number), dow = new Date(y, m - 1, d).getDay();
    if (activeDay(k)) n++;
    else if (state.plan.days[dow]) break;
    if (k <= state.created) break;
    k = addDays(k, -1);
  }
  return n;
}
// Only time spent doing activities counts: practice screens, quizzes, exams and the level check
// (not menus, lists, Today, Progress, My plan or Settings).
function onActivity() {
  const r = route();
  if (r[0] === 'm') return !['list', 'mine'].includes(r[2]) && !((r[1] === 'vocab' || r[1] === 'phrasal') && (r[2] || 'cards') === 'cards' && !S[r[1] + '_s']) && !(['grammar', 'reading', 'writing', 'smalltalk'].includes(r[1]) && (!r[2] || r[2] === 'list'));
  return (r[0] === 'exams' && r[1] === 'take') || r[0] === 'placement';
}
// Study time: counts 15-second ticks while the app is visible and you touched it in the last 2 minutes.
let lastTouch = Date.now();
['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach(ev => addEventListener(ev, () => { lastTouch = Date.now(); }, {passive: true}));
setInterval(() => {
  if (document.visibilityState === 'visible' && onActivity() && (Date.now() - lastTouch < 120000 || TTS.busy)) { dayLog().sec += 15; save(); }
}, 15000);

// ---------- Themes ----------
const mq = matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  const s = state.settings, root = document.documentElement, th = THEMES[s.theme] || THEMES.sage;
  const dark = s.mode === 'dark' || (s.mode === 'auto' && mq.matches);
  root.dataset.mode = dark ? 'dark' : 'light';
  root.dataset.hc = th.hc ? 'on' : 'off';
  let accent = dark ? th.d : th.l;
  if (s.accent && !th.hc) accent = dark ? `color-mix(in srgb, ${s.accent} 55%, white)` : s.accent;
  root.style.setProperty('--accent', accent);
  root.style.setProperty('--scale', s.scale);
  root.style.setProperty('--font', (FONTS[s.font] || FONTS.sans).css);
  document.body.className = 'bg-' + (s.bg in BGS ? s.bg : 'plain');
  if (s.bg === 'photo') {
    let ph = null; try { ph = localStorage.getItem(PHOTO_KEY); } catch (e) {}
    if (ph) document.body.style.setProperty('--photo', `url("${ph}")`); else document.body.className = 'bg-plain';
  }
  const meta = document.querySelector('meta[name=theme-color]');
  if (meta) meta.content = dark ? '#111615' : (s.accent || th.l);
}
mq.addEventListener ? mq.addEventListener('change', applyTheme) : mq.addListener(applyTheme);

// ---------- Text-to-speech (free, built into the device) ----------
const TTS = {
  ok: 'speechSynthesis' in window, voices: [], busy: false, token: 0,
  load() {
    if (!this.ok) return;
    const all = speechSynthesis.getVoices();
    this.voices = all.filter(v => /^en([-_]|$)/i.test(v.lang));
  },
  // Novelty voices (iPhone / Mac) are never chosen automatically
  odd: v => /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Junior|Kathy|Ralph)\b/i.test(v.name || ''),
  // Is this sound part of listening practice? (then the voice chosen for listening is used)
  listening() {
    const r = route(), L = state.examLive;
    return (r[0] === 'm' && r[1] === 'listening') || r[0] === 'placement' || (r[0] === 'exams' && r[1] === 'take' && !!L && (L.qs[L.i] || {}).sec === 'listening');
  },
  voice(speaker) {
    const s = state.settings, list = this.voices;
    if (!list.length) return null;
    const pref = (s.lang || 'en-US').toLowerCase().replace('_', '-'), by = uri => uri ? list.find(v => v.voiceURI === uri) : null;
    const nice = list.filter(v => !this.odd(v)), base = nice.length ? nice : list;
    const sameLang = base.filter(v => v.lang.toLowerCase().replace('_', '-') === pref);
    const pool = sameLang.length ? sameLang : base;
    const main = (this.listening() && by(s.voiceL)) || by(s.voice) || pool.find(v => v.default) || pool[0];
    if (speaker === 'B') return by(s.voiceB) || pool.find(v => v !== main) || base.find(v => v !== main) || main;
    return main;
  },
  // "Deeper voice" (Choose voices) lowers the pitch; two speakers who share one voice always get different pitches
  pitch(sp) {
    const s = state.settings, a = this.listening() && s.deepL ? 0.7 : 1;
    if (sp !== 'B') return a;
    const b = s.deepB ? 0.7 : 1;
    return this.voice('B') !== this.voice('A') || a !== b ? b : b === 1 ? 0.75 : 0.5;
  },
  // Splits long text into sentence-sized pieces (some browsers stop long speech early).
  chunks(text) {
    const out = []; const re = /[^.!?;:\n]+[.!?;:]*["”']?\s*|\n+/g; let m, buf = '', start = 0;
    while ((m = re.exec(text))) {
      if (!buf) start = m.index;
      buf += m[0];
      if (buf.length > 120 || /[.!?]["”']?\s*$/.test(buf) || /\n/.test(m[0])) { if (buf.trim()) out.push({t: buf, at: start}); buf = ''; }
    }
    if (buf.trim()) out.push({t: buf, at: start});
    return out;
  },
  speak(text, o = {}) {
    if (!this.ok) { toast('Audio is not available in this browser.'); return; }
    this.stop(true);
    const my = ++this.token, parts = typeof text === 'string' ? [{t: text, sp: o.speaker}] : text; // or [{t, sp}]
    const queue = [];
    for (const p of parts) for (const c of this.chunks(p.t)) queue.push({t: c.t, at: (p.at || 0) + c.at, sp: p.sp});
    this.busy = true; lastAudioOut = Date.now() + 60000; showAudioBar();
    const next = i => {
      if (my !== this.token) return;
      if (i >= queue.length) { this.busy = false; lastAudioOut = Date.now(); showAudioBar(); o.onend && o.onend(); return; }
      const q = queue[i], u = new SpeechSynthesisUtterance(q.t);
      const v = this.voice(q.sp); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = state.settings.lang || 'en-US';
      u.rate = (o.rate || state.settings.rate) * (o.slow ? 0.7 : 1);
      u.pitch = this.pitch(q.sp);
      if (o.onword) u.onboundary = e => { if (e.name === 'word' || e.name === undefined) o.onword(q.at + e.charIndex); };
      u.onend = () => next(i + 1);
      u.onerror = e => { if (e.error !== 'interrupted' && e.error !== 'canceled') { this.busy = false; showAudioBar(); toast('Audio stopped: ' + (e.error || 'unknown error')); } };
      if (o.onpart) o.onpart(i);
      speechSynthesis.speak(u);
    };
    next(0);
  },
  stop(silent) {
    this.token++;
    if (this.ok) speechSynthesis.cancel();
    if (this.busy) lastAudioOut = Date.now();
    this.busy = false;
    document.querySelectorAll('.w.hl').forEach(x => x.classList.remove('hl'));
    if (!silent) showAudioBar();
  }
};
if (TTS.ok) { TTS.load(); speechSynthesis.onvoiceschanged = () => { TTS.load(); if (route()[0] === 'settings' || route()[2] === 'voices') render(); }; }
const say = (t, o) => TTS.speak(t, o);

// ---------- Highlight a passage and hear it ----------
let selText = '';
document.addEventListener('selectionchange', () => {
  clearTimeout(document._selT);
  document._selT = setTimeout(() => {
    const sel = getSelection(), t = sel ? sel.toString().trim() : '';
    const a = document.activeElement;
    const inField = a && /^(TEXTAREA|INPUT)$/.test(a.tagName);
    selText = (!inField && (state.settings.selTTS || t.split(/\s+/).length <= 3) && t.length > 0 && t.length < 4000 && sel.anchorNode && $('app').contains(sel.anchorNode)) ? t : '';
    showAudioBar();
  }, 200);
});
// Shrink a big word (on cards) until it fits its box, so a long word is never split in the middle.
function fitWords(root = document) {
  root.querySelectorAll('.wlface .word, .wlface.back > .row b, .fit').forEach(el => {
    el.style.fontSize = '';
    const box = el.parentElement; if (!box || !box.clientWidth) return;
    const over = () => (el.clientWidth && el.scrollWidth > el.clientWidth + 1) || box.scrollWidth > box.clientWidth + 1;
    let fs = parseFloat(getComputedStyle(el).fontSize), n = 0;
    while (over() && fs > 14 && n++ < 40) { fs *= .93; el.style.fontSize = fs + 'px'; }
  });
}
addEventListener('resize', () => { clearTimeout(fitWords._t); fitWords._t = setTimeout(() => fitWords(), 150); });
function showAudioBar() {
  const b = $('audiobar'); if (!b) return;
  let h = '';
  if (selText && /[a-z]/i.test(selText) && selText.split(/\s+/).length <= 3 && selText.length <= 40) h += `<button class="primary" data-act="lookupSel">📖 Look up</button>`;
  if (selText) h += `<button class="${selText.split(/\s+/).length <= 3 ? '' : 'primary'}" data-act="saySel">🔊 Listen</button>`;
  if (TTS.busy) h += `<button data-act="stopAudio">⏹ Stop</button>`;
  b.innerHTML = h; b.hidden = !h; translateDom(b);
}

// ---------- Speech recognition and recording ----------
const SRC = window.SpeechRecognition || window.webkitSpeechRecognition;
const canRecognize = !!SRC;
const canRecord = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
// iPhone/iPad detection (iPadOS reports itself as a Mac with touch)
const IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const STANDALONE = navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
const SRLOG = []; // last speech-recognition events, shown in Settings › Speech check test
function srLog(x) { SRLOG.push(new Date().toLocaleTimeString() + '  ' + x); if (SRLOG.length > 40) SRLOG.shift(); }
// Speech recognition that works around Safari's quirks on iPhone:
// - Results are often never marked "final": the latest words heard are always kept and used.
// - The mic may stay open: listening stops after a short silence (15 s at most).
// - Later results can repeat earlier words: duplicates are collapsed.
// - After the first try, the next try can hang silently (no result, no error, no end), especially after
//   any sound was played. So: every try uses a brand-new recognizer, the previous one is fully shut down
//   (abort), we wait a moment after app sound, and a watchdog restarts a stuck recognizer once.
let ACTIVE_SR = null, lastAudioOut = 0, MIC_PERM = 'unknown', srFailStreak = 0;
try { navigator.permissions && navigator.permissions.query({name: 'microphone'}).then(p => { MIC_PERM = p.state; p.onchange = () => { MIC_PERM = p.state; }; }).catch(() => {}); } catch (e) {}
function killSR(r) { if (!r) return; const noop = () => {}; try { r.onresult = r.onerror = r.onend = r.onstart = r.onaudiostart = r.onspeechstart = noop; r.abort(); } catch (e) {} if (ACTIVE_SR === r) ACTIVE_SR = null; }
function recognize(o) {
  killSR(ACTIVE_SR);
  let committed = '', latest = '', stopped = false, ended = false, silenceT = null, errored = false, r = null, watchT = null, restarts = 0, lastLife = Date.now(), stall = '';
  const maxT = o.continuous ? null : setTimeout(() => stopNow(), 15000);
  const text = () => (committed + ' ' + latest).replace(/\s+/g, ' ').trim();
  const stopNow = () => { try { r && r.stop(); } catch (e) {} setTimeout(() => { if (!ended) finish(); }, 1500); }; // iPhone may never send "end"
  const finish = () => {
    if (ended) return; ended = true; clearTimeout(silenceT); clearTimeout(maxT); clearInterval(watchT); killSR(r);
    lastAudioOut = Date.now();
    if (text()) srFailStreak = 0; else if (!errored) srFailStreak++;
    if (!errored || text()) o.onEnd && o.onEnd(text(), {stall, streak: srFailStreak});
  };
  const make = () => {
    if (r) { committed = text(); latest = ''; killSR(r); }
    r = new SRC(); ACTIVE_SR = r; lastLife = Date.now(); let alive = false, started = false, words = false;
    r.lang = state.settings.lang || 'en-US'; r.interimResults = true; r.continuous = !!o.continuous; r.maxAlternatives = 1;
    r.onstart = () => { started = true; lastLife = Date.now(); srLog('start (listening)'); };
    r.onaudiostart = () => { started = alive = true; lastLife = Date.now(); srLog('audio started'); };
    r.onspeechstart = () => { started = alive = true; lastLife = Date.now(); srLog('speech detected'); };
    r.onresult = e => {
      started = alive = words = true; lastLife = Date.now();
      const parts = [];
      for (let i = 0; i < e.results.length; i++) { const t = (e.results[i][0] || {}).transcript; if (t && t.trim()) parts.push(t.trim()); }
      const longest = parts.reduce((x, y) => y.length > x.length ? y : x, '');
      latest = parts.length > 1 && parts.every(p => longest.toLowerCase().includes(p.toLowerCase())) ? longest : parts.join(' ');
      srLog('heard: "' + latest + '"' + (e.results.length && e.results[e.results.length - 1].isFinal ? ' (final)' : ''));
      o.onPartial && o.onPartial(text());
      if (!o.continuous) { clearTimeout(silenceT); silenceT = setTimeout(stopNow, IOS ? 1300 : 2200); }
    };
    r.onerror = e => { srLog('error: ' + e.error); if (e.error !== 'no-speech' && e.error !== 'aborted') { errored = true; o.onError && o.onError(e.error); finish(); } };
    r.onend = () => {
      srLog('end');
      if (o.continuous && !stopped && !ended) { try { make(); r.start(); return; } catch (e) {} }
      finish();
    };
    r._alive = () => alive; r._started = () => started; r._words = () => words;
  };
  const begin = () => {
    if (ended) return;
    try { make(); r.start(); } catch (e) { srLog('start failed: ' + e.message); errored = true; o.onError && o.onError(e.message); finish(); return; }
    // Watchdog. iPhone ignores a restart that doesn't come straight from a tap, so on iPhone we never
    // restart by timer: we end a stuck try quickly so the user can tap again.
    watchT = setInterval(() => {
      if (ended) return clearInterval(watchT);
      const quiet = Date.now() - lastLife;
      if (!r._started()) {
        // Listening never began. Allow time for a permission prompt the first time.
        if (quiet > (MIC_PERM === 'granted' ? 5000 : 20000)) { stall = 'nostart'; srLog('watchdog: listening never started'); finish(); }
      } else if (!IOS && !r._alive() && quiet > 3500 && restarts < (o.continuous ? 5 : 1)) {
        restarts++; srLog('watchdog: no sound received, restarting the recognizer'); try { make(); r.start(); } catch (e) { srLog('restart failed: ' + e.message); }
      } else if (!o.continuous && !r._words() && quiet > 6000) {
        stall = r._alive() ? 'nowords' : 'nosound'; srLog('watchdog: no words for 6 s, ending this try'); stopNow(); setTimeout(() => { if (!ended) finish(); }, 600);
      }
    }, 500);
  };
  TTS.stop(true); if (Rec.on) Rec.stop();
  if (CUR_PLAY) { CUR_PLAY.stop(); CUR_PLAY = null; lastAudioOut = Date.now(); }
  // On iPhone, give the audio system a moment to switch from playing sound to listening.
  const wait = IOS && Date.now() - lastAudioOut < 1500 ? 400 : 0;
  srLog('new attempt' + (wait ? ' (waiting ' + wait + ' ms after sound)' : ''));
  if (wait) setTimeout(begin, wait); else begin();
  return {stop() { stopped = true; stopNow(); }};
}
// Plays a recording through the Web Audio API (an <audio> element can lock the iPhone microphone afterwards).
let AUDIO_CTX = null, CUR_PLAY = null; // CUR_PLAY: the recording playing now, so listening can stop it first
async function playUrl(url) {
  if (!url) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    AUDIO_CTX = AUDIO_CTX || new AC();
    if (AUDIO_CTX.state === 'suspended') await AUDIO_CTX.resume();
    const data = await (await fetch(url)).arrayBuffer();
    const buf = await new Promise((ok, bad) => { const p = AUDIO_CTX.decodeAudioData(data, ok, bad); if (p && p.then) p.then(ok, bad); });
    const src = AUDIO_CTX.createBufferSource(); src.buffer = buf; src.connect(AUDIO_CTX.destination);
    src.onended = () => { lastAudioOut = Date.now(); CUR_PLAY = null; };
    lastAudioOut = Date.now() + buf.duration * 1000; src.start(0);
    CUR_PLAY = {stop() { try { src.stop(); } catch (e) {} }};
  } catch (e) {
    lastAudioOut = Date.now() + 3000;
    const a = new Audio(url); a.onended = () => { lastAudioOut = Date.now(); CUR_PLAY = null; };
    CUR_PLAY = {stop() { try { a.pause(); } catch (e) {} }};
    a.play().catch(() => toast('Could not play the recording.'));
  }
}
const Rec = {
  mr: null, stream: null, chunks: [], url: null, on: false,
  async start() {
    this.stream = await navigator.mediaDevices.getUserMedia({audio: true});
    this.chunks = []; this.mr = new MediaRecorder(this.stream);
    this.mr.ondataavailable = e => e.data.size && this.chunks.push(e.data);
    this.mr.start(); this.on = true;
  },
  stop() {
    return new Promise(res => {
      if (!this.mr || this.mr.state === 'inactive') { this.on = false; res(this.url); return; }
      this.mr.onstop = () => {
        if (this.url) URL.revokeObjectURL(this.url);
        this.url = URL.createObjectURL(new Blob(this.chunks, {type: this.mr.mimeType || 'audio/webm'}));
        this.stream.getTracks().forEach(t => t.stop()); this.on = false; res(this.url);
      };
      this.mr.stop();
    });
  },
  play() { playUrl(this.url); }
};
const offlineSpeechMsg = 'Speech checking needs an internet connection. Offline, use ⏺ Record myself and compare with 🔊 Listen.';
let srBlocked = false; // set when this device refuses speech recognition
function speechHelp(err) {
  if (/network/i.test(err)) return offlineSpeechMsg;
  if (/service-not-allowed/i.test(err)) return IOS
    ? (STANDALONE ? 'iPhone blocked speech checking in the home-screen app. Open the app in Safari for speech checking, or use ⏺ Record. See Settings › Speech check test.'
                  : 'iPhone blocked speech checking. Turn on Dictation: Settings › General › Keyboard › Enable Dictation. Then try again.')
    : 'Speech checking is turned off in this browser. Use ⏺ Record instead.';
  if (/not-allowed|NotAllowed|denied/i.test(err)) return IOS
    ? 'Permission denied. On iPhone: Settings › Apps › Safari › Microphone = Allow, and Settings › Privacy & Security › Speech Recognition › Safari = on.'
    : 'Microphone permission was denied. Allow it in your browser settings.';
  if (/^device: /.test(err)) return 'On-phone checker problem: ' + err.slice(8) + ' You can switch to the Built-in checker in Settings › Speech checker.';
  if (/audio-capture/i.test(err)) return 'The microphone is busy or unavailable. Stop any recording or call, then try again.';
  return 'Speech checking problem: ' + err;
}
const micError = e => { const s = String(e && (e.name || e.message || e)); if (/service-not-allowed/i.test(s)) srBlocked = true; toast(speechHelp(s), 7000); };

// ---------- Comparing words (dictation and speech) ----------
const NUMS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
const NOAPOS = {ive: 'i have', im: 'i am', dont: 'do not', doesnt: 'does not', didnt: 'did not', cant: 'can not', wont: 'will not', isnt: 'is not', arent: 'are not', wasnt: 'was not', werent: 'were not', youre: 'you are', theyre: 'they are', weve: 'we have', youve: 'you have', theyve: 'they have', couldnt: 'could not', shouldnt: 'should not', wouldnt: 'would not', hasnt: 'has not', havent: 'have not', hadnt: 'had not', thats: 'that is', whats: 'what is', theres: 'there is'};
function normWords(s) {
  s = String(s).toLowerCase().replace(/[’‘]/g, "'")
    .replace(/\b(can't|cannot)\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not')
    .replace(/\b(it|that|there|here|what|where|he|she|who)'s\b/g, '$1 is').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have')
    .replace(/'ll\b/g, ' will').replace(/'d\b/g, ' would').replace(/\bi'm\b/g, 'i am').replace(/\bok\b/g, 'okay');
  s = s.replace(/\b(ive|im|dont|doesnt|didnt|cant|wont|isnt|arent|wasnt|werent|youre|theyre|weve|youve|theyve|couldnt|shouldnt|wouldnt|hasnt|havent|hadnt|thats|whats|theres)\b/g, w => NOAPOS[w]);
  return s.replace(/[^a-z0-9'\s]/g, ' ').split(/\s+/).filter(Boolean).flatMap(w => {
    w = w.replace(/^'+|'+$/g, '');
    if (/^\d+$/.test(w) && +w <= 20) return [NUMS[+w]];
    return w ? [w] : [];
  });
}
// Returns the target words marked ok/miss, plus extra words the learner added. Uses longest common subsequence.
function compareWords(target, said) {
  const t = normWords(target), s = normWords(said), n = t.length, m = s.length;
  const L = Array.from({length: n + 1}, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = t[i] === s[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = []; let i = 0, j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && t[i] === s[j]) { out.push({w: t[i], k: 'ok'}); i++; j++; }
    else if (j < m && (i >= n || L[i][j + 1] >= L[i + 1][j])) { out.push({w: s[j], k: 'extra'}); j++; }
    else { out.push({w: t[i], k: 'miss'}); i++; }
  }
  const ok = out.filter(x => x.k === 'ok').length, extra = out.filter(x => x.k === 'extra').length;
  return {out, score: n ? Math.round(ok / (n + extra * 0.5) * 100) : 0};
}
const showTokens = r => r.out.map(x => `<span class="tok ${x.k}">${esc(x.w)}</span>`).join(' ');

// ---------- Routing ----------
function route() { return (location.hash.replace(/^#\/?/, '') || 'today').split('/').map(decodeURIComponent); }
const go = h => { if (location.hash === h) render(); else location.hash = h; };
const S = {}; // in-memory session state for the current exercises (not saved)
const VIEWS = {}; // filled by modules.js for the seven practice areas
let lastRoute = '';
function render() {
  if (!state.profile.setup && route()[0] !== 'welcome' && route()[0] !== 'placement') { location.replace('#/welcome'); return; }
  const r = route(), key = r.join('/'), same = key === lastRoute, y = scrollY;
  if (!same) { TTS.stop(true); S.srScrolled = false; }
  lastRoute = key;
  let v;
  try {
    v = r[0] === 'm' && VIEWS[r[1]] ? VIEWS[r[1]](r.slice(2)) : (SHELL[r[0]] || SHELL.today)(r.slice(1));
  } catch (e) { console.error(e); v = {title: 'Something went wrong', html: `<div class="panel"><p>${esc(e.message)}</p><button class="primary" data-go="#/today">Go to Today</button></div>`}; }
  $('top').innerHTML = (v.back ? `<button class="back" data-go="${v.back}" aria-label="Back">‹ Back</button>` : `<div class="brand"><img src="icon-192.png" alt="Dad English" width="34" height="34"></div>`) +
    `<div class="title">${esc(v.title || 'Dad English')}</div><button class="helpbtn" data-act="tipHere" aria-label="Help for this screen" title="Help">?</button><span class="lvchip" title="Your level">${lvName(state.profile.level)}</span>`;
  $('app').innerHTML = (storageOK ? '' : '<div class="warnbox">This browser is blocking storage, so progress will not be saved. Export a backup before closing.</div>') + v.html;
  // Focus mode: during a card session or a quiz, hide the section tabs and choices so the card fits on the screen.
  $('app').classList.toggle('focus', !!$('app').querySelector('.insession'));
  fitWords();
  document.documentElement.lang = HL();
  document.querySelectorAll('[data-en]').forEach(el => { el.textContent = T(el.dataset.en); });
  translateDom($('app')); translateDom($('top'));
  if (typeof medalsSoon === 'function') medalsSoon();
  const tab = r[0] === 'm' ? 'practice' : r[0];
  document.querySelectorAll('#nav [data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  $('nav').hidden = r[0] === 'welcome';
  if (same) scrollTo(0, y); else scrollTo(0, 0);
  if (v.after) v.after();
  selText = ''; showAudioBar();
  if (!same) maybeTip();
}
addEventListener('hashchange', render);

// ---------- Event handling ----------
const ACT = {}; // click actions: <button data-act="name" data-x="...">
const INP = {}; // input handlers: <input data-inp="name">
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); go(g.dataset.go); return; }
  const s = e.target.closest('[data-say]'); if (s) { say(s.dataset.say, {slow: s.dataset.slow === '1'}); return; }
  const a = e.target.closest('[data-act]');
  if (a && !a.disabled && ACT[a.dataset.act]) { ACT[a.dataset.act](a, e); }
});
document.addEventListener('input', e => { const n = e.target.dataset && e.target.dataset.inp; if (n && INP[n]) INP[n](e.target, e); });
document.addEventListener('change', e => { const n = e.target.dataset && e.target.dataset.chg; if (n && INP[n]) INP[n](e.target, e); });
ACT.saySel = () => { if (selText) say(selText); };
ACT.stopAudio = () => TTS.stop();

let toastT;
// The three help-language buttons (Settings and the welcome screen)
const helpLangBtns = () => [['en', 'English'], ['es', '🇪🇸 Español'], ['ko', '🇰🇷 한국어']].map(([k, t]) => `<button class="${HL() === k ? 'on' : ''}" data-act="setHelp" data-k="${k}" style="white-space:nowrap;padding-left:6px;padding-right:6px"><span class="notr">${t}</span></button>`).join('');
function toast(msg, ms = 3200) { const t = $('toast'); t.textContent = T(msg); t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), ms); }

// ---------- Shared UI pieces ----------
function levelTabs(mod) {
  const cur = S['lv_' + mod] || state.profile.level;
  return `<div class="chips" role="group" aria-label="Level">${LVS.map(l => `<button class="${cur === l ? 'on' : ''}" data-act="setModLv" data-mod="${mod}" data-lv="${l}">${lvName(l)}</button>`).join('')}</div>`;
}
const modLv = mod => S['lv_' + mod] || state.profile.level;
ACT.setModLv = b => { S['lv_' + b.dataset.mod] = b.dataset.lv; for (const k of Object.keys(S)) if (k.startsWith(b.dataset.mod + '_')) delete S[k]; render(); };
function tabs(list, cur, base) { return `<div class="tabs" role="tablist">${list.map(([k, label]) => `<button role="tab" class="${cur === k ? 'on' : ''}" data-go="${base}/${k}">${label}</button>`).join('')}</div>`; }
function todayBadge(m) { const t = targetFor(m), n = dayLog().u[m] || 0; return t ? `<span class="badge ${n >= t ? 'good' : ''}">${Math.min(n, t)}/${t} today</span>` : (n ? `<span class="badge">${n} today</span>` : ''); }
function stepper(act, val, attrs = '') { return `<div class="stepper"><button data-act="${act}" data-d="-1" ${attrs} aria-label="Less">−</button><b>${val}</b><button data-act="${act}" data-d="1" ${attrs} aria-label="More">+</button></div>`; }

// ============================================================
//   SHELL SCREENS
// ============================================================
const SHELL = {};

// ---------- Today ----------
SHELL.today = () => {
  const d = new Date(), L = dayLog(), items = planItems(d), study = isStudyDay(d), h = d.getHours();
  const name = state.profile.name ? ', ' + esc(state.profile.name) : '';
  const greet = h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
  const mins = Math.floor(L.sec / 60), goal = state.plan.goal;
  const ex = examDay(L), doneN = items.filter(x => (L.u[x.m] || 0) >= x.n).length, pd = (study && items.length && doneN === items.length) || planDone(today());
  const nextItem = items.find(x => (L.u[x.m] || 0) < x.n);
  // The bubble over the next activity cheers on how far today's path is done (any order counts).
  const pathFrac = items.length ? items.reduce((a, x) => a + Math.min(1, (L.u[x.m] || 0) / x.n), 0) / items.length : 0;
  const cheer = (() => {
    if (pathFrac <= 0) return 'START';
    const pick = a => a[(new Date().getDate() + doneN) % a.length];
    if (pathFrac < .34) return pick(['GOOD WORK!', 'NICE START!', 'WELL DONE!']);
    if (pathFrac < .67) return pick(['KEEP IT GOING!', 'YOU\'RE DOING GREAT!', 'HALFWAY THERE!']);
    return pick(['ALMOST THERE!', 'JUST A LITTLE MORE!', 'FINISH STRONG!']);
  })();
  const stk = streak(), streakWarn = !activeDay(today()) && (stk > 0 || h >= 17) ? `<div class="panel streakwarn"><div style="font-size:2rem" aria-hidden="true">🔥</div><div class="grow"><b>${stk > 0 ? `Keep your ${stk}-day streak!` : 'Start a streak today!'}</b><div class="small">${stk > 0 ? 'You haven\'t practiced yet today. A few minutes is enough.' : 'Practice a little every day.'}</div>${remState().push || state.remind && state.remind.cal ? '' : '<a href="#/settings" class="small" data-act="goRemind">⏰ Set a daily reminder</a>'}</div></div>` : '';
  const wl = C.vocab[state.profile.level], dayNum = Math.floor(Date.now() / 864e5), wod = wl[dayNum % wl.length];
  const html = `
  <div class="hero hero-dad"><div class="grow"><div class="eyebrow">${d.toLocaleDateString(HLOC(), {weekday: 'long', month: 'long', day: 'numeric'})}</div><h1>${greet}${name}!</h1></div>${dadImg('dad-hero')}</div>${typeof installBanner === 'function' ? installBanner() + installSheet() : ''}
  <div class="panel"><div class="row">
    <div class="ring" style="--p:${pct(mins, goal)}"><div><span><b>${mins}</b><br><small class="muted">of ${goal} min</small></span></div></div>
    <div class="grow stack">
      <div><b>🔥 ${streak()}-day streak</b><div class="small muted">Days in a row you practiced</div></div>
      <div><b>${ex || pd ? '✅ Today is complete' : study ? `${doneN} of ${items.length} activities done` : 'Rest day'}</b><div class="small muted">${ex && pd ? '🎓 You took an exam and finished your plan. Excellent!' : ex ? `🎓 You took an exam today. Plan: ${doneN} of ${items.length} activities.` : pd ? 'You finished today\'s plan.' : study ? 'From your plan for today. Finishing the plan or taking an exam completes the day.' : 'Today is a rest day in your plan. Extra practice is welcome!'}</div></div>
    </div></div>
    ${nextItem && study ? `<button class="primary" style="width:100%;margin-top:14px" data-go="#/m/${nextItem.m}">▶ Continue: ${MODS[nextItem.m].name}</button>` : ''}
  </div>
  ${streakWarn}
  <div class="panel"><div class="row between"><h2>${study ? 'Today\'s path' : 'Your usual plan'}</h2><button class="small ghost" data-go="#/plan">Edit</button></div>
    ${items.length ? `<div class="path">${items.map((x, i) => { const n = L.u[x.m] || 0, done = n >= x.n, cur = study && x === nextItem; return `
      <div class="pnode ${done ? 'done' : ''} ${cur ? 'cur' : ''}" style="--dx:${[0, 46, 0, -46][i % 4]}px">${cur ? `<div class="pbub">${cheer}</div>` : ''}
        <button class="pbtn" data-go="#/m/${x.m}" style="--p:${pct(n, x.n)}" aria-label="${MODS[x.m].name}: ${Math.min(n, x.n)} of ${x.n} ${MODS[x.m].unit}${done ? ', done' : ''}"><span aria-hidden="true">${done ? '✓' : MODS[x.m].icon}</span></button>
        <div class="plab"><b>${MODS[x.m].name}</b><span class="small muted">${Math.min(n, x.n)} / ${x.n} ${MODS[x.m].unit}</span></div></div>`; }).join('')}
      <div class="pnode goal ${ex || pd ? 'done' : ''}">${pd ? '<div class="pbub">YOU DID IT! 🎉</div>' : ''}<div class="pbtn trophy" aria-hidden="true"><span>🏆</span></div><div class="plab"><b>${ex || pd ? 'Day complete!' : 'Finish the path'}</b></div></div></div>`
      : '<p class="muted">No activities in your plan yet. Tap Edit to add some.</p>'}
  </div>
  ${typeof dailyCard === 'function' ? dailyCard() : ''}
  <div class="panel soft"><div class="eyebrow">Word of the day · ${lvName(state.profile.level)}</div>
    <div class="row" style="margin-top:6px"><h2 class="grow">${esc(wod[0])} <span class="small muted">(${esc(wod[1])})</span></h2>${sayBtn(wod[0])}</div>
    <p>${esc(wod[2])}</p>${esHtml(esFor(wod[0]))}<div class="example"><div class="grow"><i>"${esc(wod[3])}"</i></div>${sayBtn(wod[3])}</div>
  </div>
  <p class="note center">Tip: highlight a word and tap <b>📖 Look up</b> to see its meaning, or <b>🔊 Listen</b> to hear it.</p>`;
  return {title: 'Dad English', html};
};

// ---------- Practice menu ----------
SHELL.practice = () => ({title: 'Practice', html: `
  <div class="hero"><h1>Practice</h1><p class="muted">Choose an area. Each one has Beginner, Intermediate and Fluent material.</p></div>
  <button class="listbtn primary" data-go="#/exams" style="margin-bottom:18px"><span style="font-size:1.6rem">📝</span><span class="grow">Exams <span class="extag">Test your knowledge!</span><small>${state.examLive ? '⏸ You have a paused exam' : 'Exam 1–5 and a Final for each level · all areas · up to 30 min'}</small></span>›</button>
  <div class="grid2 tilegrid">${MODLIST.map(m => `<button class="tile" data-go="#/m/${m}"><span class="ic" aria-hidden="true">${MODS[m].icon}</span><b>${MODS[m].name}</b><small>${MODS[m].desc}</small>${todayBadge(m)}</button>`).join('')}
  <button class="tile" data-act="openDictSearch"><span class="ic" aria-hidden="true">📖</span><b>Dictionary</b><small>Look up any word. Works offline.</small></button>
  <button class="tile" data-go="#/placement"><span class="ic" aria-hidden="true">🎯</span><b>Level check</b><small>20 questions that suggest your level.</small></button></div>`});

// ---------- My plan ----------
SHELL.plan = () => {
  const p = state.plan, dsel = S.planDay ?? 'all';
  const items = dsel === 'all' ? p.items : (p.custom[dsel] || p.items);
  const used = new Set(items.map(x => x.m));
  const est = estMinutes(items);
  return {title: 'My plan', html: `
  <div class="hero"><h1>My study plan</h1><p class="muted">Choose your days, your daily time goal and what to practice. Changes save automatically.</p></div>
  <div class="panel"><h2>Quick start</h2><p class="small muted">Fill in a ready-made plan, then adjust it below.</p>
    <div class="grid3" style="margin-top:10px">${Object.entries(PRESETS).map(([k, x]) => `<button data-act="preset" data-k="${k}"><b>${x.name}</b><br><small class="muted">${x.min} min</small></button>`).join('')}</div></div>
  <div class="panel"><h2>Study days</h2><p class="small muted">Days that are off are rest days. They don't break your streak.</p>
    <div class="days7" style="margin-top:10px">${DOW.map((d, i) => `<button class="${p.days[i] ? 'on' : ''}" data-act="toggleDay" data-i="${i}" aria-pressed="${p.days[i]}">${d}<br>${p.days[i] ? '✓' : '—'}</button>`).join('')}</div>
    <div class="row between" style="margin-top:16px"><div><b>Daily time goal</b><div class="small muted">Minutes per study day</div></div>${stepper('goal', p.goal + ' min')}</div></div>
  <div class="panel"><h2>Activities</h2>
    <p class="small muted">Use the same activities every day, or set a different list for a specific day.</p>
    <div class="tabs" style="margin-top:10px"><button class="${dsel === 'all' ? 'on' : ''}" data-act="planDay" data-d="all">Every day</button>${DOW.map((d, i) => `<button class="${String(dsel) === String(i) ? 'on' : ''}" data-act="planDay" data-d="${i}">${d}${p.custom[i] ? ' •' : ''}</button>`).join('')}</div>
    ${dsel !== 'all' ? (p.custom[dsel] ? `<div class="fb">${DOW[dsel]} has its own list. <button class="small" data-act="clearCustom">Use the every-day list</button></div>` : `<div class="fb">${DOW[dsel]} uses the every-day list. Change anything below to give ${DOW[dsel]} its own list.</div>`) : ''}
    ${items.map((x, i) => `<div class="item planitem"><div class="ic" aria-hidden="true">${MODS[x.m].icon}</div><div class="grow"><b>${MODS[x.m].name}</b><div class="small muted">${MODS[x.m].unit} per day</div></div>
      <button class="small icon" data-act="itemDel" data-i="${i}" aria-label="Remove ${MODS[x.m].name}">✕</button>
      <div class="pctl">${stepper('itemN', x.n, `data-i="${i}"`)}<span class="grow"></span>
      <button class="small icon" data-act="itemMove" data-i="${i}" data-d="-1" aria-label="Move up" ${i ? '' : 'disabled'}>▲</button><button class="small icon" data-act="itemMove" data-i="${i}" data-d="1" aria-label="Move down" ${i < items.length - 1 ? '' : 'disabled'}>▼</button></div></div>`).join('') || '<p class="muted">No activities. Add some below.</p>'}
    ${MODLIST.filter(m => !used.has(m)).length ? `<div class="eyebrow" style="margin-top:14px">Add an activity</div><div class="chips">${MODLIST.filter(m => !used.has(m)).map(m => `<button data-act="itemAdd" data-m="${m}">＋ ${MODS[m].icon} ${MODS[m].name}</button>`).join('')}</div>` : ''}
    <p class="note">Estimated time for this list: about ${est} minutes.${est > p.goal + 5 ? ' That is more than your daily goal.' : ''}</p></div>`};
};
function estMinutes(items) { const per = {roots: .6, vocab: .5, phrasal: .5, grammar: 5, reading: 10, daily: 6, writing: 12, speaking: 1, smalltalk: 1.2, listening: 1.5}; return Math.round(items.reduce((a, x) => a + per[x.m] * x.n, 0)); }
function editItems() { // returns the list being edited, creating a custom copy for a day if needed
  const d = S.planDay ?? 'all', p = state.plan;
  if (d === 'all') return p.items;
  if (!p.custom[d]) p.custom[d] = JSON.parse(JSON.stringify(p.items));
  return p.custom[d];
}
const defaultN = m => PRESETS.full.items[m] || 1;
ACT.preset = b => { const k = b.dataset.k; if (!confirm(`Replace your plan with the ${PRESETS[k].name} plan (${PRESETS[k].min} min)?`)) return; state.plan.items = presetItems(k); state.plan.goal = PRESETS[k].min; state.plan.custom = {}; S.planDay = 'all'; save(); render(); toast('Plan updated'); };
ACT.toggleDay = b => { const i = +b.dataset.i; state.plan.days[i] = !state.plan.days[i]; save(); render(); };
ACT.goal = b => { state.plan.goal = Math.max(5, Math.min(180, state.plan.goal + 5 * b.dataset.d)); save(); render(); };
ACT.planDay = b => { S.planDay = b.dataset.d === 'all' ? 'all' : +b.dataset.d; render(); };
ACT.clearCustom = () => { delete state.plan.custom[S.planDay]; save(); render(); };
ACT.itemN = b => { const it = editItems()[+b.dataset.i]; const step = it.n >= 10 ? 5 : 1; it.n = Math.max(1, Math.min(60, it.n + step * b.dataset.d)); save(); render(); };
ACT.itemMove = b => { const a = editItems(), i = +b.dataset.i, j = i + +b.dataset.d; if (j < 0 || j >= a.length) return; [a[i], a[j]] = [a[j], a[i]]; save(); render(); };
ACT.itemDel = b => { editItems().splice(+b.dataset.i, 1); save(); render(); };
ACT.itemAdd = b => { editItems().push({m: b.dataset.m, n: defaultN(b.dataset.m)}); save(); render(); };

// ---------- Progress ----------
SHELL.progress = () => {
  const days = Object.keys(state.log).filter(activeDay), totalSec = Object.values(state.log).reduce((a, x) => a + (x.sec || 0), 0);
  const tot = {}; for (const L of Object.values(state.log)) for (const [m, n] of Object.entries(L.u || {})) tot[m] = (tot[m] || 0) + n;
  const week = []; for (let i = 6; i >= 0; i--) { const k = addDays(today(), -i), [y, m, d] = k.split('-').map(Number); week.push({k, d: DOW[new Date(y, m - 1, d).getDay()], min: Math.round(((state.log[k] || {}).sec || 0) / 60)}); }
  const maxMin = Math.max(state.plan.goal, ...week.map(x => x.min));
  const gs = Object.entries(state.scores).filter(([k]) => k.startsWith('g:')), rs = Object.entries(state.scores).filter(([k]) => k.startsWith('r:'));
  const avg = a => a.length ? Math.round(a.reduce((s, [, v]) => s + v, 0) / a.length) + '%' : '—';
  return {title: 'Progress', html: `
  <div class="hero"><h1>Your progress</h1><p class="muted">Everything is saved on this device only.</p></div>
  <div class="grid2" style="margin-bottom:14px;gap:8px"><div class="stat"><b>🔥 ${streak()}</b><small>day streak</small></div><div class="stat"><b>${days.length}</b><small>days practiced</small></div><div class="stat"><b>${Math.round(totalSec / 3600 * 10) / 10}</b><small>hours total</small></div><div class="stat"><b>${days.length ? Math.round(totalSec / 60 / days.length) : 0}</b><small>average minutes per day practiced</small></div></div>
  <div class="panel"><h2>Last 7 days (minutes)</h2><div class="chart">${week.map(x => `<div><small>${x.min || ''}</small><span style="height:${pct(x.min, maxMin)}%"></span>${x.d}</div>`).join('')}</div></div>
  ${calendarPanel()}
  ${typeof medalsPanel === 'function' ? medalsPanel() : ''}
  <div class="panel"><h2>By area</h2><p class="small muted">How much of each area you have marked. ✅ completed · 💪 confident · 📌 practicing (Again / Need more practice).</p>${MODLIST.filter(m => m !== 'daily').map(m => { const c = markSummary(m); return `<button class="item linkitem" data-go="#/m/${m}/list"><div class="ic">${MODS[m].icon}</div><div class="grow"><b>${MODS[m].name}</b>
      <div class="bar stack" style="margin:6px 0"><span class="s-done" style="width:${pct(c.done, c.total)}%"></span><span class="s-conf" style="width:${pct(c.conf, c.total)}%"></span><span class="s-prac" style="width:${pct(c.prac, c.total)}%"></span></div>
      <div class="small muted">✅ ${c.done} · 💪 ${c.conf} · 📌 ${c.prac} · ✨ ${c.fresh} new of ${c.total} · ${tot[m] || 0} ${MODS[m].unit} practiced</div></div></button>`; }).join('')}</div>
  <div class="panel"><div class="row between"><h2>📝 Exams</h2><button class="small ghost" data-go="#/exams">Open</button></div>${state.exams.length ? `<p class="small muted">${state.exams.length} ${state.exams.length === 1 ? 'exam' : 'exams'} taken · best ${Math.max(...state.exams.map(x => x.pct))}% · last ${state.exams[state.exams.length - 1].pct}%</p>${examChart(state.exams[state.exams.length - 1].lv)}` : '<p class="small muted">No exams yet. Exams mix all areas and show your score history here.</p>'}</div>
  ${(() => { const lv = S.prog_lv || state.profile.level; return `<div class="panel"><h2>📚 Progress by part</h2><p class="small muted">Each level is split into 5 parts, one for each exam. The bar shows how much of each part you have studied (📌) and completed (✅). Tap a part to see every item in it.</p>
    <div class="chips" role="group" aria-label="Level" style="margin:8px 0 4px">${LVS.map(l => `<button class="${lv === l ? 'on' : ''}" data-act="progLv" data-lv="${l}">${lvName(l)}</button>`).join('')}</div>
    ${EXAMS.map(n => partBar(lv, n)).join('')}</div>`; })()}
  <div class="panel"><h2>Learning details</h2><ul>
    <li><b>${gs.length}</b> grammar lessons practiced · best-score average ${avg(gs)}</li>
    <li><b>${rs.length}</b> reading passages · best-score average ${avg(rs)}</li>
    <li><b>${state.journal.length}</b> pieces in your writing journal</li></ul></div>
  ${backupPanel()}`};
};
// ---------- Calendar: one month, tap a day for its summary ----------
const dayUnits = L => Object.values((L && L.u) || {}).reduce((a, b) => a + b, 0);
function calendarPanel() {
  const t = today(), [ty, tm] = t.split('-').map(Number), ym = S.cal_ym || `${ty}-${String(tm).padStart(2, '0')}`, [y, m] = ym.split('-').map(Number);
  const first = new Date(y, m - 1, 1), days = new Date(y, m, 0).getDate(), lead = first.getDay(), sel = S.cal_day || t;
  const key = d => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const cells = [];
  for (let i = 0; i < lead; i++) cells.push('<span></span>');
  for (let d = 1; d <= days; d++) {
    const k = key(d), L = state.log[k], u = dayUnits(L), min = Math.round(((L || {}).sec || 0) / 60), act = activeDay(k), done = dayComplete(k), future = k > t;
    const lvl = !act ? 0 : min >= state.plan.goal || u >= 25 ? 3 : min >= state.plan.goal / 2 || u >= 10 ? 2 : 1;
    cells.push(`<button class="cal-d l${lvl} ${k === t ? 'today' : ''} ${k === sel ? 'sel' : ''}" data-act="calDay" data-k="${k}" ${future ? 'disabled' : ''} aria-label="${k}${done ? ', complete' : ''}"><span>${d}</span><i>${(L || {}).exam ? '🎓' : done ? '✅' : ''}</i></button>`);
  }
  const prev = new Date(y, m - 2, 1), next = new Date(y, m, 1), ymOf = x => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}`, canNext = ymOf(next) <= `${ty}-${String(tm).padStart(2, '0')}`;
  return `<div class="panel"><div class="row between"><h2>Calendar</h2><div class="row" style="gap:6px"><button class="small" data-act="calM" data-ym="${ymOf(prev)}" aria-label="Previous month">‹</button><b style="min-width:120px;text-align:center">${first.toLocaleDateString(HLOC(), {month: 'long', year: 'numeric'})}</b><button class="small" data-act="calM" data-ym="${ymOf(next)}" ${canNext ? '' : 'disabled'} aria-label="Next month">›</button></div></div>
    <div class="cal">${DOW.map(d => `<b>${d.slice(0, 2)}</b>`).join('')}${cells.join('')}</div>
    <p class="small muted" style="margin-top:6px">Darker = more practice · ✅ day complete (plan finished) · 🎓 exam taken. Tap a day to see its summary.</p>
    ${daySummary(sel)}</div>`;
}
function daySummary(k) {
  const L = state.log[k], [y, m, d] = k.split('-').map(Number), dt = new Date(y, m - 1, d), items = dayPlan(k).items, ex = state.exams.filter(x => x.date === k);
  const title = dt.toLocaleDateString(HLOC(), {weekday: 'long', month: 'long', day: 'numeric'});
  if (!L || (!activeDay(k) && !ex.length)) return `<div class="daysum"><b>${title}</b><p class="small muted" style="margin-top:4px">${k === today() ? 'No practice yet today.' : 'No practice on this day.'}${isStudyDay(dt) ? '' : ' (Rest day in your plan.)'}</p></div>`;
  const min = Math.round((L.sec || 0) / 60), study = dayPlan(k).study, doneN = items.filter(x => ((L.u || {})[x.m] || 0) >= x.n).length;
  return `<div class="daysum"><div class="row between"><b>${title}</b>${dayComplete(k) ? '<span class="badge good">✅ Complete</span>' : ''}</div>
    <div class="grid2" style="gap:8px;margin-top:8px"><div class="stat"><b>${min}</b><small>minutes</small></div><div class="stat"><b>${study ? `${doneN}/${items.length}` : '—'}</b><small>${study ? 'plan activities done' : 'rest day'}</small></div></div>
    ${ex.length ? `<div style="margin-top:10px">${ex.map(x => `<button class="listbtn" data-go="#/exams/r/${state.exams.indexOf(x)}"><span class="grow">🎓 <b>${examName(x.n)}</b> · ${lvName(x.lv)}<small>${x.score} / ${x.total} · ${fmtMin(x.secs)} min</small></span><span class="badge ${x.pct >= EXAM_PASS ? 'good' : 'warn'}">${x.pct}%</span></button>`).join('')}</div>` : ''}
    ${dayUnits(L) ? `<div style="margin-top:10px">${MODLIST.filter(mm => (L.u || {})[mm]).map(mm => { const it = items.find(x => x.m === mm), n = L.u[mm]; return `<div class="row between small" style="padding:5px 0;border-top:1px solid var(--line)"><span>${MODS[mm].icon} ${MODS[mm].name}</span><span>${n} ${MODS[mm].unit}${it ? ` / ${it.n}${n >= it.n ? ' ✅' : ''}` : ''}</span></div>`; }).join('')}</div>` : ''}</div>`;
}
ACT.calDay = b => { S.cal_day = b.dataset.k; render(); };
ACT.calM = b => { S.cal_ym = b.dataset.ym; render(); };
ACT.progLv = b => { S.prog_lv = b.dataset.lv; render(); };
function backupPanel() {
  return `<div class="panel"><h2>Backup</h2><p class="small muted">Your progress lives only in this browser. Save a backup file now and then, especially before changing phones or clearing browser data.</p>
  <div class="row" style="margin-top:10px"><button class="primary" data-act="exportData">⬇ Save backup file</button><button data-act="importData">⬆ Restore from file</button></div></div>`;
}
ACT.exportData = () => {
  const blob = new Blob([JSON.stringify(state, null, 1)], {type: 'application/json'});
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `dad-english-backup-${today()}.json`;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); toast('Backup file saved');
};
ACT.importData = () => $('importFile').click();
$('importFile').addEventListener('change', async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try {
    const d = JSON.parse(await f.text());
    if (!d || d.v !== 1 || !d.profile || !d.settings) throw new Error('This is not an Dad English backup file.');
    if (!confirm('Restore this backup? It replaces the progress on this device.')) return;
    state = mergeState(d); save(); applyTheme(); toast('Backup restored'); render();
  } catch (err) { alert('Could not restore: ' + err.message); }
});

// ---------- Settings ----------
SHELL.settings = () => {
  const s = state.settings, p = state.profile;
  const voices = TTS.voices;
  return {title: 'Settings', after: () => { checkOffline(); refreshDictStat(); if (route()[1] === 'speech' && !S.srScrolled) { S.srScrolled = true; const el = $('speech'); if (el) el.scrollIntoView({block: 'start'}); } }, html: `
  <div class="hero"><h1>Settings</h1></div>
  ${typeof installPanel === 'function' ? installPanel() + installSheet() : ''}
  <div class="panel"><h2 class="notr">Help language · Idioma de ayuda · 도움말 언어</h2>
    <p class="small muted notr">${({en: 'Menus and explanations in your language. The English you practice stays in English.', es: 'Menús y explicaciones en tu idioma. El inglés que practicas sigue en inglés.', ko: '메뉴와 설명이 내 언어로 나와요. 연습하는 영어는 영어 그대로예요.'})[HL()]}</p>
    <div class="grid3" style="margin-top:10px">${helpLangBtns()}</div></div>
  ${typeof trPanel === 'function' ? trPanel() : ''}
  ${tipsPanelHtml()}
  <div class="panel"><h2>About you</h2>
    <label class="eyebrow" for="nm" style="display:block;margin-top:10px">Your name (optional)</label><input id="nm" type="text" value="${esc(p.name)}" data-inp="name" placeholder="e.g. Dad" autocomplete="off">
    <div class="eyebrow" style="margin-top:14px">Your level</div>
    ${LVS.map(l => `<button class="lvpick ${p.level === l ? 'on' : ''}" data-act="setLevel" data-lv="${l}" aria-pressed="${p.level === l}"><b>${lvName(l)}</b><small>${LV[l].desc}</small></button>`).join('')}
    <button class="ghost" style="margin-top:10px;width:100%" data-go="#/placement">🎯 Not sure? Take the level check</button></div>
  <div class="panel"><h2>Colors</h2>
    <div class="swatches" style="margin-top:10px">${Object.entries(THEMES).map(([k, t]) => `<button class="swatch ${s.theme === k && !s.accent ? 'on' : ''}" data-act="theme" data-k="${k}" aria-pressed="${s.theme === k}"><i style="background:${t.l}"></i>${t.name}</button>`).join('')}</div>
    <div class="row between" style="margin-top:14px"><div><b>Custom color</b><div class="small muted">Pick any color you like</div></div><div class="row"><input type="color" value="${esc(s.accent || THEMES[s.theme].l)}" data-chg="accent" aria-label="Custom color">${s.accent ? '<button class="small" data-act="clearAccent">Reset</button>' : ''}</div></div>
    <div class="eyebrow" style="margin-top:14px">Light or dark</div>
    <div class="grid3" style="margin-top:6px">${[['auto', 'Automatic'], ['light', '☀️ Light'], ['dark', '🌙 Dark']].map(([k, l]) => `<button class="${s.mode === k ? 'on' : ''}" data-act="mode" data-k="${k}">${l}</button>`).join('')}</div></div>
  <div class="panel"><h2>Background</h2>
    <div class="grid3" style="margin-top:10px">${Object.entries(BGS).map(([k, l]) => `<button class="${s.bg === k ? 'on' : ''}" data-act="bg" data-k="${k}" style="padding:8px"><div class="bgprev bg-${k}-prev" style="${bgPreview(k)}"></div>${l}</button>`).join('')}</div>
    <p class="note">"My photo" lets you choose a picture from your phone. It stays on this device.</p>
    ${s.bg === 'photo' ? '<button class="small" data-act="pickPhoto">Choose a different photo</button>' : ''}</div>
  <div class="panel"><h2>Text</h2>
    <label class="row between" for="sc"><b>Text size</b><span class="badge">${Math.round(s.scale * 100)}%</span></label>
    <input id="sc" type="range" min="0.9" max="1.6" step="0.05" value="${s.scale}" data-inp="scale" aria-label="Text size">
    <p class="muted" style="font-size:1rem">The quick brown fox jumps over the lazy dog.</p>
    <div class="eyebrow" style="margin-top:12px">Font</div>
    <div class="grid3" style="margin-top:6px">${Object.entries(FONTS).map(([k, f]) => `<button class="${s.font === k ? 'on' : ''}" data-act="font" data-k="${k}" style="font-family:${esc(f.css)}">${f.name}</button>`).join('')}</div></div>
  <div class="panel"><h2>Voice</h2>
    ${TTS.ok ? `<label class="eyebrow" for="acc" style="display:block;margin-top:10px">Accent</label>
    <select id="acc" data-chg="lang">${[['en-US', 'American English'], ['en-GB', 'British English'], ['en-AU', 'Australian English'], ['en-CA', 'Canadian English'], ['en-IN', 'Indian English']].map(([k, l]) => `<option value="${k}" ${s.lang === k ? 'selected' : ''}>${l}</option>`).join('')}</select>
    <label class="eyebrow" for="vc" style="display:block;margin-top:12px">Voice</label>
    <select id="vc" data-chg="voice"><option value="">Automatic (best match for the accent)</option>${voices.map(v => `<option value="${esc(v.voiceURI)}" ${s.voice === v.voiceURI ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select>
    ${voices.length ? '' : '<p class="note">No English voices found yet. On Android, install "Speech Services by Google"; on iPhone, check Settings › Accessibility › Spoken Content › Voices.</p>'}
    <label class="row between" for="rt" style="margin-top:12px"><b>Speaking speed</b><span class="badge">${s.rate}×</span></label>
    <input id="rt" type="range" min="0.5" max="1.3" step="0.05" value="${s.rate}" data-inp="rate" aria-label="Speaking speed">
    <button style="margin-top:8px" data-say="Hello! This is how I sound. Let's practice English together.">▶ Test the voice</button>
    ${typeof vcButton === 'function' ? `<div class="eyebrow" style="margin-top:14px">Listening voices</div>${vcButton('#/settings')}` : ''}
    <label class="row between" style="margin-top:14px"><span><b>Listen to highlighted text</b><br><span class="small muted">Shows a Listen button when you highlight words</span></span><input type="checkbox" ${s.selTTS ? 'checked' : ''} data-chg="selTTS" style="width:28px;height:28px;accent-color:var(--accent)"></label>`
    : '<p class="muted">This browser does not support text-to-speech. Try Chrome, Edge or Safari.</p>'}</div>
  <div class="panel"><h2>Sounds</h2><label class="row between" style="margin-top:6px"><span><b>Sound effects</b><br><span class="small muted">A short sound for right and wrong answers</span></span><input type="checkbox" ${s.sfx !== false ? 'checked' : ''} data-chg="sfx" style="width:28px;height:28px;accent-color:var(--accent)"></label></div>
  ${reminderPanel()}
  ${speechTestPanel()}
  ${dictPanel()}
  ${backupPanel()}
  <div class="panel"><h2>Writing checker</h2>
    <label class="row between" style="margin-top:8px"><span><b>Online grammar check</b><br><span class="small muted">Uses LanguageTool, a free grammar checker, as well as the built-in one</span></span><input type="checkbox" ${s.ltOn !== false ? 'checked' : ''} data-chg="ltOn" style="width:26px;height:26px;flex:0 0 auto"></label>
    <p class="note">When this is on and you tap ✔ Check grammar, your writing is sent to <a href="https://languagetool.org" target="_blank" rel="noopener">LanguageTool</a> (languagetool.org) to be checked. Nothing is sent at any other time. Without internet, or with this off, the built-in checker works on its own.</p></div>
  <div class="panel"><h2>Offline use</h2><p id="offlineStatus" class="small">Checking…</p>
    <p class="note">Works without internet: all lessons, flashcards, quizzes, writing checks, your plan and progress, reading aloud (device voice) and recording yourself.<br>Needs internet: 🎤 speech checking and the VOA Learning English link.</p></div>
  <div class="panel"><h2>Start over</h2><p class="small muted">Erase all progress on this device. Save a backup first if you may want it later.</p><button style="margin-top:10px;color:var(--bad)" data-act="resetAll">Erase all progress</button></div>
  <p class="note center">Dad English ${APP_VERSION} · free and open · works offline after the first visit<br>Speech checking uses your browser's built-in speech service, which may need internet.</p>`};
};
function bgPreview(k) {
  const a = 'var(--accent)';
  return {plain: 'background:var(--bg)', dots: `background:var(--bg) radial-gradient(color-mix(in srgb,${a} 35%,transparent) 1.5px,transparent 1.7px) 0 0/10px 10px`,
    grid: `background:var(--bg);background-image:linear-gradient(color-mix(in srgb,${a} 25%,transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb,${a} 25%,transparent) 1px,transparent 1px);background-size:10px 10px`,
    notebook: `background:var(--bg) repeating-linear-gradient(transparent 0 9px,color-mix(in srgb,${a} 30%,transparent) 9px 10px)`,
    glow: `background:radial-gradient(circle at 20% 0,color-mix(in srgb,${a} 45%,transparent),transparent 70%),var(--bg)`,
    photo: 'background:linear-gradient(135deg,#f6d365,#fda085 50%,#84b7e8)'}[k];
}
INP.name = el => { state.profile.name = el.value.trim().slice(0, 40); save(); };
INP.scale = el => { state.settings.scale = +el.value; save(); applyTheme(); const b = el.parentElement.querySelector('.badge') || el.previousElementSibling.querySelector('.badge'); if (b) b.textContent = Math.round(el.value * 100) + '%'; };
INP.rate = el => { state.settings.rate = +el.value; save(); const b = el.previousElementSibling.querySelector('.badge'); if (b) b.textContent = el.value + '×'; };
INP.accent = el => { state.settings.accent = el.value; save(); applyTheme(); render(); };
INP.lang = el => { state.settings.lang = el.value; state.settings.voice = ''; save(); render(); };
INP.voice = el => { state.settings.voice = el.value; save(); say('Hello! This is my voice.'); };
INP.selTTS = el => { state.settings.selTTS = el.checked; save(); };
INP.sfx = el => { state.settings.sfx = el.checked; save(); if (el.checked) sfx(true); };
ACT.goRemind = (b, e) => { e.preventDefault(); go('#/settings'); setTimeout(() => { const r = $('reminder'); if (r) r.scrollIntoView({block: 'start'}); }, 120); };
INP.ltOn = el => { state.settings.ltOn = el.checked; save(); };
ACT.setLevel = b => { state.profile.level = b.dataset.lv; for (const k of Object.keys(S)) delete S[k]; save(); render(); toast('Level set to ' + lvName(b.dataset.lv)); };
ACT.theme = b => { state.settings.theme = b.dataset.k; state.settings.accent = ''; save(); applyTheme(); render(); };
ACT.clearAccent = () => { state.settings.accent = ''; save(); applyTheme(); render(); };
ACT.mode = b => { state.settings.mode = b.dataset.k; save(); applyTheme(); render(); };
ACT.font = b => { state.settings.font = b.dataset.k; save(); applyTheme(); render(); };
ACT.bg = b => {
  if (b.dataset.k === 'photo') { let has = null; try { has = localStorage.getItem(PHOTO_KEY); } catch (e) {} if (!has) { $('photoFile').click(); return; } }
  state.settings.bg = b.dataset.k; save(); applyTheme(); render();
};
ACT.pickPhoto = () => $('photoFile').click();
$('photoFile').addEventListener('change', e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  const img = new Image(), url = URL.createObjectURL(f);
  img.onload = () => {
    const k = Math.min(1, 1280 / Math.max(img.width, img.height)), c = document.createElement('canvas');
    c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(url);
    try { localStorage.setItem(PHOTO_KEY, c.toDataURL('image/jpeg', 0.72)); state.settings.bg = 'photo'; save(); applyTheme(); render(); toast('Background photo set'); }
    catch (err) { toast('That photo is too large to store. Try a smaller one.'); }
  };
  img.onerror = () => toast('Could not open that picture.');
  img.src = url;
});
ACT.resetAll = () => {
  if (!confirm('Erase ALL progress, words, writing and settings on this device?')) return;
  if (!confirm('Are you sure? This cannot be undone.')) return;
  state = defaults(); try { localStorage.removeItem(PHOTO_KEY); } catch (e) {} save(); applyTheme(); location.hash = '#/welcome'; render();
};

// ---------- Speech check test (helps find microphone / speech problems) ----------
function speechTestPanel() {
  const T = S.srTest || {};
  const rows = [
    ['Built-in speech checking', canRecognize ? '✅ available' : '❌ not available'],
    ['On-phone speech checking', !DeviceASR.supported() ? '❌ not available' : state.settings.deviceReady ? '✅ downloaded' : 'not downloaded'],
    ['Recording in this browser', canRecord ? '✅ available' : '❌ not available'],
    ['Device', IOS ? 'iPhone / iPad' : (/Android/i.test(navigator.userAgent) ? 'Android' : 'Computer / other')],
    ['Opened from home-screen icon', STANDALONE ? 'yes' : 'no (browser)'],
    ['Internet', navigator.onLine ? '✅ online' : '📴 offline']];
  return `<div class="panel" id="speech"><h2>Speech checker</h2>
    ${speechEngineHtml()}
    <h3 style="margin-top:16px">Speech check test</h3>
    <p class="small muted">Tap Test and say "Good morning, how are you?". It uses the checker chosen above.</p>
    <div style="margin-top:8px">${rows.map(r => `<div class="row between small" style="padding:4px 0;border-bottom:1px dashed var(--line)"><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}</div>
    <div class="grid2" style="margin-top:12px"><button class="${T.on ? 'on' : 'primary'}" data-act="srTest" ${canCheckSpeech() ? '' : 'disabled'}>${T.on ? micLabel({listening: true, phase: T.phase}, '') : '🎤 Test speech'}</button><button data-act="micTest" ${canRecord ? '' : 'disabled'}>${T.mic ? '<span class="rec">Recording 3 s…</span>' : '⏺ Test microphone'}</button></div>
    ${T.result != null ? `<div class="fb ${T.result ? 'good' : 'bad'}" style="margin-top:10px">${T.result ? '✅ Heard: “' + esc(T.result) + '”' : '❌ Nothing was heard.'}</div>` : ''}
    ${T.micOk != null ? `<div class="fb ${T.micOk ? 'good' : 'bad'}" style="margin-top:10px">${T.micOk ? '✅ The microphone works. <button class="small" data-act="micPlay">▶ Play it</button>' : '❌ The microphone could not record.'}</div>` : ''}
    ${IOS ? `<details style="margin-top:12px"><summary><b>iPhone checklist</b></summary><ol class="small" style="margin-top:6px">
      <li>Turn on Dictation: Settings › General › Keyboard › <b>Enable Dictation</b>.</li>
      <li>Allow the mic and speech: Settings › Apps › Safari › <b>Microphone</b> = Allow, and Settings › Privacy & Security › <b>Speech Recognition</b> › Safari = on.</li>
      <li>Apple often blocks speech checking in apps opened from the <b>home-screen icon</b>. If the test fails there, open the same address in <b>Safari</b> and test again. (Progress in Safari is kept separately.)</li>
      <li>Speak right after tapping, and stop any music or calls first.</li>
      <li>You can always use <b>⏺ Record myself</b> and compare with 🔊 Listen. It works everywhere, even offline.</li></ol></details>` : ''}
    ${SRLOG.length ? `<details style="margin-top:8px"><summary class="small">Technical details (${SRLOG.length})</summary><pre class="small" style="white-space:pre-wrap;margin:6px 0 0">${esc(SRLOG.slice(-15).join('\n'))}</pre></details>` : ''}</div>`;
}
ACT.srTest = () => {
  const T = S.srTest || (S.srTest = {});
  if (T.on) { if (!T.phase || T.phase === 'listening') T.r && T.r.stop(); return; }
  if (!deviceReadyOrAsk()) return;
  TTS.stop(true); T.on = true; T.result = null; T.phase = usingDevice() ? 'starting' : ''; render();
  T.r = listen({onPhase: ph => { T.phase = ph; if (route()[0] === 'settings') render(); }, onEnd: (txt, info) => { T.on = false; T.phase = ''; T.result = txt; if (!txt) toast(noSpeechMsg(info), 7000); render(); }, onError: err => { T.on = false; T.phase = ''; T.result = ''; micError(err); render(); }});
};
ACT.micTest = async () => {
  const T = S.srTest || (S.srTest = {});
  if (T.mic) return;
  try { TTS.stop(true); await Rec.start(); T.mic = true; T.micOk = null; render(); setTimeout(async () => { const u = await Rec.stop(); T.mic = false; T.micOk = !!(u && Rec.chunks.length); render(); }, 3000); }
  catch (e) { T.mic = false; T.micOk = false; micError(e); render(); }
};
ACT.micPlay = () => Rec.play();

// ---------- Welcome (first run) ----------
SHELL.welcome = () => {
  const st = S.wz || 1, p = state.profile, s = state.settings;
  const dots = `<p class="center muted small">Step ${st} of 4</p>`;
  let h = '';
  if (st === 1) h = `<div class="grid3 notr" style="margin-bottom:12px">${helpLangBtns()}</div>
    <div class="panel center" style="padding:28px 18px">${dadPop('👋')}<h1>Welcome to Dad English</h1><p class="muted" style="margin-top:8px">A free, private place to practice English a little every day: root words, vocabulary, grammar, reading, writing, speaking and listening.</p>
    <label class="eyebrow" for="wn" style="display:block;margin-top:18px;text-align:left">What should we call you? (optional)</label><input id="wn" type="text" value="${esc(p.name)}" data-inp="name" placeholder="Your name" autocomplete="off">
    <button class="primary" style="width:100%;margin-top:16px" data-act="wz" data-s="2">Next ›</button></div>`;
  if (st === 2) h = `<div class="panel"><h1>Choose your level</h1><p class="muted">You can change this any time in Settings.</p>
    ${LVS.map(l => `<button class="lvpick ${p.level === l ? 'on' : ''}" data-act="wzLevel" data-lv="${l}" aria-pressed="${p.level === l}"><b>${lvName(l)}</b><small>${LV[l].desc}</small></button>`).join('')}
    <button class="ghost" style="width:100%;margin-top:10px" data-go="#/placement">🎯 Not sure? Take the level check (about 12 minutes)</button>
    <div class="row between" style="margin-top:16px"><button data-act="wz" data-s="1">‹ Back</button><button class="primary" data-act="wz" data-s="3">Next ›</button></div></div>`;
  if (st === 3) h = `<div class="panel"><h1>How much each day?</h1><p class="muted">Pick a starting plan. You can customize everything later in My plan.</p>
    ${Object.entries(PRESETS).map(([k, x]) => `<button class="lvpick ${S.wzPreset === k ? 'on' : ''}" data-act="wzPreset" data-k="${k}"><b>${x.name} · ${x.min} minutes</b><small>${Object.keys(x.items).map(m => MODS[m].name).join(', ')}</small></button>`).join('')}
    <div class="eyebrow" style="margin-top:16px">Study days</div><div class="days7" style="margin-top:6px">${DOW.map((d, i) => `<button class="${state.plan.days[i] ? 'on' : ''}" data-act="toggleDay" data-i="${i}">${d}<br>${state.plan.days[i] ? '✓' : '—'}</button>`).join('')}</div>
    <div class="row between" style="margin-top:16px"><button data-act="wz" data-s="2">‹ Back</button><button class="primary" data-act="wz" data-s="4">Next ›</button></div></div>`;
  if (st === 4) h = `<div class="panel"><h1>Make it comfortable</h1>
    <div class="eyebrow" style="margin-top:12px">Color</div><div class="swatches" style="margin-top:6px">${Object.entries(THEMES).map(([k, t]) => `<button class="swatch ${s.theme === k ? 'on' : ''}" data-act="theme" data-k="${k}"><i style="background:${t.l}"></i>${t.name}</button>`).join('')}</div>
    <label class="row between" for="wsc" style="margin-top:16px"><b>Text size</b><span class="badge">${Math.round(s.scale * 100)}%</span></label>
    <input id="wsc" type="range" min="0.9" max="1.6" step="0.05" value="${s.scale}" data-inp="scale">
    <p class="muted">More colors, backgrounds, fonts and voices are in Settings.</p>
    <div class="row between" style="margin-top:16px"><button data-act="wz" data-s="3">‹ Back</button><button class="primary" data-act="wzDone">Start learning ✓</button></div></div>`;
  return {title: 'Welcome', html: dots + h};
};
ACT.wz = b => { S.wz = +b.dataset.s; render(); };
ACT.wzLevel = b => { state.profile.level = b.dataset.lv; save(); render(); };
ACT.wzPreset = b => { S.wzPreset = b.dataset.k; state.plan.items = presetItems(b.dataset.k); state.plan.goal = PRESETS[b.dataset.k].min; save(); render(); };
ACT.reloadApp = () => location.reload();
ACT.wzDone = () => { state.profile.setup = true; state.seen = APP_VERSION; save(); S.wz = 1; go('#/today'); toast('Welcome! Your plan is ready.'); };

// ---------- Level check (placement) ----------
// The level check lives in placement.js

// ---------- Offline support ----------
function checkOffline() {
  const el = $('offlineStatus'); if (!el) return;
  if (!('serviceWorker' in navigator) || !navigator.serviceWorker.controller) {
    el.innerHTML = location.protocol === 'file:' ? '⚠️ Opened as a local file. Offline saving only works from the website address (https).' : '⏳ Not saved for offline yet. Keep the app open for a moment while online, then reopen it.';
    return;
  }
  navigator.serviceWorker.controller.postMessage('offline-status');
}
if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => {
  const d = e.data, el = $('offlineStatus');
  if (!d || d.type !== 'offline-status' || !el) return;
  el.innerHTML = d.have >= d.total ? `✅ <b>Ready to use offline.</b> All ${d.total} app files are saved on this device (${esc(d.version.replace('english-steps-', ''))}).`
    : `⏳ ${d.have} of ${d.total} files saved. Stay online a moment and reopen the app.`;
});
function offlineBanner() { const b = $('offlineBanner'); if (b) b.hidden = navigator.onLine; }
addEventListener('online', offlineBanner); addEventListener('offline', offlineBanner);
function boot() {
  applyTheme(); render(); offlineBanner();
  // Show what's new once after an update. Saved progress is never touched by updates.
  if (state.profile.setup && state.seen !== APP_VERSION) { if (state.seen || Object.keys(state.log).length) setTimeout(() => toast('✨ ' + WHATS_NEW, 7000), 800); state.seen = APP_VERSION; save(); }
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    // Check for an update whenever the app comes back to the screen (and every 30 minutes), not only on a full restart.
    navigator.serviceWorker.register('sw.js').then(reg => {
      const check = () => reg.update().catch(() => {});
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
      setInterval(check, 30 * 60 * 1000);
    }).catch(() => {});
    let had = !!navigator.serviceWorker.controller;
    // A new version is ready: on the Today page (nothing in progress) just reload; elsewhere show the update bar.
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (had) { const a = document.activeElement; if (route()[0] === 'today' && !(a && /^(TEXTAREA|INPUT)$/.test(a.tagName))) location.reload(); else $('updbar').hidden = false; }
      had = true;
    });
  }
}

/* Dad English — choose the voices for listening (route #/m/listening/voices).
   settings.voiceL = Speaker 1 (also dictation), settings.voiceB = Speaker 2 (also the small talk partner).
   '' = automatic. The voices come from the phone or browser, so the list is different on each device. */
'use strict';
const VC_ACC = {'en-us': ['🇺🇸', 'American English'], 'en-gb': ['🇬🇧', 'British English'], 'en-au': ['🇦🇺', 'Australian English'], 'en-ca': ['🇨🇦', 'Canadian English'], 'en-in': ['🇮🇳', 'Indian English'], 'en-ie': ['🇮🇪', 'Irish English'], 'en-za': ['🇿🇦', 'South African English'], 'en-nz': ['🇳🇿', 'New Zealand English']};
const vcLang = v => (v.lang || '').toLowerCase().replace('_', '-').split('-').slice(0, 2).join('-');
const VC_LINES = {A: 'Hi! What can I get for you?', B: 'Can I have a small coffee, please?'};
// Man or woman? Browsers don't say, so this goes by the voice's name (iPhone/Mac, Microsoft, Google). '' = unknown.
const VC_MEN = /\b(Aaron|Alex|Arthur|Brian|Christopher|Connor|Daniel|David|Eddy|Eric|Evan|George|Gordon|Grandpa|Guy|James|Lee|Liam|Luke|Mark|Mitchell|Nathan|Oliver|Prabhat|Ravi|Reed|Richard|Rishi|Rocko|Roger|Ryan|Sean|Steffan|Thomas|Tom|William|Andrew|Fred|Ralph|Junior|Albert)\b/i;
const VC_WOMEN = /\b(Allison|Ana|Aria|Ava|Catherine|Clara|Emily|Emma|Fiona|Flo|Grandma|Hazel|Heather|Heera|Jenny|Joelle|Karen|Kate|Kathy|Leah|Libby|Linda|Maisie|Martha|Matilda|Michelle|Moira|Molly|Natasha|Neerja|Nicky|Noelle|Samantha|Sandy|Serena|Shelley|Sonia|Stephanie|Susan|Tessa|Veena|Victoria|Zira|Zoe)\b/i;
function vcSex(v) {
  const t = (v.name || '') + ' ' + (v.voiceURI || '');
  if (/female/i.test(t)) return 'f';
  if (/\bmale/i.test(t)) return 'm';
  if (/^Google US English$/i.test(v.name || '')) return 'f';
  if (/en-us-x-(iol|iom|tpd)|en-gb-x-(gbb|gbd|rjs)|en-au-x-(aub|aud)|en-in-x-(end|ene)/i.test(t)) return 'm';
  if (/en-us-x-(iob|iog|sfg|tpc|tpf)|en-gb-x-(gba|gbc|gbg|fis)|en-au-x-(aua|auc)|en-in-x-(ena|enc)/i.test(t)) return 'f';
  return VC_MEN.test(v.name || '') ? 'm' : VC_WOMEN.test(v.name || '') ? 'f' : '';
}
const vcDeep = sp => sp === 'B' ? 'deepB' : 'deepL';
const vcKey = sp => sp === 'B' ? 'voiceB' : 'voiceL';
// "Microsoft Aria Online (Natural) - English (United States)" → "Aria (Natural)"; plain "English United States" → "Voice 1"
function vcNames(list) {
  const n = {}, out = new Map();
  const base = list.map(v => {
    let t = String(v.name || '').replace(/^(Microsoft|Google|Apple)\s+/i, '').replace(/\s+Online\b/i, '').replace(/\s+-\s+English.*$/i, '').trim();
    if (!t || /^(en[-_ ]|english\b|(US|UK) English)/i.test(t)) t = /female/i.test(t) ? 'Female voice' : /\bmale/i.test(t) ? 'Male voice' : 'Voice';
    return t;
  });
  const total = {}; list.forEach((v, i) => { const k = vcLang(v) + base[i]; total[k] = (total[k] || 0) + 1; });
  list.forEach((v, i) => { const k = vcLang(v) + base[i]; n[k] = (n[k] || 0) + 1; out.set(v, base[i] + (total[k] > 1 || base[i] === 'Voice' ? ' ' + n[k] : '')); });
  return out;
}
function vcGroups() {
  const seen = new Set(), all = TTS.voices.filter(v => !seen.has(v.voiceURI) && seen.add(v.voiceURI)), pref = (state.settings.lang || 'en-US').toLowerCase();
  const names = vcNames(all), g = new Map();
  for (const v of all) { const k = TTS.odd(v) ? 'fun' : VC_ACC[vcLang(v)] ? vcLang(v) : 'other'; if (!g.has(k)) g.set(k, []); g.get(k).push(v); }
  const order = [pref, ...Object.keys(VC_ACC), 'other', 'fun'];
  return {names, groups: [...g].sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]))};
}
// Generic names ("Voice 1") are translated in help mode; real names (Samantha) are not
const vcSpan = t => `<span${/^(Voice|Female voice|Male voice)( \d+)?$/.test(t) ? '' : ' class="notr"'}>${esc(t)}</span>`;
// The voice's short name, for the button on the Listening page
function vcLabel(sp) {
  const u = state.settings[vcKey(sp)], v = u && TTS.voices.find(x => x.voiceURI === u);
  return v ? (VC_ACC[vcLang(v)] || [''])[0] + ' ' + vcSpan(vcGroups().names.get(v) || v.name) : '<span>Automatic</span>';
}
const vcButton = back => !TTS.ok ? '' : `<button class="listbtn" data-act="vcOpen" data-back="${esc(back)}"><span style="font-size:1.5rem" aria-hidden="true">🎙️</span><span class="grow"><span>Choose voices</span><small>1: ${vcLabel('A')} · 2: ${vcLabel('B')}</small></span>›</button>`;
ACT.vcOpen = b => { S.vcBack = b.dataset.back; go('#/m/listening/voices'); };
function voicesView() {
  const back = S.vcBack || '#/m/listening/dictation', sp = S.vcSp === 'B' ? 'B' : 'A', cur = state.settings[vcKey(sp)] || '', {names, groups} = vcGroups();
  const G = S.vcG || '', SEX = {m: '👨 Man', f: '👩 Woman'}, shown = groups.map(([k, vs]) => [k, vs.filter(v => !G || vcSex(v) === G)]).filter(x => x[1].length), deep = !!state.settings[vcDeep(sp)];
  const note = v => [SEX[vcSex(v)], v.localService === false ? 'Needs internet' : ''].filter(Boolean).map(t => `<span>${t}</span>`).join(' · ');
  const known = !cur || TTS.voices.some(v => v.voiceURI === cur);
  const row = (uri, label, note, on) => `<button class="listbtn vcrow ${on ? 'on' : ''}" data-act="vcPick" data-v="${esc(uri)}" aria-pressed="${on}"><span aria-hidden="true">${on ? '✅' : '🔊'}</span><span class="grow">${label}${note ? `<small>${note}</small>` : ''}</span></button>`;
  return {title: 'Voices', back, html: `<div class="hero"><h1>Choose voices</h1><p class="muted">Tap a voice to hear it and use it in Listening.</p></div>
    <div class="panel"><div class="grid2">${['A', 'B'].map(k => `<button class="${sp === k ? 'on' : ''}" data-act="vcSp" data-k="${k}" aria-pressed="${sp === k}"><span>${k === 'A' ? 'Speaker 1' : 'Speaker 2'}</span></button>`).join('')}</div>
      <p class="small muted" style="margin-top:8px">${sp === 'A' ? 'Speaker 1 also reads the dictation sentences.' : 'Speaker 2 is also your partner in Small talk.'}</p>
      <button class="primary" style="width:100%;margin-top:10px" data-act="vcTest">▶ Hear both voices together</button>
      <label class="row between" style="margin-top:14px;flex-wrap:nowrap"><span><b>Deeper voice</b><br><span class="small muted">Makes any voice lower, more like a man's voice</span></span><input type="checkbox" ${deep ? 'checked' : ''} data-chg="vcDeep" style="flex:none;width:28px;height:28px;accent-color:var(--accent)"></label></div>
    <div class="grid3" style="margin-bottom:10px">${[['', 'All'], ['m', '👨 Men'], ['f', '👩 Women']].map(([k, t]) => `<button class="${G === k ? 'on' : ''}" data-act="vcSex" data-k="${k}" aria-pressed="${G === k}" style="white-space:nowrap;padding-left:6px;padding-right:6px">${t}</button>`).join('')}</div>
    ${G ? '' : row('', '<span>Automatic</span>', sp === 'A' ? 'The same voice as in Settings' : 'A different voice from Speaker 1', !cur || !known)}
    ${shown.length ? '' : `<p class="note">${G === 'm' ? 'No voice on this device is marked as a man’s voice. Turn on “Deeper voice” above, or try the voices under All.' : 'No voice on this device is marked as a woman’s voice. Try the voices under All.'}</p>`}
    ${shown.map(([k, vs]) => `<h2 style="margin:18px 0 4px">${k === 'fun' ? '🤖 Fun voices' : k === 'other' ? 'Other English voices' : VC_ACC[k].join(' ')}</h2>${vs.map(v => row(v.voiceURI, vcSpan(names.get(v)), note(v), v.voiceURI === cur)).join('')}`).join('')}
    <p class="note">${TTS.voices.length < 3 ? 'This device has only a few English voices. ' : ''}The voices come from your phone or browser. To get more, add English voices in your phone's text-to-speech or Spoken Content settings, then reopen the app.</p>`};
}
ACT.vcSp = b => { S.vcSp = b.dataset.k; render(); };
ACT.vcSex = b => { S.vcG = b.dataset.k; render(); };
INP.vcDeep = el => { const sp = S.vcSp === 'B' ? 'B' : 'A'; state.settings[vcDeep(sp)] = el.checked; save(); render(); say(VC_LINES[sp], {speaker: sp}); };
ACT.vcPick = b => { const sp = S.vcSp === 'B' ? 'B' : 'A'; state.settings[vcKey(sp)] = b.dataset.v; save(); render(); say(VC_LINES[sp], {speaker: sp}); };
ACT.vcTest = () => say([{t: VC_LINES.A, sp: 'A'}, {t: VC_LINES.B, sp: 'B'}]);

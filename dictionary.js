/* Dad English — dictionary pop-up. Select a word (or tap one in Reading) and tap "📖 Look up".
   Meanings come from the app's own lessons first (simple definitions), then from an offline copy of
   WordNet 3.1 (dict/a.json … z.json, about 2.2 MB in total, loaded one letter at a time). */
'use strict';

const DICT = {shards: {}, loading: {}};
// Irregular forms → dictionary form
const IRREG = {
  // verbs
  went: 'go', gone: 'go', goes: 'go', was: 'be', were: 'be', been: 'be', am: 'be', is: 'be', are: 'be', had: 'have', has: 'have', did: 'do', done: 'do', does: 'do',
  ate: 'eat', eaten: 'eat', saw: 'see', seen: 'see', came: 'come', took: 'take', taken: 'take', gave: 'give', given: 'give', got: 'get', gotten: 'get', made: 'make',
  said: 'say', knew: 'know', known: 'know', thought: 'think', told: 'tell', found: 'find', felt: 'feel', left: 'leave', brought: 'bring', bought: 'buy', taught: 'teach',
  caught: 'catch', fought: 'fight', sought: 'seek', kept: 'keep', slept: 'sleep', swept: 'sweep', wept: 'weep', meant: 'mean', met: 'meet', paid: 'pay', laid: 'lay',
  sent: 'send', spent: 'spend', built: 'build', lent: 'lend', bent: 'bend', lost: 'lose', sat: 'sit', stood: 'stand', understood: 'understand', held: 'hold',
  heard: 'hear', ran: 'run', began: 'begin', begun: 'begin', drank: 'drink', drunk: 'drink', sang: 'sing', sung: 'sing', swam: 'swim', swum: 'swim', rang: 'ring', rung: 'ring',
  wrote: 'write', written: 'write', drove: 'drive', driven: 'drive', rode: 'ride', ridden: 'ride', rose: 'rise', risen: 'rise', spoke: 'speak', spoken: 'speak',
  broke: 'break', broken: 'break', chose: 'choose', chosen: 'choose', froze: 'freeze', frozen: 'freeze', woke: 'wake', woken: 'wake', stole: 'steal', stolen: 'steal',
  forgot: 'forget', forgotten: 'forget', forgave: 'forgive', forgiven: 'forgive', fell: 'fall', fallen: 'fall', flew: 'fly', flown: 'fly', grew: 'grow', grown: 'grow',
  threw: 'throw', thrown: 'throw', blew: 'blow', blown: 'blow', drew: 'draw', drawn: 'draw', wore: 'wear', worn: 'wear', tore: 'tear', torn: 'tear', bore: 'bear', born: 'bear',
  hid: 'hide', hidden: 'hide', bit: 'bite', bitten: 'bite', shook: 'shake', shaken: 'shake', led: 'lead', fed: 'feed', fled: 'flee', slid: 'slide', won: 'win', hung: 'hang',
  dug: 'dig', stuck: 'stick', struck: 'strike', shot: 'shoot', shone: 'shine', sold: 'sell', became: 'become', overcame: 'overcome', understands: 'understand',
  lay: 'lie', lain: 'lie', sank: 'sink', sunk: 'sink', shrank: 'shrink', sprang: 'spring', swore: 'swear', sworn: 'swear', wound: 'wind', ground: 'grind', dealt: 'deal',
  // nouns
  men: 'man', women: 'woman', children: 'child', feet: 'foot', teeth: 'tooth', mice: 'mouse', geese: 'goose', people: 'person', lives: 'life', wives: 'wife', knives: 'knife',
  leaves: 'leaf', halves: 'half', shelves: 'shelf', wolves: 'wolf', loaves: 'loaf', thieves: 'thief', selves: 'self', potatoes: 'potato', tomatoes: 'tomato', heroes: 'hero',
  // adjectives / adverbs
  better: 'good', best: 'good', worse: 'bad', worst: 'bad', more: 'many', most: 'many', less: 'little', least: 'little', further: 'far', furthest: 'far', farther: 'far', farthest: 'far'
};
// Small everyday words that WordNet leaves out or explains in an unusual way (simple learner meanings).
const BASICS = {
  the: ['article', 'used before a noun when we mean a specific thing', 'Please close the door.'], a: ['article', 'one; used before a noun that starts with a consonant sound', 'I have a car.'],
  an: ['article', 'one; used before a noun that starts with a vowel sound', 'She ate an apple.'], and: ['conjunction', 'joins words or ideas together', 'I like tea and coffee.'],
  or: ['conjunction', 'shows a choice', 'Do you want tea or coffee?'], but: ['conjunction', 'shows a difference or contrast', 'It was cold, but we went out.'],
  of: ['preposition', 'shows belonging, part, or amount', 'a cup of tea; the end of the day'], to: ['preposition', 'toward a place; also used before a verb (to go)', 'I walk to church. I want to learn.'],
  in: ['preposition', 'inside; during (a month, year, season)', 'The keys are in my bag. I was born in May.'], on: ['preposition', 'touching the top of; used with days and dates', 'The book is on the table. See you on Monday.'],
  at: ['preposition', 'used for a place or a clock time', 'Meet me at the bus stop at 7:30.'], for: ['preposition', 'used to show purpose, a person who receives, or a length of time', 'This gift is for you. I waited for an hour.'],
  with: ['preposition', 'together; using', 'I live with my wife. Cut it with a knife.'], from: ['preposition', 'shows where something starts or comes from', 'I am from Korea.'],
  by: ['preposition', 'near; using; not later than; done by', 'Sit by me. Go by bus. Finish it by Friday.'], about: ['preposition / adverb', 'on the subject of; around, nearly', 'a book about Texas; about 10 minutes'],
  as: ['conjunction / preposition', 'in the role of; in the same way; while', 'He works as a driver.'], if: ['conjunction', 'used to say what happens in a possible situation', 'If it rains, we will stay home.'],
  because: ['conjunction', 'for the reason that', 'I stayed home because I was sick.'], so: ['adverb / conjunction', 'very; for that reason', 'It was so cold. I was tired, so I went to bed.'],
  than: ['conjunction', 'used to compare two things', 'He is taller than me.'], then: ['adverb', 'next; at that time', 'Wash your hands, then eat.'],
  this: ['determiner / pronoun', 'the thing here or now', 'This is my house.'], that: ['determiner / pronoun', 'the thing there; also joins ideas', 'That car is red. I think that he is right.'],
  these: ['determiner / pronoun', 'the things here (more than one)', 'These apples are fresh.'], those: ['determiner / pronoun', 'the things there (more than one)', 'Those shoes are mine.'],
  i: ['pronoun', 'the person speaking (always a capital letter)', 'I am hungry.'], you: ['pronoun', 'the person or people someone is talking to', 'Are you ready?'],
  he: ['pronoun', 'a man or boy already mentioned', 'He is my son.'], she: ['pronoun', 'a woman or girl already mentioned', 'She is a nurse.'],
  it: ['pronoun', 'a thing or animal already mentioned', 'It is raining.'], we: ['pronoun', 'the speaker and other people', 'We go to church on Sunday.'],
  they: ['pronoun', 'people or things already mentioned', 'They live in Dallas.'], me: ['pronoun', 'the speaker (object form of I)', 'Can you help me?'],
  him: ['pronoun', 'a man or boy (object form of he)', 'I called him yesterday.'], her: ['pronoun / determiner', 'a woman or girl (object form of she); belonging to her', 'I saw her. Her car is new.'],
  us: ['pronoun', 'the speaker and others (object form of we)', 'Please join us.'], them: ['pronoun', 'people or things (object form of they)', 'I gave them a gift.'],
  my: ['determiner', 'belonging to me', 'This is my wife.'], your: ['determiner', 'belonging to you', 'Is this your phone?'], his: ['determiner', 'belonging to him', 'His name is David.'],
  its: ['determiner', 'belonging to it (no apostrophe)', 'The dog wagged its tail.'], our: ['determiner', 'belonging to us', 'Our house is small.'], their: ['determiner', 'belonging to them', 'Their children are kind.'],
  who: ['pronoun', 'which person', 'Who is that man?'], what: ['pronoun', 'which thing', 'What is your name?'], which: ['pronoun / determiner', 'used to choose from a group', 'Which color do you like?'],
  where: ['adverb', 'in or to what place', 'Where do you live?'], when: ['adverb / conjunction', 'at what time', 'When does the store open?'], why: ['adverb', 'for what reason', 'Why are you late?'],
  how: ['adverb', 'in what way; in what condition', 'How are you? How do you spell it?'], there: ['adverb / pronoun', 'in that place; used with "is/are" to say something exists', 'Put it there. There is a park nearby.'],
  here: ['adverb', 'in this place', 'Come here, please.'], not: ['adverb', 'makes a sentence negative', 'I am not tired.'], no: ['determiner / exclamation', 'not any; the opposite of yes', 'No, thank you. There is no milk.'],
  yes: ['exclamation', 'used to agree or say something is true', 'Yes, I understand.'], very: ['adverb', 'to a high degree', 'It is very hot today.'], too: ['adverb', 'also; more than is good', 'Me too. This coffee is too hot.'],
  also: ['adverb', 'in addition; too', 'She speaks Korean and also English.'], can: ['modal verb', 'be able to; be allowed to', 'I can swim. Can I sit here?'], could: ['modal verb', 'past of can; a polite way to ask', 'Could you help me?'],
  will: ['modal verb', 'used to talk about the future', 'I will call you tomorrow.'], would: ['modal verb', 'used for polite requests and imagined situations', 'Would you like some tea?'],
  should: ['modal verb', 'used to give advice', 'You should rest.'], must: ['modal verb', 'it is necessary', 'You must wear a seat belt.'], may: ['modal verb', 'perhaps; used to ask permission politely', 'It may rain. May I come in?'],
  might: ['modal verb', 'perhaps (less sure than may)', 'I might be late.'], do: ['verb', 'to perform an action; also used to make questions and negatives', 'What do you do? I don\'t know.'],
  be: ['verb', 'used to say what or where someone or something is (am, is, are, was, were)', 'I am happy. They were at home.'], have: ['verb', 'to own or hold; also used in perfect tenses', 'I have two sons. I have finished.'],
  some: ['determiner', 'an amount or number of', 'I need some water.'], any: ['determiner', 'some, in questions and negatives', 'Do you have any questions?'], every: ['determiner', 'all of a group, one by one', 'I walk every day.'],
  each: ['determiner', 'every one, separately', 'Each child got a gift.'], all: ['determiner', 'the whole number or amount', 'All my friends came.'], much: ['determiner', 'a large amount (for things you can\'t count)', 'How much water?'],
  many: ['determiner', 'a large number (for things you can count)', 'How many children do you have?'], few: ['determiner', 'a small number', 'I have a few friends here.'],
  just: ['adverb', 'only; exactly; a very short time ago', 'I just arrived.'], only: ['adverb / adjective', 'no more than; the one single', 'I only have five dollars.'], still: ['adverb', 'continuing until now', 'He still lives in Seoul.'],
  already: ['adverb', 'before now, earlier than expected', 'I already ate.'], yet: ['adverb', 'until now (in questions and negatives)', 'Have you finished yet?'], ago: ['adverb', 'before now', 'I moved here ten years ago.'],
  again: ['adverb', 'one more time', 'Could you say that again?'], into: ['preposition', 'moving to the inside of', 'He walked into the room.'], over: ['preposition', 'above; more than; finished', 'The plane flew over the city.'],
  under: ['preposition', 'below', 'The cat is under the table.'], after: ['preposition / conjunction', 'later than', 'Let\'s walk after dinner.'], before: ['preposition / conjunction', 'earlier than', 'Wash your hands before eating.'],
  during: ['preposition', 'in the time of', 'He slept during the movie.'], until: ['preposition / conjunction', 'up to the time when', 'Wait until I call you.'], while: ['conjunction', 'at the same time as', 'I listen to music while I cook.'],
  although: ['conjunction', 'even though; in spite of the fact that', 'Although it rained, we went out.'], between: ['preposition', 'in the space or time that separates two things', 'The bank is between the school and the park.'],
  through: ['preposition', 'from one side to the other; by means of', 'We drove through the city.'], please: ['adverb', 'a polite word used when asking', 'Please sit down.'], okay: ['adjective / exclamation', 'all right; fine; yes', 'Are you okay?']
};
// Suffix rules (same idea as WordNet's "morphy")
const RULES = [['ies', 'y'], ['ied', 'y'], ['ier', 'y'], ['iest', 'y'], ['ves', 'f'], ['ves', 'fe'], ['sses', 'ss'], ['ches', 'ch'], ['shes', 'sh'], ['xes', 'x'], ['zes', 'z'], ['oes', 'o'],
  ['es', 'e'], ['es', ''], ['s', ''], ['ing', 'e'], ['ing', ''], ['ed', 'e'], ['ed', ''], ['er', 'e'], ['er', ''], ['est', 'e'], ['est', ''], ['ly', ''], ['ily', 'y'], ['ness', ''], ['iness', 'y']];
function normWord(w) {
  return String(w).toLowerCase().replace(/[’‘]/g, "'").replace(/^[^a-z]+|[^a-z]+$/g, '').replace(/'s$/, '').replace(/\s+/g, ' ').trim();
}
// All dictionary forms the word could come from, best guess first.
function lemmaCandidates(w) {
  const out = IRREG[w] ? [IRREG[w], w] : [w];
  for (const [suf, rep] of RULES) {
    if (w.length > suf.length + 1 && w.endsWith(suf)) {
      const stem = w.slice(0, -suf.length) + rep; out.push(stem);
      // stopped → stop, running → run, bigger → big
      if (!rep && /([bcdfgklmnprstvz])\1$/.test(stem)) out.push(stem.slice(0, -1));
    }
  }
  // phrasal verbs: "looked up" → "look up"
  if (w.includes(' ')) { const [a, ...rest] = w.split(' '); for (const c of lemmaCandidates(a)) if (c !== a) out.push(c + ' ' + rest.join(' ')); }
  return [...new Set(out)];
}
function shardUrl(L) { return `dict/${L}.json`; }
async function loadShard(L) {
  if (!/^[a-z]$/.test(L)) return {};
  if (DICT.shards[L]) return DICT.shards[L];
  if (!DICT.loading[L]) DICT.loading[L] = fetch(shardUrl(L)).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(j => (DICT.shards[L] = j)).finally(() => { delete DICT.loading[L]; });
  return DICT.loading[L];
}
// Words from the app's lessons, with their simple definitions
let APPWORDS = null;
function appWords() {
  if (APPWORDS) return APPWORDS;
  APPWORDS = {};
  const add = (v, src) => { const k = v[0].toLowerCase(); (APPWORDS[k] = APPWORDS[k] || []).push({pos: v[1], def: v[2], ex: v[3], src}); };
  for (const l of LVS) for (const v of C.vocab[l]) add(v, lvName(l) + ' words');
  for (const [, d] of Object.entries(C.topics || {})) for (const l of LVS) for (const v of d[l] || []) add(v, d.name + ' words');
  for (const [w, v] of Object.entries(BASICS)) add([w, v[0], v[1], v[2]], 'Everyday words');
  for (const r of C.reading || []) for (const [w, d] of r.gloss || []) add([w, '', d, ''], 'Reading: ' + r.title);
  return APPWORDS;
}
async function lookup(raw) {
  const w = normWord(raw);
  if (!w) return {w, found: false};
  const cands = lemmaCandidates(w), aw = appWords();
  let error = null;
  const wnOf = async c => { try { return (await loadShard(c[0]))[c] || null; } catch (e) { error = e.message; return null; } };
  // Which entry to show first: the dictionary form ("ran" → run, "stopped" → stop), but keep a
  // word that is a lesson word or a real word of its own ("news", "glasses") when it's plural-looking.
  const exactApp = aw[w], exactWn = await wnOf(w);
  let head = null;
  if (IRREG[w]) head = IRREG[w];
  else if (exactApp) head = w;
  else if (exactWn && !/(ing|ed|er|est)$/.test(w)) head = w;
  if (!head) for (const c of cands) { if (c !== w && (aw[c] || await wnOf(c))) { head = c; break; } }
  if (!head && exactWn) head = w;
  if (!head) {
    let suggest = [];
    if (!error) {
      const sh = DICT.shards[w[0]] || {};
      suggest = closeWords(w, [...new Set([...Object.keys(BASICS), ...Object.keys(aw).filter(k => k[0] === w[0]), ...Object.keys(sh)])]);
      const fix = typeof SPELL !== 'undefined' && SPELL[w];
      if (fix) suggest = [fix.toLowerCase(), ...suggest.filter(x => x !== fix.toLowerCase())].slice(0, 4);
    }
    return {w, found: false, error, suggest};
  }
  const app = aw[head] || null, wn = await wnOf(head);
  // The typed word as its own entry, if different ("running" (noun) besides "run")
  const alt = head !== w && exactWn ? {w, wn: exactWn} : null;
  return {w, head, app, wn, alt, error, suggest: [], found: !!(app || wn)};
}
function closeWords(w, keys) {
  const dist = (a, b) => { if (Math.abs(a.length - b.length) > 2) return 9; const d = Array.from({length: a.length + 1}, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) { d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1); } return d[a.length][b.length]; };
  return keys.filter(k => !k.includes(' ')).map(k => [k, dist(w, k)]).filter(x => x[1] <= 2).sort((a, b) => a[1] - b[1] || a[0].length - b[0].length).slice(0, 4).map(x => x[0]);
}

// ---------- Pop-up ----------
const POSNAME = {n: 'noun', v: 'verb', a: 'adjective', r: 'adverb'};
let DICT_UI = {open: false, more: false, res: null};
function dictHtml() {
  const R = DICT_UI.res;
  let body;
  if (!R) body = '<p class="muted center" style="padding:20px">Looking up…</p>';
  else if (!R.w) body = '<p class="muted">Type a word to look it up.</p>';
  else if (!R.found) body = R.error ? `<div class="fb bad">The dictionary isn't saved on this phone yet, and there's no internet right now. Connect once and open Settings › Dictionary › Save for offline.</div>`
    : `<p>No entry for “${esc(R.w)}”.</p>${R.suggest.length ? `<p class="small muted" style="margin-top:8px">Did you mean:</p><div class="chips">${R.suggest.map(s => `<button data-act="dictGo" data-w="${esc(s)}">${esc(s)}</button>`).join('')}</div>` : '<p class="small muted">Check the spelling, or try the base form (for example “run” instead of “running”).</p>'}`;
  else {
    const head = R.head, groups = {};
    for (const s of (R.wn || [])) (groups[s[0]] = groups[s[0]] || []).push(s);
    const posOrder = Object.keys(groups), shown = DICT_UI.more ? posOrder : posOrder.slice(0, 2);
    const inMine = state.myWords.some(x => x.w.toLowerCase() === head);
    body = `${esHtml(esFor(head) ? 'Español: ' + esFor(head) : '')}${trPopHtml(head)}${R.w !== head ? `<p class="small muted">“${esc(R.w)}” is a form of <b>${esc(head)}</b>.</p>` : ''}
      ${R.alt ? `<div class="fb" style="margin-top:8px"><span class="small muted">Also a word of its own:</span> <b>${esc(R.alt.w)}</b> <span class="badge">${POSNAME[R.alt.wn[0][0]]}</span> — ${esc(R.alt.wn[0][1])} <a href="#" data-act="dictExact" data-w="${esc(R.alt.w)}">More</a></div>` : ''}
      ${R.app ? `<div class="fb good" style="margin-top:8px"><div class="eyebrow">Simple meaning · ${esc(R.app[0].src)}</div><p style="margin-top:4px">${R.app[0].pos ? `<span class="small muted">${esc(R.app[0].pos)}</span> — ` : ''}<b>${esc(R.app[0].def)}</b></p>
        ${R.app[0].ex ? `<div class="example"><div class="grow"><i>${esc(R.app[0].ex)}</i></div>${sayBtn(R.app[0].ex)}</div>` : ''}</div>` : ''}
      ${shown.map(p => `<div style="margin-top:12px"><span class="badge">${POSNAME[p]}</span>
        <ol style="margin:6px 0 0;padding-left:1.3em">${groups[p].map(s => `<li style="margin:6px 0">${esc(s[1])}${s[2] ? `<div class="row small" style="gap:6px;margin-top:2px"><i class="grow muted">“${esc(s[2])}”</i>${sayBtn(s[2])}</div>` : ''}${s[3] && s[3].length ? `<div class="small muted">Similar: ${s[3].map(x => `<a href="#" data-act="dictGo" data-w="${esc(x)}">${esc(x)}</a>`).join(', ')}</div>` : ''}</li>`).join('')}</ol></div>`).join('')}
      ${posOrder.length > shown.length ? `<button class="small ghost" style="margin-top:8px" data-act="dictMore">Show more (${posOrder.slice(shown.length).map(p => POSNAME[p]).join(', ')})</button>` : ''}
      <button class="${inMine ? '' : 'primary'}" style="width:100%;margin-top:14px" data-act="dictAdd" ${inMine ? 'disabled' : ''}>${inMine ? '✓ In My words' : '＋ Add to My words (flashcards)'}</button>`;
  }
  const word = R && R.found ? R.head : (R && R.w) || '';
  return `<div class="dict-sheet" role="dialog" aria-modal="true" aria-label="Dictionary">
    <div class="row between"><div class="row" style="gap:8px;min-width:0"><span style="font-size:1.4rem">📖</span><h2 style="overflow-wrap:anywhere">${esc(word || 'Dictionary')}</h2>${word ? sayBtn(word) : ''}</div><button class="icon ghost" data-act="dictClose" aria-label="Close">✕</button></div>
    <form id="dictForm" class="row" style="margin:10px 0 4px;flex-wrap:nowrap"><input type="search" id="dictQ" placeholder="Look up another word…" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Look up a word"><button class="small" type="submit">Go</button></form>
    <div class="dict-body">${body}</div>
    <p class="note" style="margin-top:12px">Definitions: the app's lessons and WordNet 3.1 © Princeton University.${myLang() ? ' Translations: Wiktionary contributors (CC BY-SA 4.0)' + (myLang() === 'ko' ? ' and the National Institute of Korean Language\'s 한국어기초사전 (CC BY-SA 2.0 KR)' : '') + '.' : ''}</p></div>`;
}
function renderDict() {
  let el = $('dict');
  if (!el) { el = document.createElement('div'); el.id = 'dict'; el.className = 'dict-overlay'; document.body.appendChild(el);
    el.addEventListener('click', e => { if (e.target === el) closeDict(); });
    el.addEventListener('submit', e => { e.preventDefault(); const q = $('dictQ').value; if (q.trim()) openDict(q); }); }
  el.hidden = !DICT_UI.open; if (DICT_UI.open) { el.innerHTML = dictHtml(); translateDom(el); }
}
async function openDict(word) {
  DICT_UI = {open: true, more: false, res: null}; renderDict();
  try { getSelection() && getSelection().removeAllRanges(); } catch (e) {}
  const res = await lookup(word);
  if (!DICT_UI.open) return;
  DICT_UI.res = res; renderDict();
}
function closeDict() { DICT_UI.open = false; renderDict(); }
addEventListener('keydown', e => { if (e.key === 'Escape' && DICT_UI.open) closeDict(); });
addEventListener('hashchange', () => { if (DICT_UI.open) closeDict(); });
ACT.dictClose = () => closeDict();
ACT.dictGo = (b, e) => { e && e.preventDefault(); openDict(b.dataset.w); };
ACT.dictExact = async (b, e) => { e && e.preventDefault(); const w = b.dataset.w; DICT_UI = {open: true, more: false, res: null}; renderDict();
  const sh = await loadShard(w[0]); DICT_UI.res = {w, head: w, wn: sh[w], app: null, found: !!sh[w], suggest: []}; renderDict(); };
ACT.dictMore = () => { DICT_UI.more = true; renderDict(); };
ACT.dictAdd = () => {
  const R = DICT_UI.res; if (!R || !R.found) return;
  const a = R.app && R.app[0], s = R.wn && R.wn[0];
  if (state.myWords.some(x => x.w.toLowerCase() === R.head)) return;
  state.myWords.push({id: uid(), w: R.head, pos: a ? a.pos : POSNAME[s[0]], def: (a ? a.def : s[1]).slice(0, 200), ex: ((a ? a.ex : s[2]) || '').slice(0, 300)});
  save(); renderDict(); toast('Added “' + R.head + '” to My words. It will appear in your flashcards.');
};
ACT.lookupSel = () => { if (selText) openDict(selText); };
ACT.openDictSearch = () => { DICT_UI = {open: true, more: false, res: {w: '', found: false, suggest: []}}; renderDict(); setTimeout(() => { const q = $('dictQ'); q && q.focus(); }, 50); };

// ---------- Save for offline (Settings) ----------
async function dictOfflineStatus() {
  try { const c = await caches.open(DICT_CACHE); const keys = await c.keys(); return keys.filter(k => /\/dict\/[a-z]\.json$/.test(k.url)).length; } catch (e) { return -1; }
}
const DICT_CACHE = 'english-steps-dict-wn31';
function dictPanel() {
  return `<div class="panel"><h2>Dictionary</h2><p class="small muted">Highlight a word anywhere and tap <b>📖 Look up</b>, or tap a word in Reading when “Tap a word” is on. About 33,000 words, from the app's lessons and WordNet.</p>
    <p class="small" id="dictStat" style="margin-top:8px">Checking…</p>
    <div class="grid2" style="margin-top:8px"><button data-act="openDictSearch">🔍 Look up a word</button><button data-act="dictSaveAll">⬇ Save for offline (2.2 MB)</button></div></div>`;
}
async function refreshDictStat() {
  const el = $('dictStat'); if (!el) return;
  const n = await dictOfflineStatus();
  el.innerHTML = n < 0 ? 'Offline saving is not available in this browser.' : n >= 26 ? '✅ Saved on this phone. Works offline.' : `${n} of 26 parts saved. Letters you look up are saved automatically.`;
}
ACT.dictSaveAll = async b => {
  b.disabled = true; let n = 0;
  for (const L of 'abcdefghijklmnopqrstuvwxyz') { try { await fetch(shardUrl(L)); n++; b.textContent = `Saving… ${Math.round(n / 26 * 100)}%`; } catch (e) {} }
  if (typeof trSaveAll === 'function') { b.textContent = 'Saving translations…'; await trSaveAll(); }
  await refreshDictStat(); b.disabled = false; b.textContent = '⬇ Save for offline (2.2 MB)';
  toast(n === 26 ? '✅ Dictionary saved for offline use.' : 'Some parts could not be saved. Check the internet and try again.');
};

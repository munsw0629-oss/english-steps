/* English Steps — offline grammar, spelling and style checker for the Writing area.
   It uses hand-written rules for common learner mistakes. It works without internet,
   but it is not a full grammar engine: it catches typical errors, not every error.
   Each rule: {re: /pattern/g, msg: m => 'explanation', fix: m => 'replacement' (or null), skip: (textBefore, m) => true to ignore}
   To add a rule, copy one and test it. Do not use look-behind (?<=...) — older iPhones can't read it. */
'use strict';

const GC = {};
GC.splitSentences = text => (String(text).trim().match(/[^.!?]+(?:[.!?]+["”')]*|$)/g) || []).map(s => s.trim()).filter(s => /\w/.test(s));
const splitSentences = GC.splitSentences;
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
function matchCase(orig, repl) { return /^[A-Z]/.test(orig) && /^[a-z]/.test(repl) ? cap(repl) : repl; }
function third(v) { // he/she/it form of a base verb
  v = v.toLowerCase();
  if (v === 'have') return 'has'; if (v === 'do') return 'does'; if (v === 'go') return 'goes'; if (v === 'be') return 'is';
  if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + 'ies';
  if (/(s|sh|ch|x|z|o)$/.test(v)) return v + 'es';
  return v + 's';
}
function baseOf(v) { // base form of a he/she/it verb
  v = v.toLowerCase();
  const irr = {has: 'have', does: 'do', goes: 'go', is: 'be'}; if (irr[v]) return irr[v];
  if (/ies$/.test(v)) return v.slice(0, -3) + 'y';
  if (/(ss|sh|ch|x|z|o)es$/.test(v)) return v.slice(0, -2);
  return v.replace(/s$/, '');
}
const PAST_BASE = {went: 'go', ate: 'eat', saw: 'see', bought: 'buy', came: 'come', took: 'take', gave: 'give', knew: 'know', thought: 'think', wrote: 'write', spoke: 'speak', drank: 'drink', told: 'tell', felt: 'feel', brought: 'bring', taught: 'teach', sang: 'sing', swam: 'swim', began: 'begin', drove: 'drive', forgot: 'forget', slept: 'sleep', woke: 'wake', ran: 'run', sat: 'sit', stood: 'stand', understood: 'understand', met: 'meet', paid: 'pay', sent: 'send', spent: 'spend', heard: 'hear', lost: 'lose', won: 'win'};
const PAST_PART = {went: 'gone', ate: 'eaten', saw: 'seen', came: 'come', wrote: 'written', spoke: 'spoken', drank: 'drunk', took: 'taken', gave: 'given', knew: 'known', ran: 'run', began: 'begun', forgot: 'forgotten', sang: 'sung', swam: 'swum', drove: 'driven', did: 'done', woke: 'woken'};
const PASTS = Object.keys(PAST_BASE).join('|');
const ING = v => /ie$/.test(v) ? v.slice(0, -2) + 'ying' : /[^aeiou]e$/.test(v) && v !== 'be' ? v.slice(0, -1) + 'ing' : /^(get|run|sit|swim|stop|plan|shop)$/.test(v) ? v + v.slice(-1) + 'ing' : v + 'ing';
const AUX_BEFORE = /\b(did|does|do|didn't|doesn't|don't|will|would|can|could|should|must|may|might|to|let|let's|make|makes|made|help|helps|helped|saw|see|watch|watched|heard|hear|felt|feel)\s+$/i;
const REL = /\b(who|whom|that|which|whose)\b[^.!?,;]*$/i; // inside a relative clause, e.g. "the man who called you is…"
const WILL_NOUN = /\b(the|a|his|her|their|my|your|our|free|strong|no|own)\s*$/i;
const DAYS = 'monday|tuesday|wednesday|thursday|friday|saturday|sunday';

// ---------- Spelling: common misspellings and words that need a capital letter ----------
const SPELL = {
  recieve: 'receive', recieved: 'received', beleive: 'believe', definately: 'definitely', definatly: 'definitely', tommorow: 'tomorrow', tomorow: 'tomorrow', tommorrow: 'tomorrow',
  untill: 'until', wich: 'which', becuase: 'because', becasue: 'because', beacuse: 'because', bacause: 'because', alot: 'a lot', freind: 'friend', freinds: 'friends', goverment: 'government',
  wierd: 'weird', seperate: 'separate', occured: 'occurred', enviroment: 'environment', accomodate: 'accommodate', begining: 'beginning', neccessary: 'necessary', necessery: 'necessary',
  adress: 'address', buisness: 'business', bussiness: 'business', calender: 'calendar', comming: 'coming', embarass: 'embarrass', excercise: 'exercise', familly: 'family', finaly: 'finally',
  foward: 'forward', grammer: 'grammar', happend: 'happened', intresting: 'interesting', knowlege: 'knowledge', libary: 'library', neice: 'niece', ocassion: 'occasion', occassion: 'occasion',
  peice: 'piece', posible: 'possible', prefered: 'preferred', realy: 'really', recomend: 'recommend', reccomend: 'recommend', remeber: 'remember', resturant: 'restaurant', restaraunt: 'restaurant',
  sincerly: 'sincerely', suprise: 'surprise', thier: 'their', togehter: 'together', truely: 'truly', writting: 'writing', yesturday: 'yesterday', yestarday: 'yesterday', beautifull: 'beautiful',
  carefull: 'careful', helpfull: 'helpful', wonderfull: 'wonderful', studing: 'studying', studys: 'studies', everytime: 'every time', thankyou: 'thank you', ofcourse: 'of course', infront: 'in front',
  aswell: 'as well', eachother: 'each other', incase: 'in case', noone: 'no one', wensday: 'Wednesday', febuary: 'February', grandaughter: 'granddaughter', sandwhich: 'sandwich', vegtable: 'vegetable',
  vegtables: 'vegetables', choclate: 'chocolate', diffrent: 'different', differnt: 'different', probaly: 'probably', probly: 'probably', basicly: 'basically', acually: 'actually', actualy: 'actually',
  tought: 'thought', thru: 'through', untill: 'until', importent: 'important', hospitel: 'hospital', minuts: 'minutes', wating: 'waiting', writen: 'written', wont: "won't", dont: "don't", didnt: "didn't",
  doesnt: "doesn't", cant: "can't", isnt: "isn't", wasnt: "wasn't", couldnt: "couldn't", shouldnt: "shouldn't", wouldnt: "wouldn't", im: "I'm", ive: "I've", thats: "that's", whats: "what's",
  monday: 'Monday', tuesday: 'Tuesday', wednesday: 'Wednesday', thursday: 'Thursday', friday: 'Friday', saturday: 'Saturday', sunday: 'Sunday',
  january: 'January', february: 'February', april: 'April', june: 'June', july: 'July', september: 'September', october: 'October', november: 'November', december: 'December',
  christmas: 'Christmas', easter: 'Easter', thanksgiving: 'Thanksgiving', english: 'English', korean: 'Korean', korea: 'Korea', america: 'America', american: 'American', bible: 'Bible', jesus: 'Jesus',
  texas: 'Texas', seoul: 'Seoul', mexico: 'Mexico', mexican: 'Mexican', peru: 'Peru', colombia: 'Colombia', venezuela: 'Venezuela', spanish: 'Spanish', chinese: 'Chinese', japanese: 'Japanese'
};
const SPELL_RE = new RegExp('\\b(' + Object.keys(SPELL).join('|') + ')\\b', 'gi');

// ---------- Grammar rules ----------
GC.rules = [
  {k: 'spelling', re: SPELL_RE, skip: (b, m) => SPELL[m[0].toLowerCase()] === m[0], msg: m => /^[A-Z]/.test(SPELL[m[0].toLowerCase()]) && SPELL[m[0].toLowerCase()].toLowerCase() === m[0].toLowerCase() ? 'Names of days, months, holidays, languages and places start with a capital letter.' : /'/.test(SPELL[m[0].toLowerCase()]) ? 'Add the apostrophe (\') in short forms.' : 'Check the spelling.', fix: m => { const r = SPELL[m[0].toLowerCase()]; return /^[A-Z]/.test(r) ? r : matchCase(m[0], r); }},
  {k: 'grammar', pre: 1, re: /(^|[.!?]["”')]?\s+)([a-z])/g, skip: (b, m) => /[.!?]["”']\s*$/.test(m[1]) || /\b(a\.m|p\.m|e\.g|i\.e|etc|mr|mrs|dr|ms|st|vs)\.$/i.test((b + m[1]).trim()), msg: () => 'Start each sentence with a capital letter.', fix: m => m[2].toUpperCase()},
  {k: 'grammar', re: /\bi\b(?!\.e)/g, msg: () => 'The word "I" is always a capital letter.', fix: () => 'I'},
  {k: 'grammar', re: /\b(\w+)\s+\1\b/gi, skip: (b, m) => /^(that|had|very|bye|ha|no|so|one|two|three|four|five|six|seven|eight|nine|zero|oh)$/i.test(m[1]) || /^\d+$/.test(m[1]), msg: m => `The word "${m[1]}" is repeated.`, fix: m => m[1]},
  {k: 'grammar', re: /\b(a)\s+([aeiou]\w*)/gi, skip: (b, m) => /^(one|once|uni|use|usu|usa|uti|ute|eu|ewe|uk|ufo|ur)/i.test(m[2]), msg: m => `Use "an" before a vowel sound: an ${m[2]}.`, fix: m => matchCase(m[1], 'an') + ' ' + m[2]},
  {k: 'grammar', re: /\b(an)\s+([bcdfgjklmnpqrstvwxyz]\w*)/gi, skip: (b, m) => /^[a-z]$/i.test(m[2]) || /^(mba|fbi|mri|nba|sos|fda|llc|rv|nfl|mp3|sat)$/i.test(m[2]), msg: m => `Use "a" before a consonant sound: a ${m[2]}.`, fix: m => matchCase(m[1], 'a') + ' ' + m[2]},
  {k: 'grammar', re: /\b(a)\s+(hour|hours|honest|honor|honour|heir|herb)\b/gi, msg: m => `"${m[2]}" starts with a vowel sound (silent h), so use "an".`, fix: m => matchCase(m[1], 'an') + ' ' + m[2]},
  {k: 'grammar', pre: 1, re: /(\w)(\s+[,.!?;:])(?![)\w])/g, msg: () => 'No space before a punctuation mark.', fix: m => m[2].trim()},
  {k: 'grammar', re: /([,!?;])([A-Za-z])/g, msg: () => 'Add a space after a punctuation mark.', fix: m => m[1] + ' ' + m[2]},
  {k: 'grammar', re: /([a-z]{2,})\.([A-Z][a-z])/g, msg: () => 'Add a space after the period.', fix: m => m[1] + '. ' + m[2]},
  {k: 'grammar', re: /[A-Za-z0-9]["”')]?\s*$/g, skip: (b, m) => !/\w/.test(b), msg: () => 'End your last sentence with a period (.), question mark (?) or exclamation point (!).', fix: m => m[0].replace(/\s+$/, '') + '.'},
  {k: 'grammar', re: /\b(he|she|it)\s+(don't|dont|do not)\b/gi, msg: m => `With ${m[1].toLowerCase()}, use "doesn't".`, fix: m => m[1] + (m[2].toLowerCase() === 'do not' ? ' does not' : " doesn't")},
  {k: 'grammar', re: /\b(I|you|we|they)\s+(doesn't|does not)\b/gi, msg: m => `With ${m[1]}, use "don't".`, fix: m => m[1] + (/not$/i.test(m[2]) && / /.test(m[2]) ? ' do not' : " don't")},
  {k: 'grammar', re: /\b(he|she|it|(?:my|his|her|our|your|their) (?:father|mother|dad|mom|wife|husband|son|daughter|friend|brother|sister|boss|pastor|neighbor|grandson|granddaughter|teacher|doctor))\s+(go|do|have|like|want|need|live|work|say|make|know|think|come|take|see|get|eat|drink|play|watch|love|speak|write|walk|study|teach|help|feel|look|buy|use|call|try|cook|drive|sing|pray|sleep|wake|run|stay|wash|finish|enjoy|believe|remember|understand|rain|snow)\b/gi,
   skip: b => AUX_BEFORE.test(b), msg: m => `After ${m[1].toLowerCase()}, add -s to the verb in the present: ${m[1].toLowerCase()} ${third(m[2])}.`, fix: m => m[1] + ' ' + third(m[2])},
  {k: 'grammar', pre: 1, re: /(^|[.!?]["”')]?\s+)((?:[A-Za-z]+|(?:[Mm]y|[Hh]is|[Hh]er|[Oo]ur|[Tt]he|[Yy]our|[Tt]heir) [a-z]+) and (?:I|i|he|she|you|we|they|my [a-z]+)|(?:I|i|He|She|We|They|You) and (?:[a-z]+|my [a-z]+))\s+(is|am|was)\b/g, msg: () => 'Two people together (my wife and I) take "are" / "were".', fix: m => m[2] + ' ' + (m[3] === 'was' ? 'were' : 'are')},
  {k: 'grammar', re: /\b(want|wants|wanted|ask|asks|asked|tell|tells|told|need|needs|needed|expect|expects|expected|would like|allow|allowed|invite|invited)\s+(he|she|they|we|I)\s+to\b/g, msg: m => `After "${m[1]}", use ${({he: 'him', she: 'her', they: 'them', we: 'us', I: 'me'})[m[2]]} (not ${m[2]}).`, fix: m => `${m[1]} ${({he: 'him', she: 'her', they: 'them', we: 'us', I: 'me'})[m[2]]} to`},
  {k: 'grammar', re: /\b(hi|hello|dear|hey|thanks|thank you),?\s+([a-z][a-z]+)\b(?=\s*[,.!:\n]|\s*$)/gi, skip: (b, m) => !/^[a-z]/.test(m[2]) || /^(there|everyone|everybody|all|guys|friend|friends|sir|madam|team|folks|again|so|very|for|and|to|you|a|my|our|the|in|everyone)$/i.test(m[2]), msg: m => `If "${m[2]}" is a name, start it with a capital letter.`, fix: m => m[0].slice(0, m[0].length - m[2].length) + cap(m[2])},
  // Typical mistakes of Spanish speakers
  {k: 'grammar', re: /(^|[.!?]["”')]?\s+)(Is|Was) (important|necessary|possible|impossible|difficult|easy|hard|good|bad|nice|cold|hot|late|early|true|better|normal|interesting|dangerous|expensive|cheap|sunny|cloudy|windy|raining|snowing)\b/g, pre: 1, msg: () => 'Use "it is" — in English a sentence needs a subject.', fix: m => `It ${m[2].toLowerCase()} ${m[3]}`},
  {k: 'grammar', re: /\b(I|you|he|she|we|they|my \w+)\s+(have|has|had)\s+(\d{1,3})\s+years\b(?!\s+(?:of|ago|in|at|with|to))/gi, msg: () => 'For age, use "be": I am 60 years old (not "I have 60 years").', fix: m => `${m[1]} ${/^I$/.test(m[1]) ? (m[2].toLowerCase() === 'had' ? 'was' : 'am') : /^(you|we|they)$/i.test(m[1]) ? (m[2].toLowerCase() === 'had' ? 'were' : 'are') : (m[2].toLowerCase() === 'had' ? 'was' : 'is')} ${m[3]} years old`},
  {k: 'grammar', re: /\b(I|you|he|she|we|they)\s+(have|has|had)\s+(hunger|thirst|fear|sleep|cold|heat|reason)\b/gi, msg: () => 'In English we "are" hungry, thirsty, cold or afraid (not "have hunger").', fix: m => { const be = /^I$/.test(m[1]) ? (m[2].toLowerCase() === 'had' ? 'was' : 'am') : /^(you|we|they)$/i.test(m[1]) ? (m[2].toLowerCase() === 'had' ? 'were' : 'are') : (m[2].toLowerCase() === 'had' ? 'was' : 'is'); return `${m[1]} ${be} ${({hunger: 'hungry', thirst: 'thirsty', fear: 'afraid', sleep: 'sleepy', cold: 'cold', heat: 'hot', reason: 'right'})[m[3].toLowerCase()]}`; }},
  {k: 'grammar', re: /\bmore\s+(big|small|tall|short|old|young|cheap|fast|slow|long|hot|cold|nice|good|bad|easy|happy|strong|rich|poor|near|far|high|low|large|clean|quiet)\b(?=\s+than\b)/gi, msg: () => 'Short adjectives add -er: bigger, older, cheaper (not "more big").', fix: m => ({big: 'bigger', small: 'smaller', tall: 'taller', short: 'shorter', old: 'older', young: 'younger', cheap: 'cheaper', fast: 'faster', slow: 'slower', long: 'longer', hot: 'hotter', cold: 'colder', nice: 'nicer', good: 'better', bad: 'worse', easy: 'easier', happy: 'happier', strong: 'stronger', rich: 'richer', poor: 'poorer', near: 'nearer', far: 'farther', high: 'higher', low: 'lower', large: 'larger', clean: 'cleaner', quiet: 'quieter'})[m[1].toLowerCase()]},
  {k: 'grammar', re: /\b(depend(?:s|ed|ing)?)\s+of\b/gi, msg: () => 'Say "depend on" (not "depend of").', fix: m => m[1] + ' on'},
  {k: 'grammar', re: /\b(assist(?:s|ed|ing)?)\s+to\b/gi, msg: () => 'To go to an event is "attend" (not "assist to").', fix: m => m[1].replace(/assist/i, 'attend')},
  {k: 'grammar', re: /\b(make|makes|made|making)\s+(a|an|the|some|many|one|two|three|\d+)\s+(questions?)\b/gi, msg: () => 'We "ask" a question (not "make a question").', fix: m => `${({make: 'ask', makes: 'asks', made: 'asked', making: 'asking'})[m[1].toLowerCase()]} ${m[2]} ${m[3]}`},
  {k: 'grammar', re: /\b(arriv(?:e|es|ed|ing))\s+to\b(?!\s+(?:\w+\s+)?(?:see|meet|help|visit|work|be))/gi, msg: () => 'Say "arrive at / in" (not "arrive to").', fix: m => m[1] + ' at'},
  {k: 'grammar', re: /\bI\s+(is|are)\b/g, skip: b => /\band\s*$/i.test(b), msg: () => 'With I, use "am".', fix: () => 'I am'},
  {k: 'grammar', re: /\b(he|she|it)\s+(are|am)\b/gi, skip: b => /\b(what|where|how|who|why|when|aren't)\s+$/i.test(b) || REL.test(b), msg: m => `With ${m[1].toLowerCase()}, use "is".`, fix: m => m[1] + ' is'},
  {k: 'grammar', re: /\b(you|we|they)\s+(is|am)\b/gi, skip: b => REL.test(b), msg: m => `With ${m[1].toLowerCase()}, use "are".`, fix: m => m[1] + ' are'},
  {k: 'grammar', re: /\b(you|we|they)\s+was\b/gi, skip: b => REL.test(b), msg: m => `With ${m[1].toLowerCase()}, use "were".`, fix: m => m[1] + ' were'},
  {k: 'grammar', re: new RegExp(`\\b(didn't|did not|doesn't|does not|don't|do not|can't|cannot|can|could|will|won't|would|should|must|to)\\s+(${PASTS})\\b`, 'gi'), skip: (b, m) => /^to$/i.test(m[1]) && /\b(next|close|up|down|back|went|go|going|come|came)\s*$/i.test(b),
   msg: m => `After "${m[1].toLowerCase()}", use the base verb: ${m[1].toLowerCase()} ${PAST_BASE[m[2].toLowerCase()]}.`, fix: m => m[1] + ' ' + PAST_BASE[m[2].toLowerCase()]},
  {k: 'grammar', re: new RegExp(`\\b(did|didn't)\\s+(I|you|he|she|it|we|they)\\s+(${PASTS})\\b`, 'gi'), msg: m => `After "did", use the base verb: ${PAST_BASE[m[3].toLowerCase()]}.`, fix: m => `${m[1]} ${m[2]} ${PAST_BASE[m[3].toLowerCase()]}`},
  {k: 'grammar', re: new RegExp(`(\\bhave|\\bhas|\\bhad|['’]ve|['’]s)\\s+(${Object.keys(PAST_PART).join('|')})\\b`, 'gi'), msg: m => `After "have/has/had", use the past participle: ${PAST_PART[m[2].toLowerCase()]}.`, fix: m => m[1] + ' ' + PAST_PART[m[2].toLowerCase()]},
  {k: 'grammar', re: /\b(can|could|should|must|will|would|might)\s+to\s+(\w+)/gi, skip: (b, m) => /^will$/i.test(m[1]) && WILL_NOUN.test(b), msg: m => `Don't use "to" after "${m[1].toLowerCase()}".`, fix: m => m[1] + ' ' + m[2]},
  {k: 'grammar', re: /\b(can|could|should|must|will|would|might|didn't|doesn't|don't|did not|does not|do not)\s+(goes|does|has|likes|wants|needs|works|lives|plays|speaks|makes|takes|comes|says|knows|thinks|gets|eats|drinks|watches|loves|walks|studies|teaches|helps|feels|looks|buys|uses|calls|tries|cooks|drives|sings|prays|sleeps)\b/gi, skip: (b, m) => /^will$/i.test(m[1]) && WILL_NOUN.test(b),
   msg: m => `After "${m[1].toLowerCase()}", use the base verb: ${baseOf(m[2])}.`, fix: m => m[1] + ' ' + baseOf(m[2])},
  {k: 'grammar', re: /\b(more|most)\s+(better|worse|easier|bigger|smaller|faster|cheaper|older|younger|happier|best|worst|easiest|biggest|nicer|larger|longer|shorter|harder)\b/gi, msg: m => `"${m[2]}" already compares. Don't add "${m[1].toLowerCase()}".`, fix: m => matchCase(m[1], m[2])},
  {k: 'grammar', re: /\b(more|less|better|worse|bigger|smaller|older|younger|faster|easier|harder|rather|other|higher|lower|longer|shorter|cheaper)\s+then\b/gi, msg: () => 'For comparisons, use "than" (not "then").', fix: m => m[1] + ' than'},
  {k: 'grammar', re: /\b(could|should|would|must|might)\s+of\b/gi, msg: m => `Write "${m[1].toLowerCase()} have" (it sounds like "${m[1].toLowerCase()} of").`, fix: m => m[1] + ' have'},
  {k: 'grammar', re: /\b(informations|advices|furnitures|equipments|homeworks|luggages|knowledges|baggages|jewelries|feedbacks)\b/gi, msg: m => `"${m[1].replace(/s$/i, '')}" has no plural form.`, fix: m => m[1].replace(/s$/i, '')},
  {k: 'grammar', re: /\b(am|is|are|'m|’m)\s+agree\b/gi, msg: () => '"Agree" is a verb. Say "I agree" (not "I am agree").', fix: m => /^is$/i.test(m[1]) ? 'agrees' : /^['’]m$/.test(m[1]) ? ' agree' : 'agree'},
  {k: 'grammar', re: /\b(discuss(?:es|ed|ing)?)\s+about\b/gi, msg: () => 'Say "discuss something" (no "about").', fix: m => m[1]},
  {k: 'grammar', re: /\b(explain(?:s|ed|ing)?)\s+(me|him|her|us|them)\b/gi, msg: m => `Say "explain to ${m[2].toLowerCase()}".`, fix: m => `${m[1]} to ${m[2]}`},
  {k: 'grammar', re: /\b(married)\s+with\b/gi, msg: () => 'Say "married to" someone.', fix: m => m[1] + ' to'},
  {k: 'grammar', re: /\bsince\s+(\d+|two|three|four|five|six|seven|eight|nine|ten|many|several|a few)\s+(years?|months?|weeks?|days?|hours?|minutes?)\b/gi, msg: () => 'Use "for" with a length of time and "since" with a starting point. Example: I have lived here for 5 years / since 2019.', fix: m => matchCase(m[0], `for ${m[1]} ${m[2]}`)},
  {k: 'grammar', re: /\b(listen(?:s|ed|ing)?)\s+(music|the|my|his|her|your|a|an|this|that|him|me|them|us|our)\b/gi, msg: () => 'Say "listen to" something.', fix: m => `${m[1]} to ${m[2]}`},
  {k: 'grammar', re: /\bpeople\s+(is|was|has)\b/gi, msg: () => '"People" is plural: people are / were / have.', fix: m => matchCase(m[0], 'people ' + ({is: 'are', was: 'were', has: 'have'})[m[1].toLowerCase()])},
  {k: 'grammar', re: /\bmany\s+(time|day|year|week|month|friend|thing|book|question|problem|child|hour|minute|place|car|student|person)\b/gi, msg: () => 'After "many", use a plural noun.', fix: m => matchCase(m[0], 'many ' + ({child: 'children', person: 'people'}[m[1].toLowerCase()] || m[1] + 's'))},
  {k: 'grammar', re: /\bmuch\s+(people|friends|cars|books|things|times|questions|days|years|children|problems|students|places|words|hours)\b/gi, msg: m => `"${m[1]}" can be counted, so use "many".`, fix: m => matchCase(m[0], 'many ' + m[1])},
  {k: 'grammar', re: /\bmany\s+(money|water|information|advice|furniture|homework|traffic|rice|bread|milk|luggage|news|food)\b/gi, msg: m => `"${m[1]}" can't be counted, so use "much" or "a lot of".`, fix: m => matchCase(m[0], 'a lot of ' + m[1])},
  {k: 'grammar', re: /\b(don't|doesn't|didn't|can't|won't|wasn't|isn't|not)\s+(\w+\s+)?(nothing|nobody|nowhere|no one)\b/gi, msg: () => 'Avoid double negatives. Use "anything / anybody / anywhere / anyone" after "not".', fix: m => `${m[1]} ${m[2] || ''}${({nothing: 'anything', nobody: 'anybody', nowhere: 'anywhere', 'no one': 'anyone'})[m[3].toLowerCase()]}`},
  {k: 'grammar', re: new RegExp(`\\b(in|at)\\s+(${DAYS})(s?)\\b`, 'gi'), msg: () => 'Use "on" with days: on Monday.', fix: m => `${matchCase(m[1], 'on')} ${cap(m[2].toLowerCase())}${m[3]}`},
  {k: 'grammar', re: /\bon\s+(january|february|april|june|july|september|october|november|december|summer|winter|spring|fall|autumn|(?:19|20)\d\d)\b(?!\s*(?:\d|vacation|break|holiday|camp|day|night|morning|evening|afternoon))/gi, msg: () => 'Use "in" with months, seasons and years: in June, in 2010. (Use "on" with a date: on June 5.)', fix: m => matchCase(m[0], 'in ' + m[1])},
  {k: 'grammar', re: /\bin\s+(\d{1,2}(?::\d\d)?\s*(?:a\.?m\.?|p\.?m\.?|o['’]clock))/gi, msg: () => 'Use "at" with clock times: at 7:30.', fix: m => matchCase(m[0], 'at ' + m[1])},
  {k: 'grammar', re: /\bat\s+the\s+(morning|afternoon|evening)\b/gi, msg: m => `Say "in the ${m[1].toLowerCase()}".`, fix: m => matchCase(m[0], 'in the ' + m[1])},
  {k: 'grammar', re: /\bin\s+night\b/gi, msg: () => 'Say "at night".', fix: m => matchCase(m[0], 'at night')},
  {k: 'grammar', re: /\bits\s+(a|an|the|very|so|not|been|going|raining|snowing|cold|hot|ok|okay|nice|good|true|important|easy|hard|difficult|late|early)\b/gi, msg: () => '"It\'s" = it is. "Its" shows belongs to (its color).', fix: m => matchCase(m[0], "it's " + m[1])},
  {k: 'grammar', re: /\byour\s+(welcome|going|coming|not|very|so|a|an|always)\b/gi, msg: () => '"You\'re" = you are. "Your" shows belongs to (your car).', fix: m => matchCase(m[0], "you're " + m[1])},
  {k: 'grammar', re: /\bvery\s+(like|love|enjoy|want|appreciate|hope)\b/gi, msg: m => `Say "really ${m[1].toLowerCase()}" or "${m[1].toLowerCase()} … very much".`, fix: m => matchCase(m[0], 'really ' + m[1])},
  {k: 'grammar', re: /\b(do|did|does|doing|done)\s+(a|many|some|a lot of|the same)\s+(mistakes?)\b/gi, msg: () => 'We "make" mistakes (not "do").', fix: m => matchCase(m[0], ({do: 'make', did: 'made', does: 'makes', doing: 'making', done: 'made'})[m[1].toLowerCase()] + ' ' + m[2] + ' ' + m[3])},
  {k: 'grammar', re: /\b(say|says|said)\s+(me|him|her|us|them)\b/gi, msg: () => 'Use "tell" + person (tell me). Use "say" + words (say hello).', fix: m => matchCase(m[0], ({say: 'tell', says: 'tells', said: 'told'})[m[1].toLowerCase()] + ' ' + m[2])},
  {k: 'grammar', re: /\b(go|goes|went|come|comes|came|going|coming|get|got|arrive|arrived)\s+to\s+home\b/gi, msg: () => 'Say "go home" (no "to").', fix: m => m[1] + ' home'},
  {k: 'grammar', re: /\b(look(?:s|ing|ed)?\s+forward\s+to)\s+(see|meet|hear|work|visit|talk|have|get|go|come|speak)\b/gi, msg: m => `After "look forward to", use -ing: ${ING(m[2].toLowerCase())}.`, fix: m => `${m[1]} ${ING(m[2].toLowerCase())}`},
  {k: 'grammar', re: /\balmost\s+(people|students|children|of)\b/gi, msg: () => 'Say "most people / most of" (not "almost").', fix: m => matchCase(m[0], 'most ' + m[1])},
  {k: 'grammar', re: /\b(there\s+)(is|was)\s+(many|several|two|three|four|five|few|\d+)\b/gi, msg: () => 'Use "there are / there were" with more than one thing.', fix: m => m[1] + ({is: 'are', was: 'were'})[m[2].toLowerCase()] + ' ' + m[3]},
  {k: 'grammar', re: /\b(each|every)\s+(days|weeks|months|years|mornings|nights|students|people|times)\b/gi, msg: m => `After "${m[1].toLowerCase()}", use a singular noun.`, fix: m => m[1] + ' ' + (m[2].toLowerCase() === 'people' ? 'person' : m[2].replace(/s$/i, ''))},
  {k: 'grammar', re: /\b(make|makes|made|let|lets)\s+(me|him|her|us|them|you)\s+to\s+(\w+)/gi, msg: m => `After "${m[1].toLowerCase()} ${m[2].toLowerCase()}", don't use "to".`, fix: m => `${m[1]} ${m[2]} ${m[3]}`},
  {k: 'grammar', re: /\b(am|is|are|was|were|['’]m|['’]re|['’]s)\s+(very\s+|so\s+|really\s+)?(interesting|exciting|boring|tiring|surprising)\s+(in|with|about|by)\b/gi, msg: m => `Describe how you feel with -ed: ${m[3].toLowerCase().replace(/ing$/, 'ed')} ${m[4]}.`, fix: m => `${m[1]} ${m[2] || ''}${m[3].replace(/ing$/i, 'ed')} ${m[4]}`}
];

// ---------- Style suggestions ----------
const STRONG = {good: 'excellent', bad: 'terrible', big: 'huge', small: 'tiny', tired: 'exhausted', happy: 'delighted', hungry: 'starving', cold: 'freezing', hot: 'boiling', beautiful: 'gorgeous', scared: 'terrified', angry: 'furious', important: 'essential', busy: 'swamped', funny: 'hilarious', clean: 'spotless', dirty: 'filthy', interesting: 'fascinating', surprised: 'astonished', smart: 'brilliant', sure: 'certain', quiet: 'silent'};
const INFORMAL = {gonna: 'going to', wanna: 'want to', gotta: 'have to', kinda: 'kind of', sorta: 'sort of', yeah: 'yes', ok: 'okay', cuz: 'because', 'cause': 'because', u: 'you', ur: 'your', thx: 'thanks', pls: 'please'};
const OVERUSED = {good: 'great, wonderful, helpful, pleasant', nice: 'kind, lovely, friendly, pleasant', thing: 'a more exact noun (idea, tool, problem…)', things: 'a more exact noun (ideas, tools, problems…)', stuff: 'a more exact noun', get: 'receive, become, buy, arrive', got: 'received, became, bought, arrived', 'a lot': 'many, much, plenty of', really: 'leave it out, or use a stronger word', very: 'leave it out, or use a stronger word', so: 'very, therefore, as a result'};
const STOP = new Set('the a an and or but so to of in on at for with from by is am are was were be been it its it\'s this that these those i me my we our you your he him his she her they them their there here not no yes do does did have has had will would can could should as if then than when what who which how why all some any very just also more most much many one two'.split(' '));
GC.style = function (text, lv) {
  const out = [], lower = text.toLowerCase(), sents = splitSentences(text), words = (text.match(/[A-Za-z’']+/g) || []).map(w => w.toLowerCase());
  for (const m of text.matchAll(new RegExp(`\\bvery\\s+(${Object.keys(STRONG).join('|')})\\b`, 'gi')))
    out.push({k: 'style', start: m.index, end: m.index + m[0].length, orig: m[0], repl: matchCase(m[0], STRONG[m[1].toLowerCase()]), msg: `Try one stronger word instead of "very ${m[1].toLowerCase()}".`});
  for (const m of text.matchAll(new RegExp(`\\b(${Object.keys(INFORMAL).join('|')})\\b`, 'gi')))
    if (!(m[1] === 'u' && /[A-Z]/.test(m[0]))) out.push({k: 'style', start: m.index, end: m.index + m[0].length, orig: m[0], repl: matchCase(m[0], INFORMAL[m[1].toLowerCase()]), msg: `"${m[1]}" is very informal. In writing, use "${INFORMAL[m[1].toLowerCase()]}".`});
  for (const m of text.matchAll(/([!?]){2,}/g)) out.push({k: 'style', start: m.index, end: m.index + m[0].length, orig: m[0], repl: m[1], msg: 'One punctuation mark is enough.'});
  const tips = [];
  for (const [w, alt] of Object.entries(OVERUSED)) {
    const n = (lower.match(new RegExp(`\\b${w}\\b`, 'g')) || []).length;
    if (n >= (w === 'so' || w === 'really' || w === 'very' ? 4 : 3)) tips.push(`You used "${w}" ${n} times. Try: ${alt}.`);
  }
  const counts = {}; for (const w of words) if (w.length >= 4 && !STOP.has(w) && !OVERUSED[w]) counts[w] = (counts[w] || 0) + 1;
  const rep = Object.entries(counts).filter(([, n]) => n >= (words.length > 120 ? 4 : 3)).sort((a, b) => b[1] - a[1]).slice(0, 2);
  for (const [w, n] of rep) tips.push(`"${w}" appears ${n} times. Try "it", "they", or a different word for some of them.`);
  if (sents.length >= 4) {
    const firsts = sents.map(s => ((s.match(/[A-Za-z’']+/) || [''])[0]).toLowerCase()), top = firsts.slice().sort((a, b) => firsts.filter(x => x === b).length - firsts.filter(x => x === a).length)[0], k = firsts.filter(x => x === top).length;
    if (top && k / sents.length > 0.5) tips.push(`${k} of ${sents.length} sentences start with "${top}". Start some sentences differently, e.g. with a time (Yesterday, …) or a linking word (However, …).`);
  }
  const avg = words.length / Math.max(1, sents.length);
  if (lv !== 'B' && sents.length >= 4 && avg < 6.5) tips.push('Many sentences are very short. Join some with "and", "but", "because", "so" or "when".');
  const maxLen = lv === 'B' ? 18 : lv === 'I' ? 28 : 40, long = sents.find(s => (s.match(/[A-Za-z’']+/g) || []).length > maxLen);
  if (long) tips.push(`One sentence has ${(long.match(/[A-Za-z’']+/g) || []).length} words: "${long.slice(0, 40)}…". Try splitting it into two.`);
  const andChain = sents.find(s => (s.match(/\band\b/gi) || []).length >= 3); if (andChain) tips.push('One sentence uses "and" three or more times. Split it, or use "then", "also" or a comma list.');
  if (lv === 'F' && sents.length >= 3 && !/\b(however|therefore|although|furthermore|moreover|for example|in addition|on the other hand|finally|first|because|despite|as a result|overall|in my opinion)\b/i.test(text)) tips.push('Add linking words to connect your ideas: however, therefore, for example, as a result.');
  if (lv === 'I' && sents.length >= 4 && !/\b(because|so|but|then|also|when|after|before|however|first|finally)\b/i.test(text)) tips.push('Connect your ideas with words like because, so, but, then or also.');
  return {fixes: out, tips};
};

// ---------- Run all grammar rules ----------
GC.check = function (text) {
  const found = [];
  GC.rules.forEach((r, ri) => {
    for (const m of text.matchAll(r.re)) {
      if (m[0] === '' ) continue;
      const before = text.slice(Math.max(0, m.index - 30), m.index);
      if (r.skip && r.skip(before, m)) continue;
      const repl = r.fix ? r.fix(m) : null;
      let start = m.index, orig = m[0];
      if (r.pre) { const skipLen = m.slice(1, r.pre + 1).join('').length; start += skipLen; orig = m[0].slice(skipLen); }
      if (repl != null && repl === orig) continue;
      found.push({k: r.k, ri, start, end: start + orig.length, orig, repl, msg: r.msg(m)});
    }
  });
  found.sort((a, b) => a.start - b.start || a.ri - b.ri);
  // Overlapping problems are all shown; only exact duplicates are removed.
  const uniq = found.filter((f, i) => !found.slice(0, i).some(g => g.start === f.start && g.end === f.end));
  // Hide a small fix that a bigger fix already includes (e.g. "monday" inside "in monday" → "on Monday").
  return uniq.filter(f => !uniq.some(g => g !== f && g.start <= f.start && g.end >= f.end && (g.end - g.start) > (f.end - f.start) && g.repl != null && f.repl != null && g.repl.includes(f.repl.trim())));
};
// Applies non-overlapping fixes from the end (so positions stay correct), then checks again
// for fixes that overlapped. Repeats a few times.
GC.applyOnce = function (text, list) {
  const fx = list.filter(x => x.repl != null).sort((a, b) => b.start - a.start || a.end - b.end); let end = Infinity;
  for (const f of fx) if (f.end <= end && text.slice(f.start, f.end) === f.orig) { text = text.slice(0, f.start) + f.repl + text.slice(f.end); end = f.start; }
  return text;
};
GC.applyAll = function (text, list, styleFixes) {
  for (let i = 0; i < 5; i++) {
    const next = GC.applyOnce(text, list.concat(styleFixes || []));
    if (next === text) break;
    text = next; list = GC.check(text); styleFixes = [];
  }
  return text;
};

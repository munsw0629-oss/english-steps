DAD ENGLISH 1.6.3 — free English study app (GitHub Pages, works offline)

NEW IN 1.26.0
- 30 new texts in Reading (content/reading-more.js): 10 each for Beginner, Intermediate and Fluent,
  written for this app, with 4 questions and helpful words each, plus Spanish and Korean titles and word
  help (CONTENT.es/ko.readGloss). Reading now has 19 texts per level. They are also used in the
  reading quiz and in exams, so the reading range of Exams 1-5 is wider.
- Studying something again counts toward the day, completed items too, once per item per day:
  answering a reading or conversation again, a grammar lesson part, a daily reading, or marking a word
  or root from the list. Item pages also have a "I studied this again today" button.
  Speaking still counts only when the phrase is passed.

NEW IN 1.25.0
- 📰 Daily reading (daily.js, #/m/daily): a new short reading every day at each level, with read aloud,
  tap a word, words to look up and missing-word questions. The last 14 days stay open. It has its own
  tile, a card on Today, and can be added to My plan; each reading counts once. Never used in exams,
  quizzes or Progress › parts. 3 new medals (7, 30, 100 readings).
  Texts: content/daily/B.json (327), I.json (262), F.json (185), all inside the app, so it works offline.
  The date picks the text; when a list ends it starts again. To add more, append items to the files
  (adding items changes which text each date shows).
  Source: Wikipedia and Simple English Wikipedia (Nov 2023), shortened, CC BY-SA 4.0, linked on each page.
- Word translations: phones that had saved the old ones now get the better-ranked ones from 1.23.0.

NEW IN 1.24.1
- Choose voices: 👨 Man / 👩 Woman labels and an All / Men / Women filter. Browsers don't report this,
  so it goes by known voice names; voices with an unknown name have no label and are under All.
- "Deeper voice" switch for each speaker (settings.deepL, deepB): lowers the pitch of any voice, for
  devices that have no man's voice.

NEW IN 1.24.0
- 🎙️ Choose voices for listening (voices.js, #/m/listening/voices): one voice for Speaker 1 (also
  dictation) and one for Speaker 2 (also the Small talk partner). Tap a voice to hear and use it.
  Open it from Dictation, Talks, a conversation, the listening quiz, or Settings › Voice.
  Used in listening practice, the listening quiz, listening questions in exams and the level check.
  The list comes from the device; if a chosen voice is missing, the app picks one automatically.
- Novelty voices (iPhone / Mac) are never picked automatically any more; they are under "Fun voices".

NEW IN 1.23.0
- 🏅 Medals (medals.js): 48 medals for streaks (3 → 365 days), complete days, total time, words,
  phrasal verbs, word parts, grammar, reading, speaking, listening, small talk, journal, My words,
  exams (first exam, pass, perfect score, big jump, Five for Five, level champions) and fun ones
  (Early Bird, Night Owl, Weekend Warrior, Welcome Back, Explorer, All-Rounder, Know Yourself).
  Each medal is earned once (state.medals = {id: date}); a new one pops up with a celebration.
  All medals are in Progress › Medals, with locked ones showing how to earn them.
- Complete days stay complete: the day's plan is saved in the day's log (pl, st) and a finished day is
  marked (pd). Raising or lowering goals later no longer changes past days, the calendar or streak
  medals. Days that were already complete were kept when updating.
- Help languages: switching Help language also switches word meanings (unless My language was picked
  by hand), so no Korean shows in Spanish mode. In help mode, cards and the dictionary always show the
  meaning in the help language, plus My language if it is different.
- Word translations (Spanish and 16 other languages) re-ranked: common words first (wordfreq
  frequencies, CC BY-SA 4.0), main meaning first, rare/slang/regional words dropped.
  e.g. eat → comer (not morfar), top → tapa, water → agua.
- Vocabulary decks show what they are (False friends: "English words that look like Spanish words but
  mean something different…"; Konglish; Business; Church).
- Word Library swipe labels shortened in Spanish.

NEW IN 1.22.1
- 🧗 Phrasal verbs are a separate study: Practice › Phrasal verbs (#/m/phrasal). It has its own level
  tabs, flashcards, 🏁 quiz, 📋 Verb list and 📝 My phrasal verbs, and its own daily goal (add
  "Phrasal verbs" in My plan; it shows on Today's path and in Progress › By area).
- Vocabulary no longer shows or counts phrasal verbs: no Phrasal verbs chip, and its counts, quiz, word
  list, My words and Exams use only the vocabulary decks. The 📚 Word Library is only on Vocabulary.
- Marks you already made on phrasal verbs are kept (they are still saved under the same word ids).

NEW IN 1.22.0
- 🇰🇷 Korean help mode (Settings › Help language › 한국어, also on the welcome screen). Menus, buttons,
  messages, tips and quiz instructions appear in Korean; the English you practice stays in English.
  Turning it on also shows word meanings in Korean (My language) unless another language was chosen.
  Files: ko-ui.js (interface text, KO_TIPS), content/ko-grammar.js (a Korean explanation and a tip for
  Korean speakers in every grammar lesson), content/ko-more.js (root meanings, titles, writing
  prompts, phrases, small talk, reading glossary, basic words) and content/ko-konglish.js.
- 🇰🇷 Konglish deck (Korean help only): 30 words Korean speakers often say differently
  (핸드폰 → cell phone, 노트북 → laptop, 파이팅 → You can do it!, 원피스 → dress…).
- Grammar terms follow 국립국어원 / school-grammar usage (명사, 동사, 현재완료, 수동태, 관계대명사…).
- Spanish: every screen added since 1.6 is now translated (My language, quiz picker, exams, Word Library,
  level check, phrasal verbs, reminders, install, today's path banners, lesson parts…), about 290 new
  texts and 60 new patterns. Fixes: "Listening" is "Escuchar" everywhere; generic patterns no longer
  win over exact ones ("Remove download…"); titles of the public-domain readings; tips for Grammar
  and Speaking updated to how they work now.
- Quiz questions show a translated instruction line under the question in help mode.
- es-mode.js now handles both help languages (HL(), KO(), HELP()); T() also translates text made of
  several known sentences.

NEW IN 1.21.1
- My words are kept separately for each study (deck): Everyday, Business, Church, Phrasal verbs.
  A word belongs to the deck it was added from (＋ My words on a card, or the Add form in that deck).
  Older words: phrasal verbs go to Phrasal verbs; the rest to Everyday. "Learn my own…", "Review words
  that are due", the My words tab, the Word list and the quiz picker show only the current deck.
  (Exams still use all of them in their part.)

NEW IN 1.21.0
- 🧗 Phrasal verbs: a new word deck (Vocabulary › Phrasal verbs, and a tile on the Practice page) with
  1,080 phrasal verbs: Beginner 180 (the most common, e.g. find out, give up), Intermediate 400,
  Fluent 500. Flashcards, the quiz picker (only phrasal verbs when this deck is chosen), word list,
  ＋ My words, exams and translations in your language all work with it.
- Which verbs and how common: the lists of WithEnglishWeCan/generated-english-phrasal-verbs (MIT) and
  danilobatistaqueiroz/common-english-phrasal-verbs (no license, so only its list of verbs was used to
  choose and rank). Meanings, examples and most translations: English Wiktionary (CC BY-SA 4.0);
  Korean also from 한국어기초사전 (NIKL, CC BY-SA 2.0 KR) where its main English meaning is the verb.
  Data file: content/phrasal.js.

NEW IN 1.20.0
- Root words and Vocabulary quizzes: choose what to quiz. Pick a range (Part 1–5 = the same ranges
  as Exam 1–5, the whole level, or My words), then tick words, ☑ Select all, or 🎲 Random with your
  own number. Up to 50 questions per quiz. "Choose a new quiz" returns to the picker.
- "＋ My words" under every example word in Root words and on the back of every vocabulary card.
- My words remember where they came from (section, level and part). The question bank for an exam
  part is that part's material plus the My words placed in it, so exams can ask about them.
  Words added from the dictionary or the Word Library go into the part you are studying now (the
  first exam at your level not passed yet).
- My words show in the Word list at any level, and in the quiz picker under "My words".

NEW IN 1.19.6
- Updates arrive sooner: the app checks for a new version whenever it comes back to the screen (and
  every 30 minutes), not only after a full restart. On the Today page it reloads by itself; on other
  pages the "new version" bar appears so nothing in progress is lost.

NEW IN 1.19.5
- Flashcards and Word Library cards: a long word (like "aforementioned") now shrinks to fit the
  card instead of being split in the middle, at any text size. Phrases still wrap between words.

NEW IN 1.19.4
- Today's path: the bubble over the next activity now cheers you on by how much of today's path is
  done, in any order: START → Good work! / Nice start! / Well done! → Keep it going! / Halfway
  there! / You're doing great! → Almost there! / Just a little more! / Finish strong!
  When everything is done, the trophy shows "You did it! 🎉".

NEW IN 1.19.3
- Flashcards and Word Library cards: a long press (about half a second) now selects the word or
  the meaning instead of flipping the card, so the 📖 Look up / 🔊 Listen bar appears. A short tap
  still flips; swiping still answers.

NEW IN 1.19.2
- Focus mode: while a session is running (Word Library cards and level test, Flashcards, any quiz,
  the level check), the section tabs, level/deck chips and the info line are hidden, so the card
  and its swipe/answer buttons fit on the screen. ‹ Back stays at the top; tabs return when the
  session ends.

NEW IN 1.19.1
- Korean translations: added the Korean-English Learners' Dictionary (한국어기초사전) of the National
  Institute of Korean Language (CC BY-SA 2.0 KR) to fill words Wiktionary doesn't translate.
  Korean now covers 17,030 words (was 10,812): Level 1 93%, Level 4 79%, Level 10 34%.

NEW IN 1.19.0
- Word meanings in your own language. The app reads the phone's language on first start and shows
  translations in the dictionary pop-up (📖 Look up) and on the back of word cards (Flashcards and
  Word Library). Change it in Settings › My language; "English only" turns it off.
- 23 languages: Korean, Spanish, Chinese (simplified), Japanese, Vietnamese, Tagalog/Filipino,
  Portuguese, French, German, Italian, Russian, Ukrainian, Arabic, Persian, Hindi, Bengali, Urdu,
  Thai, Indonesian, Turkish, Polish, Swahili, Burmese.
- Data: English Wiktionary translations (CC BY-SA 4.0) via Wiktextract (kaikki.org), for the
  ~33,000 dictionary words, in tr/<language>/<letter>.json. Only the chosen language is downloaded,
  and Settings › Dictionary › Save for offline also saves it. Common words are covered best
  (for Korean about 85% of Level 1 words, fewer for rare words); credits are in the privacy page.

NEW IN 1.18.1
- Speaking: a phrase counts toward today's plan only when you pass it: 85% or more on the speech
  check ("Excellent"). Tries that don't pass, recordings, and Again / Need more practice marks no
  longer count. Each phrase counts once a day. The result box says "Passed" or how to pass.
  (On a device with no speech checker, marking a phrase Confident or Completed counts.)

NEW IN 1.18.0
- Marking an item now counts toward today's plan, whatever the mark: Again, Need more practice,
  Confident or Completed. Each item counts once a day, and items already counted by doing the
  activity (recording, typing, answering) are not counted twice.
- Grammar: lessons now suggest taking the Quiz to mark the lesson Completed (8 questions, 70% to
  pass). The suggestion shows on the lesson page and at the end of each part, until it is Completed.

NEW IN 1.17.2
- Grammar "Common mistakes": the wrong sentence is no longer crossed out, so it is easy to read.
  It keeps its red color and the ✗ mark.

NEW IN 1.17.1
- The whole grammar Learn page counts as 1 part (tap Done at the bottom). The per-section "Got it"
  buttons from 1.17.0 were removed. The daily grammar goal is 2 parts again; plans raised to 4 by
  1.17.0 were set back to 2.

NEW IN 1.16.2
- Grammar Learn pages no longer start with a big table. Each section (one type/rule) now has its own
  "Form" box with just the forms for that rule, right above its examples. Easier to read on phones.

NEW IN 1.16.1
- Grammar tables with 3 or more columns now show as stacked cards (one card per row, each line labeled),
  so words no longer get cut in the middle on phones or with large text.

NEW IN 1.16.0
- Grammar lessons are now much longer and split into 5 short parts, so you can do one part a day:
  1. Learn - why it matters, a table, step-by-step explanations with examples
  2. Tips - a short dialog you can listen to, more examples, common mistakes, tips
  3. Practice - about 12 questions (choose, fill in, build the sentence)
  4. Use it - real-life situations and a short writing task with sample answers
  5. Quiz - 8 questions; 70% or more finishes the lesson
- All 24 lessons (Beginner, Intermediate, Fluent) follow VOA Learning English "Everyday Grammar"
  (public domain, U.S. government). Each lesson links to the original VOA article.
- Daily plans now count grammar in lesson parts (2 parts a day on Balanced/Full plans).

NEW IN 1.15.1
- Tips now open at the top (they used to open scrolled down to the "Got it" button).

NEW IN 1.15.0
- New icon and character made from SW's own drawing (coloured in): Dad looking up, with glasses and a
  mustache. icon-*.png, apple-touch-icon.png and favicon.png are the drawing in its circle; dad.png is
  Dad on his own (see-through background). He appears on Today, the level check, and the "done" and
  result screens (with a small speech bubble).

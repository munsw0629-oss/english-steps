DAD ENGLISH 1.6.3 — free English study app (GitHub Pages, works offline)

PRIVACY POLICY: privacy.html (needed for Google Play). Live at
  https://munsw0629-oss.github.io/english-steps/privacy.html

NEW IN 1.12.0: INSTALL APP BUTTON — install.js
- Today shows an "Install Dad English" card (with "Not now"); Settings always has "Install the app"
  until it is installed. Android / Chrome / Edge: one tap opens the browser's install window.
  iPhone / iPad: shows the Safari steps (Share › Add to Home Screen). Hidden once installed.
- manifest.webmanifest now has app screenshots (screenshots/) and categories, so Chrome and Edge
  show a richer, app-store-style install window.
- Link previews: Facebook and other sites now show the app title, description and icon.

NEW IN 1.11.0: A LONGER, MORE ACCURATE LEVEL CHECK — placement.js
- 30 questions (was 12): 10 per level, each with 3 grammar, 3 vocabulary, 2 reading (passage shown)
  and 2 listening (choose the sentence you heard), from easy to hard. About 12–15 minutes.
- "I don't know" button so guesses don't inflate the score. Previous / Next to change answers.
- New placement rule (highest level clearly passed): Fluent if Fluent ≥ 70% and Intermediate ≥ 60%;
  Intermediate if Intermediate ≥ 70%; otherwise Beginner. Misses on easier questions no longer lock
  someone at Beginner (the old rule needed 3/4 Beginner answers before looking at higher levels).
- Result page explains why, notes when you are close to the next level, and shows scores by level
  and by skill. You can still choose a different level.

NEW IN 1.10.0: 15 MORE READINGS (5 PER LEVEL) FROM FREE-TO-USE SOURCES — content/reading-pd.js
All public domain; the source is shown under each passage (and in quiz/exam questions).
- Beginner: The Little Red Hen (Sara Cone Bryant, 1907, exact text) and four Aesop fables retold
  in simple English (Lion and Mouse, Tortoise and Hare, Ant and Grasshopper, Boy Who Cried Wolf).
- Intermediate (exact texts): The Sun and the Wind, The Frog King, The Talkative Tortoise, The Gold
  in the Orchard (Bryant, 1907); Buster Bear Wakes Up (Thornton W. Burgess, 1920).
- Fluent (exact excerpts): Kennedy inaugural (1961) and George H. W. Bush inaugural (1989), U.S.
  government works; Emma (Jane Austen, 1815); The Orphans and Lazy Lawrence (Maria Edgeworth, 1796).
- Each has a "Helpful words" list and 4 questions with tricky wrong answers. They are part of the
  reading quiz and the exams automatically (each level now has 9 passages split across the 5 parts).
- Texts came from Project Gutenberg books and the U.S. inaugural addresses as packaged in the NLTK
  corpora (github.com/nltk/nltk_data). Levels were checked with Flesch-Kincaid grade, sentence length
  and share of 3+ syllable words against the app's existing passages.

NEW IN 1.9.2: ACTIVITY-ONLY MINUTES, EXAM HISTORY
- Study minutes now count only while doing activities: practice screens (flashcard sessions, root
  words, grammar lessons, reading passages, writing, speaking, small talk, listening), section
  quizzes, exams and the level check. Menus, lists, Today, Progress, My plan and Settings don't count.
  As before, a screen left untouched for 2 minutes stops counting (unless the app is reading aloud).
- Each exam that has been taken shows a History button: best / average / latest score, a chart of
  every try, each area's score on the first try vs the latest, and every try (tap to open it).

NEW IN 1.9.1: DAY COMPLETION, AVERAGE MINUTES, CALENDAR
- A day is complete when you take an exam OR finish the day's plan (or both). The plan now always
  shows what you really did; an exam no longer fills in the plan items.
- Progress: new "average minutes per day practiced" (total minutes ÷ days practiced).
- Progress: the 5-week squares are replaced by a month calendar (‹ › to change month). Darker days =
  more practice, ✅ = plan finished, 🎓 = exam taken. Tap a day for its summary: minutes, plan
  activities done, exams with scores (tap to open the result), and what was practiced in each area.

NEW IN 1.9.0: PROGRESS BY PART
- Each exam card shows how much of its part is done (✅ completed, 📌 studied) with a bar.
- "See all ›" opens the part: every item in it, grouped by area, with its status (not started items
  first). Tap any item to practice it. The Final exam's page covers the whole level.
- Progress tab: a new "Progress by part" panel (choose the level) with the same bars and links.

NEW IN 1.8.2: AN EXAM COMPLETES THE DAY
- Finishing an exam (any exam, any level) marks the whole day as complete: every activity in
  today's plan shows ✅, the ring is full ("exam day"), and the day counts for the streak and the
  5-week calendar. Extra practice still adds to the day as usual.

NEW IN 1.8.0: HARDER, FAIRER QUESTIONS + FULL EXAM REVIEW
(applies to the section quizzes and the exams)
- Reading: the passage is shown with every question (scroll box). Weak wrong answers were rewritten.
- Small talk: each line has two hand-written wrong replies that sound polite and are about as long
  as the right one, but don't fit what was said (content/smalltalk-tricky.js).
- Writing: the blank is a linking word (however, because, although…). Wrong choices fit the grammar
  but not the meaning, and all choices use the same capitalization.
- Listening (dictation): the wrong sentences are the same sentence with one or two words changed
  (was/is, fifteen/fifty, Friday/Saturday, the/a, singular/plural…).
- Vocabulary: wrong choices are the same part of speech and similar length; new "complete the
  sentence" questions. Root words: wrong words share the same root. Speaking: same kind of word.
- Most questions now have 4 choices.
- Exams: "Review all questions" after an exam shows every question with your answer and the correct
  one (filter All / Wrong / Right). Kept for the 10 most recent exams; scores are kept forever.
- Files: quizgen.js and content/smalltalk-tricky.js (new), modules.js, exams.js, content/reading.js,
  core.js, index.html, sw.js, README.txt.

NEW IN 1.7.0: EXAMS
- Practice › Exams: each level (Beginner, Intermediate, Fluent) has Exam 1–5 and a Final exam.
  Exam 1 covers the first fifth of that level's material (in course order), Exam 2 the next fifth,
  and so on; small parts borrow review material from earlier parts. The Final covers the whole level.
- Every exam mixes all eight areas (vocabulary, root words, grammar, reading, small talk, speaking,
  listening, writing): 40 questions (Final: 50) with a 30-minute timer. 70% is a pass.
- Answers can be changed until you finish; "All questions" shows which are answered. The timer only
  runs while the exam is on screen, and a paused exam can be resumed later (even after closing the app).
  When time runs out the exam is submitted automatically.
- Results: score, time, score by area with "Practice next" links, comparison with your last try, and a
  review of your mistakes. Score history (list + chart) is on the Exams page and in Progress.
- Exams only measure: they don't change your practice marks. Scores are included in backups.
- Update: upload exams.js (new), core.js, index.html, sw.js and README.txt.

NEW IN 1.6.5: the black "Saved" pop-up after marking is gone (the "✓ Saved" line under the
  marks still shows it). Update: upload core.js, marks.js and sw.js.

NEW IN 1.6.4: ‹ PREVIOUS / NEXT › AFTER MARKING
- Marking no longer jumps away by itself. After you tap a mark, it stays on screen with
  "✓ Saved", and ‹ Previous / Next › buttons appear under the marks.
- In practice (Root words, Vocabulary flashcards, Speaking › Repeat, Listening › Dictation):
  Next goes to the next item in line, Previous goes back through what you saw this session,
  and Skip moves on without marking.
- On anything opened from a list (and grammar lessons, reading passages, writing prompts,
  conversations): Previous / Next go through that level's list in order ("3 of 34").
- Marks are saved the moment you tap them, so Next, Previous, Back or closing the app all keep them.
- Update: upload core.js, marks.js, modules.js, index.html, sw.js and README.txt.

WHAT IT IS
A mobile web app (PWA) for daily English practice. No accounts, no server,
no ads, no paid services. Progress is saved in the phone's browser storage.
It is an OFFLINE app: the first time it opens (online), it saves all of its
files on the phone. From then on it opens and runs from the phone with no
internet, even in airplane mode. Settings > Offline use shows
"Ready to use offline" when everything is saved.

WORKS OFFLINE: all lessons, flashcards, quizzes, grammar, reading, writing
and writing checks, dictation and conversations, reading aloud with the
phone's voice, recording yourself, plan, progress, themes, backup.
NEEDS INTERNET: 🎤 speech checking (the browser's speech service) and the
VOA Learning English link. Offline, the app shows a banner and suggests
"Record myself" instead.

FEATURES
- Levels: Beginner / Intermediate / Fluent, chosen by the learner (or suggested
  by a 12-question level check). Every practice area also has level tabs.
- Marks (new in 1.6.0): after practicing anything (a word, word part,
  lesson, passage, prompt, phrase, sentence or conversation) the learner
  marks it:
    🔁 Again                → comes back tomorrow
    📌 Need more practice   → comes back in 2 days
    💪 Confident            → goes into that area's quiz
    ✅ Completed            → not shown in practice again
  Practice always shows what is due again first, then new material, so the
  same items don't repeat day after day. "Skip ›" moves on without marking.
- Quiz (new in 1.6.0): every area has a 🏁 Quiz made only from material the
  learner has reviewed (Confident first, then Again / Need more practice),
  up to 10 questions. A correct answer marks the item ✅ Completed; a wrong
  one marks it 🔁 Again.
- Full list (new in 1.6.0): every area has a list of all its material,
  grouped by mark (Ready again · New · Coming back later · Confident ·
  Completed) and then by level, for the current level or all levels. Tap a
  count at the top (✨ New, 🔁 Ready, ⏳ Later, 💪 Confident, ✅ Completed) to
  see just that group; tap it again or "All" to see everything. Tap an
  item to open it and change or clear its mark.
- Root words: 176 prefixes, roots and suffixes with examples.
- Vocabulary: 898 everyday words (320 Beginner, 314 Intermediate, 264
  Fluent; new words chosen with the help of common-word frequency lists)
  plus Business (55) and Church (56) word decks, all with simple
  definitions, examples and Spanish help; flashcards, a searchable list,
  and "My words" for the learner's own words.
- Grammar: 24 lessons with key points, spoken examples and checked exercises.
- Reading: 12 original passages with read-aloud word highlighting,
  tap-a-word audio, a short glossary and comprehension questions.
- Writing: 32 prompts (Fluent includes SAT-style essays) that grow from one sentence (Beginner) to full
  paragraphs (Fluent), target words, sample answers, free writing and a
  saved journal. "Check grammar" finds common learner mistakes (verb forms,
  he/she -s, a/an, prepositions, capitals, spelling and more) with one-tap
  "Change to…" and "Fix all" buttons, plus suggestions to improve style
  (stronger words, overused words, linking words, sentence variety).
  With internet, "Check grammar" also asks LanguageTool (languagetool.org),
  a free open-source grammar checker, and adds what it finds. This can be
  turned off in Settings > Writing checker. The writing quiz uses the
  corrections the learner accepted.
- Speaking: 34 listen-and-repeat phrases per level with speech checking
  (word-by-word feedback) and self-recording, and 28 timed free-talk topics
  (topics not yet tried come first).
- Speech checker choice (Settings > Speech checker):
  * Built-in: the phone's speech service. Fast, needs internet; on iPhone
    it sometimes misses a try.
  * On-phone: Whisper tiny (English) running inside the app with
    Transformers.js. Private (audio never leaves the phone), works offline,
    and doesn't depend on iPhone's speech service. One-time download of
    about 55 MB (41 MB model from huggingface.co + 14 MB engine from this
    site), then about 2 seconds of checking after each answer.
- Small talk: 12 everyday conversations (neighbors, weather, church,
  coffee break, family, networking…) with useful phrases, "choose the best
  reply" with explanations, and spoken role-play.
- Listening: 32 dictation sentences per level, 18 conversations and
  announcements (6 per level) with questions and
  transcripts, and a link to VOA Learning English (free audio for learners).
- Dictionary: highlight a word (or up to 3 words) and tap "📖 Look up", or
  tap any word in Reading when "Tap a word" is on, or use Practice >
  Dictionary. Shows the app's simple meaning first (lesson words, reading
  glossaries, about 100 everyday words like "the", "because", "can"), then
  WordNet meanings with examples, similar words and 🔊. Understands word
  forms (went > go, studies > study, looked up > look up), suggests
  spellings, and "Add to My words" puts the word into the flashcards.
  About 33,000 words; works offline (Settings > Dictionary > Save for
  offline, 2.2 MB; letters you look up are also saved automatically).
- Highlight any text and tap "🔊 Listen" to hear it read aloud.
- My plan: study days, daily time goal, activities with amounts and order,
  ready-made plans (15/30/45 min), and different lists for specific days.
- Appearance: 8 color themes, any custom color, light/dark/automatic,
  6 backgrounds including the learner's own photo, text size 90–160%,
  3 fonts, voice/accent/speed choice.
- Progress: streak, minutes, 7-day chart, 5-week calendar, totals, and
  backup/restore to a file.
- Help & tutorials (new in 1.5.0): a short guide pops up the first time
  each screen or practice area is opened, with a "Don't show again" box
  and a "Turn off all tips" link. Tap ? at the top of any screen to reopen
  its guide. Settings > Help & tutorials lists every guide (with Previous /
  Next), turns pop-ups on or off, and can show all tips again. Guides are
  in English, or Spanish in Spanish help mode. Edit them in tips.js.
- Spanish help mode (new in 1.4.0) for Spanish speakers: Settings > Help
  language > Español, or the English/Español switch on the first welcome
  screen. Menus, buttons, instructions, feedback and checker messages
  appear in Spanish; the English being practiced stays in English, with
  Spanish help beside it: word and phrase translations on flashcards,
  quizzes, roots, reading glossaries, writing prompts, speaking phrases and
  small talk, a "🇪🇸 En español" explanation in every grammar lesson with
  a "Consejo para hispanohablantes", a False friends deck (actual, assist,
  embarrassed, library...) shown only in Spanish mode, Spanish in the
  dictionary popup, and extra checker rules for typical Spanish-speaker
  mistakes ("I have 62 years" -> "I am 62 years old", "have hunger",
  "depend of", "arrive to", "more big than", "Is important"...).
  Switch back any time; progress is shared between both modes.

DEPLOY ON GITHUB PAGES (free)
1. On github.com select + > New repository. Name it, for example,
   dad-english. Make it Public (free GitHub Pages needs a public repo on
   the free plan). Create it.
2. Select "uploading an existing file". Drag in ALL of these, keeping the
   content folder as a folder:
     index.html  es-ui.js  es-mode.js  core.js  tips.js  marks.js  dictionary.js  speech-device.js  asr-worker.js  grammar-check.js
     modules.js  sw.js  manifest.webmanifest
     icon-192.png  icon-512.png  README.txt (optional)
     content/  (roots.js, vocab.js, topics.js, grammar.js, reading.js,
                writing.js, speaking.js, smalltalk.js, listening.js,
                es-vocab.js, es-grammar.js, es-more.js, es-falsefriends.js)
     dict/     (a.json ... z.json, LICENSE-WordNet.txt, README.txt)
     vendor/   (transformers.min.js, ort-wasm-simd-threaded.mjs,
                ort-wasm-simd-threaded.wasm (14 MB), licenses, README.txt)
   Tip: drag the whole extracted folder's contents at once; GitHub keeps
   sub-folders. Check that the repo shows a "content" folder (13 files),
   a "dict" folder (28 files) and a "vendor" folder (5 files). The largest file is 14 MB, under GitHub's
   25 MB limit for uploads in the browser.
3. Commit changes to main.
4. Settings > Pages > Build and deployment > Source: "Deploy from a branch",
   Branch: main, folder: / (root). Save. After a minute or two the site is at
   https://<your-username>.github.io/dad-english/

INSTALL ON THE PHONE
- Android (Chrome): open the site > menu (⋮) > "Add to Home screen" or
  "Install app".
- iPhone (Safari): open the site > Share > "Add to Home Screen".
Open it once while online and wait a few seconds so it saves itself.
Then check Settings > Offline use for "Ready to use offline". After that it
works with no internet.

UPDATING LATER (users do NOT reinstall)
Progress is saved in the phone's browser storage for the site address,
separately from the app files. An update replaces only the app files, so
progress, words, journal, plan and settings stay.
1. In the same repo, Add file > Upload files, drag in ALL files and the
   content folder again (same names replace the old ones), and commit.
   The sw.js in this package already has the new version number.
2. Wait 1-3 minutes for GitHub Pages to publish.
3. On the phone, open the app while online. It downloads the update in
   the background. From 1.1.0 on, a bar says "A new version is ready" with
   an "Update now" button. (Phones on 1.0.x show "close and reopen" instead.)
   Close and reopen once if needed.
For future edits you make yourself: also raise the version on the first
line of sw.js (e.g. english-steps-v1.1.1); without it, phones keep the old
files.
Keep the same address: don't rename the repo or delete the repo/Pages
site, because a new address starts with empty progress.
iPhone: don't delete the home-screen icon; that deletes its progress.
Saving a backup file (Progress > Save backup file) before big changes is
a good habit; Restore from file brings everything back on any device.

ADDING YOUR OWN LESSONS (developers)
Everything the learner sees comes from the files in content/. New word
decks (for example "health") can be added in content/topics.js. Grammar
checker rules are in grammar-check.js. Each file
starts with a comment explaining its format; copy an existing line and edit
it. Spanish help text is in content/es-*.js (lesson translations) and
es-ui.js (menus and messages: exact English text -> Spanish, plus patterns
for messages with numbers); anything missing simply shows in English.
Level codes: "B" Beginner, "I" Intermediate, "F" Fluent. Keep grammar,
reading and listening ids unique (scores are saved by id). Raise the sw.js
version after editing.

DEVICE NOTES AND LIMITATIONS
- Offline voices: reading aloud uses the phone's own voices. iPhone voices
  are on the device. On Android, open Settings > Text-to-speech (or the
  Speech Services by Google app) and download the English voice pack so it
  also works with no internet.
- Voices: the app uses the phone's built-in text-to-speech, which is free.
  Voice quality depends on the device. Android: install or update "Speech
  Services by Google". iPhone: Settings > Accessibility > Spoken Content >
  Voices to download better English voices. Some browsers don't report word
  positions, so read-aloud highlighting may not move on every phone.
- Speech checking uses the browser's speech recognition (Chrome on Android,
  Safari on iPhone). It is free for users but usually needs internet, and
  the browser maker's service processes the audio. Firefox does not support
  it; recording yourself still works there. Recognition is not perfect,
  especially with numbers and names.
- iPhone speech checking (fixed in 1.1.1 and 1.1.2; 1.1.2 fixes later tries
  not being heard: each try now uses a fresh recognizer, any playing sound
  is stopped first, and a watchdog restarts a stuck recognizer): Safari on iPhone often never
  marks recognized words as "final" and may keep the microphone open, so
  the app now keeps the latest words it heard and stops after a short
  pause. Requirements on iPhone: Dictation turned on (Settings > General >
  Keyboard > Enable Dictation), and Microphone + Speech Recognition allowed
  for Safari. Apple has long blocked speech recognition in web apps opened
  from the home-screen icon; if Settings > Speech check test fails there,
  open the same address in Safari for speech checking, or use "Record
  myself". On iPhone, Free talk either checks or records (the microphone
  can't do both at once).
- On-phone checker: needs a phone from roughly the last 6-7 years and
  enough free storage (about 55 MB). The first check after opening the app
  takes a few extra seconds while it loads. It stops listening by itself
  about 1.3 s after you finish speaking (or tap to stop). Settings > Speech
  checker > Remove download frees the space. Tested here with a computer
  browser, a simulated microphone and the multilingual Whisper tiny model
  (same format); it has not been run on a real iPhone yet.
- The microphone only works on https (GitHub Pages is https). The phone
  asks for permission the first time.
- Data stays in that browser on that phone. Clearing browser/site data
  erases progress, so use Progress > Save backup file now and then. The
  background photo is not included in backups.
- The built-in grammar checker works offline with hand-written rules for
  common learner mistakes. LanguageTool's free public service allows about
  20 checks per minute; if it is busy or offline, the built-in check is
  shown alone. Text is sent only when "Check grammar" is tapped. It does not catch every error and cannot judge meaning,
  so compare with the sample answer. Fixes should be read again afterward.

TESTED
1.6.0: every area opened in English and Spanish with no errors; marking
moves to the next item and schedules it (tomorrow / 2 days / quiz / done);
quizzes use only reviewed items and update marks; LanguageTool results
merged with the built-in checker (simulated replies, including "too many
requests"); update from 1.5.1 keeps all data and turns older flashcard and
lesson progress into marks.
1.1.0: grammar checker run on 14 error sentences (all corrected) and 353
correct sentences from the app (0 false alarms). Update test: 1.0.1 with
progress -> 1.1.0 at the same address kept name, level, theme, flashcards,
journal and history, and stayed offline-ready.
Mobile-size browser walkthrough of every screen (360 and 390 px wide) in
light, dark and high-contrast themes, with no script errors. Speech
1.4.0: Spanish mode walkthrough of all screens (950 interface lines; all
menus and messages in Spanish, lessons in English), Spanish-speaker checker
rules with no new false flags, English mode unchanged, and update from
1.3.0 keeps name, level, theme, flashcards, journal and log.
synthesis, speech recognition and the microphone were simulated in testing;
real voices and the microphone should be checked on the actual phone.

LICENSES
Lesson content and app code: original to this app. dict/ is made from
WordNet 3.1, Copyright 2006 by Princeton University (free license with this
notice; see dict/LICENSE-WordNet.txt). vendor/ holds
Transformers.js (Apache-2.0) and ONNX Runtime Web (MIT); the downloaded
Whisper model is MIT-licensed by OpenAI. See vendor/README.txt.

COST
Free to use and free to host: GitHub Pages, the device's own voices and
the browser's speech recognition have no charge. All lesson texts in
content/ are original to this app.

APP IDENTITY (1.6.3)
manifest.webmanifest has "id": "dad-english". Browsers read a relative id
against the website (munsw0629-oss.github.io), not the folder, so every app
on the same github.io site needs its own id. Before 1.6.3 this app used
"./", the same id as Scripture & Speech, and Chrome/Edge offered to turn
one app into the other ("Review logo and name updates"). Keep this id
unchanged from now on; changing it makes browsers treat the app as new.

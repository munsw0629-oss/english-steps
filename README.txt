ENGLISH STEPS 1.0.1 — free English study app (GitHub Pages, works offline)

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
- Root words: 77 prefixes, roots and suffixes with examples, plus a quiz.
- Vocabulary: 144 words with flashcards that come back on a spaced schedule,
  a quiz, a searchable list, and "My words" for the learner's own words.
- Grammar: 24 lessons with key points, spoken examples and checked exercises.
- Reading: 12 original passages with read-aloud word highlighting,
  tap-a-word audio, a short glossary and comprehension questions.
- Writing: 20 prompts that grow from one sentence (Beginner) to full
  paragraphs (Fluent), target words, automatic checks, sample answers,
  free writing and a saved journal.
- Speaking: listen-and-repeat phrases with speech checking (word-by-word
  feedback), self-recording, and timed free-talk topics.
- Listening: dictation, two-voice conversations with questions and
  transcripts, and a link to VOA Learning English (free audio for learners).
- Highlight any text and tap "Listen to selection" to hear it read aloud.
- My plan: study days, daily time goal, activities with amounts and order,
  ready-made plans (15/30/45 min), and different lists for specific days.
- Appearance: 8 color themes, any custom color, light/dark/automatic,
  6 backgrounds including the learner's own photo, text size 90–160%,
  3 fonts, voice/accent/speed choice.
- Progress: streak, minutes, 7-day chart, 5-week calendar, totals, and
  backup/restore to a file.

DEPLOY ON GITHUB PAGES (free)
1. On github.com select + > New repository. Name it, for example,
   english-steps. Make it Public (free GitHub Pages needs a public repo on
   the free plan). Create it.
2. Select "uploading an existing file". Drag in ALL of these, keeping the
   content folder as a folder:
     index.html  core.js  modules.js  sw.js  manifest.webmanifest
     icon-192.png  icon-512.png  README.txt (optional)
     content/  (roots.js, vocab.js, grammar.js, reading.js, writing.js,
                speaking.js, listening.js)
   Tip: drag the whole extracted folder's contents at once; GitHub keeps
   sub-folders. Check that the repo shows a "content" folder afterward.
3. Commit changes to main.
4. Settings > Pages > Build and deployment > Source: "Deploy from a branch",
   Branch: main, folder: / (root). Save. After a minute or two the site is at
   https://<your-username>.github.io/english-steps/

INSTALL ON THE PHONE
- Android (Chrome): open the site > menu (⋮) > "Add to Home screen" or
  "Install app".
- iPhone (Safari): open the site > Share > "Add to Home Screen".
Open it once while online and wait a few seconds so it saves itself.
Then check Settings > Offline use for "Ready to use offline". After that it
works with no internet.

UPDATING LATER
1. Upload the changed files to the same repo (same names overwrite).
2. In sw.js, raise the version in the first line, e.g.
   const CACHE = 'english-steps-v1.0.2';
   Without this, installed phones may keep the older cached files.
3. Open the app while online, close it, and open it again. The app always
   starts from its saved copy, so new files arrive in the background and
   appear on the next opening.

ADDING YOUR OWN LESSONS (developers)
Everything the learner sees comes from the files in content/. Each file
starts with a comment explaining its format; copy an existing line and edit
it. Level codes: "B" Beginner, "I" Intermediate, "F" Fluent. Keep grammar,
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
- The microphone only works on https (GitHub Pages is https). The phone
  asks for permission the first time.
- Data stays in that browser on that phone. Clearing browser/site data
  erases progress, so use Progress > Save backup file now and then. The
  background photo is not included in backups.
- The writing check catches common mechanical slips (capitals, ending
  punctuation, "i", a/an, spacing, repeated words, length, target words,
  long sentences). It does not judge meaning; compare with the sample answer.

TESTED
Mobile-size browser walkthrough of every screen (360 and 390 px wide) in
light, dark and high-contrast themes, with no script errors. Speech
synthesis, speech recognition and the microphone were simulated in testing;
real voices and the microphone should be checked on the actual phone.

COST
Free to use and free to host: GitHub Pages, the device's own voices and
the browser's speech recognition have no charge. All lesson texts in
content/ are original to this app.

/* GRAMMAR LESSONS — DETAILED PARTS (Beginner)
   Written for Dad English. Explanations follow VOA Learning English "Everyday Grammar"
   (Voice of America, public domain); each lesson links to its VOA article (src).
   Format of each lesson:
     why: why it matters · table: {title, head, rows} · learn: [{h, t, ex}]   (**bold** allowed)
     dialog: [[speaker, line]] · more: [examples] · mistakes: [[wrong, right, why]] · tips: [..]
     practice / quiz: exercises (same formats as grammar.js)
     use: exercises, plus ["order", "sentence in the right order", "why", "hint"]
     task: {p: prompt, models: [example answers]} · src: [[title, url]]                         */
window.CONTENT = window.CONTENT || {};
CONTENT.grammarPlus = CONTENT.grammarPlus || {};
Object.assign(CONTENT.grammarPlus, {

'b-be': {
  why: 'The verb **be** is the most common verb in English. You use it to say who you are, where you are, how you feel, and what something is like. Almost every conversation uses it.',
  table: {title: 'Present forms of "be"', head: ['Subject', 'Full form', 'Short form', 'Negative'],
    rows: [['I', 'I **am**', "I'm", "I'm not"], ['he / she / it', 'she **is**', "she's", "she isn't"], ['you / we / they', 'they **are**', "they're", "they aren't"]]},
  learn: [
    {h: 'Match be to the subject', t: 'Use **am** only with I. Use **is** with one person or thing (he, she, it, my son, the car). Use **are** with you, we, they and with more than one thing.', ex: ['I **am** tired.', 'My daughter **is** a nurse.', 'The apples **are** fresh.']},
    {h: 'Short forms in speaking', t: 'In conversation, people almost always use short forms: I\'m, you\'re, he\'s, she\'s, it\'s, we\'re, they\'re. Full forms sound formal or strong.', ex: ["**I'm** from Korea.", "**It's** cold today.", "**We're** late!"]},
    {h: 'Negatives: add not', t: 'Put **not** after am, is or are. In speaking, use **isn\'t** and **aren\'t**. For I, say **I\'m not** (never "I amn\'t").', ex: ["He **isn't** at work.", "They **aren't** ready.", "**I'm not** hungry."]},
    {h: 'Questions: be comes first', t: 'To make a question, move am, is or are to the front. Short answers repeat be: Yes, I am. / No, it isn\'t.', ex: ['**Is** she your wife? — Yes, she **is**.', '**Are** you okay? — Yes, I **am**.', '**Is** it far? — No, it **isn\'t**.']}],
  dialog: [['Neighbor', 'Hi! **Are** you new here?'], ['Dad', "Yes, I **am**. **I'm** Min-ho. **I'm** from Seoul."], ['Neighbor', "Nice to meet you. **I'm** Tom. **Is** that your son?"], ['Dad', "Yes, he **is**. He**'s** twelve."], ['Neighbor', "The school **is** close. It **isn't** far."], ['Dad', "Great. We **are** happy here."]],
  more: ['Where **are** my keys? — They **are** on the table.', 'My wife **is** at the store.', '**Are** you a teacher? — No, **I\'m** not. **I\'m** a driver.', 'The weather **is** nice today.', 'We **aren\'t** busy now.', 'How old **is** your father?'],
  mistakes: [['He are my friend.', 'He is my friend.', 'He / she / it always takes **is**.'], ['I is happy.', 'I am happy.', 'I always takes **am**.'], ['She not at home.', "She isn't at home.", 'Don\'t forget **be**: she **is not** / **isn\'t**.'], ['You are tired?', 'Are you tired?', 'In questions, **be** goes before the subject.']],
  tips: ['When you aren\'t sure, count: one person or thing → **is**, more than one → **are**.', 'Use **there is / there are** to say something exists: There **is** a bank near here.', 'Listen for short forms: "he\'s" and "she\'s" are fast and easy to miss.'],
  practice: [
    ['mc', 'My parents ___ in Busan.', 'are', 'is', 'am', 'Parents = they → **are**.'],
    ['mc', 'It ___ very hot today.', 'is', 'are', 'am', 'It → **is**.'],
    ['fill', 'I ___ not a doctor. (be)', ['am'], 'I → **am**.'],
    ['mc', '___ your brother married?', 'Is', 'Are', 'Am', 'Your brother = he → **Is** in the question.'],
    ['mc', 'We ___ late. Hurry!', 'are', 'is', 'be', 'We → **are**.'],
    ['fill', 'The children ___ at school now. (be)', ['are'], 'Children = they → **are**.']],
  use: [
    ['order', 'My name is Min-ho.', 'Subject + be + information.'],
    ['order', 'Are you from Korea?', 'In a question, be comes first.'],
    ['order', "She isn't at home today.", 'Negative: is + not.'],
    ['mc', 'Someone asks: "Are you okay?" You feel fine. You say:', "Yes, I am.", "Yes, I'm.", 'Yes, I is.', 'Short answers use the full form at the end: **Yes, I am.** ("Yes, I\'m." is not correct.)'],
    ['mc', 'You meet a new coworker. You say:', "Hi, I'm Min-ho. I'm the new driver.", 'Hi, I Min-ho. I new driver.', 'Hi, I is Min-ho.', 'Introduce yourself with **I\'m** + name.']],
  task: {p: 'Write 3 sentences about you: your name, where you are from, and how you feel today.', models: ["I'm Min-ho.", "I'm from Seoul, Korea.", "I'm happy today because the weather is nice."]},
  quiz: [
    ['mc', 'Your sister ___ very kind.', 'is', 'are', 'am', 'Your sister = she → **is**.'],
    ['mc', 'The shoes ___ new.', 'are', 'is', 'am', 'Shoes = they → **are**.'],
    ['mc', 'Which question is correct?', 'Is the bus here?', 'The bus is here?', 'Is here the bus?', 'Be + subject + rest: **Is the bus here?**'],
    ['fill', 'They ___ (not / be) at work today. Use a short form.', ["aren't", 'are not'], 'They → **aren\'t**.']],
  src: [['An Introduction to Verb Tenses', 'https://learningenglish.voanews.com/a/an-introduction-to-verb-tenses/3123576.html']]
},

'b-present': {
  why: 'The **simple present** tells about habits, routines and facts: what you do every day, what you like, and things that are always true. You use it when you talk about your life.',
  table: {title: 'Simple present', head: ['Subject', 'Positive', 'Negative', 'Question'],
    rows: [['I / you / we / they', 'I **work**.', "I **don't** work.", '**Do** you work?'], ['he / she / it', 'She **works**.', "She **doesn't** work.", '**Does** she work?']]},
  learn: [
    {h: 'Habits and facts', t: 'Use the simple present for things you do again and again, and for things that are always true. Words like **every day, usually, often, sometimes, never** go well with it.', ex: ['I **drink** coffee every morning.', 'Water **boils** at 100 degrees.', 'We **usually** eat dinner at six.']},
    {h: 'He / she / it: add -s', t: 'After he, she, it (or one person or thing), add **-s** to the verb. Add **-es** after ch, sh, s, x, o (watches, goes). Change consonant + y to **-ies** (study → studies). **have** becomes **has**.', ex: ['My son **plays** soccer.', 'She **watches** the news.', 'He **has** two cars.']},
    {h: "Negatives with don't / doesn't", t: "Use **don't** with I, you, we, they. Use **doesn't** with he, she, it. After don't/doesn't, the verb has **no -s**.", ex: ["I **don't like** spicy food.", "My wife **doesn't drive**.", "It **doesn't rain** much here."]},
    {h: 'Questions with do / does', t: 'Put **Do** or **Does** first, then the subject, then the base verb (no -s). Short answers: Yes, I do. / No, she doesn\'t.', ex: ['**Do** you **live** near here? — Yes, I **do**.', '**Does** he **speak** English? — A little.', 'What time **does** the store **open**?']}],
  dialog: [['Coworker', 'What **do** you **do** on weekends?'], ['Dad', 'I usually **go** to church on Sunday. On Saturday, I **clean** the house.'], ['Coworker', '**Does** your wife **work** on Saturdays?'], ['Dad', "No, she **doesn't**. She **cooks** a big lunch."], ['Coworker', 'Nice! **Do** your kids **help**?'], ['Dad', 'My son **washes** the car. My daughter **doesn\'t like** chores!']],
  more: ['The bus **comes** every ten minutes.', 'I **don\'t understand** this word.', '**Does** this shirt **come** in large?', 'My father **reads** the newspaper after breakfast.', 'They **live** in Dallas.', 'How much **does** it **cost**?'],
  mistakes: [['He work at a bank.', 'He works at a bank.', 'He / she / it → add **-s**.'], ["She don't like tea.", "She doesn't like tea.", 'He / she / it → **doesn\'t**.'], ['Does he works here?', 'Does he work here?', 'After does / doesn\'t, use the base verb with **no -s**.'], ['I am work every day.', 'I work every day.', 'Don\'t add **am** to the simple present.']],
  tips: ['Only **one -s** per sentence: either "he work**s**" or "does he work", never both.', 'Frequency words go **before** the main verb but **after** be: I **often** walk. / I am **often** tired.', 'For things happening right now, use the present continuous instead: I **am eating** now.'],
  practice: [
    ['mc', 'My daughter ___ piano every day.', 'practices', 'practice', 'practicing', 'She → add **-s**: practices.'],
    ['fill', 'He ___ (go) to the gym on Mondays.', ['goes'], 'go → **goes** after he.'],
    ['mc', 'We ___ work on Sundays.', "don't", "doesn't", "aren't", 'We → **don\'t** + verb.'],
    ['mc', '___ your father like fishing?', 'Does', 'Do', 'Is', 'Your father = he → **Does**.'],
    ['fill', 'The baby ___ (cry) at night.', ['cries'], 'consonant + y → **-ies**.'],
    ['mc', 'I ___ the answer.', "don't know", "doesn't know", 'not know', 'I → **don\'t** + base verb.']],
  use: [
    ['order', 'My wife works at a hospital.', 'She / he + verb-s.'],
    ['order', 'Do you drink coffee in the morning?', 'Do + subject + base verb.'],
    ['order', "He doesn't eat meat.", "doesn't + base verb."],
    ['mc', 'A doctor asks about your habits. You walk 30 minutes every day. You say:', 'I walk 30 minutes every day.', 'I walking 30 minutes every day.', 'I am walk 30 minutes every day.', 'Habits → simple present: **I walk**.'],
    ['mc', 'You want to know the bank\'s opening time. You ask:', 'What time does the bank open?', 'What time the bank opens?', 'What time does the bank opens?', 'Question word + does + subject + base verb.']],
  task: {p: 'Write about your daily routine: 3 things you do and 1 thing you don\'t do.', models: ['I get up at 6 every day.', 'I drink tea and read the news.', 'I drive to work.', "I don't watch TV in the morning."]},
  quiz: [
    ['mc', 'The store ___ at 9 a.m.', 'opens', 'open', 'opening', 'The store = it → **opens**.'],
    ['mc', "My brother ___ live here. He lives in Chicago.", "doesn't", "don't", "isn't", 'He → **doesn\'t**.'],
    ['fill', 'She ___ (have) a big family.', ['has'], 'have → **has** after she.'],
    ['mc', 'Which sentence is correct?', 'Does your son play soccer?', 'Does your son plays soccer?', 'Do your son play soccer?', 'Does + subject + **base verb**.']],
  src: [['An Introduction to Verb Tenses', 'https://learningenglish.voanews.com/a/an-introduction-to-verb-tenses/3123576.html']]
},

'b-articles': {
  why: '**A, an** and **the** are the most common words in English. They tell the listener if you mean any one thing or one special thing. Using them well makes your English sound natural.',
  table: {title: 'Which article?', head: ['Use', 'When', 'Example'],
    rows: [['**a**', 'one, any, first time – before a consonant sound', 'a car, a house, a **u**niversity'], ['**an**', 'one, any, first time – before a vowel sound', 'an apple, an egg, an **h**our'], ['**the**', 'a specific thing we both know', 'the sun, the car in the garage'], ['(no article)', 'general plural or uncountable nouns', 'I like dogs. Water is important.']]},
  learn: [
    {h: 'A / an = one, any', t: 'Use **a** or **an** with one countable thing when it is new to the listener or not special. Choose by the **sound**, not the letter: **an** hour (h is silent), **a** university (sounds like "you").', ex: ['I need **a** pen.', 'She is **an** engineer.', 'We waited **an** hour.']},
    {h: 'The = this one we both know', t: 'Use **the** when the listener knows which one: you mentioned it before, there is only one, or it is clear from the situation.', ex: ['I bought **a** car. **The** car is blue.', '**The** moon is bright tonight.', 'Please close **the** door.']},
    {h: 'No article for general ideas', t: 'Don\'t use an article when you talk about things **in general** with plural or uncountable nouns.', ex: ['**Dogs** are friendly.', 'I love **music**.', '**Coffee** keeps me awake.']},
    {h: 'Jobs and first mention', t: 'Use **a/an** with jobs: He is **a** mechanic. In stories, the first time we say **a**, then **the**: There was **an** old man… **The** old man smiled.', ex: ['My father is **a** farmer.', 'I saw **a** dog. **The** dog was hungry.']}],
  dialog: [['Wife', 'Do we have **an** umbrella?'], ['Dad', 'Yes, **the** umbrella is in **the** car.'], ['Wife', 'I also need **a** bag for **the** groceries.'], ['Dad', 'There\'s **a** big bag in **the** kitchen.'], ['Wife', 'Thanks. Oh, and **the** milk is gone. Can you buy **an** extra bottle?'], ['Dad', 'Sure. I love **milk** in my coffee!']],
  more: ['Is there **a** pharmacy near here?', '**The** pharmacy on Main Street closes at 9.', 'I eat **an** egg every morning.', '**The** eggs in the fridge are fresh.', 'He plays **the** guitar.', '**Life** is short.'],
  mistakes: [['She is doctor.', 'She is a doctor.', 'Jobs need **a/an**.'], ['I need a umbrella.', 'I need an umbrella.', '**an** before a vowel sound.'], ['The dogs are friendly animals. (meaning all dogs)', 'Dogs are friendly animals.', 'For general ideas, **no article**.'], ['I have a information.', 'I have some information.', 'Uncountable nouns don\'t take **a/an**.']],
  tips: ['Ask yourself: "Does the listener know which one?" Yes → **the**. No → **a/an**.', 'Say it out loud: if the word starts with a vowel **sound**, use **an** (an honest man, a European city).', 'Use **the** with unique things: the sun, the sky, the internet, the president.'],
  practice: [
    ['mc', 'I saw ___ elephant at the zoo.', 'an', 'a', 'the', 'Elephant starts with a vowel sound → **an**.'],
    ['mc', 'Can you pass me ___ salt, please?', 'the', 'a', 'an', 'We both know which salt (on the table) → **the**.'],
    ['mc', 'My uncle is ___ engineer.', 'an', 'a', 'the', 'Jobs: a/an; engineer → **an**.'],
    ['mc', 'I like ___ apples.', '(nothing)', 'the', 'an', 'General idea with a plural → no article.'],
    ['fill', 'It takes ___ hour to get there. (a/an)', ['an'], 'Hour sounds like "our" → **an**.'],
    ['mc', 'We have a cat and a dog. ___ cat is black.', 'The', 'A', 'An', 'Second mention → **the**.']],
  use: [
    ['order', 'There is a bank on the corner.', 'First mention → a; a specific corner → the.'],
    ['order', 'I am a bus driver.', 'Jobs use a/an.'],
    ['order', 'The sun is very hot today.', 'Only one sun → the.'],
    ['mc', 'You are at a store and need help. You say:', 'Excuse me, where is the bread?', 'Excuse me, where is a bread?', 'Excuse me, where is bread the?', 'Asking for a specific section → **the** bread.'],
    ['mc', 'You tell a friend about a movie you saw. You start:', 'I saw a great movie yesterday.', 'I saw the great movie yesterday.', 'I saw great movie yesterday.', 'First mention, new to the listener → **a**.']],
  task: {p: 'Describe your kitchen in 3 sentences. Use a, an and the.', models: ['There is a big table in my kitchen.', 'The table is made of wood.', 'There is an old radio on the shelf.']},
  quiz: [
    ['mc', 'She wants to be ___ artist.', 'an', 'a', 'the', 'artist → vowel sound → **an**.'],
    ['mc', '___ sky is cloudy today.', 'The', 'A', 'An', 'Only one sky → **the**.'],
    ['mc', 'Which is correct?', 'I love music.', 'I love the music. (in general)', 'I love a music.', 'General, uncountable → no article.'],
    ['fill', 'He works at ___ university in Texas. (a/an)', ['a'], 'University sounds like "you" → **a**.']],
  src: [['Using the Right Article', 'https://learningenglish.voanews.com/a/using-right-article-everyday-grammar/2819461.html']]
},

'b-plural': {
  why: 'Plural nouns tell how many. Most are easy (add -s), but some common words change completely (man → men). Getting plurals right makes you easier to understand.',
  table: {title: 'Making plurals', head: ['Rule', 'Singular', 'Plural'],
    rows: [['most words: + **s**', 'car, book', 'car**s**, book**s**'], ['s, sh, ch, x, o: + **es**', 'bus, dish, box, potato', 'bus**es**, dish**es**, box**es**, potato**es**'], ['consonant + y → **ies**', 'baby, city', 'bab**ies**, cit**ies**'], ['f / fe → **ves**', 'knife, leaf', 'kni**ves**, lea**ves**'], ['irregular', 'man, woman, child, person, foot, tooth', '**men, women, children, people, feet, teeth**']]},
  learn: [
    {h: 'Add -s or -es', t: 'Add **-s** to most nouns. Add **-es** after s, ss, sh, ch, x and many words ending in o. The -es adds a small extra sound: "bus-iz", "box-iz".', ex: ['two **cars**', 'three **buses**', 'some **tomatoes**']},
    {h: 'Words ending in y and f', t: 'Consonant + y → **-ies** (city → cities). But vowel + y just adds -s (day → days, key → keys). Many words with f/fe → **-ves** (wife → wives).', ex: ['two **cities**', 'my **keys**', 'our **wives**']},
    {h: 'Irregular plurals', t: 'Some very common nouns have special plurals. You must learn them: man → **men**, woman → **women**, child → **children**, person → **people**, foot → **feet**, tooth → **teeth**, mouse → **mice**.', ex: ['Three **children** live here.', 'Many **people** came.', 'My **feet** hurt.']},
    {h: 'Same in singular and plural', t: 'A few nouns don\'t change: one **fish**, two **fish**; one **sheep**, ten **sheep**. Some are always plural: **pants, glasses, scissors** (use "a pair of").', ex: ['We caught five **fish**.', 'I need new **glasses**.', 'a pair of **scissors**']}],
  dialog: [['Clerk', 'How many **people** are in your family?'], ['Dad', 'Five. My wife, me and three **children**.'], ['Clerk', 'Do you need **tickets** for everyone?'], ['Dad', 'Yes, two adult **tickets** and three child **tickets**, please.'], ['Clerk', 'Any **bags** or **boxes** to check?'], ['Dad', 'Just two **suitcases**.']],
  more: ['I brush my **teeth** twice a day.', 'There are many **churches** in this town.', 'The **leaves** are turning red.', 'Two **women** are waiting outside.', 'We have three **dishes** to wash.', 'These **potatoes** are cheap.'],
  mistakes: [['I have two childs.', 'I have two children.', 'child → **children** (irregular).'], ['Many peoples came.', 'Many people came.', '**people** is already plural.'], ['three boxs', 'three boxes', 'x → add **-es**.'], ['two citys', 'two cities', 'consonant + y → **-ies**.']],
  tips: ['After numbers bigger than one, always use the plural: one dollar, **two dollars**.', 'Don\'t add -s to uncountable nouns: information, advice, furniture, money.', 'Make a small list of irregular plurals and read it aloud: men, women, children, people, feet, teeth.'],
  practice: [
    ['fill', 'one knife → two ___', ['knives'], 'f/fe → **-ves**.'],
    ['mc', 'There are four ___ in the room.', 'men', 'mans', 'mens', 'man → **men**.'],
    ['fill', 'one dish → three ___', ['dishes'], 'sh → **-es**.'],
    ['mc', 'My ___ hurt after the long walk.', 'feet', 'foots', 'feets', 'foot → **feet**.'],
    ['mc', 'We visited three ___ in Europe.', 'countries', 'countrys', 'countryes', 'consonant + y → **-ies**.'],
    ['fill', 'one key → two ___', ['keys'], 'vowel + y → just add **-s**.']],
  use: [
    ['order', 'There are three children in the park.', 'Number + plural noun.'],
    ['order', 'I need two boxes for the books.', 'box → boxes.'],
    ['order', 'Many people work on Saturdays.', 'people = plural.'],
    ['mc', 'At the dentist. You say:', 'My teeth hurt.', 'My tooths hurt.', 'My teeths hurts.', 'tooth → **teeth** (plural verb: hurt).'],
    ['mc', 'At a restaurant for your family of 4. You say:', 'A table for four people, please.', 'A table for four person, please.', 'A table for four peoples, please.', 'four + **people**.']],
  task: {p: 'Write 3 sentences about things in your home. Use numbers and plurals.', models: ['We have two bedrooms.', 'There are four chairs in the kitchen.', 'My children have many toys.']},
  quiz: [
    ['mc', 'The ___ are playing outside.', 'children', 'childs', 'child', 'child → **children**.'],
    ['fill', 'one baby → two ___', ['babies'], 'consonant + y → **-ies**.'],
    ['mc', 'Which is correct?', 'two watches', 'two watchs', 'two watch', 'ch → **-es**.'],
    ['mc', 'How many ___ live in your city?', 'people', 'peoples', 'person', '**people** is the plural of person.']],
  src: [['Understanding Noncount Nouns (count vs. noncount)', 'https://learningenglish.voanews.com/a/everyday-grammar-understanding-noncount-nouns/3193621.html']]
},

'b-past': {
  why: 'The **simple past** tells about finished actions: yesterday, last week, when you were young. You need it to tell stories and talk about your life.',
  table: {title: 'Simple past', head: ['', 'Regular', 'Irregular'],
    rows: [['Positive', 'I **worked**.', 'I **went**.'], ['Negative', "I **didn't work**.", "I **didn't go**."], ['Question', '**Did** you **work**?', '**Did** you **go**?']]},
  learn: [
    {h: 'Regular verbs: add -ed', t: 'Most verbs add **-ed**: work → worked, play → played. Spelling: live → lived (just -d), study → studied (y → ied), stop → stopped (double the last letter after a short vowel).', ex: ['I **worked** late yesterday.', 'We **lived** in Seoul for ten years.', 'She **studied** English last night.']},
    {h: 'Irregular verbs', t: 'Many common verbs are irregular. You need to learn them: go → **went**, have → **had**, see → **saw**, buy → **bought**, eat → **ate**, take → **took**, come → **came**, make → **made**.', ex: ['We **went** to the beach.', 'I **bought** a new phone.', 'They **ate** at a Korean restaurant.']},
    {h: "Negatives with didn't", t: "Use **didn't** + base verb for all subjects. The verb goes back to the base form: didn't **go** (not didn't went).", ex: ["I **didn't sleep** well.", "She **didn't call** me.", "We **didn't see** the game."]},
    {h: 'Questions with did', t: 'Use **Did** + subject + base verb. With a question word: When **did** you **arrive**? Be is different: was/were (I **was**, you **were**).', ex: ['**Did** you **eat** breakfast? — Yes, I **did**.', 'Where **did** you **go**?', 'I **was** tired. They **were** happy.']}],
  dialog: [['Friend', 'What **did** you **do** last weekend?'], ['Dad', 'I **went** fishing with my son.'], ['Friend', '**Did** you **catch** anything?'], ['Dad', "Yes! We **caught** three fish. But we **didn't keep** them."], ['Friend', 'Nice. **Was** the weather good?'], ['Dad', 'It **was** perfect. We **had** a great time.']],
  more: ['I **met** my wife in 1990.', 'He **drove** to Austin yesterday.', '**Did** you **sleep** well?', 'The movie **started** at seven.', 'We **didn\'t have** time.', 'My father **taught** me to fish.'],
  mistakes: [["I didn't went to work.", "I didn't go to work.", "After didn't, use the **base verb**."], ['Did you saw it?', 'Did you see it?', 'After did, use the **base verb**.'], ['Yesterday I go to the store.', 'Yesterday I went to the store.', 'Finished time (yesterday) → past.'], ['I buyed a car.', 'I bought a car.', 'buy is irregular → **bought**.']],
  tips: ['Time words tell you to use the past: **yesterday, last night, ago, in 2010, when I was young**.', 'Learn 10 irregular verbs a week. Say them in sentences: "Yesterday I **went**…"', 'The -ed ending has 3 sounds: /t/ (worked), /d/ (played), /id/ (wanted).'],
  practice: [
    ['fill', 'We ___ (visit) my parents last Sunday.', ['visited'], 'Regular → **-ed**.'],
    ['mc', 'She ___ a letter yesterday.', 'wrote', 'writed', 'write', 'write → **wrote**.'],
    ['mc', 'I ___ see the accident.', "didn't", "don't", "wasn't", 'Past negative → **didn\'t** + base verb.'],
    ['fill', 'They ___ (stop) at a gas station.', ['stopped'], 'Short vowel + p → double: **stopped**.'],
    ['mc', '___ you call the doctor?', 'Did', 'Do', 'Was', 'Past question → **Did**.'],
    ['mc', 'We ___ very tired after the trip.', 'were', 'was', 'did', 'We → **were**.']],
  use: [
    ['order', 'I went to the bank yesterday.', 'went = past of go.'],
    ['order', 'Did you watch the game last night?', 'Did + subject + base verb.'],
    ['order', "She didn't come to church.", "didn't + base verb."],
    ['mc', 'Your boss asks why you were late. You say:', 'Sorry, I missed the bus.', 'Sorry, I miss the bus yesterday.', 'Sorry, I did missed the bus.', 'Finished action → **missed**.'],
    ['mc', 'Ask a friend about their vacation:', 'Where did you go?', 'Where you went?', 'Where did you went?', 'Where + did + you + **go**.']],
  task: {p: 'Write 3 sentences about yesterday: what you did, what you ate, and one thing you didn\'t do.', models: ['I worked until five.', 'I ate kimchi stew for dinner.', "I didn't watch TV."]},
  quiz: [
    ['mc', 'He ___ his keys this morning.', 'lost', 'losed', 'lose', 'lose → **lost**.'],
    ['mc', "They didn't ___ the email.", 'read', 'reads', 'readed', "didn't + base verb (**read**)."],
    ['fill', 'I ___ (be) at home last night.', ['was'], 'I → **was**.'],
    ['mc', 'Which is correct?', 'What did you eat?', 'What you ate?', 'What did you ate?', 'What + did + you + base verb.']],
  src: [['An Introduction to Verb Tenses', 'https://learningenglish.voanews.com/a/an-introduction-to-verb-tenses/3123576.html']]
},

'b-prep': {
  why: '**In, on** and **at** show where and when. They are small words, but they appear in almost every sentence about places and times.',
  table: {title: 'In, on, at – from big to small', head: ['', 'Time', 'Place'],
    rows: [['**in**', 'months, years, seasons, parts of the day: in May, in 2020, in the morning', 'cities, countries, rooms: in Texas, in the kitchen'], ['**on**', 'days and dates: on Monday, on July 4th', 'surfaces, streets: on the table, on Main Street'], ['**at**', 'clock times: at 3 o\'clock, at noon, at night', 'exact points: at the door, at 25 Oak Street, at work']]},
  learn: [
    {h: 'Time: in → on → at', t: 'Think from big to small. **In** for long periods (months, years, seasons, the morning). **On** for days and dates. **At** for exact times. Special: **at night**, **at the weekend** (British) / **on the weekend** (American).', ex: ['I was born **in** 1965.', 'The meeting is **on** Friday.', 'Let\'s meet **at** 7:30.']},
    {h: 'Place: in = inside', t: 'Use **in** for something inside an area or space: a room, a box, a city, a country, a car.', ex: ['My keys are **in** my bag.', 'We live **in** Houston.', 'Get **in** the car.']},
    {h: 'Place: on = surface, at = point', t: 'Use **on** for surfaces and streets, and for buses, trains and planes. Use **at** for a point or a building where an activity happens: at home, at work, at school, at the bus stop.', ex: ['The cup is **on** the table.', 'I\'m **on** the bus.', 'She is **at** work.']},
    {h: 'Common fixed phrases', t: 'Some phrases you just learn: **at home, at work, at school, in bed, in the hospital, on TV, on the phone, on time** (= not late), **in time** (= early enough).', ex: ['He is **on the phone**.', 'The train was **on time**.', 'My mom is **in the hospital**.']}],
  dialog: [['Friend', 'When is your birthday?'], ['Dad', 'It\'s **in** March, **on** March 15th.'], ['Friend', 'Let\'s have dinner! Are you free **on** Saturday?'], ['Dad', 'Yes. **In** the evening is good.'], ['Friend', 'Great. Meet me **at** the restaurant **on** Oak Street **at** 6.'], ['Dad', "Perfect. I'll be **on** time!"]],
  more: ['The store is closed **on** Sundays.', 'I usually wake up **at** 5 **in** the morning.', 'The picture is **on** the wall.', 'He works **at** a hospital **in** Dallas.', 'It snows **in** winter.', 'I\'ll see you **at** noon.'],
  mistakes: [['I was born on 1985.', 'I was born in 1985.', 'Years → **in**.'], ['See you in Monday.', 'See you on Monday.', 'Days → **on**.'], ['The class starts in 9 o\'clock.', 'The class starts at 9 o\'clock.', 'Clock times → **at**.'], ['I am in home.', 'I am at home.', 'Fixed phrase: **at home**.']],
  tips: ['Remember the triangle: **in** (big) → **on** (medium) → **at** (small, exact).', 'No preposition before **next, last, this, every**: I\'ll see you next Monday (not "on next Monday").', 'When you learn a place word, learn it with its preposition: "at the bus stop", "on the train".'],
  practice: [
    ['mc', 'The concert is ___ Saturday.', 'on', 'in', 'at', 'Days → **on**.'],
    ['mc', 'I always drink coffee ___ the morning.', 'in', 'on', 'at', 'Parts of the day → **in** the morning.'],
    ['mc', 'Wait for me ___ the bus stop.', 'at', 'in', 'on', 'A point → **at**.'],
    ['fill', 'My birthday is ___ December. (in/on/at)', ['in'], 'Months → **in**.'],
    ['mc', 'The book is ___ the shelf.', 'on', 'in', 'at', 'Surface → **on**.'],
    ['fill', 'I can\'t sleep ___ night. (in/on/at)', ['at'], 'Fixed phrase: **at night**.']],
  use: [
    ['order', 'I work at a factory in Dallas.', 'at + workplace, in + city.'],
    ['order', 'The appointment is on Tuesday at ten.', 'on + day, at + time.'],
    ['order', 'My phone is in my pocket.', 'inside → in.'],
    ['mc', 'Call the doctor\'s office to make an appointment. You say:', 'Can I come on Thursday at 2?', 'Can I come in Thursday on 2?', 'Can I come at Thursday in 2?', 'on + day, at + clock time.'],
    ['mc', 'Tell your friend where you are now (on the bus). You text:', "I'm on the bus.", "I'm in the bus stop.", "I'm at bus.", 'Buses, trains, planes → **on**.']],
  task: {p: 'Write 3 sentences about your week. Use in, on and at.', models: ['I go to work at 7 in the morning.', 'On Sundays, I go to church.', 'My birthday is in March.']},
  quiz: [
    ['mc', 'We met ___ 2005.', 'in', 'on', 'at', 'Years → **in**.'],
    ['mc', 'The kids are ___ school.', 'at', 'on', 'in', 'Fixed phrase: **at school**.'],
    ['mc', 'Which is correct?', 'See you next Friday.', 'See you on next Friday.', 'See you in next Friday.', 'No preposition before **next**.'],
    ['fill', 'The party starts ___ 8 p.m. (in/on/at)', ['at'], 'Clock time → **at**.']],
  src: [['Everyday Grammar: In, On, and At', 'https://learningenglish.voanews.com/a/prepositions-time-place-everyday-grammar-in-on-at/2732061.html']]
},

'b-can': {
  why: '**Can** helps you talk about ability (what you are able to do), ask for permission, and make polite requests. It is one of the most useful words for daily life.',
  table: {title: 'Can and could', head: ['Use', 'Example'],
    rows: [['Ability now', 'I **can** swim.'], ['Ability in the past', 'I **could** run fast when I was young.'], ['Permission', '**Can** I sit here?'], ['Polite request', '**Could** you help me, please?'], ['Negative', "I **can't** (cannot) drive."]]},
  learn: [
    {h: 'Can + base verb', t: '**Can** never changes. It is the same for all subjects (no -s), and the next verb is always the base form (no to, no -s).', ex: ['She **can speak** three languages.', 'We **can help** you.', 'My dog **can open** the door!']},
    {h: "Negative: can't / cannot", t: "Use **can't** in speaking and **cannot** (one word) in formal writing. Listen carefully: in American English, can is short and soft (/kən/), can't is longer and stronger.", ex: ["I **can't** find my glasses.", "He **can't** come today.", 'You **cannot** park here.']},
    {h: 'Questions and requests', t: 'Put **can** first: Can you…? Can I…? **Could** is more polite. Answer with Yes, I can. / Sorry, I can\'t.', ex: ['**Can** you hear me?', '**Can** I pay by card?', '**Could** you speak more slowly, please?']},
    {h: 'Could for the past', t: 'Use **could** / **couldn\'t** for ability in the past.', ex: ['When I was a boy, I **could** climb trees.', 'I **couldn\'t** sleep last night.']}],
  dialog: [['Cashier', 'Hi! **Can** I help you?'], ['Dad', 'Yes. **Can** I pay with a card?'], ['Cashier', 'Sure. But you **can\'t** use a card under five dollars.'], ['Dad', 'Okay. **Could** you give me a bag, please?'], ['Cashier', 'Of course. Anything else?'], ['Dad', 'No, thanks. I **can** carry the rest.']],
  more: ['**Can** you repeat that, please?', 'I **can\'t** understand this letter.', 'My grandson **can** count to 100.', '**Could** you tell me the way to the station?', 'We **can** meet tomorrow.', 'I **couldn\'t** find a parking spot.'],
  mistakes: [['She cans swim.', 'She can swim.', '**can** never takes -s.'], ['I can to drive.', 'I can drive.', 'No **to** after can.'], ['Do you can help me?', 'Can you help me?', 'Can goes first in questions – no do.'], ['He can speaks English.', 'He can speak English.', 'After can, use the **base verb**.']],
  tips: ['For extra politeness, add **please**: Could you help me, **please**?', 'To understand people, listen to the **stress**: "I can GO" (can) vs. "I CAN\'T go" (can\'t).', 'For future ability, use **will be able to**: I will be able to drive next year.'],
  practice: [
    ['mc', 'My son ___ play the guitar very well.', 'can', 'cans', 'can to', 'can never changes.'],
    ['mc', '___ you open the window, please?', 'Could', 'Do', 'Are', 'Polite request → **Could**.'],
    ['fill', 'I ___ find my phone. Can you call it? (negative)', ["can't", 'cannot', 'can not'], 'Negative → **can\'t**.'],
    ['mc', 'When I was young, I ___ run very fast.', 'could', 'can', 'cans', 'Past ability → **could**.'],
    ['mc', 'Can she ___ Spanish?', 'speak', 'speaks', 'to speak', 'can + **base verb**.'],
    ['mc', 'Excuse me, ___ I sit here?', 'can', 'do', 'am', 'Asking permission → **Can I**…?']],
  use: [
    ['order', 'Can you speak more slowly?', 'Can + you + base verb.'],
    ['order', "I can't hear you well.", "can't + base verb."],
    ['order', 'Could you help me, please?', 'Polite request.'],
    ['mc', 'You don\'t understand the pharmacist. You say:', 'Sorry, could you say that again?', 'Sorry, you can say again?', 'Sorry, can you to say again?', 'Polite request: **Could you** + base verb.'],
    ['mc', 'Your friend asks if you swim. You don\'t. You say:', "No, I can't.", "No, I don't can.", 'No, I cannot to.', 'Short answer: **No, I can\'t.**']],
  task: {p: 'Write 3 sentences: one thing you can do well, one thing you can\'t do, and one polite request.', models: ['I can cook Korean food very well.', "I can't play the piano.", 'Could you show me how to use this app?']},
  quiz: [
    ['mc', 'We ___ see the mountains from our house.', 'can', 'cans', 'can to', 'can = same for all.'],
    ['mc', 'Which question is correct?', 'Can I use your phone?', 'Do I can use your phone?', 'Can I to use your phone?', 'Can + I + base verb.'],
    ['fill', 'Last night I ___ sleep. It was too hot. (past negative)', ["couldn't", 'could not'], 'Past negative → **couldn\'t**.'],
    ['mc', 'The most polite request is:', 'Could you close the door, please?', 'Close the door.', 'You can close the door?', '**Could you … please?** is the most polite.']],
  src: [['VOA Everyday Grammar: Modals (incl. Can I, Could I, May I?)', 'https://learningenglish.voanews.com/p/9404.html']]
},

'b-questions': {
  why: 'Questions help you get information, solve problems and make friends. English questions follow a few clear patterns. Once you know them, you can ask almost anything.',
  table: {title: 'Question words', head: ['Word', 'Asks about', 'Example'],
    rows: [['**who**', 'a person', 'Who is that?'], ['**what**', 'a thing / action', 'What do you want?'], ['**where**', 'a place', 'Where do you live?'], ['**when**', 'a time', 'When does it start?'], ['**why**', 'a reason', 'Why are you late?'], ['**how**', 'the way / condition', 'How do I get there?'], ['**how much / how many**', 'amount (uncountable / countable)', 'How much is it? How many kids?']]},
  learn: [
    {h: 'Yes / no questions', t: 'Put the helping verb first: **be** (is, are), **do / does / did**, or **can / will**. Then the subject. Then the rest.', ex: ['**Are** you ready?', '**Do** you like it?', '**Can** you come?']},
    {h: 'Wh- questions: QWASM', t: 'Remember the order **Q**uestion word – **A**uxiliary (helping verb) – **S**ubject – **M**ain verb: Where **do** you **work**? What **did** she **say**?', ex: ['Where **do** you **work**?', 'What time **does** the train **leave**?', 'Why **did** you **call**?']},
    {h: 'Questions with be', t: 'With be, there is no do: question word + be + subject.', ex: ['Where **is** the bathroom?', 'How **are** you?', 'Who **was** that man?']},
    {h: 'Who as the subject', t: 'When **who** or **what** is the subject (the person doing the action), don\'t use do: **Who called** you? (not "Who did call you?")', ex: ['**Who lives** here?', '**What happened**?', '**Who made** this cake?']}],
  dialog: [['Dad', 'Excuse me. **Where is** the post office?'], ['Woman', "It's on Elm Street. **Are** you walking?"], ['Dad', 'Yes. **How far is** it?'], ['Woman', 'About ten minutes. **Do** you see the church?'], ['Dad', 'Yes. **Do** I turn left there?'], ['Woman', 'Right. **Why don\'t** you follow me? I\'m going that way.']],
  more: ['**How much does** this cost?', '**How many** children **do** you **have**?', '**What time is** it?', '**Who is** your doctor?', '**When did** you **arrive**?', '**How long does** it **take**?'],
  mistakes: [['Where you live?', 'Where do you live?', 'Don\'t forget **do/does/did**.'], ['What time the bus leaves?', 'What time does the bus leave?', 'Use **does** + base verb.'], ['Who did call you?', 'Who called you?', '**Who** is the subject → no did.'], ['How much people came?', 'How many people came?', 'Countable → **how many**.']],
  tips: ['To be polite, start with **Excuse me** and end with **please / thank you**.', 'Indirect questions are softer: **Could you tell me where** the bank **is**? (no do, normal word order).', 'Your voice goes **up** at the end of yes/no questions and usually **down** at the end of wh- questions.'],
  practice: [
    ['mc', '___ do you go to the doctor? — Every six months.', 'How often', 'How much', 'Who', 'Frequency → **How often**.'],
    ['mc', 'Where ___ your son go to school?', 'does', 'do', 'is', 'Your son = he → **does**.'],
    ['mc', '___ is your favorite food?', 'What', 'Who', 'Where', 'A thing → **What**.'],
    ['fill', '___ did you get home? — At 10 p.m.', ['When', 'What time'], 'Asking about time → **When** / What time.'],
    ['mc', 'Who ___ the window?', 'broke', 'did break', 'did broke', 'Who is the subject → simple past, no did.'],
    ['mc', 'How ___ is this jacket?', 'much', 'many', 'long', 'Price → **How much**.']],
  use: [
    ['order', 'Where do you work?', 'Q-word + do + you + verb.'],
    ['order', 'What time does the store close?', 'What time + does + subject + base verb.'],
    ['order', 'How many children do you have?', 'How many + plural noun.'],
    ['mc', 'You want to know the price of tomatoes. You ask:', 'How much are the tomatoes?', 'How many are the tomatoes cost?', 'How much the tomatoes?', 'Price → **How much** + be.'],
    ['mc', 'Ask your coworker about their weekend:', 'What did you do on the weekend?', 'What you did on the weekend?', 'What did you on the weekend?', 'What + did + you + **do**.']],
  task: {p: 'Write 3 questions you can ask a new friend (where, what, how many…).', models: ['Where are you from?', 'What do you do?', 'How many brothers and sisters do you have?']},
  quiz: [
    ['mc', 'Which question is correct?', 'Where does she work?', 'Where she works?', 'Where does she works?', 'Q-word + does + subject + base verb.'],
    ['mc', '___ is that woman? — She\'s my aunt.', 'Who', 'What', 'Which', 'Person → **Who**.'],
    ['fill', 'How ___ brothers do you have? (much/many)', ['many'], 'Countable → **many**.'],
    ['mc', 'Who ___ you this gift?', 'gave', 'did give', 'did gave', 'Who is the subject → **gave**.']],
  src: [['Question Words', 'https://learningenglish.voanews.com/a/everyday-grammar-question-words/5513164.html'], ['Forming Questions, Part 3', 'https://learningenglish.voanews.com/a/where-did-you-learn-english-forming-questions-part-3-object-questions/4578531.html']]
}
});

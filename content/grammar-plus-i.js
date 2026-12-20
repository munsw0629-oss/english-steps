/* GRAMMAR LESSONS — DETAILED PARTS (Intermediate). Same format as grammar-plus-b.js.
   Explanations follow VOA Learning English "Everyday Grammar" (public domain); see src links. */
window.CONTENT = window.CONTENT || {};
CONTENT.grammarPlus = CONTENT.grammarPlus || {};
Object.assign(CONTENT.grammarPlus, {

'i-perfect': {
  why: 'The **present perfect** connects the past to now. It is how English talks about life experience ("Have you ever…?"), changes, and things that started in the past and are still true. Many learners mix it up with the simple past, so this lesson shows the difference clearly.',
  table: {title: 'Present perfect vs. simple past', head: ['', 'Present perfect', 'Simple past'],
    rows: [['Form', 'have / has + past participle', 'verb-ed / irregular past'], ['Time', 'no finished time, or up to now', 'finished time (yesterday, in 2019, ago)'], ['Example', 'I **have visited** Japan.', 'I **visited** Japan **in 2019**.'], ['Question', '**Have** you **eaten**?', '**Did** you **eat** at noon?']]},
  learn: [
    {h: 'Form: have / has + past participle', t: 'Use **have** with I, you, we, they and **has** with he, she, it. Regular past participles end in -ed (worked). Irregular ones must be learned: be → **been**, go → **gone**, see → **seen**, eat → **eaten**, do → **done**, write → **written**.', ex: ['I **have worked** here for five years.', 'She **has seen** that movie three times.', 'We **haven\'t finished** yet.']},
    {h: 'Experience: ever and never', t: 'Use the present perfect for experiences in your life up to now, when the exact time is not important. **Ever** = at any time; **never** = at no time.', ex: ['**Have** you **ever been** to New York?', 'I **have never eaten** sushi.', 'He **has climbed** that mountain twice.']},
    {h: 'Up to now: for and since', t: 'For situations that started in the past and are still true, use **for** + a length of time and **since** + a starting point.', ex: ['We **have lived** in Texas **for** twenty years.', 'She **has worked** at the hospital **since** 2015.', 'I **haven\'t seen** him **since** Christmas.']},
    {h: 'With a finished time → simple past', t: 'When you say or think of a finished time (yesterday, last week, in 1999, two days ago, when I was young), use the **simple past**, not the present perfect. Also use **just, already, yet** with the present perfect for recent news.', ex: ['I **lost** my keys **yesterday**. (not "have lost… yesterday")', 'I **have just finished** my lunch.', '**Has** the mail **come yet**?']}],
  dialog: [['Coworker', '**Have** you ever **been** to Korea?'], ['Dad', 'Yes, I **was born** there! I **have lived** in America **for** thirty years.'], ['Coworker', 'Wow. **Have** you **gone** back recently?'], ['Dad', 'I **went** back **in 2019**. I **haven\'t been** there **since** then.'], ['Coworker', '**Have** you **tried** the new Korean restaurant downtown?'], ['Dad', 'Not yet. My son **has eaten** there. He loved it.']],
  more: ['I **have known** him **since** we were kids.', 'She **has already left**.', '**Have** you **finished** your homework **yet**?', 'They **moved** to Dallas **last year**.', 'I **have never seen** snow.', 'He **has broken** his arm. (It is still broken.)'],
  mistakes: [['I have seen him yesterday.', 'I saw him yesterday.', 'Finished time (yesterday) → **simple past**.'], ['I live here since 2010.', 'I have lived here since 2010.', 'Started in the past and still true → **present perfect**.'], ['She has went home.', 'She has gone home.', 'Use the **past participle** (gone), not the past (went).'], ['Did you ever eat kimchi?', 'Have you ever eaten kimchi?', 'Life experience with **ever** → present perfect.']],
  tips: ['Ask yourself: **"Is the time finished?"** Yes → simple past. No / not important → present perfect.', '**For** + length (for 3 years, for a long time). **Since** + start (since Monday, since I was 20).', 'In everyday American English, people sometimes use the simple past with just/already ("I already ate"). Both are understood.'],
  practice: [
    ['mc', 'I ___ to Mexico three times.', 'have been', 'was', 'have went', 'Life experience, no time → **have been**.'],
    ['mc', 'She ___ in this house since 2008.', 'has lived', 'lived', 'lives', 'Since + still true → **has lived**.'],
    ['mc', 'We ___ the movie last night.', 'watched', 'have watched', 'has watched', 'Last night = finished time → **watched**.'],
    ['fill', 'I have worked here ___ ten years. (for/since)', ['for'], 'Length of time → **for**.'],
    ['fill', 'He has ___ (write) two books.', ['written'], 'write → **written** (past participle).'],
    ['mc', '___ you ever ridden a horse?', 'Have', 'Did', 'Are', 'Experience + ever → **Have**.']],
  use: [
    ['order', 'I have lived here for ten years.', 'have + participle + for + length.'],
    ['order', 'Have you ever been to Canada?', 'Have + you + ever + participle.'],
    ['order', "She hasn't called me yet.", 'yet goes at the end in negatives.'],
    ['mc', 'A new friend asks how long you have been in the U.S. (You came in 1995.) You say:', "I've lived here since 1995.", 'I live here since 1995.', 'I am living here since 1995.', 'Started in the past, still true → **have lived since**.'],
    ['mc', 'You want to tell your boss the job is finished just now. You say:', "I've just finished the report.", 'I just have finish the report.', 'I finished just the report now.', 'Recent news → **have just + participle**.']],
  task: {p: 'Write 3 sentences about your life: one experience (ever/never), one with for or since, and one with a finished time.', models: ["I've never been to Europe.", "I've worked as a driver for fifteen years.", 'I came to America in 1995.']},
  quiz: [
    ['mc', 'They ___ married for 40 years.', 'have been', 'were', 'are', 'Still married → **have been** + for.'],
    ['mc', 'When ___ you start this job?', 'did', 'have', 'has', 'When asks for a finished time → **did**.'],
    ['fill', 'I haven\'t seen my brother ___ Christmas. (for/since)', ['since'], 'Starting point → **since**.'],
    ['mc', 'Which is correct?', 'I lost my wallet two days ago.', 'I have lost my wallet two days ago.', 'I have lose my wallet two days ago.', '"ago" = finished time → simple past.']],
  src: [['Simple Past and Present Perfect', 'https://learningenglish.voanews.com/a/everyday-grammar-simple-past-and-present-perfect/2752310.html']]
},

'i-continuous': {
  why: 'English has two present tenses. The **present continuous** (am/is/are + -ing) is for what is happening now or around now. The **simple present** is for habits and facts. Choosing the right one tells the listener if something is permanent or just for now.',
  table: {title: 'Two present tenses', head: ['', 'Present continuous', 'Simple present'],
    rows: [['Form', 'am / is / are + verb-ing', 'verb / verb-s'], ['Use', 'now, temporary, future plans', 'habits, routines, facts'], ['Signal words', 'now, right now, at the moment, this week', 'always, usually, every day, often'], ['Example', 'I **am cooking** now.', 'I **cook** every evening.']]},
  learn: [
    {h: 'Happening now', t: 'Use the present continuous for actions in progress at the moment of speaking.', ex: ['Shh! The baby **is sleeping**.', 'I **am talking** on the phone right now.', 'Look! It **is snowing**.']},
    {h: 'Temporary situations and changes', t: 'Use it for situations that are true **around now** but not forever, and for things that are changing.', ex: ['My sister **is staying** with us this month.', 'I **am learning** English this year.', 'Prices **are going** up.']},
    {h: 'Future plans', t: 'Use the present continuous for fixed plans in the future, usually with a time word.', ex: ['We **are meeting** the doctor on Friday.', 'I **am flying** to Seoul next week.', 'What **are** you **doing** tonight?']},
    {h: 'Stative verbs: no -ing', t: 'Verbs for thoughts, feelings and possession usually stay in the **simple present**: know, like, love, want, need, believe, understand, own, belong, seem.', ex: ['I **know** the answer. (not "I am knowing")', 'She **wants** a new car.', 'This bag **belongs** to me.']}],
  dialog: [['Wife', 'What **are** you **doing**?'], ['Dad', "I**'m fixing** the sink. It**'s leaking** again."], ['Wife', 'You always **fix** things yourself!'], ['Dad', 'I **like** it. And plumbers **cost** a lot.'], ['Wife', "Well, our son **is coming** for dinner tonight."], ['Dad', 'Great. Look, the water **is running** fine now!']],
  more: ['He usually **drives**, but today he **is taking** the bus.', 'Water **boils** at 100°C.', 'The kids **are playing** in the yard.', 'I **don\'t understand** this word.', 'My daughter **is studying** nursing this year.', 'We **are having** a party on Saturday.'],
  mistakes: [["I'm knowing your father.", 'I know your father.', '**know** is a stative verb → simple present.'], ['Look! It rains.', "Look! It's raining.", 'Happening now → present continuous.'], ['She is go to work.', 'She is going to work.', 'Don\'t forget **-ing** after am/is/are.'], ['I am work here every day.', 'I work here every day.', 'Habits → simple present.']],
  tips: ['Ask: **"Is it true now only, or always?"** Now/temporary → -ing. Always/habit → simple present.', 'Some verbs change meaning: I **have** a car (own) vs. I **am having** lunch (eating). I **think** it\'s good (opinion) vs. I **am thinking** about it (considering).', 'Spelling: make → making (drop e), run → running (double), lie → lying.'],
  practice: [
    ['mc', 'Please be quiet. Grandpa ___.', 'is sleeping', 'sleeps', 'sleep', 'Happening now → **is sleeping**.'],
    ['mc', 'My wife ___ at a bank. It is her job.', 'works', 'is working', 'work', 'Permanent job → **works**.'],
    ['mc', 'I ___ what you mean.', 'understand', 'am understanding', 'understanding', '**understand** = stative → simple present.'],
    ['fill', 'Look! The bus ___ (come).', ['is coming'], 'Look! → happening now: **is coming**.'],
    ['mc', 'We ___ my parents next weekend.', 'are visiting', 'visit', 'visiting', 'Fixed plan → **are visiting**.'],
    ['fill', 'She usually ___ (walk) to work.', ['walks'], 'usually → habit → **walks**.']],
  use: [
    ['order', 'I am waiting for the bus.', 'am + verb-ing.'],
    ['order', 'What are you doing this weekend?', 'Future plans with -ing.'],
    ['order', 'He usually drinks tea in the morning.', 'Habits → simple present.'],
    ['mc', 'Your friend calls. You are cooking dinner. You say:', "Sorry, I'm cooking dinner right now.", 'Sorry, I cook dinner right now.', 'Sorry, I am cook dinner now.', 'Now → **am cooking**.'],
    ['mc', 'A neighbor asks why you take the bus this week. Your car is in the shop. You say:', "I'm taking the bus because my car is in the shop.", 'I take the bus because my car is in the shop always.', 'I am take the bus.', 'Temporary situation → present continuous.']],
  task: {p: 'Write 2 sentences about your habits and 2 sentences about what is happening in your life now or this week.', models: ['I usually get up at six.', 'I go to church every Sunday.', 'This week I am working late.', 'My son is visiting us right now.']},
  quiz: [
    ['mc', 'Listen! Someone ___ at the door.', 'is knocking', 'knocks', 'knock', 'Listen! → now.'],
    ['mc', 'I ___ coffee. I prefer tea.', "don't like", "am not liking", "not like", '**like** = stative.'],
    ['fill', 'The children ___ (play) soccer now.', ['are playing'], 'now → **are playing**.'],
    ['mc', 'Which is correct?', 'She is staying with her aunt this month.', 'She stays with her aunt this month.', 'She staying with her aunt this month.', 'Temporary → present continuous.']],
  src: [['Are You Learning the Progressive Tenses?', 'https://learningenglish.voanews.com/a/are-you-learning-the-progressive-tenses/3628468.html']]
},

'i-future': {
  why: 'English has several ways to talk about the future. The two most common are **will** and **be going to**. They are often both correct, but each has a special job: quick decisions and promises (will) versus plans and evidence (going to).',
  table: {title: 'Will vs. be going to', head: ['Use', 'Form', 'Example'],
    rows: [['decision made now', '**will**', "The phone's ringing. I**'ll** get it."], ['promise / offer', '**will**', "I**'ll** help you tomorrow."], ['prediction (opinion)', '**will**', 'I think it **will** be a nice day.'], ['plan made before', '**be going to**', "I**'m going to** visit my sister in May."], ['prediction (evidence)', '**be going to**', "Look at the clouds! It**'s going to** rain."]]},
  learn: [
    {h: 'Will + base verb', t: '**Will** is the same for all subjects. In speaking we use **\'ll** (I\'ll, she\'ll). The negative is **won\'t** (will not). Use it for decisions you make at the moment of speaking, promises, offers and opinions about the future.', ex: ["I**'ll** have the chicken, please.", 'I **won\'t** tell anyone. I promise.', 'I think you **will** like this book.']},
    {h: 'Be going to + base verb', t: 'Use **am/is/are going to** for plans you already made and for predictions based on what you can see now. In fast speech it sounds like "gonna".', ex: ['We **are going to** buy a new car next month.', 'She **is going to** have a baby.', 'Watch out! You **are going to** fall!']},
    {h: 'Present continuous for arrangements', t: 'For fixed arrangements with a time and place (appointments, meetings), the present continuous is very common.', ex: ['I **am seeing** the dentist on Tuesday.', 'We **are flying** to Chicago tomorrow.']},
    {h: 'Questions and negatives', t: '**Will** you…? / **Are** you **going to**…? Negatives: won\'t, am not going to.', ex: ['**Will** you call me later?', '**Are** you **going to** watch the game?', "He **isn't going to** come."]}],
  dialog: [['Daughter', 'Dad, what **are** you **going to** do this weekend?'], ['Dad', "I**'m going to** paint the fence. I bought the paint yesterday."], ['Daughter', 'It\'s big. I**\'ll** help you!'], ['Dad', 'Thanks! Look at the sky… it**\'s going to** rain later.'], ['Daughter', 'Then we**\'ll** start early. I**\'ll** be here at eight.'], ['Dad', 'Okay. I**\'ll** make breakfast for us.']],
  more: ["I'm tired. I think I**'ll** go to bed.", 'They **are going to** move to Florida next year.', 'Don\'t worry, it **won\'t** hurt.', 'The store **is going to** close soon. Hurry!', '**Will** you marry me?', 'Next year I **will be** sixty.'],
  mistakes: [['I will to call you.', 'I will call you.', 'No **to** after will.'], ['I going to visit my mom.', "I'm going to visit my mom.", 'Don\'t forget **am/is/are**.'], ['Wait, I am going to help you! (deciding now)', "Wait, I'll help you!", 'A decision made now → **will**.'], ['If it will rain, we stay home.', 'If it rains, we will stay home.', 'After **if**, use the present (see First Conditional).']],
  tips: ['Already decided? → **going to**. Deciding now? → **will**.', 'Use **I\'ll** for offers and promises: I\'ll carry that. I\'ll be there.', 'VOA tip: if you have a choice and both work, use the simplest form.'],
  practice: [
    ['mc', "It's cold in here. ___ close the window.", "I'll", "I'm going", 'I will to', 'Decision now → **I\'ll**.'],
    ['mc', 'We ___ visit Grandma next Saturday. We planned it last week.', 'are going to', 'will', 'going to', 'Plan made before → **are going to**.'],
    ['mc', 'Look at that car! It ___ crash!', "'s going to", 'will', 'is', 'Evidence now → **going to**.'],
    ['fill', 'Don\'t worry. I ___ (not) forget your birthday. (will)', ["won't", 'will not'], 'Promise (negative) → **won\'t**.'],
    ['mc', 'I think the Cowboys ___ win tonight.', 'will', 'are winning', 'win', 'Opinion about the future → **will**.'],
    ['mc', '___ you help me with this box?', 'Will', 'Are', 'Do', 'Request → **Will you**…?']],
  use: [
    ['order', "I'm going to visit my son next week.", 'Plan → am going to.'],
    ['order', "I'll call you when I get home.", 'Promise → will.'],
    ['order', "It's going to rain this afternoon.", 'Evidence → going to.'],
    ['mc', 'At a restaurant, you decide what to eat. You say:', "I'll have the soup, please.", "I'm going to have the soup, please. (decided weeks ago)", 'I have the soup, please will.', 'Decision now → **I\'ll have**.'],
    ['mc', 'Your friend can\'t carry his bags. You offer:', "I'll help you.", "I'm helping you tomorrow.", 'I help you will.', 'Offer → **I\'ll**.']],
  task: {p: 'Write 3 sentences: one plan for next month (going to), one promise (will), and one prediction.', models: ["I'm going to visit my brother in Chicago next month.", "I'll call my mother every Sunday.", 'I think it will be a hot summer.']},
  quiz: [
    ['mc', 'The phone is ringing. — I ___ answer it.', "'ll", 'am going to', 'will to', 'Decision now.'],
    ['mc', 'She bought tickets. She ___ see the concert.', 'is going to', 'will', 'goes to', 'Plan with evidence (tickets).'],
    ['fill', 'I ___ be late, I promise. (negative of will)', ["won't", 'will not'], 'won\'t = will not.'],
    ['mc', 'Which is correct?', 'They are going to move next year.', 'They going to move next year.', 'They will to move next year.', 'be + going to + base verb.']],
  src: [['Fun with Future Tenses', 'https://learningenglish.voanews.com/a/everyday-grammar-fun-with-future-tenses/2935173.html']]
},

'i-compare': {
  why: 'Comparing is part of everyday life: prices, sizes, places, people. **Comparatives** (bigger, more expensive) compare two things. **Superlatives** (the biggest, the most expensive) pick one from a group.',
  table: {title: 'How to compare', head: ['Adjective', 'Comparative (2 things)', 'Superlative (3+)'],
    rows: [['1 syllable: tall', 'tall**er** than', 'the tall**est**'], ['ends in e: nice', 'nice**r**', 'the nice**st**'], ['short vowel + consonant: big', 'bi**gg**er', 'the bi**gg**est'], ['2 syllables in -y: easy', 'eas**ier**', 'the eas**iest**'], ['2+ syllables: expensive', '**more** expensive', 'the **most** expensive'], ['irregular: good / bad / far', 'better / worse / farther', 'the best / the worst / the farthest']]},
  learn: [
    {h: 'Comparatives + than', t: 'Use a comparative and **than** to compare two things. Short adjectives add **-er**; long adjectives use **more**.', ex: ['My car is **older than** yours.', 'This store is **cheaper than** that one.', 'Texas is **bigger than** Korea.']},
    {h: 'Superlatives with the', t: 'Use **the** + **-est** or **the most** to say one thing is at the top of a group. Often followed by **in** (a place) or **of** (a group).', ex: ['He is **the tallest** in the family.', 'This is **the most expensive** car in the shop.', 'It was **the best** day of my life.']},
    {h: 'Spelling rules', t: 'Ending in e → add r / st (large → larger). Short vowel + one consonant → double it (hot → hotter). Consonant + y → ier / iest (happy → happier). For long words, never add -er: "more beautiful", not "beautifuller".', ex: ['It\'s **hotter** today than yesterday.', 'She looks **happier** now.']},
    {h: 'Not as… as / the same as', t: 'Use **as + adjective + as** for things that are equal, and **not as… as** for "less".', ex: ['My son is **as tall as** me now.', 'This phone is **not as expensive as** the new one.']}],
  dialog: [['Salesman', 'This TV is **bigger than** the other one.'], ['Dad', 'Yes, but it\'s **more expensive**, too.'], ['Salesman', "It's **the best** TV in the store. And it\'s **lighter** than the old models."], ['Dad', 'Hmm. Is there anything **cheaper**?'], ['Salesman', "This one is **not as big**, but the picture is **as good as** the expensive one."], ['Dad', "Perfect. That's **the smartest** choice for me."]],
  more: ['Gas is **more expensive** this year.', 'My wife is **the best** cook I know.', 'The second test was **easier than** the first.', 'This is **the worst** traffic I have ever seen.', 'Walking is **slower** but **healthier**.', 'Alaska is **the largest** state in the U.S.'],
  mistakes: [['He is more tall than me.', 'He is taller than me.', 'Short adjectives → **-er**.'], ['This is the most cheap one.', 'This is the cheapest one.', 'Short adjectives → **-est**.'], ['She is gooder than me.', 'She is better than me.', 'good → **better** (irregular).'], ['It is bigger then my house.', 'It is bigger than my house.', 'Compare with **than**, not then.']],
  tips: ['Count syllables: 1 → -er/-est; 3 or more → more/most. For 2 syllables, -y words take -ier; most others take more.', 'Make comparisons stronger with **much / a lot / far**: much bigger, a lot cheaper.', 'VOA tip: far → farther (distance); further also means "more" or "additional".'],
  practice: [
    ['fill', 'An elephant is ___ (heavy) than a horse.', ['heavier'], 'consonant + y → **ier**.'],
    ['mc', 'This is ___ movie I have ever seen.', 'the funniest', 'funnier', 'the most funny', 'Superlative of funny → **the funniest**.'],
    ['mc', 'My new job is ___ than my old job.', 'more interesting', 'interestinger', 'most interesting', 'Long adjective → **more**.'],
    ['fill', 'Today is ___ (bad) than yesterday.', ['worse'], 'bad → **worse**.'],
    ['mc', 'She is as ___ as her mother.', 'tall', 'taller', 'tallest', 'as + base adjective + as.'],
    ['mc', 'Mount Everest is ___ mountain in the world.', 'the highest', 'the higher', 'highest than', 'Superlative + **the**.']],
  use: [
    ['order', 'My house is smaller than your house.', 'adjective-er + than.'],
    ['order', 'This is the most beautiful park in the city.', 'the most + long adjective.'],
    ['order', 'The bus is not as fast as the train.', 'not as… as.'],
    ['mc', 'Shopping for shoes. You want a lower price. You ask:', 'Do you have anything cheaper?', 'Do you have anything more cheap?', 'Do you have the cheaper than?', 'cheap → **cheaper**.'],
    ['mc', 'Tell a friend about your favorite restaurant:', 'It has the best kimchi in town.', 'It has the most good kimchi in town.', 'It has better kimchi in the town of all.', 'good → **the best**.']],
  task: {p: 'Compare two places you have lived (or two cars, two cities). Write 3 sentences: two comparatives and one superlative.', models: ['Houston is bigger than Seoul in area.', 'The weather in Texas is hotter than in Korea.', 'Seoul has the best food I have ever eaten.']},
  quiz: [
    ['mc', 'Your English is ___ than last year!', 'better', 'gooder', 'more good', 'good → **better**.'],
    ['mc', 'That was ___ day of the year.', 'the hottest', 'the hotest', 'hotter', 'hot → **the hottest** (double t).'],
    ['fill', 'This chair is ___ (comfortable) than that one. (two words)', ['more comfortable'], 'Long adjective → **more** comfortable.'],
    ['mc', 'Which is correct?', 'My brother is older than me.', 'My brother is more old than me.', 'My brother is older then me.', 'old → older + **than**.']],
  src: [['Everyday Grammar: Comparatives and Superlatives', 'https://learningenglish.voanews.com/a/everyday-grammar-comparatives-superlatives/2989386.html']]
},

'i-modals': {
  why: '**Should, must** and **have to** help you give advice, follow rules and talk about what is necessary. They are very common at work, at the doctor and in daily instructions.',
  table: {title: 'Advice and obligation', head: ['Word', 'Meaning', 'Example'],
    rows: [['**should / shouldn\'t**', 'advice, a good idea', 'You **should** rest.'], ['**must**', 'strong rule / speaker\'s strong feeling', 'You **must** wear a seatbelt.'], ['**have to / has to**', 'necessary (rule from outside)', 'I **have to** work on Saturday.'], ['**must not (mustn\'t)**', 'forbidden – don\'t do it!', 'You **must not** smoke here.'], ['**don\'t have to**', 'not necessary – you can choose', 'You **don\'t have to** pay. It\'s free.']]},
  learn: [
    {h: 'Should for advice', t: 'Use **should** + base verb to say something is a good idea. **Shouldn\'t** = it\'s not a good idea. VOA calls this "advisability". **Ought to** means the same but is less common.', ex: ['You **should** see a doctor.', 'You **shouldn\'t** drink coffee at night.', '**Should** I call him?']},
    {h: 'Must and have to for necessity', t: 'Both show strong necessity. **Must** is common in rules, signs and when the speaker feels strongly. **Have to** is more common in speaking and shows necessity from outside (a job, the law). **Have to** changes: he **has to**, I **had to** (past).', ex: ['Visitors **must** sign in.', 'I **have to** take this medicine twice a day.', 'She **had to** work late yesterday.']},
    {h: "Must not vs. don't have to", t: 'These look similar but mean very different things! **Must not** = forbidden. **Don\'t have to** = not necessary, but you can if you want.', ex: ['You **must not** park here. (It\'s not allowed.)', 'You **don\'t have to** park here. (There are other places too.)']},
    {h: 'Had better for strong advice', t: '**Had better** (\'d better) + base verb is strong advice, often with a warning.', ex: ["You**'d better** leave now, or you'll miss the bus.", "We**'d better not** be late."]}],
  dialog: [['Doctor', 'Your blood pressure is a little high. You **should** walk every day.'], ['Dad', '**Do** I **have to** take medicine?'], ['Doctor', "Not yet. You **don't have to** take medicine now, but you **must** eat less salt."], ['Dad', '**Should** I stop drinking coffee?'], ['Doctor', "You **shouldn't** drink more than two cups a day."], ['Dad', "Okay. I**'d better** start walking tomorrow!"]],
  more: ['You **should** try this soup. It\'s delicious.', 'All workers **must** wear a helmet.', 'He **has to** get up at 5 for work.', 'You **don\'t have to** bring anything to the party.', 'Children **must not** play near the road.', 'We **had to** wait two hours at the airport.'],
  mistakes: [['You should to rest.', 'You should rest.', 'No **to** after should / must.'], ['He have to work.', 'He has to work.', 'he/she/it → **has to**.'], ["You mustn't come. (meaning: it's not necessary)", "You don't have to come.", '**mustn\'t** = forbidden; **don\'t have to** = not necessary.'], ['I must went yesterday.', 'I had to go yesterday.', 'Past of must/have to → **had to**.']],
  tips: ['For polite advice, soften it: "Maybe you **should**…", "I think you **should**…".', '**Must** has no past form. Use **had to** for the past.', 'Read signs: "Must not" or "No ___ing" = forbidden. "Optional" = don\'t have to.'],
  practice: [
    ['mc', "You look tired. You ___ go to bed early.", 'should', 'must not', "don't have to", 'Advice → **should**.'],
    ['mc', 'It\'s Saturday. I ___ go to work today. I can sleep late!', "don't have to", 'must not', 'have to', 'Not necessary → **don\'t have to**.'],
    ['mc', 'You ___ smoke in the hospital. It\'s against the rules.', 'must not', "don't have to", 'should', 'Forbidden → **must not**.'],
    ['fill', 'She ___ (have to) wear a uniform at work.', ['has to'], 'she → **has to**.'],
    ['mc', 'Yesterday I ___ wait for the plumber all morning.', 'had to', 'must', 'have to', 'Past → **had to**.'],
    ['mc', 'It\'s very cold. You ___ take a jacket.', 'should', 'shouldn\'t', 'mustn\'t', 'Advice → **should**.']],
  use: [
    ['order', 'You should drink more water.', 'should + base verb.'],
    ['order', 'I have to pick up my son at three.', 'have to + base verb.'],
    ['order', "You don't have to pay for parking.", 'Not necessary.'],
    ['mc', 'Your friend has a toothache. You advise:', 'You should see a dentist.', 'You must not see a dentist.', 'You should to see a dentist.', 'Advice → **should** + base verb.'],
    ['mc', 'You explain the rule at a swimming pool:', 'You must take a shower before you swim.', "You don't have to take a shower. (it's the rule)", 'You must taking a shower.', 'Rule → **must** + base verb.']],
  task: {p: 'A friend is starting a new job. Write 3 pieces of advice or rules: one with should, one with have to, and one with don\'t have to.', models: ['You should arrive ten minutes early.', 'You have to wear safety shoes.', "You don't have to bring lunch. There is a cafeteria."]},
  quiz: [
    ['mc', 'Drivers ___ stop at a red light.', 'must', 'should not', "don't have to", 'Rule → **must**.'],
    ['mc', 'The museum is free. You ___ buy a ticket.', "don't have to", "mustn't", 'have to', 'Not necessary.'],
    ['fill', 'You ___ eat so much sugar. It\'s bad for you. (negative advice)', ["shouldn't", 'should not'], 'Negative advice → **shouldn\'t**.'],
    ['mc', 'Which is correct?', 'My father has to take pills every day.', 'My father have to take pills every day.', 'My father must to take pills every day.', 'he → **has to** + base verb.']],
  src: [['You Had Better Learn Modals!', 'https://learningenglish.voanews.com/a/everyday-grammar-you-had-better-learn-modals/2865365.html']]
},

'i-countable': {
  why: 'In English, nouns are either **countable** (one apple, two apples) or **uncountable** (rice, water, advice). This changes which words you use: a/an, many/much, few/little. Many words that are countable in other languages are uncountable in English.',
  table: {title: 'Countable vs. uncountable', head: ['', 'Countable', 'Uncountable'],
    rows: [['Examples', 'apple, car, friend, dollar', 'water, rice, money, advice, information'], ['a / an', '**an** apple', '(no a/an) **some** water'], ['Plural', 'two apple**s**', 'no plural (✗ waters, ✗ advices)'], ['Questions', 'How **many** apples?', 'How **much** water?'], ['Small amount', '**a few** friends', '**a little** sugar'], ['Large amount', '**many** cars / **a lot of** cars', '**much** time / **a lot of** time']]},
  learn: [
    {h: 'Countable nouns', t: 'Countable nouns are separate things you can count. They have singular and plural forms and can take **a/an** and numbers.', ex: ['I have **two brothers**.', 'There is **a bank** near here.', 'How **many** people came?']},
    {h: 'Uncountable nouns', t: 'Uncountable nouns are liquids, materials, very small things (rice, sugar, sand), abstract ideas (love, advice, news) and groups of things (furniture, luggage, money, mail). They are always singular and never take a/an.', ex: ['Can I have some **water**?', 'She gave me good **advice**.', 'The **news is** good. (news = singular)']},
    {h: 'Many / much, a few / a little', t: 'Use **many** and **a few** with countable nouns, **much** and **a little** with uncountable nouns. **A lot of**, **some** and **any** work with both. **Much** is mostly used in questions and negatives.', ex: ['We don\'t have **much time**.', 'I have **a few questions**.', 'Add **a little salt**.']},
    {h: 'Counting uncountable things', t: 'To count uncountable nouns, use a container or unit word: **a cup of** coffee, **a piece of** advice, **a loaf of** bread, **a bottle of** water, **a slice of** pizza, **a grain of** rice.', ex: ['Two **cups of** coffee, please.', 'Let me give you **a piece of advice**.', 'I bought **a loaf of** bread.']}],
  dialog: [['Wife', 'Do we need anything from the store?'], ['Dad', 'We need **some rice** and **a few eggs**.'], ['Wife', 'How **many** eggs?'], ['Dad', 'A dozen. And we don\'t have **much milk**.'], ['Wife', 'Okay. Is there **any bread**?'], ['Dad', 'Just **a little**. Get **a loaf of** bread, too. Oh, and **a bag of** apples!']],
  more: ['How **much money** do you need?', 'There are **a lot of cars** on the road today.', 'Can you give me **some information**?', 'I have **a few friends** in Dallas.', 'We have **too much furniture**.', 'There isn\'t **any coffee** left.'],
  mistakes: [['Can you give me an advice?', 'Can you give me some advice?', 'advice is uncountable → no **an**.'], ['I need some informations.', 'I need some information.', 'Uncountable → no **-s**.'], ['How much people are there?', 'How many people are there?', 'people is countable → **many**.'], ['The news are good.', 'The news is good.', '**news** is uncountable and singular.']],
  tips: ['Words that surprise learners (uncountable in English): advice, information, news, homework, furniture, luggage, money, traffic, weather, work, equipment.', '**Few / little** (no "a") sound negative: I have **few** friends = almost none. **A few / a little** sound positive.', 'Some nouns are both: **a coffee** (a cup) / I like **coffee** (in general); **a chicken** (the animal) / **chicken** (the meat).'],
  practice: [
    ['mc', 'How ___ money do you have?', 'much', 'many', 'a few', 'money → uncountable → **much**.'],
    ['mc', 'I have ___ friends from work coming tonight.', 'a few', 'a little', 'much', 'friends → countable → **a few**.'],
    ['mc', 'Can you give me ___ information about the class?', 'some', 'an', 'many', 'Uncountable → **some**.'],
    ['fill', 'Would you like a ___ of tea? (cup/piece)', ['cup'], '**a cup of** tea.'],
    ['mc', 'There ___ a lot of traffic today.', 'is', 'are', 'were many', 'traffic = uncountable → **is**.'],
    ['mc', 'We don\'t have ___ chairs. We need two more.', 'enough', 'much', 'a little', '**enough** works with both; much is for uncountable.']],
  use: [
    ['order', 'How many children do you have?', 'Countable → how many.'],
    ['order', "We don't have much time.", 'Uncountable → much.'],
    ['order', 'Can I have a glass of water?', 'Container word + of.'],
    ['mc', 'You need help choosing a car. You ask your friend:', 'Can you give me some advice?', 'Can you give me an advice?', 'Can you give me some advices?', 'advice → uncountable.'],
    ['mc', 'At a café, you order:', 'Two cups of coffee, please.', 'Two coffees cup, please.', 'Two cup of coffees, please.', 'number + **cups of** + coffee.']],
  task: {p: 'Write your shopping list as 3 sentences. Use some, a few, a little, and a container word (a bag of, a bottle of…).', models: ['I need a bag of rice.', 'I need a few onions and some garlic.', 'I need a little sugar and two bottles of water.']},
  quiz: [
    ['mc', 'There isn\'t ___ milk in the fridge.', 'much', 'many', 'a few', 'Uncountable + negative → **much**.'],
    ['mc', 'Which is correct?', 'My luggage is heavy.', 'My luggages are heavy.', 'My luggage are heavy.', 'luggage → uncountable, singular.'],
    ['fill', 'I bought a ___ of bread. (loaf/cup)', ['loaf'], '**a loaf of** bread.'],
    ['mc', 'How ___ eggs do we need?', 'many', 'much', 'little', 'eggs → countable → **many**.']],
  src: [['Understanding Noncount Nouns', 'https://learningenglish.voanews.com/a/everyday-grammar-understanding-noncount-nouns/3193621.html']]
},

'i-conditional1': {
  why: 'The **first conditional** talks about real possibilities in the future: if this happens, that will happen. You use it for plans, warnings, promises and advice. VOA calls these "real conditionals".',
  table: {title: 'First conditional', head: ['If clause (condition)', 'Result clause'],
    rows: [['If + **present simple**', '**will** + base verb'], ['If it **rains**,', 'we **will stay** home.'], ['If you **hurry**,', 'you **won\'t miss** the bus.'], ['**Unless** you hurry, (= if you don\'t)', 'you **will miss** the bus.']]},
  learn: [
    {h: 'If + present, will + verb', t: 'The **if** clause uses the **present simple**, even though it is about the future. The result uses **will** (or won\'t). Never use will after if.', ex: ['If you **study**, you **will pass**.', 'If I **see** him, I**\'ll tell** him.', 'If it **doesn\'t rain**, we**\'ll have** a picnic.']},
    {h: 'Two orders', t: 'You can put the if clause first (with a comma) or second (no comma). The meaning is the same.', ex: ['If you need help, call me.', 'Call me if you need help.']},
    {h: 'Unless = if not', t: '**Unless** means "if… not". It is common in warnings.', ex: ['**Unless** you leave now, you\'ll be late.', 'I won\'t go **unless** you come with me.']},
    {h: 'Other result forms', t: 'The result can also be an order, advice or a possibility: **can, may, might, should**, or an imperative. VOA also notes "zero conditional" for things that are always true: If you heat ice, it **melts**.', ex: ['If you feel sick, **stay** home.', 'If it\'s sunny, we **might** go fishing.', 'If you heat water to 100°C, it **boils**.']}],
  dialog: [['Son', 'Dad, can I borrow the car tonight?'], ['Dad', 'If you **wash** it tomorrow, you **can** take it.'], ['Son', 'Deal! I**\'ll** be home by eleven.'], ['Dad', "If you**'re** late, I**'ll** worry. Text me **if** there**'s** a problem."], ['Son', 'I will. **Unless** there**\'s** traffic, I**\'ll** be back early.'], ['Dad', 'Okay. And **if** you **see** Grandma, **say** hello!']],
  more: ['If I **get** the job, I**\'ll buy** a new car.', 'You**\'ll feel** better if you **sleep**.', 'If the store **is** closed, we**\'ll go** tomorrow.', 'What **will** you **do** if it **snows**?', 'If you **don\'t hurry**, you**\'ll miss** the train.', 'I won\'t call **unless** it\'s important.'],
  mistakes: [['If it will rain, we will stay home.', 'If it rains, we will stay home.', 'After **if**, use the present.'], ['If you will need help, call me.', 'If you need help, call me.', 'No will after **if**.'], ['Unless you don\'t hurry, you\'ll be late.', 'Unless you hurry, you\'ll be late.', '**Unless** already means "if not".'], ['If I see her I tell her tomorrow.', 'If I see her, I\'ll tell her tomorrow.', 'Future result → **will**.']],
  tips: ['Remember: **"If" + present, "will" in the other part.**', 'Use it for warnings and deals with family: "If you finish your homework, you can watch TV."', 'Words like **when, as soon as, before, after** work the same way: When I **get** home, I**\'ll** call you.'],
  practice: [
    ['mc', 'If it ___ tomorrow, we will cancel the game.', 'rains', 'will rain', 'rained', 'If + **present**.'],
    ['mc', 'If you mix red and white, you ___ pink.', 'get', 'got', 'will got', 'Always true (zero conditional) → present.'],
    ['fill', 'If you ___ (not / hurry), you will miss the bus.', ["don't hurry", 'do not hurry'], 'If + present negative.'],
    ['mc', 'I\'ll call you ___ I get to the airport.', 'when', 'will', 'unless', 'Time clause → **when** + present.'],
    ['mc', '___ you practice, you won\'t improve.', 'Unless', 'If', 'When', 'If you don\'t practice = **Unless** you practice.'],
    ['fill', 'If she studies hard, she ___ (pass) the test.', ["will pass", "'ll pass"], 'Result → **will** + base verb.']],
  use: [
    ['order', 'If you need help, call me.', 'If + present, imperative.'],
    ['order', "I'll be happy if you come to dinner.", 'Result first, no comma.'],
    ['order', "Unless you leave now, you'll be late.", 'Unless = if not.'],
    ['mc', 'Your son wants to play video games. You say:', 'If you finish your homework, you can play.', 'If you will finish your homework, you play.', 'If you finished homework, you can play.', 'If + present, **can** + base verb.'],
    ['mc', 'A coworker isn\'t sure about the weather for the picnic. You say:', "If it rains, we'll eat inside.", "If it will rain, we eat inside.", "If it rained, we'll eat inside.", 'If + present, will.']],
  task: {p: 'Write 3 first-conditional sentences about your plans or your family (If…, …will…).', models: ['If the weather is nice on Saturday, I will go fishing.', 'If my son visits, we will cook bulgogi.', "Unless I'm tired, I'll watch the game tonight."]},
  quiz: [
    ['mc', 'If you ___ that button, the machine will stop.', 'press', 'will press', 'pressed', 'If + present.'],
    ['mc', 'We\'ll go to the beach if the weather ___ nice.', 'is', 'will be', 'be', 'if + present.'],
    ['fill', 'If I see him, I ___ (tell) him the news.', ["will tell", "'ll tell"], 'Result → will.'],
    ['mc', 'Which means "If you don\'t call me"?', 'Unless you call me', 'Unless you don\'t call me', 'If you call me', '**Unless** = if not.']],
  src: [['Everyday Grammar: Introducing Conditionals', 'https://learningenglish.voanews.com/a/everyday-grammar-introducing-conditionals/2778457.html']]
},

'i-passive': {
  why: 'In the **passive voice**, the subject receives the action: "My wallet **was stolen**." Use it when the action is more important than the person who did it, or when you don\'t know who did it. You see it in news, signs, instructions and forms.',
  table: {title: 'Active and passive', head: ['', 'Active', 'Passive (be + past participle)'],
    rows: [['Present', 'They **clean** the room daily.', 'The room **is cleaned** daily.'], ['Past', 'Someone **stole** my car.', 'My car **was stolen**.'], ['With by', 'Dickens **wrote** the book.', 'The book **was written by** Dickens.'], ['Question', 'Did they fix it?', '**Was** it **fixed**?']]},
  learn: [
    {h: 'Form: be + past participle', t: 'Choose the right form of **be** for the time (is/are, was/were), then add the **past participle** (cleaned, made, written, built).', ex: ['English **is spoken** here.', 'These cars **are made** in Japan.', 'The bridge **was built** in 1950.']},
    {h: 'Why use the passive?', t: 'Use it when the person doing the action is unknown, unimportant or obvious. VOA gives the example: "My wallet was stolen" – you don\'t know who did it.', ex: ['My wallet **was stolen**.', 'The mail **is delivered** at noon.', 'Three people **were hurt** in the accident.']},
    {h: 'Adding by + the doer', t: 'If you want to say who did the action, add **by**. Only add it when it is important or new information.', ex: ['This house **was designed by** my father.', 'The song **was sung by** Elvis.']},
    {h: 'Negatives and questions', t: 'Negative: be + not + participle. Question: be first.', ex: ['The package **wasn\'t delivered**.', '**Is** breakfast **included**?', '**Were** you **invited** to the party?']}],
  dialog: [['Hotel clerk', 'Welcome! Your room **is cleaned** every morning.'], ['Dad', 'Great. **Is** breakfast **included**?'], ['Hotel clerk', 'Yes. It **is served** from six to ten.'], ['Dad', 'And **was** my reservation **confirmed**? I booked online.'], ['Hotel clerk', 'Yes, it **was confirmed** yesterday. Your key **is** already **made**.'], ['Dad', 'Wonderful. Thank you!']],
  more: ['Rice **is grown** in many parts of Asia.', 'The windows **were broken** by the storm.', 'Our order **was delivered** late.', 'Cell phones **are not allowed** in class.', 'When **was** this church **built**?', 'The meeting **was canceled**.'],
  mistakes: [['The car was wash yesterday.', 'The car was washed yesterday.', 'Use the **past participle** (washed).'], ['The letter written by my son.', 'The letter was written by my son.', 'Don\'t forget **be**.'], ['English is speak in many countries.', 'English is spoken in many countries.', 'speak → **spoken** (participle).'], ['I was born in 1960 by my mother.', 'I was born in 1960.', 'Don\'t add **by** when it is obvious.']],
  tips: ['Most of the time, active sentences are clearer and stronger. Use the passive for a reason (unknown doer, focus on the result).', 'Common passive phrases to know: **I was born**, **It is made of…**, **is located in**, **is closed on Sundays**, **is not allowed**.', 'News headlines often drop be: "Bridge Closed After Storm" = The bridge **was closed**.'],
  practice: [
    ['mc', 'This cheese ___ in France.', 'is made', 'makes', 'is make', 'Passive present → **is made**.'],
    ['mc', 'The thief ___ by the police yesterday.', 'was caught', 'caught', 'is caught', 'Passive past → **was caught**.'],
    ['fill', 'The windows ___ (clean) every week. (passive, present)', ['are cleaned'], 'windows → plural → **are cleaned**.'],
    ['mc', 'My grandfather\'s house ___ in 1920.', 'was built', 'built', 'is built', 'Past + passive → **was built**.'],
    ['fill', 'This book was ___ (write) by a famous doctor.', ['written'], 'write → **written**.'],
    ['mc', '___ the package delivered yesterday?', 'Was', 'Did', 'Is', 'Passive question → **Was**.']],
  use: [
    ['order', 'My bike was stolen last night.', 'was + past participle.'],
    ['order', 'Spanish is spoken in Mexico.', 'is + past participle.'],
    ['order', 'The store is closed on Sundays.', 'Signs often use the passive.'],
    ['mc', 'You report to the police. You don\'t know who took your car. You say:', 'My car was stolen.', 'Someone stolen my car.', 'My car stole.', 'Unknown doer → passive **was stolen**.'],
    ['mc', 'You ask the hotel about breakfast:', 'Is breakfast included?', 'Does breakfast include?', 'Is breakfast include?', 'Passive question: **Is** + participle.']],
  task: {p: 'Write 3 passive sentences: about where something is made, when a building was built, and a rule (is not allowed).', models: ['My phone was made in Korea.', 'Our church was built in 1985.', 'Smoking is not allowed in the building.']},
  quiz: [
    ['mc', 'Coffee ___ in Brazil.', 'is grown', 'grows by', 'is grow', 'Passive → **is grown**.'],
    ['mc', 'The letters ___ yesterday.', 'were sent', 'was sent', 'are sent', 'Plural + past → **were sent**.'],
    ['fill', 'I was ___ (bear) in Busan.', ['born'], 'Fixed phrase: **I was born**.'],
    ['mc', 'Which is passive?', 'The cake was made by my wife.', 'My wife made the cake.', 'My wife is making the cake.', 'be + past participle → passive.']],
  src: [['Using the Passive Voice', 'https://learningenglish.voanews.com/a/using-the-passive-voice/3247545.html']]
}
});

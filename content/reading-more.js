/* READING PASSAGES, set 2 — original texts written for this app (1.26.0).
   Same format as reading.js: in qs the first choice is the correct one (the app shuffles them).
   The Spanish and Korean titles and helpful words are at the end of the file. */
window.CONTENT = window.CONTENT || {};
CONTENT.reading = (CONTENT.reading || []).concat([
// ---------- Beginner ----------
{id: 'r-b10', lv: 'B', title: 'The Lost Keys', text: `Mr. Lee is ready to go to work, but he cannot find his keys. He looks on the table. They are not there. He looks in his coat. They are not there. He looks under the sofa. He finds a pen and one sock, but no keys.

"Did you check the kitchen?" his wife asks.

Mr. Lee opens the refrigerator to get some water. The keys are next to the milk! Last night he came home with bags of food. He put everything in the refrigerator, and the keys went in too.

Now the keys are very cold, and Mr. Lee is laughing.`,
gloss: [['ready', 'prepared to do something'], ['sofa', 'a long, soft seat for two or more people'], ['refrigerator', 'a cold box in the kitchen for food']],
qs: [['What does Mr. Lee find under the sofa?', 'A pen and a sock', 'His keys and a pen', 'A sock and a bag'], ['Where are the keys?', 'In the refrigerator', 'In his coat', 'On the kitchen table'], ['Why were the keys there?', 'He put them away with the food', 'His wife put them there', 'He wanted to keep them safe'], ['How does Mr. Lee feel at the end?', 'He thinks it is funny', 'He is angry with himself', 'He is still worried']]},
{id: 'r-b11', lv: 'B', title: 'Sunday Morning', text: `On Sunday, my family goes to church. We leave the house at ten o'clock. My wife drives, and I sit next to her. Our grandson sits in the back with his toy car.

At church, we sing three songs and listen to the pastor. Some of the English words are hard for me, so I write them in a small notebook. At home, I look them up.

After church, everyone eats lunch together. Today there is soup, salad, and rice cakes. I talk to a new man. His name is Carlos. He moved here last month. I ask him, "Do you like it here?" He smiles and says, "Yes, but I miss my mother's cooking."

Next Sunday, he will sit with us.`,
gloss: [['pastor', 'the leader of a church'], ['notebook', 'a book with empty pages for writing'], ['look up', 'find information about a word'], ['miss', 'feel sad because someone or something is not with you']],
qs: [['Who drives to church?', 'His wife', 'His grandson', 'Carlos'], ['What does the writer do with hard words?', 'He writes them in a notebook', 'He asks the pastor about them', 'He looks them up on his phone in church'], ['When did Carlos move here?', 'Last month', 'Last Sunday', 'Last year'], ['What does Carlos miss?', 'His mother\'s food', 'The church in his old town', 'His friends']]},
{id: 'r-b12', lv: 'B', title: 'The Bus Is Late', text: `Anna is waiting for the number 12 bus. It usually comes at 8:10. Now it is 8:25, and there is no bus.

It is cold, and Anna has a meeting at nine. An old man is waiting too. He has a big red umbrella. "The bus is always late when it rains," he says.

Anna calls her office. "I'm sorry," she says. "My bus is late. I will be there at 9:15."

"No problem," says her boss. "The meeting is at ten today. Didn't you get my email?"

Anna looks at her phone. The email is there. She smiles, and then she sees the bus.`,
gloss: [['meeting', 'a time when people come together to talk about work'], ['umbrella', 'you hold it over your head when it rains'], ['boss', 'the person who tells workers what to do']],
qs: [['What time does the bus usually come?', 'At 8:10', 'At 8:25', 'At 9:00'], ['How is the weather?', 'Cold and rainy', 'Warm and sunny', 'Cold and dry'], ['What time is the meeting today?', 'At ten', 'At nine', 'At 9:15'], ['What did Anna not do?', 'Read the email from her boss', 'Call her office about the late bus', 'Wait for the bus']]},
{id: 'r-b13', lv: 'B', title: 'My Neighbor Rosa', text: `Rosa lives next door to us. She is seventy-two years old, and she lives with two cats. Their names are Salt and Pepper. Salt is white, and Pepper is black.

Rosa loves flowers. Every morning she works in her garden. In summer she has red roses and yellow sunflowers. Sometimes she gives us tomatoes, too.

Last week Rosa hurt her foot. She could not walk well, so I helped her. I watered her flowers every evening, and my wife cooked for her. Rosa said, "You are good neighbors."

Yesterday she came to our door. Her foot was better. She had a big apple pie in her hands. It was still warm!`,
gloss: [['next door', 'in the next house'], ['hurt', 'gave pain to a part of the body'], ['water', 'to give water to plants']],
qs: [['What color is Pepper?', 'Black', 'White', 'Red'], ['What does Rosa do every morning?', 'She works in her garden', 'She bakes a pie', 'She walks with her cats'], ['Who cooked for Rosa?', 'The writer\'s wife', 'The writer and Carlos', 'Rosa\'s daughter'], ['Why did Rosa bring a pie?', 'To say thank you', 'To ask for help', 'To sell it']]},
{id: 'r-b14', lv: 'B', title: 'At the Restaurant', text: `Tom and his daughter are at a small restaurant. It is her birthday. She is ten today.

The waiter comes to the table. "Are you ready to order?" he asks.

"I would like the chicken with rice," says Tom. "And for you, Mia?"

"Spaghetti, please," says Mia. "No onions!"

The food comes after fifteen minutes. Mia's spaghetti is good, but there are onions on it. Tom calls the waiter and tells him.

"I am so sorry," says the waiter. He takes the plate and brings a new one. Then the lights go off. The waiter comes back with a small cake and one candle. All the people in the restaurant sing.

"The cake is free," the waiter says. "And it has no onions."`,
gloss: [['waiter', 'a man who brings food in a restaurant'], ['order', 'ask for food in a restaurant'], ['candle', 'a stick that gives light when it burns']],
qs: [['How old is Mia?', 'Ten', 'Fifteen', 'Twelve'], ['What was wrong with Mia\'s food?', 'It had onions', 'It was cold', 'It came too late'], ['What did the waiter do first about the problem?', 'He brought a new plate', 'He gave them their money back', 'He turned off the lights'], ['How much did the cake cost?', 'Nothing', 'Ten dollars', 'The same as the spaghetti']]},
{id: 'r-b15', lv: 'B', title: 'The New Phone', text: `My son gave me a new phone. My old phone had big buttons. The new one has no buttons at all! I just touch the glass.

At first, I did not like it. I called my friend Jin by mistake three times in one day. The third time, he said, "You must really miss me!"

My son showed me how to make the letters bigger. Now I can read without my glasses. He also showed me the camera. I take pictures of my lunch, my garden, and my dog.

Last night I called my sister in Korea. I could see her face, and she could see mine. We talked for an hour. Now I like my new phone very much.`,
gloss: [['button', 'a small part that you push'], ['by mistake', 'not because you wanted to'], ['glasses', 'you wear them to see better']],
qs: [['How is the new phone different?', 'It has no buttons', 'It has bigger buttons', 'It has no camera'], ['Why did he call Jin three times?', 'By mistake', 'To show him the phone', 'Because he missed him'], ['Why can he read without glasses now?', 'The letters are bigger', 'His eyes are better', 'His son reads to him'], ['What did he do last night?', 'He had a video call with his sister', 'He took many pictures of his garden', 'He went to see his sister in Korea']]},
{id: 'r-b16', lv: 'B', title: 'The Library Card', text: `Yesterday I went to the city library for the first time. It is a big building near the park. A woman at the desk helped me.

"Do you live in this city?" she asked. I showed her a letter with my name and address. She gave me a library card. It was free!

With the card, I can take home ten books for three weeks. I can also use the computers. On Tuesday nights there is an English class. That is free, too.

I took two books home. One is a cookbook with many pictures. The other is a children's book about a bear. My granddaughter says it is too easy for me. But last night I read all of it, and I understood every word.`,
gloss: [['address', 'the number and street where you live'], ['cookbook', 'a book that tells you how to make food'], ['free', 'you do not pay for it']],
qs: [['What did he show the woman?', 'A letter with his address', 'His library card from another city', 'A picture of his house'], ['How long can he keep the books?', 'Three weeks', 'Ten days', 'Two weeks'], ['When is the English class?', 'On Tuesday nights', 'On Saturday mornings', 'Every day'], ['How did he do with the bear book?', 'He understood all of it', 'It was too hard for him', 'He did not finish it']]},
{id: 'r-b17', lv: 'B', title: 'Making Kimchi', text: `Every November my family makes kimchi together. It is a lot of work, but it is fun.

First, we cut the cabbages and put salt on them. We wait for many hours. Then we wash the cabbages three times. My mother makes the red sauce with pepper, garlic, ginger, and fish sauce. She never uses a recipe. She just tastes it and says, "More garlic."

Next, we put on gloves and cover every leaf with the sauce. My brother always gets some on his nose.

We put the kimchi in big boxes and give some to our neighbors. We also eat some right away with hot pork. After one day of work, we have kimchi for the winter.`,
gloss: [['cabbage', 'a round vegetable with many leaves'], ['sauce', 'a thick liquid that gives food more taste'], ['recipe', 'a list of steps for making food'], ['gloves', 'you wear them on your hands']],
qs: [['What do they do first?', 'Cut and salt the cabbages', 'Make the red sauce with garlic', 'Wash the cabbages'], ['How does the mother know the sauce is right?', 'She tastes it', 'She reads a recipe', 'She asks her son'], ['Why do they wear gloves?', 'To put sauce on the leaves', 'To wash the cabbages three times', 'To carry the boxes'], ['Who gets some of the kimchi?', 'The neighbors', 'The teachers', 'The people at work']]},
{id: 'r-b18', lv: 'B', title: 'A Snow Day', text: `Ben woke up and looked out the window. Everything was white. There was snow on the cars, the trees, and the road.

His mother was listening to the radio. "No school today!" she said. Ben was very happy.

He put on his boots, his coat, and his hat. His friend Lily came over, and they made a big snowman. They used two stones for the eyes and a carrot for the nose. Ben put his father's old hat on it.

At noon they went inside and drank hot chocolate. When they looked out again, the snowman had no nose! A rabbit was sitting in the snow, and it was eating the carrot.`,
gloss: [['boots', 'big shoes for rain or snow'], ['stone', 'a small piece of rock'], ['carrot', 'a long orange vegetable']],
qs: [['How did Ben\'s mother know there was no school?', 'From the radio', 'From a teacher', 'From Lily'], ['What did they use for the eyes?', 'Two stones', 'Two buttons', 'Two carrots'], ['Whose hat did the snowman wear?', 'Ben\'s father\'s', 'Ben\'s', 'Lily\'s'], ['What happened to the snowman\'s nose?', 'A rabbit ate it', 'It fell in the snow', 'Ben took it inside']]},
{id: 'r-b19', lv: 'B', title: 'The Yard Sale', text: `On Saturday, we had a yard sale. We put old things in front of our house: books, cups, a lamp, and two chairs. Everything was cheap.

A young woman looked at the lamp. "How much is it?" she asked.

"Five dollars," I said.

"Can you take three?" she asked.

"Four," I said. She gave me four dollars and took the lamp.

At the end of the day, we had sixty dollars. But one thing was gone, and we did not want to sell it. It was my husband's favorite coffee cup! He sold it by mistake for fifty cents.

On Sunday, he went to another yard sale. He came home with a new cup. It cost him two dollars.`,
gloss: [['yard sale', 'a sale of used things in front of a house'], ['cheap', 'not costing much money'], ['favorite', 'the one you like best']],
qs: [['How much did the woman pay for the lamp?', 'Four dollars', 'Three dollars', 'Five dollars'], ['How much money did they make?', 'Sixty dollars', 'Fifty dollars', 'Sixteen dollars'], ['Who sold the coffee cup?', 'The writer\'s husband', 'The writer', 'A young woman'], ['What did the husband do on Sunday?', 'He bought another cup', 'He found his old cup', 'He sold two more cups']]},
// ---------- Intermediate ----------
{id: 'r-i10', lv: 'I', title: 'The Wrong Train', text: `Daniel had taken the same train to work for six years, so he no longer looked at the signs. One Monday morning he sat down, opened his book, and started to read. The story was so interesting that he did not look up for forty minutes.

When he finally raised his head, he saw fields and cows instead of tall buildings. "Excuse me," he asked the woman beside him, "is this the train to the city?"

"No," she said. "This one goes to the coast. The city train leaves from platform four now. They changed it on Saturday."

Daniel got off at the next station, a tiny place with one bench and a coffee stand. The next train back would not come for an hour. He called his manager, who laughed and told him to take the morning off.

So Daniel bought a coffee, sat in the sun, and finished his book. Later he said it was the best Monday he had had in years. He still takes the train every day, but now he reads the sign first and the book second.`,
gloss: [['platform', 'the place where you get on a train'], ['coast', 'the land next to the sea'], ['bench', 'a long seat, often outdoors'], ['take time off', 'not work for some time']],
qs: [['Why did Daniel take the wrong train?', 'The platform had changed and he did not read the sign', 'The woman beside him gave him bad directions', 'He was late for work and ran to the first train he saw'], ['When did he notice his mistake?', 'When he saw fields and cows', 'When the train reached the coast', 'When his manager called him'], ['How did his manager react?', 'He laughed and gave him the morning off', 'He was angry and asked him to work late', 'He told him to take a taxi'], ['What did Daniel change after that day?', 'He checks the sign before he reads', 'He stopped reading on the train', 'He takes a later train on Mondays']]},
{id: 'r-i11', lv: 'I', title: 'Grandmother\'s Recipe', text: `When my grandmother died, she left me a small wooden box. Inside were more than a hundred recipe cards, written by hand. Some were so old that the ink was almost gone.

I decided to cook one recipe every Sunday. The first was her famous chicken soup. I followed the card carefully, but the soup did not taste like hers. I tried again the next week, and again the week after. Something was missing.

Finally, I called my aunt. "Did you roast the bones first?" she asked. The card did not say anything about roasting. My aunt laughed. "Of course it doesn't. Your grandmother never wrote down her secrets. She told us that a recipe is only half of the dish. The other half is standing next to the cook."

That Sunday, my aunt came over and stood next to me. She showed me how brown the bones should be and how to listen to the pot. When we finally tasted the soup, neither of us said anything for a moment.

Now I write down what I learn on the back of each card. I don't want my own grandchildren to call three people to make a pot of soup.`,
gloss: [['ink', 'the colored liquid in a pen'], ['roast', 'cook in an oven or over a fire'], ['missing', 'not there'], ['secret', 'something that only a few people know']],
qs: [['What was wrong with the first soups?', 'They did not taste like the grandmother\'s', 'They were made with the wrong meat', 'They were cooked for too long'], ['What was not written on the card?', 'To roast the bones first', 'To use a whole chicken', 'To cook it only on Sundays'], ['What did the grandmother mean by "the other half is standing next to the cook"?', 'You learn to cook by being with someone who knows how', 'Cooking is easier when two people do the work', 'A good cook has a secret and never writes down any recipes'], ['Why does the writer add notes to the cards?', 'So the family can make the dishes more easily', 'Because the old ink is becoming hard to read', 'Because the aunt asked for a copy']]},
{id: 'r-i12', lv: 'I', title: 'When the Lights Went Out', text: `At 7:40 on a hot August evening, every light on Maple Street went out. Air conditioners stopped, televisions turned black, and for a few seconds there was complete silence.

Then doors began to open. People stepped outside with flashlights and candles to ask each other what had happened. A man listening to a car radio said that a storm had damaged the power lines and that repairs would take until morning.

Mrs. Alvarez was worried about the ice cream in her freezer. "It will all melt," she said, "so somebody has to eat it." She put six boxes on a table in her yard. Another family brought paper cups. Someone else carried out a grill and cooked the meat that would have gone bad.

By nine o'clock there were almost forty people on the street. Children who usually played video games were chasing each other in the dark. Two men discovered that they had lived across from each other for eleven years and had grown up in the same town.

The power came back at 2 a.m., when most people were asleep. The next week, someone put a note on every door: "Last Friday of August, 7:40 p.m. Lights off, ice cream out." It has happened every summer since.`,
gloss: [['flashlight', 'a small electric light that you carry'], ['power line', 'a wire that carries electricity'], ['melt', 'change from solid to liquid because of heat'], ['go bad', 'become unsafe or unpleasant to eat']],
qs: [['What caused the power to go out?', 'A storm damaged the lines', 'Too many people used air conditioners', 'Workers were repairing the street'], ['Why did Mrs. Alvarez share her ice cream?', 'It was going to melt', 'It was her birthday', 'She had bought it for a party'], ['What did the two men learn?', 'They came from the same town', 'They worked for the same company', 'They had gone to the same church'], ['What does the note on the doors show?', 'The neighbors decided to repeat the evening every year', 'The power company was planning another repair for next year', 'Mrs. Alvarez wanted her boxes back']]},
{id: 'r-i13', lv: 'I', title: 'An Email to the Landlord', text: `Subject: Kitchen sink in Apartment 3B

Dear Ms. Porter,

I am writing about a problem in our apartment. Since last Thursday, water has been leaking from the pipe under the kitchen sink. At first it was only a few drops, so I put a bowl under it. Now the bowl fills up in about four hours, and the wood at the bottom of the cabinet is getting soft.

I called the office on Friday and left a message, but nobody has called me back. I understand that you are busy, but I am worried that the water will damage the apartment below ours.

Could you please send a plumber this week? I am home after four o'clock on weekdays and all day on Saturday. If the plumber needs to come earlier, please let me know one day before, and I will ask my neighbor to open the door.

I have attached three photos so that you can see the leak and the cabinet.

Thank you for your help. I look forward to hearing from you.

Sincerely,
Min-ho Park
Apartment 3B`,
gloss: [['landlord', 'a person who owns a home and rents it to others'], ['leak', 'when water comes out through a hole'], ['plumber', 'a person who repairs water pipes'], ['attach', 'add a file or photo to an email']],
qs: [['What is the main purpose of the email?', 'To ask for a repair', 'To complain about a neighbor', 'To say he is moving out'], ['How has the problem changed?', 'The leak has become worse', 'The leak has moved to another room', 'The leak stops at night'], ['What did he do on Friday?', 'He left a phone message', 'He called a plumber', 'He took photos of the cabinet'], ['When can the plumber come without telling him first?', 'On Saturday', 'On Monday morning', 'On Friday at noon']]},
{id: 'r-i14', lv: 'I', title: 'The Piano in the Station', text: `Three years ago, the city put an old piano in the main train station. A sign on it said, "Play me." Some people thought it was a bad idea. They were sure that it would be noisy, or that someone would break it within a week.

For the first few days, people only walked past and looked. Then a boy of about twelve sat down and played a simple tune. A few travelers stopped. When he finished, they clapped, and his face turned red.

After that, the piano was almost never quiet. A nurse played for ten minutes every morning on her way home from the night shift. A homeless man, who had once been a music teacher, played in the afternoons and began giving free lessons to anyone who asked. One evening a woman played a love song while her boyfriend, who had just gotten off a train, got down on one knee.

The piano has been repaired twice, but not because anyone attacked it. It was simply played too much. When the city asked last month whether it should stay, more than four thousand people sent an answer. All but nineteen of them said yes.`,
gloss: [['tune', 'a series of musical notes'], ['clap', 'hit your hands together to show you liked something'], ['night shift', 'working hours during the night'], ['homeless', 'without a place to live']],
qs: [['What did some people think at first?', 'That the piano would be broken', 'That nobody could play it well', 'That it cost too much money'], ['Who was the first person to play?', 'A boy of about twelve', 'A nurse', 'A former music teacher'], ['What probably happened to the couple that evening?', 'He asked her to marry him', 'They missed their train', 'She taught him to play'], ['Why was the piano repaired?', 'It was used so often', 'Someone damaged it on purpose', 'It was old when the city bought it']]},
{id: 'r-i15', lv: 'I', title: 'Preparing for a Job Interview', text: `A job interview can make anyone nervous, but good preparation makes a big difference. Here are some steps that help.

First, learn about the company. Read its website and find out what it does and who its customers are. If you can mention one detail during the interview, you show that you are truly interested.

Second, practice your answers out loud. You will almost certainly hear "Tell me about yourself" and "Why do you want this job?" Prepare a short example for each skill you want to show. Instead of saying "I am a hard worker," describe a time when you solved a problem.

Third, plan the practical things the night before. Choose clean, simple clothes, print two copies of your resume, and check how long the trip will take. Arrive about ten minutes early. Arriving much earlier can be uncomfortable for the people who are preparing to meet you.

Finally, bring one or two questions of your own, such as "What does a normal day look like?" An interview goes in two directions: they are choosing you, but you are also choosing them. The next day, send a short email to thank them for their time.`,
gloss: [['nervous', 'worried and a little afraid'], ['customer', 'a person who buys from a business'], ['skill', 'something you can do well because you practiced'], ['resume', 'a page that lists your jobs and education']],
qs: [['Why should you mention a detail about the company?', 'To show real interest', 'To make the interview longer', 'To test the interviewer'], ['What should you do instead of saying "I am a hard worker"?', 'Give an example from your experience', 'Say that you never make mistakes', 'Ask what kind of worker they want'], ['Why is it not a good idea to arrive an hour early?', 'The interviewers may not be ready', 'You may look too interested in the job', 'You may forget your answers'], ['What does "an interview goes in two directions" mean?', 'You are also deciding if the job is right for you', 'You should answer every question in two different ways', 'Two people will ask you questions']]},
{id: 'r-i16', lv: 'I', title: 'Saturday at the Food Pantry', text: `Every Saturday at seven in the morning, a truck stops behind our church. It is full of vegetables, bread, canned food, and milk that stores could not sell but that are still good to eat. By nine o'clock, a line of families is waiting.

I started helping at the food pantry last winter because my doctor told me to get out of the house more. I thought I would carry boxes and go home. Instead, I was given the job of welcoming people at the door.

I was afraid of my accent. On the first day, I said "good morning" to about eighty people and worried about every one. But a woman with two small boys stopped and said, "You say it like my father did." After that, I worried less.

What surprised me most is who comes. Some have lost a job. Some work full time but cannot pay both the rent and the grocery bill. One man, who came for food in January, now drives the truck.

People often thank me for giving my time. The truth is that I get more than I give. I know eighty names now, and on Saturdays I wake up before the alarm.`,
gloss: [['food pantry', 'a place that gives free food to people who need it'], ['accent', 'the way a person from a certain place speaks'], ['rent', 'money you pay every month to live in a home'], ['alarm', 'a sound that wakes you up']],
qs: [['Why did the writer start helping?', 'A doctor suggested going out more', 'The church needed someone to drive', 'The writer had lost a job'], ['What made the writer worry less?', 'A kind comment from a woman', 'An English class on Saturdays', 'A change to a different job'], ['What is said about the man who drives the truck?', 'He once came to get food himself', 'He owns one of the stores', 'He is the pastor of the church'], ['What does the last sentence suggest?', 'The writer looks forward to Saturdays', 'The writer cannot sleep well', 'The writer needs a new alarm clock']]},
{id: 'r-i17', lv: 'I', title: 'How to Read a Food Label', text: `The front of a package is designed to sell the food. The back is where you find the facts. In the United States, most packaged food has a box called "Nutrition Facts," and it is easier to read than it looks.

Start at the top with the serving size. All the numbers below it are for one serving, not for the whole package. A small bag of chips may contain two and a half servings. If you eat the whole bag, you must multiply every number by two and a half.

Next, look at the percentages on the right side, called "Daily Value." They show how much one serving gives you compared with what is suggested for a day. As a general rule, five percent or less is low, and twenty percent or more is high. That is useful for things like sodium, which is the salt in food.

Finally, read the list of ingredients. They are listed by weight, so the first one is what the food contains most. If a "fruit drink" lists water and sugar before any fruit, you know what you are really buying.

You do not need to check everything every time. Compare two brands of the food you buy most often. After a few weeks, you will already know which one to pick up.`,
gloss: [['package', 'the box or bag that a product comes in'], ['serving', 'the amount of food for one person'], ['ingredient', 'one of the foods used to make something'], ['brand', 'the name of the company that makes a product']],
qs: [['What do the numbers on the label describe?', 'One serving', 'The whole package', 'One day of eating'], ['A bag has two and a half servings. What should you do if you eat it all?', 'Multiply the numbers by two and a half', 'Divide the numbers by two and a half', 'Use the numbers as they are'], ['What does a sodium value of 25% mean?', 'The food is high in salt', 'The food is low in salt', 'A quarter of the food is salt'], ['How are the ingredients ordered?', 'From the largest amount to the smallest', 'From the healthiest to the least healthy', 'In alphabetical order']]},
{id: 'r-i18', lv: 'I', title: 'The Teacher Who Remembered', text: `When I came to this country at fifteen, I spoke almost no English. I sat at the back of every class and hoped that nobody would ask me a question.

Mr. Hayes taught history. He never made me speak, but every Friday he put a small piece of paper on my desk with one question on it. "What was your school like?" "What do people eat at weddings in your country?" I answered with a dictionary, and on Monday he gave the paper back. He did not correct every mistake. He only wrote, "Tell me more about this part."

By spring, my answers were two pages long. In May he asked if he could read one of them to the class. It was about my grandfather's fishing boat. When he finished, a girl I had never talked to turned around and asked, "Is that really true?" That was the first real conversation I had in English at school.

Twenty years later, I published a book of short stories, and I sent him a copy. A week after that, an envelope arrived. Inside were all my Friday papers, a little yellow, tied with a string. There was one new note on top. It said, "Tell me more."`,
gloss: [['correct', 'to show or fix mistakes'], ['publish', 'to print a book and sell it to the public'], ['envelope', 'the paper cover of a letter'], ['string', 'thin rope used to tie things']],
qs: [['How did Mr. Hayes help the writer?', 'With a written question every Friday', 'With extra grammar lessons', 'By asking questions in front of the class'], ['Why did he write "Tell me more" and not correct everything?', 'He wanted the writer to keep writing', 'He did not have time to read carefully', 'He could not find the mistakes'], ['What led to the writer\'s first real conversation?', 'A story read aloud in class', 'A trip on his grandfather\'s boat', 'A book of short stories'], ['What was in the envelope?', 'The papers the teacher had kept', 'A copy of the writer\'s own book of stories', 'A new list of questions']]},
{id: 'r-i19', lv: 'I', title: 'One Bag, One Week', text: `Last month my sister and I traveled for a week, and we made a rule: one small bag each. I had always packed for every possible problem. What if it rains? What if we go to an expensive restaurant? What if I spill coffee on everything? My suitcase was usually so heavy that I needed help on the stairs.

This time I chose three shirts, two pairs of pants, one sweater, and one good pair of shoes. Everything matched. I left out the hair dryer, the second jacket, and four books. I felt nervous when I closed the bag, because it looked half empty.

The trip was different from the first hour. While other passengers waited for their suitcases, we walked straight out of the airport. We changed hotels easily, and we climbed onto a crowded bus without hitting anyone. When it rained on the third day, I bought a cheap umbrella and gave it to someone before we left.

I washed two shirts in a hotel sink, and nobody noticed that I wore the same sweater in every photo. In fact, I did not use everything I had brought.

Now I ask a new question when I pack. It is not "What if I need this?" but "What will happen if I don't have it?" The answer is usually "Nothing."`,
gloss: [['pack', 'put things in a bag for a trip'], ['spill', 'let a liquid fall by accident'], ['match', 'look good together'], ['passenger', 'a person who travels in a plane, bus or train']],
qs: [['Why was the writer\'s suitcase usually heavy?', 'The writer packed for every possible problem', 'The writer always bought many things on trips', 'The writer carried things for a sister'], ['What was an advantage at the airport?', 'They did not have to wait for bags', 'They were allowed to board first', 'They paid less for their tickets'], ['What did the writer do when it rained?', 'Bought an umbrella there', 'Used an umbrella from home', 'Stayed in the hotel'], ['What lesson did the writer learn?', 'Most things we pack "just in case" are not needed', 'It is better to travel alone and without any kind of plan', 'Expensive clothes are worth taking']]},
// ---------- Fluent ----------
{id: 'r-f10', lv: 'F', title: 'Why We Forget Names', text: `You are introduced to someone at a party, you shake hands, and ten seconds later the name has vanished. Most people blame a poor memory. The more likely explanation is that the name never got into memory in the first place.

At the moment of an introduction, attention is divided. We are preparing our own greeting, wondering what impression we are making, and searching for something to say next. The name arrives in the middle of all this and is given no attention at all. What feels like forgetting is often a failure to listen.

Names also have a structural disadvantage. If you learn that a man is a baker, the word brings with it ovens, flour, and early mornings, and each of those associations offers a path back to the fact. If you learn that his name is Baker, the word points to nothing in particular. The same sound is easier to recall as a job than as a surname, because a surname tells us almost nothing about the person who carries it.

This suggests a remedy that requires no special talent. Repeat the name aloud as soon as you hear it. Ask how it is spelled, or where it comes from. Connect it to something you can picture, however ridiculous. Then use it once more as you say goodbye. None of these techniques strengthens memory as such. They simply force us to do what we failed to do at the beginning, which is to pay attention.

And when the name escapes you anyway, admit it. "I'm sorry, tell me your name again" is rarely as offensive as we fear, since the other person has quite possibly forgotten yours.`,
gloss: [['vanish', 'disappear suddenly'], ['impression', 'the opinion someone forms about you'], ['association', 'a connection between ideas in the mind'], ['surname', 'a family name'], ['remedy', 'a solution to a problem']],
qs: [['According to the text, why do names usually disappear so quickly?', 'We were not really paying attention to them', 'Our memory weakens in social situations', 'We hear too many names at the same time'], ['What does the example of the baker show?', 'Words with associations are easier to recall', 'Jobs are more important than names', 'Common surnames are easier to remember than rare ones'], ['What do the suggested techniques have in common?', 'They make us focus on the name', 'They gradually improve memory in general', 'They let us avoid using the name'], ['What is the tone of the last paragraph?', 'Lightly humorous and reassuring', 'Critical of people who forget', 'Formal and apologetic']]},
{id: 'r-f11', lv: 'F', title: 'In Praise of Repair', text: `The toaster stopped working on a Tuesday. A new one cost nineteen dollars and could be at my door the next morning. Repairing the old one meant finding a screwdriver, watching a video, and accepting the possibility of failure. By any reasonable calculation, I should have thrown it away.

I opened it instead. The fault turned out to be a single wire that had come loose, and it took me eleven minutes to fix. Those eleven minutes were not economical. My time is presumably worth something, and I had saved only the price of lunch. Yet I felt an absurd degree of satisfaction every time the bread popped up that week, and I have been trying to understand why.

Part of the answer, I think, is that repair changes our relationship with objects. A thing we cannot open is a thing we merely use. Once we have seen inside it, we know it a little, and we treat it with more care. My father owned one watch for forty years, and he spoke of the man who serviced it as if he were the family doctor.

It would be naive to pretend that everything can be saved. Many products are glued shut, their parts are not sold, and their makers would plainly prefer that we buy again. Nor does everyone have the time or the tools. But the habit of asking "Can this be fixed?" is worth keeping even when the answer is no, because the alternative is to assume that nothing around us is meant to last.

The toaster, I should add, burned out for good in the spring. I buried it with honors, in the recycling bin, and kept the screwdriver.`,
gloss: [['fault', 'something wrong in a machine'], ['economical', 'making good use of money or time'], ['absurd', 'unreasonable, almost funny'], ['naive', 'too simple in the way you think about life'], ['service', 'to check and repair a machine']],
qs: [['Why does the writer say the repair was "not economical"?', 'The time was worth more than the money saved', 'The new parts cost more than another toaster would', 'The toaster broke again the same week'], ['What is the point of the story about the father\'s watch?', 'Looking after things creates a kind of relationship', 'Expensive objects always last much longer than cheap ones', 'Old watches need a great deal of service'], ['What does the writer admit in the fourth paragraph?', 'Some things really cannot be repaired', 'Most people are too lazy to repair things', 'Companies are improving their products'], ['What does keeping the screwdriver suggest?', 'The writer intends to go on repairing things', 'The writer regrets having opened the old toaster', 'The writer could not find a new toaster']]},
{id: 'r-f12', lv: 'F', title: 'Two Languages at the Dinner Table', text: `Parents who raise children in a new country often face a quiet decision that nobody explains to them: which language to speak at home. Many choose the language of the school, believing that it will give their children an advantage. Some do so on the advice of well-meaning teachers. The decision is made out of love, and it is not always the right one.

The fear behind it is that two languages will confuse a child. Children who grow up with two languages do mix them, sometimes in a single sentence, but this is not a sign of confusion. It is closer to what a skilled cook does with two sets of ingredients. Over time, they learn with impressive accuracy which language belongs to which person and place.

What is harder to repair is the opposite situation. A child who never learns the parents' language may do perfectly well at school, yet be unable to follow a grandmother's story or to understand why everyone at the table is laughing. Meanwhile, parents who speak to their children only in a language they have not mastered are reduced to simple sentences just when their children need wisdom, humor, and advice.

None of this makes it easy. Children notice which language their friends use, and many answer in English however they are addressed. Families who succeed tend to be stubborn but cheerful about it. They read aloud, sing, argue, and tell jokes in the home language, so that it becomes associated with life rather than with homework.

One father I know had a single rule. His daughters could speak whatever they liked, but desserts had to be requested in Korean. They are adults now, and both of them, he reports, still order dessert beautifully.`,
gloss: [['well-meaning', 'trying to help, but not always helping'], ['accuracy', 'the quality of being correct'], ['master', 'to learn something completely'], ['stubborn', 'refusing to change or give up'], ['associated with', 'connected in the mind with']],
qs: [['What is the writer\'s main argument?', 'Keeping the home language is valuable and worth the effort', 'Children should learn the school language before any other one', 'Parents should always follow teachers\' advice'], ['Why is the skilled cook mentioned?', 'To show that mixing languages is not confusion', 'To show that culture is passed on through food', 'To show that parents must follow a method'], ['What problem do parents have when they use a language they have not mastered?', 'They cannot express deeper things to their children', 'Their children lose respect for the language', 'Their children begin to copy the mistakes that they make'], ['What does the dessert rule illustrate?', 'A firm but playful way of keeping a language alive', 'A strict rule that the daughters disliked for many years', 'A reward for good results at school']]},
{id: 'r-f13', lv: 'F', title: 'The Night Shift', text: `At three in the morning the hospital belongs to other people. The visitors have gone, the telephones have stopped, and the corridors, which in daylight resemble a busy street, stretch out as empty as a church on a Monday. This is when Teresa does her best thinking.

She has cleaned the fourth floor for nineteen years. She knows which doors complain when they are opened and which patients are only pretending to be asleep. She is not supposed to have conversations with them, exactly, but there is no rule against answering a question, and at three in the morning people ask questions they would never ask a doctor.

"Is it still raining?" said the old man in room 412. It had not rained all week. Teresa leaned her mop against the wall and went to the window. "It's just stopped," she told him. "The streets are shining." He nodded as if this were good news, and she stayed until his breathing slowed.

Nobody writes these things down. In the record of that night there would be a temperature, a dose, a time. There would be no mention of the rain. Teresa did not mind. She had come to believe that a building, like a family, is held together largely by work that is noticed only when it is not done.

At six the elevators began to groan, and the day arrived, talking loudly. A young doctor hurried past, stepped around the wet patch on the floor, and then, to her surprise, turned back. "412 slept," he said. "First time in days. Whatever the night staff is doing, tell them to keep it up."

"I'll tell them," said Teresa, and she wrung out the mop.`,
gloss: [['corridor', 'a long passage inside a building'], ['mop', 'a tool with a long handle for washing floors'], ['dose', 'an amount of medicine'], ['groan', 'make a long, low sound'], ['wring out', 'twist something to press the water out of it']],
qs: [['Why does Teresa say the rain has "just stopped"?', 'To comfort the old man', 'To avoid a long conversation', 'Because she had not noticed the weather'], ['What does the comparison with "a church on a Monday" express?', 'Emptiness and quiet', 'Sadness and worry', 'Beauty and light'], ['What does Teresa believe about work like hers?', 'It matters although people rarely notice it', 'It should be written down in the records', 'It is less important than the doctors\' work'], ['What is ironic about the doctor\'s remark?', 'He does not realize that he is thanking the right person', 'He believes that the patient has not slept for several days', 'He thinks the floor has not been cleaned']]},
{id: 'r-f14', lv: 'F', title: 'Keep the Library Open: A Letter to the Editor', text: `To the Editor:

The city council proposes to close the Eastside Library in order to save $310,000 a year. Council members point out that the number of books borrowed has fallen by a third in ten years, and they conclude that the building is no longer needed. The figure is accurate. The conclusion is not.

A library that lends fewer books is not necessarily a library that is used less. I spent four afternoons there last week with a notebook. On Tuesday I counted sixty-one people, of whom only nine borrowed anything. The others were applying for jobs on the public computers, attending an English class, doing homework, or helping an elderly neighbor complete a government form. On Thursday, when the temperature reached 101 degrees, several people told me frankly that they had come because the building was cool.

It may be objected that these services could be provided elsewhere. Perhaps they could, but the council has not said where, by whom, or at what cost. The nearest alternative is the downtown branch, which is fifty minutes away by bus. For a retired person with a cane, or a mother with two small children, that is not an alternative at all.

I do not deny that the city must save money. I would accept shorter hours, and I would support sharing the building with another department. What I cannot accept is a decision that measures a public place by a single number simply because that number is easy to count.

The council votes on the 14th. Before then, I invite every member to spend one hour at Eastside on any weekday afternoon. They need not borrow a book.

Helen Marsh
Retired teacher, Eastside`,
gloss: [['council', 'a group of people elected to run a city'], ['propose', 'to suggest a plan'], ['frankly', 'in an honest and direct way'], ['branch', 'one of several offices or libraries of the same organization'], ['object', 'to say that you disagree']],
qs: [['How does the writer respond to the council\'s figure?', 'She accepts it but rejects what they conclude from it', 'She argues that the figure is false', 'She offers a different figure for borrowed books'], ['Why does she describe her four afternoons at the library?', 'To give evidence that people use it in many ways', 'To show that she is a regular reader there', 'To prove that the library\'s computers are too old'], ['Which compromise would she accept?', 'Opening for fewer hours', 'Moving the services downtown', 'Charging people for classes'], ['What does her last sentence imply?', 'The library\'s value is not only in lending books', 'Council members do not enjoy reading library books', 'Visitors will soon have to pay for books']]},
{id: 'r-f15', lv: 'F', title: 'The Umbrella Problem', text: `The forecast says there is a thirty percent chance of rain. Should you take an umbrella? The question looks like one about the weather, but it is really about how we make decisions when we cannot know the outcome.

A sensible approach is to consider not only how likely each result is but also how much it would cost. Carrying an umbrella that you do not need is a small nuisance. Being soaked on the way to a wedding is a larger one. Even at thirty percent, then, the umbrella may be the wise choice, whereas on the way to the gym it hardly matters.

Now suppose that you take the umbrella and the sky stays blue all day. Were you wrong? Many people would say so, and here they make a mistake so common that professional poker players have a word for it: "resulting," which means judging a decision by how things turned out. You decided well with the information you had. The sunshine does not change that, just as arriving home safely does not prove that it was wise to drive too fast.

The habit does real damage. Managers who took a foolish risk and were lucky are promoted, while careful colleagues whose sound plan met with bad luck are blamed. We do the same thing to ourselves when we lie awake regretting choices that were perfectly reasonable at the time.

A better question to ask afterward is not "Did it work?" but "Given what I knew, would I do it again?" Sometimes the answer is an uncomfortable no, even when everything went well. More often it is a quiet yes, and we can hang the dry umbrella by the door and forgive ourselves for the weather.`,
gloss: [['outcome', 'the final result'], ['nuisance', 'something annoying'], ['soaked', 'completely wet'], ['sound', 'sensible and reliable'], ['regret', 'feel sorry about something you did']],
qs: [['According to the text, what should we consider besides probability?', 'How serious each result would be', 'What most other people would do', 'What happened the last time'], ['What does "resulting" mean here?', 'Judging a choice only by its outcome', 'Making a choice that leads to success', 'Predicting results from past experience'], ['Why does the writer mention driving too fast?', 'A bad decision can still end well', 'Drivers rarely check the weather', 'Small risks are not worth worrying about'], ['What advice does the writer give?', 'Judge a decision by what you knew when you made it', 'Avoid decisions when the outcome is uncertain', 'Trust the choices that have worked before']]},
{id: 'r-f16', lv: 'F', title: 'The Art of the Apology', text: `"I'm sorry if anyone was offended." We have all heard sentences like this one, and most of us have probably used them. The words are arranged in the shape of an apology, but something essential is missing. The little word "if" suggests that there may have been no offense, and the passive "was offended" leaves out the person who caused it.

A genuine apology is surprisingly plain. It names what was done: not "mistakes were made," but "I told your story without asking you." It recognizes the effect on the other person without explaining to them how they ought to feel. It offers to put things right, where that is possible. And then, which is the hardest part, it stops.

It is at this point that most apologies fail. We are tempted to add the word "but," and with it the traffic, the headache, or what the other person did first. Explanations have their place, and sometimes they are welcome later. Attached to an apology, however, they turn it into a defense, and the injured person is asked to be the judge at a trial instead of a friend receiving an honest word.

Timing matters as well. An apology offered too quickly may be nothing more than a wish to end an unpleasant conversation. One that comes after years can still be worth making, provided that it is not a request for forgiveness in disguise. Forgiveness is the other person's to give, and they owe us no schedule.

Children understand most of this better than we do. My niece, aged six, once broke a cup of mine and announced, "I did it, it was me, I'm sad about it, here is my cup." It had a rabbit on it. I use it every morning.`,
gloss: [['offended', 'hurt or upset by what someone said'], ['genuine', 'real and honest'], ['tempted', 'wanting to do something that is not wise'], ['in disguise', 'looking like something else'], ['owe', 'have to give something to someone']],
qs: [['What is wrong with "I\'m sorry if anyone was offended"?', 'It avoids admitting that the speaker did something', 'It uses language that is too informal', 'It expresses more regret than the situation really needs'], ['Why should explanations be kept out of an apology?', 'They make it sound like a defense', 'They are usually not true', 'They make the apology too emotional'], ['What does the writer say about apologies made years later?', 'They can be worthwhile if they do not demand forgiveness', 'They are always better than quick ones', 'They usually make things worse, however sincere they are'], ['Why is the niece\'s apology a good example?', 'She admits it, shows regret, and tries to put it right', 'She is too young to understand what she did', 'She gives a clear and convincing reason for breaking the cup']]},
{id: 'r-f17', lv: 'F', title: 'The Corner Store', text: `When Mr. Osei retired in October, his shop on the corner of Fifth and Willow closed, and within a month the windows had been covered with paper. On the face of it, the neighborhood lost very little. The supermarket is six minutes away by car, its prices are lower, and it sells eleven kinds of rice where Mr. Osei sold two.

The losses showed up slowly, and not in any place where one would think to look for them. Mr. Osei had kept spare keys for a dozen families. He accepted packages, and he knew which children were allowed to buy candy and which were supposed to go straight home. When old Mrs. Lindqvist did not come in for her newspaper one winter morning, he walked over and knocked on her door. She had fallen in the kitchen the night before.

None of this was his job, and none of it appeared in the price of the milk. That is precisely the difficulty. When we compare a small shop with a large one, we compare what can be printed on a receipt, and on those terms the small shop nearly always loses. What it provided in addition was given away free, so nobody thought to miss it until it was gone.

I am wary of nostalgia. The shop was cramped, the bread was sometimes stale, and I, too, drove to the supermarket when the list was long. I was one of the reasons he sold less each year. But I have begun to wonder what else around me is being quietly given away by people whose kindness I have mistaken for part of the service.

Someone is opening a phone repair shop on the corner next month. I intend to introduce myself.`,
gloss: [['spare', 'extra, kept in case it is needed'], ['receipt', 'a paper that shows what you paid'], ['wary', 'careful because of a possible problem'], ['nostalgia', 'a sad but pleasant feeling about the past'], ['stale', 'old and no longer fresh']],
qs: [['What did the neighborhood really lose when the shop closed?', 'Informal help that nobody had paid for', 'Its only source of affordable food', 'A place where many people had worked'], ['Why is Mrs. Lindqvist\'s story included?', 'To show how closely Mr. Osei looked after people', 'To show how dangerous the winters were', 'To explain why Mr. Osei finally decided to retire'], ['What does the writer admit?', 'Having helped cause the shop\'s decline', 'Having never bought anything there', 'Having wanted the shop to close'], ['Why does the writer plan to introduce himself or herself at the new shop?', 'To take part in the life of the neighborhood this time', 'To ask for a job repairing phones', 'To complain to the owner about the loss of the old store']]},
{id: 'r-f18', lv: 'F', title: 'The Translator\'s Dilemma', text: `Every translator is asked, sooner or later, whether a translation should be faithful or beautiful, as though one had to choose. The question is less simple than it sounds, because it is not obvious what a translation ought to be faithful to.

Consider a proverb. A Korean speaker who says that "even monkeys fall from trees" means that experts, too, make mistakes. An English reader will understand the picture at once, and will probably enjoy it, although it does not sound like something an English speaker would ordinarily say. The translator may keep the monkeys and preserve the flavor of the original, or write "nobody's perfect" and preserve its ease. In the first case the reader is reminded that the speaker belongs to another culture. In the second, the reader forgets it. Each version is loyal to something, and each betrays something else.

Jokes are worse. A pun depends on the accident that two words in one language happen to sound alike, and that accident is almost never repeated in another. Experienced translators sometimes abandon the joke and invent a new one in the same place, on the principle that a scene in which people laugh should make readers laugh. They have been faithful to the effect and entirely unfaithful to the words.

Those of us who live in a second language perform such operations every day, usually without noticing. We search for an expression, find that it does not exist, and build a small bridge out of the materials at hand. It may be somewhat crooked. Occasionally, though, a crooked bridge offers a view that the straight road does not, and a native speaker stops and says, "I've never heard it put that way before." It is not always a correction.`,
gloss: [['dilemma', 'a difficult choice between two things'], ['faithful', 'staying close to the original'], ['proverb', 'a short, well-known saying'], ['betray', 'be disloyal to'], ['crooked', 'not straight']],
qs: [['Why does the writer find the opening question too simple?', 'There are different things a translation can be faithful to', 'Beautiful translations are always unfaithful to the original', 'Most readers cannot judge a translation'], ['What is lost if the translator writes "nobody\'s perfect"?', 'The sense that the speaker comes from another culture', 'The basic meaning that the proverb has in the original', 'The ease with which it can be read'], ['Why might a translator invent a new joke?', 'To give readers the same experience of laughing', 'To improve a joke that was weak in the original', 'To avoid offending readers from another culture'], ['What does "It is not always a correction" suggest?', 'An unusual expression may be admired', 'Native speakers often correct others unfairly', 'Learners should avoid creative language']]},
{id: 'r-f19', lv: 'F', title: 'What the Garden Taught Me About Waiting', text: `I planted asparagus the year I turned sixty, which my brother considered an act of madness. Asparagus is not a vegetable for the impatient. You bury the roots in a trench, and the following spring thin green spears come up, and you must not touch them. If you cut them, you weaken the plant. The next year you may take a few. Only in the third year do you eat properly, and after that the bed can go on producing for fifteen years or more.

I had spent my working life in an office where the longest unit of time was a quarter. Three years seemed to me an almost geological period. I stood over that bed the first spring, holding a knife, and felt the full weight of my own character.

What nobody had told me was that waiting is not the same as doing nothing. There were weeds to pull and leaves to cut back in autumn, and compost to spread before the frost. The plants asked for very little, but they asked regularly. Somewhere in the second summer I noticed that I had stopped counting the months. I was no longer waiting for the asparagus. I was simply looking after it.

I have since tried to apply this elsewhere, with mixed results. I am learning the piano, badly. I have a grandson who does not yet find me interesting. In both cases I am inclined to dig up the roots to see whether anything is happening, and in both cases that would be the surest way to prevent it.

We ate the first real harvest last April, with butter and a little salt. My brother had three helpings. He has asked me, quite casually, how deep the trench should be.`,
gloss: [['trench', 'a long, narrow hole in the ground'], ['spear', 'here: a young, pointed stem of asparagus'], ['quarter', 'in business, a period of three months'], ['inclined', 'likely or wanting to do something'], ['helping', 'an amount of food for one person']],
qs: [['Why must the first spears not be cut?', 'It would weaken the plant', 'They have an unpleasant taste', 'They are needed for seeds'], ['What did the writer discover during the second summer?', 'Caring for the plants had replaced waiting for them', 'The plants needed much more work than expected', 'Three years was too long to wait'], ['What does "dig up the roots" stand for in the fourth paragraph?', 'Impatiently checking for progress', 'Giving up and starting again', 'Learning about the family\'s past'], ['What does the brother\'s question suggest?', 'He is thinking of planting asparagus himself', 'He still believes that it was a foolish idea', 'He wants to help in the writer\'s garden']]}
]);
// ---------- Titles and helpful words in Spanish and Korean ----------
(() => {
const T = [
['r-b10', 'Las llaves perdidas', '잃어버린 열쇠'], ['r-b11', 'Domingo por la mañana', '일요일 아침'], ['r-b12', 'El autobús llega tarde', '버스가 늦어요'], ['r-b13', 'Mi vecina Rosa', '이웃 로사'], ['r-b14', 'En el restaurante', '식당에서'], ['r-b15', 'El teléfono nuevo', '새 휴대폰'], ['r-b16', 'La tarjeta de la biblioteca', '도서관 카드'], ['r-b17', 'Preparar kimchi', '김치 담그기'], ['r-b18', 'Un día de nieve', '눈 오는 날'], ['r-b19', 'La venta de garaje', '마당 벼룩시장'],
['r-i10', 'El tren equivocado', '잘못 탄 기차'], ['r-i11', 'La receta de la abuela', '할머니의 요리법'], ['r-i12', 'Cuando se fue la luz', '정전되던 날'], ['r-i13', 'Un correo al casero', '집주인에게 보내는 이메일'], ['r-i14', 'El piano de la estación', '기차역의 피아노'], ['r-i15', 'Prepararse para una entrevista de trabajo', '취업 면접 준비하기'], ['r-i16', 'Sábado en el banco de alimentos', '푸드 팬트리의 토요일'], ['r-i17', 'Cómo leer una etiqueta de alimentos', '식품 라벨 읽는 법'], ['r-i18', 'El maestro que no olvidó', '기억해 준 선생님'], ['r-i19', 'Una bolsa, una semana', '가방 하나로 일주일'],
['r-f10', 'Por qué olvidamos los nombres', '우리는 왜 이름을 잊을까'], ['r-f11', 'Elogio de la reparación', '고쳐 쓰기 예찬'], ['r-f12', 'Dos idiomas en la mesa', '저녁 식탁의 두 언어'], ['r-f13', 'El turno de noche', '야간 근무'], ['r-f14', 'Que no cierre la biblioteca: carta al director', '도서관을 지켜 주세요: 독자 투고'], ['r-f15', 'El problema del paraguas', '우산 문제'], ['r-f16', 'El arte de disculparse', '사과의 기술'], ['r-f17', 'La tienda de la esquina', '모퉁이 가게'], ['r-f18', 'El dilema del traductor', '번역가의 딜레마'], ['r-f19', 'Lo que el jardín me enseñó sobre esperar', '정원이 가르쳐 준 기다림']];
const G = {ready: ['listo, preparado', '준비된'], sofa: ['sofá', '소파'], refrigerator: ['refrigerador', '냉장고'], pastor: ['pastor (de una iglesia)', '목사'], notebook: ['cuaderno', '공책'], 'look up': ['buscar (una palabra)', '(단어를) 찾아보다'], miss: ['extrañar', '그리워하다'], meeting: ['reunión', '회의'], umbrella: ['paraguas', '우산'], boss: ['jefe / jefa', '상사'], 'next door': ['al lado, en la casa de al lado', '옆집에'], hurt: ['lastimarse', '다치다'], water: ['regar; agua', '물을 주다; 물'], waiter: ['mesero', '웨이터, 종업원'], order: ['pedir; pedido', '주문하다; 주문'], candle: ['vela', '초, 양초'], button: ['botón', '버튼, 단추'], 'by mistake': ['por error', '실수로'], glasses: ['lentes', '안경'], address: ['dirección', '주소'], cookbook: ['libro de cocina', '요리책'], free: ['gratis', '무료의'], cabbage: ['repollo, col', '배추, 양배추'], sauce: ['salsa', '소스, 양념'], recipe: ['receta', '요리법'], gloves: ['guantes', '장갑'], boots: ['botas', '장화, 부츠'], stone: ['piedra', '돌'], carrot: ['zanahoria', '당근'], 'yard sale': ['venta de garaje', '마당에서 하는 중고품 판매'], cheap: ['barato', '싼'], favorite: ['favorito', '가장 좋아하는'],
platform: ['andén', '승강장'], coast: ['costa', '해안'], bench: ['banca, banco', '벤치'], 'take time off': ['tomarse tiempo libre', '휴가를 내다, 쉬다'], ink: ['tinta', '잉크'], roast: ['asar', '굽다'], missing: ['que falta', '빠진, 없는'], secret: ['secreto', '비밀'], flashlight: ['linterna', '손전등'], 'power line': ['cable de electricidad', '전선'], melt: ['derretirse', '녹다'], 'go bad': ['echarse a perder', '상하다'], landlord: ['casero, dueño', '집주인'], leak: ['fuga de agua, gotera', '물이 샘, 누수'], plumber: ['plomero', '배관공'], attach: ['adjuntar', '첨부하다'], tune: ['melodía', '곡조, 선율'], clap: ['aplaudir', '박수 치다'], 'night shift': ['turno de noche', '야간 근무'], homeless: ['sin hogar', '노숙하는, 집이 없는'], nervous: ['nervioso', '긴장한'], customer: ['cliente', '고객'], skill: ['habilidad', '기술, 능력'], resume: ['currículum', '이력서'], 'food pantry': ['banco de alimentos', '무료 식품 나눔터'], accent: ['acento', '억양, 말투'], rent: ['alquiler, renta', '집세'], alarm: ['alarma, despertador', '알람'], package: ['paquete, envase', '포장, 포장 용기'], serving: ['porción', '1회 제공량'], ingredient: ['ingrediente', '재료'], brand: ['marca', '상표'], correct: ['corregir; correcto', '고치다; 맞는'], publish: ['publicar', '출판하다'], envelope: ['sobre', '봉투'], string: ['cuerda, cordel', '끈'], pack: ['empacar', '짐을 싸다'], spill: ['derramar', '쏟다'], match: ['combinar', '어울리다'], passenger: ['pasajero', '승객'],
vanish: ['desaparecer', '사라지다'], impression: ['impresión', '인상'], association: ['asociación', '연상, 연관'], surname: ['apellido', '성(姓)'], remedy: ['remedio, solución', '해결책'], fault: ['falla', '고장, 결함'], economical: ['económico, rentable', '경제적인'], absurd: ['absurdo', '터무니없는'], naive: ['ingenuo', '순진한'], service: ['dar mantenimiento; servicio', '점검·수리하다; 서비스'], 'well-meaning': ['bienintencionado', '선의의'], accuracy: ['precisión, exactitud', '정확성'], master: ['dominar', '완전히 익히다'], stubborn: ['terco', '고집스러운'], 'associated with': ['asociado con', '~와 연관된'], corridor: ['pasillo', '복도'], mop: ['trapeador', '대걸레'], dose: ['dosis', '(약의) 투여량'], groan: ['gemir, crujir', '신음하다, 삐걱거리다'], 'wring out': ['escurrir', '비틀어 짜다'], council: ['concejo municipal', '의회'], propose: ['proponer', '제안하다'], frankly: ['francamente', '솔직하게'], branch: ['sucursal', '분관, 지점'], object: ['objetar', '반대하다'], outcome: ['resultado', '결과'], nuisance: ['molestia', '귀찮은 것'], soaked: ['empapado', '흠뻑 젖은'], sound: ['sensato, sólido', '타당한, 건전한'], regret: ['arrepentirse, lamentar', '후회하다'], offended: ['ofendido', '기분이 상한'], genuine: ['genuino, sincero', '진정한'], tempted: ['tentado', '~하고 싶은 유혹을 느끼는'], 'in disguise': ['disfrazado', '변장한, 가장한'], owe: ['deber', '빚지다'], spare: ['de repuesto', '여분의'], receipt: ['recibo', '영수증'], wary: ['cauteloso', '조심스러운'], nostalgia: ['nostalgia', '향수'], stale: ['rancio, duro (el pan)', '신선하지 않은'], dilemma: ['dilema', '딜레마'], faithful: ['fiel', '충실한'], proverb: ['refrán, proverbio', '속담'], betray: ['traicionar', '배신하다, 저버리다'], crooked: ['torcido', '비뚤어진'], trench: ['zanja', '도랑'], spear: ['brote (de espárrago); lanza', '(아스파라거스) 줄기; 창'], quarter: ['trimestre', '분기'], inclined: ['inclinado a, con ganas de', '~하고 싶어 하는'], helping: ['porción', '한 그릇, 1인분']};
['es', 'ko'].forEach((l, i) => { const c = CONTENT[l] = CONTENT[l] || {}; c.titles = c.titles || {}; T.forEach(t => { c.titles[t[0]] = t[i + 1]; });
  c.readGloss = {}; for (const k in G) c.readGloss[k] = G[k][i]; });
})();

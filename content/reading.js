/* READING PASSAGES (original texts)
   {id, lv, title, text (blank line = new paragraph), gloss:[[word, meaning]], qs:[[question, correct, wrong1, wrong2]]} */
window.CONTENT = window.CONTENT || {};
CONTENT.reading = [
// ---------- BEGINNER ----------
{id:"r-b1",lv:"B",title:"My Morning",
text:`I wake up at six o'clock every day. First, I wash my face and brush my teeth. Then I make coffee in the kitchen. I like my coffee with a little milk.

At six thirty, I eat breakfast with my wife. We usually eat rice, soup, and eggs. After breakfast, I read the news on my phone.

At seven fifteen, I walk to the bus stop. The bus comes at seven thirty. I get to work at eight o'clock. I am never late.`,
gloss:[["wake up","stop sleeping"],["usually","most of the time"],["bus stop","a place where the bus stops for people"]],
qs:[["What time does he wake up?","At six o'clock","At seven o'clock","At six thirty"],
    ["How does he like his coffee?","With a little milk","With sugar","Black, with nothing"],
    ["Who does he eat breakfast with?","His wife","His son","His neighbor"],
    ["How does he go to work?","By bus","By car","On foot the whole way"]]},
{id:"r-b2",lv:"B",title:"At the Grocery Store",
text:`On Saturday, Mr. Kim goes to the grocery store. He has a list. He needs milk, bread, apples, and chicken.

The apples are on sale. They are cheap today, so he buys six. The chicken is expensive, so he buys only one small package.

At the register, the cashier says, "That's twenty-four dollars and fifty cents." Mr. Kim gives her thirty dollars. She gives him his change and his receipt. "Have a nice day!" she says.`,
gloss:[["on sale","at a lower price than usual"],["register","the place where you pay"],["cashier","the person who takes your money in a store"]],
qs:[["When does Mr. Kim go shopping?","On Saturday","On Sunday","On Friday"],
    ["Why does he buy six apples?","They are cheap today","His wife likes apples","The chicken is cheap"],
    ["How much does he pay in total?","$24.50","$30.00","$5.50"],
    ["How much change does he get?","$5.50","$6.50","$4.50"]]},
{id:"r-b3",lv:"B",title:"A Visit to the Doctor",
text:`Last week, Sarah felt sick. She had a headache and a sore throat. She called the clinic and made an appointment.

The next morning, she went to see Dr. Lopez. The doctor checked her throat and listened to her heart. "You have a cold," the doctor said. "Drink a lot of water and get some rest."

Sarah went to the pharmacy and bought some medicine. She stayed home for two days. On Friday, she felt much better and went back to work.`,
gloss:[["sore throat","pain in the throat"],["clinic","a small medical office"],["rest","time to relax or sleep"]],
qs:[["What was wrong with Sarah?","She had a cold","She broke her arm","She had a stomachache"],
    ["What did the doctor tell her to do?","Drink water and rest","Go to the hospital","Go back to work"],
    ["Where did she buy medicine?","At the pharmacy","At the clinic","At the grocery store"],
    ["When did she go back to work?","On Friday","The next morning","After a week"]]},
{id:"r-b4",lv:"B",title:"My Family",
text:`My name is David. I am sixty-two years old. I live in Texas with my wife, Grace. We have two children.

My son, Daniel, is thirty-five. He is a teacher. He lives in California with his wife and their little girl. My daughter, Hannah, is thirty-one. She is a nurse in Houston.

We don't see our children every day, but we talk on the phone every Sunday. In December, everyone comes home for Christmas. That is my favorite time of the year.`,
gloss:[["nurse","a person who cares for sick people in a hospital"],["favorite","liked the most"]],
qs:[["How old is David?","Sixty-two","Thirty-five","Thirty-one"],
    ["What is Hannah's job?","She is a nurse","She is a teacher","She is a doctor"],
    ["Where does Daniel live?","In California","In Texas","In Houston"],
    ["When does the family talk on the phone?","Every Sunday","Every day","Only at Christmas"]]},
// ---------- INTERMEDIATE ----------
{id:"r-i1",lv:"I",title:"Learning a New Language Later in Life",
text:`Many people believe that only children can learn a new language well. However, research shows that adults have some important advantages. Adults already understand how language works, they can study with a plan, and they often have a clear purpose, such as talking with grandchildren or traveling.

Of course, there are challenges. Adults may feel shy about making mistakes, and busy schedules make regular practice difficult. Experts recommend short, frequent practice instead of long, rare sessions. Fifteen minutes every day is usually more effective than two hours once a week.

Listening and speaking are especially important. Repeating sentences out loud, even alone, helps the mouth get used to new sounds. Most importantly, learners should be patient with themselves. Progress may feel slow, but small daily steps add up over months.`,
gloss:[["advantage","something that helps you succeed"],["challenge","something difficult"],["effective","producing the result you want"],["add up","slowly become a large amount"]],
qs:[["What is the main idea of the passage?","Adults can learn languages well with the right approach","Adults learn languages faster than children do","Adults should practice for long sessions to see progress"],
    ["Which is NOT mentioned as an adult advantage?","Better memory for new sounds","Understanding how language works","Having a clear purpose"],
    ["What do experts recommend?","Short, frequent practice","Two hours of practice once a week","Fifteen minutes of grammar once a week"],
    ["Why is repeating sentences out loud helpful?","The mouth gets used to new sounds","It helps you remember grammar rules","It makes you less shy with other people"]]},
{id:"r-i2",lv:"I",title:"The Community Garden",
text:`Three years ago, the empty lot behind Oak Street Church was full of trash and weeds. Today, it is one of the most popular places in the neighborhood. What changed? A group of neighbors decided to turn it into a community garden.

At first, only five families joined. They cleaned the land, built wooden boxes for planting, and asked a local hardware store to donate tools. The store agreed, and the project grew quickly. Now more than forty families grow tomatoes, peppers, cabbage, and herbs there.

The garden has benefits beyond fresh food. Older residents share farming tips with young parents, and children learn where vegetables come from. Every September, the gardeners hold a harvest dinner that is open to everyone. Last year, over two hundred people attended.`,
gloss:[["lot","a piece of land"],["donate","give for free to help"],["resident","a person who lives in a place"],["harvest","the time when crops are collected"]],
qs:[["What was the lot like three years ago?","Full of trash and weeds","A parking lot","A small farm"],
    ["How did the families get tools?","A hardware store donated them","They bought them","The church paid for them"],
    ["How many families use the garden now?","More than forty","Five","Two hundred"],
    ["What happens every September?","A harvest dinner","A garden sale","A cleaning day"]]},
{id:"r-i3",lv:"I",title:"Avoiding Phone Scams",
text:`Every year, millions of people receive calls from scammers who want to steal their money or personal information. These callers often pretend to be from the bank, the government, or a well-known company. They may say that your account has a problem or that you owe money and must pay immediately.

There are several warning signs. A real government office will not demand payment by gift card or wire transfer. A real bank will not ask for your full password or PIN over the phone. Scammers also try to create panic so that you act before you think.

If you receive a suspicious call, hang up. Then call the company directly using the number on your card or on their official website. Never give personal details to someone who called you unexpectedly. Finally, talk to your family about these calls, because sharing information helps protect everyone.`,
gloss:[["scammer","a person who tricks people to take their money"],["pretend","act as if something is true when it is not"],["suspicious","seeming wrong or dishonest"],["panic","sudden strong fear"]],
qs:[["What do scammers often pretend to be?","A bank or government office","A family member who needs help","A neighbor or a friend"],
    ["Which is a warning sign?","Asking for payment by gift card","Calling about your bank account","Asking you to call them back"],
    ["What should you do with a suspicious call?","Hang up and call the official number","Ask the caller for their official number","Give only your name, not your PIN"],
    ["Why do scammers create panic?","So people act before they think","So people call the bank directly","So people talk to their family"]]},
{id:"r-i4",lv:"I",title:"A Short History of the Bicycle",
text:`The bicycle is about two hundred years old. In 1817, a German inventor named Karl Drais built a wooden machine with two wheels but no pedals. Riders pushed it along the ground with their feet. People called it a "running machine."

In the 1860s, pedals were added to the front wheel. Later, some makers built bicycles with a huge front wheel to make them go faster. These "high-wheelers" were exciting but dangerous, because riders could easily fall from a great height.

By the 1880s, the "safety bicycle" appeared. It had two wheels of the same size and a chain that connected the pedals to the back wheel. This design was so successful that most bicycles today still look similar. Bicycles gave many people, including women, a new kind of freedom to travel.`,
gloss:[["inventor","a person who creates something new"],["pedal","the part you push with your foot"],["chain","connected metal rings"],["design","the plan or shape of something"]],
qs:[["What was missing from Karl Drais's machine?","Pedals","Wheels","A seat"],
    ["Why were high-wheelers dangerous?","Riders could fall from a great height","They had no pedals at all","Riders had to push them with their feet"],
    ["What did the safety bicycle have?","Two wheels of the same size and a chain","Pedals on a large front wheel","A chain on a huge front wheel"],
    ["What does the last paragraph suggest?","Bicycles gave people more freedom","Bicycles were too dangerous for women","Modern bicycles look very different"]]},
// ---------- FLUENT ----------
{id:"r-f1",lv:"F",title:"The Value of Boredom",
text:`In an age of constant notifications, boredom has become something most of us actively avoid. A few seconds of waiting in line is enough to make us reach for our phones. Yet a growing number of psychologists argue that boredom, far from being a waste of time, may serve a valuable purpose.

When the mind is not occupied by an external task, it tends to wander. This so-called "default mode" of thinking allows us to make unexpected connections between ideas, reflect on past experiences, and imagine the future. Several studies have found that people who completed a dull task, such as copying numbers from a phone book, later produced more creative answers on problem-solving tests than those who had not.

None of this means we should seek out tedium for its own sake. Chronic boredom, especially at work, is associated with stress and dissatisfaction. The point is subtler: by filling every idle moment with entertainment, we may be depriving ourselves of the mental space in which reflection and creativity naturally occur. Occasionally leaving the phone in your pocket might be a small but meaningful act of self-care.`,
gloss:[["notification","an alert on a phone or computer"],["wander","move without a clear direction"],["tedium","the state of being boring"],["deprive","take something needed away from someone"]],
qs:[["What is the author's main claim?","Some boredom may be useful for the mind","We should look for boredom whenever we can","Boredom at work leads to creativity"],
    ["What happened in the studies mentioned?","People who did a dull task later answered more creatively","People who copied numbers solved problems faster","People who used phones answered more creatively"],
    ["How does the author view chronic boredom at work?","As linked to stress and dissatisfaction","As a useful source of creativity","As less harmful than constant entertainment"],
    ["The word \"subtler\" suggests the point is…","less obvious than it first seems","more important than it first seems","harder to prove than it first seems"]]},
{id:"r-f2",lv:"F",title:"Why Old Bridges Still Stand",
text:`Engineers are sometimes asked why certain stone bridges built by the Romans nearly two thousand years ago are still in use, while some modern concrete structures need major repairs after only fifty years. The answer involves both materials and design.

Roman arches carry weight mainly through compression: each stone presses against its neighbors, and the shape of the arch directs the load down into the supports. Stone is extremely strong under compression and does not rust. Modern concrete, by contrast, is usually reinforced with steel bars to handle tension. When water and salt seep into cracks, the steel corrodes and expands, gradually breaking the concrete apart from the inside.

It would be misleading, however, to conclude that ancient builders were simply better. The Roman bridges we see today are the survivors; many others collapsed long ago. Furthermore, modern bridges carry far heavier loads, span much greater distances, and are built at a fraction of the cost and time. The real lesson is that durability depends on matching the design to the forces and environment a structure will face.`,
gloss:[["compression","a force that pushes or squeezes together"],["tension","a force that pulls apart"],["corrode","be slowly damaged by chemical action, like rust"],["durability","the ability to last a long time"]],
qs:[["Why are Roman stone arches durable?","They work mainly in compression and stone doesn't rust","Their stones are reinforced with steel bars","They were built to carry very heavy loads"],
    ["What damages modern reinforced concrete?","Steel corroding inside cracks","Too much weight pressing down","Concrete expanding in hot weather"],
    ["What does \"the survivors\" refer to?","The ancient bridges that did not collapse","The engineers who built them","Modern concrete bridges"],
    ["What is the author's overall conclusion?","Durability depends on matching design to forces and environment","Ancient builders were simply better than modern ones","Modern bridges should be built with stone arches"]]},
{id:"r-f3",lv:"F",title:"The Art of Listening",
text:`Most of us believe we are good listeners. We nod, we make eye contact, and we wait for our turn to speak. Yet communication researchers draw a sharp distinction between hearing and listening. Hearing is passive; listening is an active effort to understand another person's meaning, feelings, and perspective.

One common obstacle is what some call "rehearsing." While the other person is talking, we are quietly preparing our reply, so we catch only part of what is said. Another is the urge to fix problems. When a friend shares a worry, we often jump to advice, when what they may actually want is simply to be understood.

Skilled listeners practice a few simple habits. They ask open questions, such as "What happened next?" instead of questions that invite a yes or no. They summarize what they have heard ("So you felt ignored at the meeting?") to check their understanding. And they tolerate silence, giving the speaker time to think. These habits sound modest, but in families, workplaces, and congregations, they can transform the quality of relationships.`,
gloss:[["passive","not active; just receiving"],["perspective","a point of view"],["rehearse","practice something before saying or doing it"],["tolerate","accept something without complaining"]],
qs:[["How does the author distinguish hearing and listening?","Hearing is passive; listening is active effort","Hearing needs eye contact; listening does not","Listening is passive; hearing is active effort"],
    ["What is \"rehearsing\"?","Preparing your reply while the other person talks","Repeating what the other person just said","Waiting quietly for your turn to speak"],
    ["Which is an example of an open question?","What happened next?","Did you like it?","Are you okay?"],
    ["Why do skilled listeners summarize?","To check their understanding","To fix the speaker's problem","To give the speaker time to think"]]},
{id:"r-f4",lv:"F",title:"Paper Maps in a Digital World",
text:`Satellite navigation has made getting lost almost a thing of the past. With a phone in hand, a driver can follow turn-by-turn instructions through an unfamiliar city without ever forming a mental picture of where they are. This convenience is undeniable, but some researchers suggest it carries a hidden cost.

Studies of brain activity indicate that people who navigate by memory and maps engage regions associated with spatial reasoning more actively than those who simply follow a voice. In one well-known line of research, London taxi drivers, who must memorize thousands of streets, were found to have differences in the hippocampus, a brain area involved in memory and navigation.

Advocates of paper maps are not proposing that we abandon technology. Rather, they recommend occasionally planning a route in advance, noticing landmarks, and trying to return home without assistance. Such practices, they argue, keep a valuable mental skill in use. Whether the effect is large enough to matter for everyday life remains a subject of debate, but the habit costs little and may offer a pleasant sense of independence.`,
gloss:[["navigation","finding your way from place to place"],["spatial","related to space and position"],["landmark","an easy-to-see building or place that helps you find your way"],["advocate","a person who supports an idea"]],
qs:[["What \"hidden cost\" of GPS is suggested?","Less use of spatial reasoning skills","Getting lost more often in cities","Spending more time planning routes"],
    ["Why are London taxi drivers mentioned?","They memorize many streets and showed brain differences","They refuse to use GPS","They make paper maps"],
    ["What do paper-map advocates recommend?","Occasionally navigating without assistance","Using paper maps instead of phones","Memorizing every street, like taxi drivers"],
    ["How certain is the author about the size of the effect?","It is still debated","It is large but costly","It is small but proven"]]}
];

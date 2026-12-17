/* SMALL TALK — harder wrong replies for quizzes and exams.
   For each conversation turn: two replies that look polite and about as long as the best reply,
   but don't fit what the other person said (wrong time, wrong person, contradiction, misunderstanding).
   CONTENT.stTricky[conversation id][turn index] = [wrong reply, wrong reply] */
window.CONTENT = window.CONTENT || {};
CONTENT.stTricky = {
  'st-b1': [
    ["Good morning! Yes, I am. Thank you for asking.", "Good night! I'm good, thanks. See you tomorrow."],
    ["Yes, I walked yesterday morning. It was good exercise.", "No, I walk every morning. It's good exercise."],
    ["It really is! Too hot and rainy for me.", "It really was! Not too cold."],
    ["You're welcome! Have a good day!", "Thank you! Have a nice walk, too!"]
  ],
  'st-b2': [
    ["I know! I'm wearing my warm coat and gloves.", "I know! I'm turning on the heater right now."],
    ["Not really. I like fall better. It's hotter.", "Yes, I do. I like fall better. It's cooler."],
    ["Good. The garden needed it yesterday!", "Good. I will water the garden tomorrow!"],
    ["Thanks, me too!", "You're welcome, you too!"]
  ],
  'st-b3': [
    ["Hi, Sarah. I'm David. Nice to see you again.", "Hi, David. I'm Sarah. Nice to meet you."],
    ["About five miles. And you?", "About five minutes ago. And you?"],
    ["Welcome back! Where did you go?", "Welcome! When are you moving here?"],
    ["Nice meeting you, too. Welcome to Houston!", "Nice to meet you, too. Where are you from?"]
  ],
  'st-b4': [
    ["Yes, thanks. How are you?", "Good, thanks. How much is it?"],
    ["Yes, I do. Thank you.", "Yes, you did. Thank you."],
    ["Yes, I would like.", "Yes, you're welcome."],
    ["Thanks, me too!", "You're welcome, have a nice day!"]
  ],
  'st-i1': [
    ["Pretty busy, but it went well. How was yours?", "I'm going to a meeting now. How about yours?"],
    ["Oh good! At least it's almost Monday.", "Oh no! At least you had no meetings today."],
    ["We went to visit my daughter in Austin last weekend. What about you?", "We're planning to work all weekend at the office. What about you?"],
    ["Me too. Enjoy your trip to Austin!", "Me neither. Talk to you later!"]
  ],
  'st-i2': [
    ["Yes! That's my son and his wife. They just got married.", "Yes! I took this picture of your grandchildren last week."],
    ["Yes, they live in Seattle, so we video chat every week.", "No, they live next door, so we see them every day."],
    ["We try to go twice a day. Do you have grandchildren?", "They visited us twice. Do you get to visit often?"],
    ["Congratulations! You must miss your grandchildren.", "I'm sorry to hear that. You must be very busy."]
  ],
  'st-i3': [
    ["About twenty years. It's pretty busy today.", "Not long. I've been waiting about two hours."],
    ["Good idea! What are you writing?", "Too bad! What are you reading?"],
    ["Me too! Have you read any good cookbooks lately?", "Me neither! Have you read any by Agatha Christie?"],
    ["Me too. Take care!", "You too. What's your name?"]
  ],
  'st-i4': [
    ["Yes! You're delicious. Could you share the recipe?", "Yes! I made them too. Could you try my recipe?"],
    ["Pretty good, thanks. I'll write it down for you too. How was yours?", "Pretty good, thanks. My grandson is seven. How old is yours?"],
    ["Let's invite him to work in your garden.", "Yes, he has been coming here for years."],
    ["Yes, I'd like to join you. I'm new here, by the way.", "No, please come sit here. I'm David, by the way."]
  ],
  'st-f1': [
    ["My friend's car brought me. Traffic took about twenty minutes. How about you?", "I'm bringing some business cards. Would you like one? How about you?"],
    ["Oh, I'm sorry to hear that. How long have you been looking for work?", "Oh, that's perfect timing! What kind of chains do you sell?"],
    ["That's wonderful news. How did you make it so easy?", "I can imagine. How big are the manufacturers' ships?"],
    ["Thanks. Here's yours back. I'll keep in touch next year.", "You're welcome. Here's mine. I'll wait for your email."]
  ],
  'st-f2': [
    ["I've been well, thanks! Nice to meet you. What's your name?", "I'll be well, thanks! Last time we talked, you were planning to retire. Do you?"],
    ["That's wonderful. When are you planning to retire?", "That's too bad. How much does the food bank pay you?"],
    ["I'm so sorry to hear that. Maybe you should go back to work.", "I'm so glad to hear that. Getting used to work is never easy."],
    ["I'd love that. How about last Thursday?", "I'd love that. We had lunch last week, remember?"]
  ],
  'st-f3': [
    ["Absolutely, it's ridiculous! Let's talk more about the council's decision.", "I haven't followed it closely, to be honest. By the way, what did the council decide?"],
    ["That sounds exhausting. Why did they make everyone dance?", "That sounds like so much fun. When is the wedding?"],
    ["Speaking of the council, have you heard what they decided last night?", "Speaking of food, I'm not very hungry right now, thanks."],
    ["It's excellent. You should have gone there yesterday.", "Not yet. We should go together sometime."]
  ],
  'st-f4': [
    ["What an adventure! I'd love to hear more. Please tell me everything from the beginning.", "What a shame! I'm sorry, but I need to pick up my grandson soon."],
    ["Not at all. Please keep telling me about Alaska.", "Of course. You can keep it. I don't need it."],
    ["Definitely. Maybe you can show me the photos right now.", "Definitely not. Maybe you can show me the photos next Sunday."],
    ["You will. Take care!", "I did. Take care!"]
  ]
};

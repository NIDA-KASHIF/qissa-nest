// Nights 8–10. Each paragraph has its own animated scene (see scenes3.js).
// Only details from the Quran; no Prophet, and none of the young people of the cave, is ever drawn.
window.QN_STORIES = (window.QN_STORIES || []).concat([
  {
    night: 8, title: "Sulaiman and the Ants", minutes: 5, ages: "4–9",
    lesson: "Say thank you to Allah for every gift, and be gentle with everyone, even someone as small as an ant.",
    sources: "Surah An-Naml 27:15–19 · Saba 34:12–13 · Sad 38:35–36",
    duaScene: "thankful", endScene: "antnight",
    parts: [
      { title: "", scenes: ["intro"], text: [
        "Bismillah. Are you warm and cosy? Tonight's story is about a great king, a huge army, and somebody very, very small."
      ]},
      { title: "A king with special gifts", scenes: ["kingdom","birdtalk","softwind"], text: [
        "Prophet Sulaiman, alayhis salam, was the son of Prophet Dawud. Allah gave them both knowledge, and they said, \"All praise is for Allah.\"",
        "Allah made Sulaiman a king, and gave him wonderful gifts. Do you know what one of them was? He could understand the language of the birds! Tweet, tweet! When the birds sang, Sulaiman knew what they were saying.",
        "Allah even gave him the wind. It blew gently, by Allah's command, wherever Sulaiman wanted to go. Whoosh!"
      ]},
      { title: "The great march", scenes: ["march","march"], text: [
        "One day, Sulaiman set out with his whole army. There were people, and there were jinn, and there were birds flying above. They marched in neat, straight rows.",
        "Tramp, tramp, tramp! The ground shook under so many feet. And on they went, until they came to a valley."
      ]},
      { title: "The valley of the ants", scenes: ["antvalley","anttalk","antshome"], text: [
        "It was the valley of the ants! Tiny ants were busy everywhere, walking in little lines, in and out of their little homes.",
        "Then one ant felt the ground shake. She called out to all the others: \"O ants! Go into your homes, so that Sulaiman and his army don't step on you without noticing!\"",
        "What a kind little ant! She did not only run and save herself. She warned everybody. And she was fair too. She knew the army would never hurt them on purpose."
      ]},
      { title: "A smile and a thank you", scenes: ["antsmile","thankful","thankful"], text: [
        "Now, who do you think could hear that tiny voice? Sulaiman! Allah let him understand her. And he smiled, and laughed softly at her words.",
        "Sulaiman was a mighty king. But he did not say, \"Look how great I am.\" He thought of Allah, who had given him everything, and he made dua.",
        "He said: My Lord, help me to be thankful for the blessings You gave me and my parents, and to do good things that please You. And let me, by Your mercy, be among Your good servants."
      ]},
      { title: "Goodnight", scenes: ["lesson","lesson","goodnight"], text: [
        "So what did we learn tonight? Everything good we have is a gift from Allah. So we say thank you to Him, just like Sulaiman.",
        "And we can be like the little ant, who looked after her friends. Nobody is too small to do something good.",
        "Now close your eyes. Goodnight, little one. Fi amanillah."
      ]}
    ],
    dua: { arabic: "رَبِّ أَوْزِعْنِيٓ أَنْ أَشْكُرَ نِعْمَتَكَ ٱلَّتِيٓ أَنْعَمْتَ عَلَيَّ وَعَلَىٰ وَٰلِدَيَّ",
      say: "Rabbi awzi'ni an ashkura ni'matakal-lati an'amta 'alayya wa 'ala walidayya",
      meaning: "My Lord, help me to be thankful for Your blessings, which You have given to me and to my parents.",
      when: "Say it when something good happens, or when you think of your mother and father.", ref: "Surah An-Naml 27:19, the first part of the dua" },
    quiz: [
      { q: "What special gift did Allah give Sulaiman?", options: ["He could understand the birds","He could breathe under water","He could turn stones into gold"], answer: 0, yes: "Yes! Allah taught him the language of the birds." },
      { q: "What did the little ant tell the other ants?", options: ["Let's go and play","Hide the food","Go into your homes"], answer: 2, yes: "That's right. She wanted to keep everyone safe." },
      { q: "What did Sulaiman do when he heard the ant?", options: ["He got angry","He smiled and thanked Allah","He walked away"], answer: 1, yes: "Mashallah! He smiled, and asked Allah to help him be thankful." }
    ]
  },

  {
    night: 9, title: "Salih and the She-Camel", minutes: 5, ages: "5–9",
    lesson: "Listen to good advice, share with others, and be gentle with animals. Allah takes care of those who believe in Him.",
    sources: "Surah Al-A'raf 7:73–79 · Hud 11:61–68 · Ash-Shu'ara 26:141–159 · Al-Qamar 54:27–29 · Ash-Shams 91:11–15",
    duaScene: "nearlord", endScene: "safeaway",
    parts: [
      { title: "", scenes: ["intro"], text: [
        "Bismillah. Snuggle in. Tonight's story is about houses made inside mountains, and a very special camel."
      ]},
      { title: "Homes in the rock", scenes: ["rockhomes","rockgarden"], text: [
        "Long ago there lived a people called Thamud. They were strong and clever. Chip, chip, chip! They carved their homes right into the mountains.",
        "Allah had given them gardens and springs of water, fields of crops, and palm trees full of soft, sweet dates. But they forgot to thank Allah. They worshipped other things instead."
      ]},
      { title: "A trusted messenger", scenes: ["rockcall","rockcall"], text: [
        "So Allah sent them Prophet Salih, alayhis salam. He was one of their own people. \"Worship Allah,\" he told them. \"He made you and gave you this land. Ask Him to forgive you, and turn back to Him. My Lord is near, and He answers.\"",
        "Some of the people believed him. But the proud ones said, \"You are only a man like us. Bring us a sign, if you are telling the truth!\""
      ]},
      { title: "The she-camel of Allah", scenes: ["shecamel","sharewell","sharewell"], text: [
        "Then Allah sent them a sign: a special she-camel. \"This is the she-camel of Allah,\" Salih said. \"Let her eat on Allah's land, and do not hurt her.\"",
        "And there was a rule about the water. One day was the camel's turn to drink. The next day was the people's turn. Her day, their day. Her day, their day.",
        "It was a fair way to share. All they had to do was take turns, and be gentle with her. Could they do it?"
      ]},
      { title: "They did not listen", scenes: ["rockdusk","threedays"], text: [
        "Sadly, no. The proud ones did not want to obey Allah. They called one of their men, and he hurt the she-camel, even though Salih had warned them not to. It was a very wrong thing to do.",
        "Salih told them, \"Enjoy your homes for three more days. This is a promise that will come true.\" One day. Two days. Three days."
      ]},
      { title: "Safe with Allah", scenes: ["safeaway","safeaway"], text: [
        "Then Allah's command came, with a mighty sound, and the proud people who did wrong were gone. Their strong stone houses could not help them.",
        "But Allah saved Salih and the people who believed with him. By His mercy, they were safe. Allah never forgets those who believe in Him."
      ]},
      { title: "Goodnight", scenes: ["lesson","lesson","goodnight"], text: [
        "So what did we learn tonight? We listen when someone gives us good advice. We share, and we take turns.",
        "And we are gentle with animals. They belong to Allah, and He sees how we treat them.",
        "Now close your eyes. Goodnight, little one. Fi amanillah."
      ]}
    ],
    dua: { arabic: "إِنَّ رَبِّي قَرِيبٌ مُّجِيبٌ",
      say: "Inna Rabbi qaribum mujib",
      meaning: "Indeed, my Lord is near, and He answers.",
      when: "These are Salih's words to his people. Remember them when you ask Allah for something, or when you say sorry to Him.", ref: "Surah Hud 11:61" },
    quiz: [
      { q: "Where did the people of Thamud carve their homes?", options: ["In big trees","In the mountains","Under the sea"], answer: 1, yes: "Yes! They carved houses into the rock." },
      { q: "How did the people and the she-camel share the water?", options: ["They took turns, one day each","The camel drank it all","Nobody drank"], answer: 0, yes: "That's right. One day for her, and one day for them." },
      { q: "Who did Allah keep safe?", options: ["The strongest people","The people with the biggest houses","Salih and those who believed"], answer: 2, yes: "Mashallah! Allah saved them by His mercy." }
    ]
  },

  {
    night: 10, title: "The Sleepers of the Cave", minutes: 5, ages: "5–9",
    lesson: "Be brave and stay with what is right. When we turn to Allah, He looks after us.",
    sources: "Surah Al-Kahf 18:9–26",
    duaScene: "cavedua", endScene: "cavemorning",
    parts: [
      { title: "", scenes: ["intro"], text: [
        "Bismillah. Is your pillow soft? Tonight's story is about the longest sleep you have ever heard of!"
      ]},
      { title: "Brave young hearts", scenes: ["idols","braveheart"], text: [
        "Long ago, there was a city where the people worshipped other things instead of Allah. But a few young people there believed in Allah alone.",
        "Allah made their hearts strong. They stood up and said, \"Our Lord is the Lord of the heavens and the earth. We will never call on anyone besides Him!\""
      ]},
      { title: "Into the cave", scenes: ["cavepath","cavedua"], text: [
        "It was not safe for them to stay. The people wanted to hurt them, or make them give up their faith. So they left their city, and they went to a cave to hide. Their dog was with them too.",
        "Inside the cave, they made dua: Our Lord, give us mercy from You, and guide us to do what is right."
      ]},
      { title: "The long, long sleep", scenes: ["cavesleep","cavesun","cavesleep","caveyears"], text: [
        "And Allah answered them in an amazing way. He gave them sleep. Deep, quiet, peaceful sleep. Shhh.",
        "Every morning the sun rose, and leaned away from their cave. Every evening it set, and passed them by. Its light never troubled them.",
        "Allah turned them gently, to the right and to the left. And their dog lay at the doorway, with his front paws stretched out.",
        "They slept all night. They slept all week. They slept for years and years. Three hundred years, and nine more!"
      ]},
      { title: "Good morning!", scenes: ["cavemorning","silvercoin"], text: [
        "Then Allah woke them up. \"How long did we sleep?\" one of them asked. \"A day,\" they said, \"or part of a day.\" Then they said, \"Your Lord knows best how long.\"",
        "They were hungry! So they gave one of them a silver coin and said, \"Go to the city, find the best, purest food, and bring us some. Be gentle and careful.\""
      ]},
      { title: "Allah's promise is true", scenes: ["newcity","newcity"], text: [
        "But hundreds of years had gone by! The people of the city found out about them. And it showed everyone something very important: Allah's promise is true. He can wake people after hundreds of years, and one day He will bring everyone back to life.",
        "How many sleepers were there? People guessed three, or five, or seven. But Allah tells us to say: My Lord knows best how many they were."
      ]},
      { title: "Goodnight", scenes: ["lesson","goodnight"], text: [
        "So what did we learn tonight? The young people were brave and stayed with what is right. They asked Allah for help, and Allah took care of them, even while they slept.",
        "He takes care of you too, while you sleep. Now close your eyes. Goodnight, little one. Fi amanillah."
      ]}
    ],
    dua: { arabic: "رَبَّنَآ ءَاتِنَا مِن لَّدُنكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا",
      say: "Rabbana atina min ladunka rahmatan wa hayyi' lana min amrina rashada",
      meaning: "Our Lord, give us mercy from You, and guide us to what is right in all that we do.",
      when: "Say it when you don't know what to do, or when you need Allah's help.", ref: "Surah Al-Kahf 18:10" },
    quiz: [
      { q: "Where did the young people go to hide?", options: ["On a ship","In a cave","In a palace"], answer: 1, yes: "Yes! They went to a cave and made dua." },
      { q: "Who lay at the doorway of the cave?", options: ["Their dog","A lion","A camel"], answer: 0, yes: "That's right. He stretched out his front paws." },
      { q: "How long did they sleep?", options: ["One night","One week","More than three hundred years"], answer: 2, yes: "Mashallah! Three hundred years, and nine more." }
    ]
  }
]);

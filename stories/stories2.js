// Nights 2–7. Each paragraph has its own animated scene (see scenes2.js).
// Only details from the Quran or sahih hadith; no Prophet or family member is ever drawn.
window.QN_STORIES = (window.QN_STORIES || []).concat([
  {
    night: 2, title: "Yunus and the Whale", minutes: 5, ages: "4–9",
    lesson: "When we make a mistake, we turn back to Allah. He hears us even in the darkest place.",
    sources: "Surah As-Saffat 37:139–148 · Al-Anbiya 21:87–88 · Al-Qalam 68:48–50 · Yunus 10:98",
    duaScene: "deepsea", endScene: "citylights",
    parts: [
      { title: "", scenes: ["intro"], text: [
        "Bismillah. Snuggle in. Tonight's story is about a Prophet, a ship, a very big fish, and a tiny dua that changed everything."
      ]},
      { title: "Leaving the city", scenes: ["city", "city"], text: [
        "Long ago, Allah sent Prophet Yunus, alayhis salam, to a big city. He called the people to worship Allah alone. But they would not listen.",
        "Yunus became upset with them, and he left the city before Allah told him to go."
      ]},
      { title: "The heavy ship", scenes: ["ship", "stormship", "stormship"], text: [
        "He went down to the sea and climbed onto a ship. The ship was full, heavy with people and their bags.",
        "Out at sea, the waves grew wild. The ship was too heavy and it began to sink! The sailors said, \"Someone must leave the ship.\" They drew lots to choose.",
        "The lot fell on Yunus. So he went into the deep, dark sea."
      ]},
      { title: "Inside the whale", scenes: ["swallow", "deepsea", "duaglow"], text: [
        "Then, by Allah's command, a huge fish, a whale, swallowed him whole! Gulp! But the whale did not hurt him.",
        "Inside the whale it was dark. Very, very dark. Dark night, dark sea, dark inside the whale. Yunus was sorry he had left without Allah's permission.",
        "So, in the darkness, he called out: La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin. There is no god but You. Glory be to You. I was wrong."
      ]},
      { title: "Back to the shore", scenes: ["shore", "gourd"], text: [
        "Allah heard him! Allah tells us that if Yunus had not praised Him, he would have stayed inside the whale for a very long time. But Allah forgave him, and the whale put him out onto an open shore.",
        "Yunus was weak and tired. So Allah made a plant grow over him, a gourd plant with big, wide leaves, to give him shade while he got strong again."
      ]},
      { title: "A city that listened", scenes: ["citylights"], text: [
        "Then Allah sent Yunus back to his people, a hundred thousand of them or even more. And this time, they believed! The whole city turned to Allah, and Allah blessed them."
      ]},
      { title: "Goodnight", scenes: ["lesson", "goodnight"], text: [
        "So what did we learn tonight? Everyone makes mistakes. When we do, we say sorry to Allah. He is always listening, even in the darkest place.",
        "Now close your eyes. Goodnight, little one. Fi amanillah."
      ]}
    ],
    dua: { arabic: "لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ ٱلظَّٰلِمِينَ",
      say: "La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin",
      meaning: "There is no god but You. Glory be to You. Indeed, I was wrong.",
      when: "Say it when you are sorry, or when something feels hard.", ref: "Surah Al-Anbiya 21:87" },
    quiz: [
      { q: "What swallowed Yunus in the sea?", options: ["A shark", "A whale", "A turtle"], answer: 1, yes: "Yes! A huge whale, but it did not hurt him." },
      { q: "What did Yunus do inside the dark whale?", options: ["He made dua to Allah", "He fell asleep", "He shouted for the sailors"], answer: 0, yes: "That's right. He said sorry to Allah, and Allah heard him." },
      { q: "What gave Yunus shade on the shore?", options: ["A palm tree", "A tent", "A gourd plant with big leaves"], answer: 2, yes: "Mashallah! Allah made a gourd plant grow over him." }
    ]
  },

  {
    night: 3, title: "The Patience of Ayyub", minutes: 4, ages: "4–9",
    lesson: "When something hard happens, we stay patient and keep asking Allah. He is the Most Merciful.",
    sources: "Surah Al-Anbiya 21:83–84 · Surah Sad 38:41–44",
    duaScene: "patience", endScene: "bloom",
    parts: [
      { title: "", scenes: ["intro"], text: [
        "Bismillah. Are you comfy? Tonight's story is about the most patient man, and a spring of cool water."
      ]},
      { title: "A blessed life", scenes: ["farm", "farm"], text: [
        "Prophet Ayyub, alayhis salam, was a good and thankful servant of Allah. Allah had given him a family he loved, and many good things.",
        "Every day, Ayyub thanked Allah. When things were good, he said Alhamdulillah."
      ]},
      { title: "A very hard time", scenes: ["greyfield", "sickroom", "sickroom"], text: [
        "Then Allah tested him. Ayyub lost many of the good things he had. And he became very, very sick, for a long, long time.",
        "Some days he could hardly move. But did Ayyub complain? No. He stayed patient. He kept remembering Allah.",
        "Being patient doesn't mean we don't feel sad. It means we keep trusting Allah while we wait."
      ]},
      { title: "A gentle dua", scenes: ["patience"], text: [
        "One day, Ayyub made a soft, gentle dua. He said: My Lord, hardship has touched me, and You are the Most Merciful of all who show mercy."
      ]},
      { title: "The cool spring", scenes: ["spring", "spring"], text: [
        "Allah answered his dua. Allah said: Strike the ground with your foot.",
        "And out came a spring of cool, fresh water! Here is water to wash in, and water to drink, Allah said. Ayyub washed and drank, and he was healed."
      ]},
      { title: "Even more blessings", scenes: ["bloom", "bloom"], text: [
        "Then Allah gave him back his family, and even more with them, as a mercy from Allah.",
        "Allah tells us in the Quran: We found him patient. What an excellent servant! He always turned back to Allah."
      ]},
      { title: "Goodnight", scenes: ["lesson", "goodnight"], text: [
        "So what did we learn tonight? When something is hard, we can be like Ayyub. We stay patient, and we ask Allah, the Most Merciful.",
        "Now close your eyes. Goodnight, little one. Fi amanillah."
      ]}
    ],
    dua: { arabic: "أَنِّي مَسَّنِيَ ٱلضُّرُّ وَأَنتَ أَرْحَمُ ٱلرَّٰحِمِينَ",
      say: "Anni massaniyad-durru wa anta arhamur-rahimin",
      meaning: "Hardship has touched me, and You are the Most Merciful of all who show mercy.",
      when: "Say it when you feel unwell or when something is hard.", ref: "Surah Al-Anbiya 21:83" },
    quiz: [
      { q: "When Ayyub was sick for a long time, what did he do?", options: ["He complained every day", "He stayed patient and remembered Allah", "He forgot about Allah"], answer: 1, yes: "Yes! Ayyub was very patient." },
      { q: "What came out when Ayyub struck the ground with his foot?", options: ["A spring of cool water", "Gold coins", "A big tree"], answer: 0, yes: "That's right. Cool water to wash in and to drink." },
      { q: "What does Allah call Ayyub in the Quran?", options: ["A rich king", "A brave soldier", "An excellent, patient servant"], answer: 2, yes: "Mashallah! An excellent servant who always turned back to Allah." }
    ]
  },

  {
    night: 4, title: "Ibrahim and the Fire", minutes: 5, ages: "5–9",
    lesson: "Stand up for what is true. Allah is enough for us, and He protects those who trust Him.",
    sources: "Surah Al-Anbiya 21:51–70 · As-Saffat 37:83–98 · Sahih al-Bukhari 4563",
    duaScene: "coolfire", endScene: "coolfire",
    parts: [
      { title: "", scenes: ["intro"], text: [
        "Bismillah. Get cosy. Tonight's story is about a brave young man, a room full of statues, and a fire that could not burn."
      ]},
      { title: "A brave question", scenes: ["idols", "idols"], text: [
        "Long ago lived a young man named Ibrahim, alayhis salam. His people made statues out of stone and wood, and they bowed down to them.",
        "Ibrahim asked them, \"What are these statues you keep bowing to?\" They said, \"Our fathers worshipped them, so we do too.\" Ibrahim said, \"Then you and your fathers have made a clear mistake.\""
      ]},
      { title: "The big statue", scenes: ["festival", "broken", "broken"], text: [
        "One day, all the people went out of the city. The statues were left alone.",
        "Ibrahim went inside, and he broke the statues into pieces, all except the biggest one.",
        "When the people came back, they gasped! \"Who did this?\" They called Ibrahim and asked him. Ibrahim said, \"Maybe the biggest one did it! Ask them, if they can speak!\""
      ]},
      { title: "They understood", scenes: ["thinking"], text: [
        "The people looked down. They knew statues cannot speak. They cannot help anyone, not even themselves. Deep down, they knew Ibrahim was right."
      ]},
      { title: "The great fire", scenes: ["fire", "fire"], text: [
        "But instead of listening, they became angry. \"Burn him!\" they shouted. They built a huge, roaring fire.",
        "As they threw Ibrahim into the fire, he said: Hasbunallahu wa ni'mal wakil. Allah is enough for us, and He is the best One to trust."
      ]},
      { title: "Cool and safe", scenes: ["coolfire", "coolfire"], text: [
        "Then Allah spoke to the fire: O fire, be cool and safe for Ibrahim!",
        "And the fire obeyed Allah. It did not hurt Ibrahim at all. He was cool and safe, right in the middle of it. Their plan failed, and Allah protected His friend."
      ]},
      { title: "Goodnight", scenes: ["lesson", "goodnight"], text: [
        "So what did we learn tonight? Ibrahim was brave and stood up for the truth. And when he trusted Allah, Allah kept him safe.",
        "Now close your eyes. Goodnight, little one. Fi amanillah."
      ]}
    ],
    dua: { arabic: "حَسْبُنَا ٱللَّهُ وَنِعْمَ ٱلْوَكِيلُ",
      say: "Hasbunallahu wa ni'mal wakil",
      meaning: "Allah is enough for us, and He is the best One to trust.",
      when: "Say it when you feel scared or worried.", ref: "Surah Aal-Imran 3:173; said by Ibrahim in the fire (Sahih al-Bukhari 4563)" },
    quiz: [
      { q: "Which statue did Ibrahim leave unbroken?", options: ["The smallest one", "The biggest one", "The middle one"], answer: 1, yes: "Yes! He said, ask the biggest one, if they can speak." },
      { q: "What did Allah tell the fire?", options: ["Be cool and safe for Ibrahim", "Burn bigger", "Go out slowly"], answer: 0, yes: "That's right. The fire obeyed Allah." },
      { q: "What did Ibrahim say when he was thrown into the fire?", options: ["Subhan Allah", "Bismillah", "Hasbunallahu wa ni'mal wakil"], answer: 2, yes: "Mashallah! Allah is enough for us." }
    ]
  },

  {
    night: 5, title: "The Well of Zamzam", minutes: 5, ages: "4–9",
    lesson: "Trust Allah and keep trying. Allah never leaves those who rely on Him.",
    sources: "Surah Ibrahim 14:37 · Al-Baqarah 2:158 · Sahih al-Bukhari 3364",
    duaScene: "kaaba", endScene: "zamzam",
    parts: [
      { title: "", scenes: ["intro"], text: [
        "Bismillah. Snuggle up. Tonight's story is about a brave mother, a thirsty baby, and water that has never stopped flowing."
      ]},
      { title: "An empty valley", scenes: ["valley", "valley", "valley"], text: [
        "Long ago, Prophet Ibrahim, alayhis salam, travelled with his wife Hajar and their baby son Ismail, to a dry valley between rocky mountains. Today we call that place Makkah.",
        "There were no trees, no people, and no water. Ibrahim left them there with a bag of dates and a skin of water. Hajar asked him, \"Did Allah command you to do this?\" He said, \"Yes.\"",
        "So Hajar said, \"Then Allah will not leave us.\" What strong trust she had!"
      ]},
      { title: "A father's dua", scenes: ["kaaba"], text: [
        "Before he left, Ibrahim made dua: Our Lord, I have settled my family in a valley with no crops, near Your Sacred House. Make people's hearts love them, and give them fruits to eat."
      ]},
      { title: "Up and down the hills", scenes: ["waterskin", "safamarwa", "safamarwa"], text: [
        "Soon the dates were gone and the water ran out. Baby Ismail was thirsty and began to cry.",
        "Hajar ran up a little hill called Safa, and looked all around. Nobody. She ran down and up the other hill, called Marwa. Nobody.",
        "Back and forth she went, seven times! Today, when Muslims go to Hajj and Umrah, they walk between Safa and Marwa too, remembering her."
      ]},
      { title: "Water!", scenes: ["zamzam", "zamzam"], text: [
        "Then she heard a sound. An angel had come, by Allah's command, and struck the ground. And water came bubbling up from the sand!",
        "Hajar quickly made a little wall of sand around it, to keep the water in. She drank, and she gave her baby milk. That water is called Zamzam, and it still flows today, thousands of years later."
      ]},
      { title: "A city begins", scenes: ["birds"], text: [
        "Birds began to circle over the water. Travellers saw the birds and came to see. They asked if they could stay, and Hajar said yes. And that empty valley slowly became a city."
      ]},
      { title: "Goodnight", scenes: ["lesson", "goodnight"], text: [
        "So what did we learn tonight? Hajar trusted Allah, and she kept trying. And Allah gave her something wonderful.",
        "Now close your eyes. Goodnight, little one. Fi amanillah."
      ]}
    ],
    dua: { arabic: "رَبِّ ٱجْعَلْنِي مُقِيمَ ٱلصَّلَوٰةِ وَمِن ذُرِّيَّتِي",
      say: "Rabbij-'alni muqimas-salati wa min dhurriyyati",
      meaning: "My Lord, make me someone who keeps up the prayer, and my children too.",
      when: "Say it after you pray. It is Ibrahim's dua for his family.", ref: "Surah Ibrahim 14:40" },
    quiz: [
      { q: "What did Hajar say when she knew Allah had commanded it?", options: ["Then Allah will not leave us", "Let's go home", "I am scared"], answer: 0, yes: "Yes! What strong trust she had." },
      { q: "How many times did Hajar go between Safa and Marwa?", options: ["Three times", "Seven times", "Ten times"], answer: 1, yes: "That's right. Seven times!" },
      { q: "What is the name of the water that came up?", options: ["Kawthar", "Nile", "Zamzam"], answer: 2, yes: "Mashallah! Zamzam still flows today." }
    ]
  },

  {
    night: 6, title: "Baby Musa and the River", minutes: 5, ages: "4–9",
    lesson: "Allah's promise is always true. When we trust Him, He takes care of us in ways we can't imagine.",
    sources: "Surah Al-Qasas 28:4–13 · Surah Ta-Ha 20:38–40",
    duaScene: "home", endScene: "home",
    parts: [
      { title: "", scenes: ["intro"], text: [
        "Bismillah. Are you tucked in? Tonight's story is about a tiny baby, a floating box, and a promise from Allah."
      ]},
      { title: "A cruel king", scenes: ["palace", "palace"], text: [
        "Long ago in Egypt, there was a proud and cruel king called Firaun, Pharaoh. He was unkind to the Children of Israel.",
        "He was so afraid of losing his power that he ordered his soldiers to take away their baby boys."
      ]},
      { title: "A message for a mother", scenes: ["hut", "river", "river"], text: [
        "In one small house, a mother had just had a baby boy. His name was Musa. She was very worried. What could she do?",
        "Then Allah put a message in her heart: Feed your baby. And when you are afraid for him, put him in a box and place it in the river. Don't be afraid and don't be sad. We will bring him back to you, and make him a messenger.",
        "So she gently laid baby Musa in a little box, and set it on the river. The water carried it away, slowly, slowly."
      ]},
      { title: "Following the box", scenes: ["footprints", "palacesteps", "palacesteps"], text: [
        "The mother said to Musa's sister, \"Follow him.\" So his sister walked along the riverbank, watching the box from far away, without anyone noticing.",
        "Where do you think the river took the box? Right to Pharaoh's own palace! Pharaoh's family picked it up.",
        "Pharaoh's wife looked at the baby, and she loved him. \"He will be a joy for me and for you,\" she said. \"Do not kill him. Maybe he will be useful to us, or we can take him as our son.\""
      ]},
      { title: "The baby who would not drink", scenes: ["cups", "cups"], text: [
        "But baby Musa was hungry, and he would not drink milk from anyone! They brought one nurse, then another, then another. He turned away from them all. Allah had planned it that way.",
        "Then his sister stepped forward and said, \"Shall I show you a family who will look after him well?\""
      ]},
      { title: "Back home", scenes: ["home"], text: [
        "And so baby Musa was brought back to his own mother! She held him close, and her eyes were full of happy tears. Allah had kept His promise, just as He said."
      ]},
      { title: "Goodnight", scenes: ["lesson", "goodnight"], text: [
        "So what did we learn tonight? Allah's promise is always true. When we trust Him, He takes care of us in ways we could never imagine.",
        "Now close your eyes. Goodnight, little one. Fi amanillah."
      ]}
    ],
    dua: { arabic: "رَبِّ ٱشْرَحْ لِي صَدْرِي وَيَسِّرْ لِيٓ أَمْرِي",
      say: "Rabbish-rahli sadri wa yassir li amri",
      meaning: "My Lord, open my heart, and make my task easy for me.",
      when: "Say it before school, a test, or anything new. It is the dua Musa made when he grew up.", ref: "Surah Ta-Ha 20:25–26" },
    quiz: [
      { q: "Where did Musa's mother place him?", options: ["In a box on the river", "In a tall tree", "In a cave"], answer: 0, yes: "Yes! The river carried him gently." },
      { q: "Who followed the box along the river?", options: ["A soldier", "His sister", "A cat"], answer: 1, yes: "That's right. His sister watched from far away." },
      { q: "Where did baby Musa end up in the end?", options: ["In a far city", "With a palace nurse", "Back with his own mother"], answer: 2, yes: "Mashallah! Allah kept His promise." }
    ]
  },

  {
    night: 7, title: "Yusuf and the Eleven Stars", minutes: 6, ages: "5–9",
    lesson: "Be patient when things are hard, and be kind and forgiving, even to people who hurt you.",
    sources: "Surah Yusuf 12:4–20, 12:54–58, 12:88–100",
    duaScene: "dream", endScene: "forgive",
    parts: [
      { title: "", scenes: ["intro"], text: [
        "Bismillah. Snuggle in close. Tonight's story is about a boy with a special dream, a deep dark well, and a heart that forgave."
      ]},
      { title: "A special dream", scenes: ["dream", "dream"], text: [
        "Prophet Yusuf, alayhis salam, was a young boy. One night he had a wonderful dream. He told his father, Prophet Yaqub: \"Father, I saw eleven stars, and the sun and the moon. I saw them bowing to me!\"",
        "Yaqub knew it meant Allah had chosen Yusuf for something great. He said gently, \"My son, don't tell your brothers about this dream.\""
      ]},
      { title: "Jealous brothers", scenes: ["brothers", "well", "well"], text: [
        "Yusuf had older brothers, and they were jealous. They thought their father loved Yusuf more than them.",
        "So one day they took Yusuf out with them, and they threw him down into a deep, dark well. Then they went home and told their father that a wolf had eaten him.",
        "Yaqub was very sad. But he said: Fa sabrun jamil. Patience is the most beautiful. And he kept trusting Allah."
      ]},
      { title: "A bucket in the well", scenes: ["caravan", "caravan"], text: [
        "Down in the well, Yusuf was not alone. Allah was with him. Soon, travellers came by with their camels. One of them let down his bucket for water.",
        "Up came the bucket, and there was a boy holding on! \"Good news! It's a boy!\" he said. They took Yusuf with them, all the way to Egypt."
      ]},
      { title: "Years later in Egypt", scenes: ["storehouse", "storehouse"], text: [
        "Yusuf grew up in Egypt. Many hard things happened to him, but he stayed honest and patient. In the end, the king trusted him so much that he put Yusuf in charge of all the food stores of the land.",
        "Then came years when no rain fell and food was hard to find. People came from far away to buy grain, and among them were Yusuf's brothers! They did not recognise him, but Yusuf knew them straight away."
      ]},
      { title: "No blame on you today", scenes: ["forgive", "forgive"], text: [
        "When the time was right, Yusuf told them, \"I am Yusuf!\" The brothers were ashamed. They said, \"We were wrong.\"",
        "Yusuf could have been angry. But he said: No blame on you today. May Allah forgive you. Later his whole family came to Egypt, and they were together again. His dream had come true."
      ]},
      { title: "Goodnight", scenes: ["lesson", "goodnight"], text: [
        "So what did we learn tonight? Yusuf was patient when things were hard, and he forgave his brothers with a big, kind heart.",
        "Now close your eyes. Goodnight, little one. Fi amanillah."
      ]}
    ],
    dua: { arabic: "فَصَبْرٌ جَمِيلٌ",
      say: "Fa sabrun jamil",
      meaning: "Patience is the most beautiful.",
      when: "Say it when something sad or hard happens.", ref: "Surah Yusuf 12:18" },
    quiz: [
      { q: "What did Yusuf see in his dream?", options: ["Eleven stars, the sun and the moon", "A big ship", "A golden palace"], answer: 0, yes: "Yes! Eleven stars, the sun and the moon." },
      { q: "Where did the brothers throw Yusuf?", options: ["Into the river", "Into a deep well", "Into a cave"], answer: 1, yes: "That's right. But Allah was with him." },
      { q: "What did Yusuf say to his brothers at the end?", options: ["Go away", "I am angry with you", "No blame on you today"], answer: 2, yes: "Mashallah! He forgave them with a kind heart." }
    ]
  }
]);

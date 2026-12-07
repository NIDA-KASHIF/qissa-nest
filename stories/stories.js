// Qissa Nest stories. Add a night by copying one object and changing its fields.
window.QN_STORIES = [
  {
    night: 1,
    title: "The Great Ark",
    minutes: 5,
    ages: "4–9",
    lesson: "Keep doing what is right, even when people laugh. Allah keeps safe those who trust Him.",
    sources: "Surah Hud 11:25–48 · Al-Qamar 54:9–15 · Al-Ankabut 29:14 · Al-Mu'minun 23:27–29 · Surah Nuh 71",
    scene: "ark",
    audio: "audio/night-1.mp3",
    // second at which each paragraph starts in the narration (matched to pauses in the audio)
    beatTimes: [0,13.96,22.93,34.41,59.1,78.11,83.54,93.51,103.59,114.74,123.41,139.3,148.98,163.63,168.81,181.28,194.59,221.85,233.9,248.29,266.81,280.03,286.24], // narration by ElevenLabs (voice: Sakshi). Missing file = phone voice instead.
    parts: [
      { scene: "intro", scenes: ["intro"], title: "", text: [
        "Bismillah. Are you cosy? Are you snuggled up? Tonight's story is about a very patient man, a very big boat, and a whole lot of water. Let's begin."
      ]},
      { scene: "village", scenes: ["village", "idols", "daynight", "years", "laugh"], title: "A man who never gave up", text: [
        "A long, long time ago, there lived a kind man named Nuh, alayhis salam. Allah chose him to be a Prophet.",
        "The people around Nuh had forgotten Allah. They made idols out of stone and bowed down to them. Idols cannot hear. Idols cannot help. But the people did not listen.",
        "So Nuh spoke to them. He spoke in the daytime. He spoke at night. He spoke to them in groups, and he spoke to them one by one. \"Ask Allah to forgive you,\" he said. \"He is the Most Forgiving. He will send you rain and bless you with gardens and rivers.\"",
        "How long do you think Nuh kept trying? One year? Ten years? The Quran tells us he lived among them for nine hundred and fifty years! That is longer than anyone you have ever met. And still, he never gave up.",
        "But most people only laughed. They put their fingers in their ears. Only a few believed him."
      ]},
      { scene: "build", scenes: ["plan", "build", "dryland", "giggle", "buildnight"], title: "A boat on dry land", text: [
        "One day, Allah told Nuh: \"Build a ship. Build it under My eyes, and I will guide you.\"",
        "So Nuh began to build. He cut long wooden planks. He hammered them together with nails. Tok, tok, tok! Day after day, the ship grew bigger and bigger.",
        "But there was something funny. There was no sea nearby! The ship stood on dry land.",
        "Whenever the people walked past, they pointed and giggled. \"Look at Nuh! Building a boat where there is no water!\"",
        "Did Nuh stop? No. He kept building, calm and patient, because he trusted Allah. And sometimes, doing the right thing means people will laugh at you. That's okay. Allah sees."
      ]},
      { scene: "aboard", scenes: ["flood", "pairs", "aboard", "bismillah"], title: "Climb aboard!", text: [
        "Then the day came. Water began to burst up from the ground. Rain poured down from the sky like it had never rained before.",
        "Allah told Nuh: \"Bring onto the ship a pair of every kind of animal, one male and one female. And bring your family and the people who believe.\"",
        "Can you imagine the line? Two of this, two of that, all walking up into the Ark.",
        "As they climbed aboard, Nuh said a beautiful dua: Bismillahi majreha wa mursaha. In the name of Allah it sails, and in the name of Allah it stops."
      ]},
      { scene: "waves", scenes: ["waves", "mountain", "calm"], title: "Waves like mountains", text: [
        "The water rose higher and higher. The waves grew as big as mountains! But the Ark sailed on, steady and safe, because Allah was taking care of it.",
        "Nuh saw one of his own sons standing far away. \"My son! Come with us!\" he called. But the son said, \"I'll climb a mountain. The mountain will keep me safe.\" Nuh told him gently, \"Today, nothing can keep anyone safe except Allah's mercy.\" The son did not come, and a wave came between them. Nuh was very sad.",
        "This teaches us something important: we listen to good advice, and we always run to Allah first."
      ]},
      { scene: "morning", scenes: ["recede", "morning"], title: "A quiet, sunny morning", text: [
        "Then Allah spoke to the earth and the sky. \"O earth, swallow your water! O sky, hold back your rain!\" And the water went down, down, down. The Ark came to rest on a mountain called Al-Judi.",
        "The doors opened. The animals stepped out onto fresh, wet grass. The believers breathed the clean air. And Nuh made dua: \"My Lord, let me land in a blessed place, for You are the best to bring us safely home.\""
      ]},
      { scene: "goodnight", scenes: ["lesson", "lesson", "goodnight"], title: "Goodnight", text: [
        "So, what did we learn tonight? Nuh was patient for a very long time. He kept doing what was right, even when people laughed. And Allah kept him safe.",
        "When something is hard for you, be like Nuh: be patient, and trust Allah.",
        "Now close your eyes. Goodnight, little one. Fi amanillah."
      ]}
    ],
    dua: {
      arabic: "بِسْمِ ٱللَّهِ مَجْرىٰهَا وَمُرْسَىٰهَا",
      say: "Bismillahi majreha wa mursaha",
      meaning: "In the name of Allah it sails, and in the name of Allah it stops.",
      when: "Say it when you get into a car, bus, boat or plane.",
      ref: "Surah Hud 11:41"
    },
    quiz: [
      { q: "What did Allah tell Nuh to build?", options: ["A house", "A big ship", "A tall tower"], answer: 1,
        yes: "Yes! A big ship, made of wooden planks and nails." },
      { q: "When people laughed at Nuh, what did he do?", options: ["He stopped building", "He got angry", "He kept going patiently and trusted Allah"], answer: 2,
        yes: "That's right. Nuh was patient, just like we can be." },
      { q: "What did Nuh say when they climbed onto the Ark?", options: ["Bismillahi majreha wa mursaha", "Alhamdulillah", "Subhan Allah"], answer: 0,
        yes: "Mashallah! Now you can say it in the car too." }
    ]
  }
];

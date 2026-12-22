export const LEVEL_A1 = {
  id: 'A1',
  order: 1,
  cefrBadge: 'A1',
  title: 'A1 — Beginner Reading',
  shortDesc:
    'Short, everyday paragraphs covering main ideas, basic facts, and familiar words.',
  estimatedReadMin: 5,
  lesson: {
    overview:
      'At A1 level, reading texts are short and use everyday words about home, food, school, work, and free time. You do not need to understand every single word to answer questions correctly. Instead, look for the topic first, find key words like names, numbers, and times, and match each question to the exact sentence in the paragraph.',
    strategies: [
      {
        title: 'Find the Big Topic First',
        explanation:
          'Before reading every detail, read the title and the first sentence. They usually tell you who the text is about and what is happening.',
        steps: [
          'Read the paragraph title first.',
          'Read the first sentence slowly.',
          'Ask yourself: "Who or what is this paragraph about?"',
        ],
        examples: [
          {
            en: 'Milo is a small orange cat. He sleeps on the warm chair every afternoon.',
            tr: 'Milo küçük turuncu bir kedidir. Her öğleden sonra sıcak sandalyede uyur.',
          },
          {
            en: 'Anna wakes up at seven o\'clock. She makes hot tea and eats toast.',
            tr: 'Anna saat yedide uyanır. Sıcak çay yapar ve kızarmış ekmek yer.',
          },
        ],
      },
      {
        title: 'Scan for Names, Numbers, and Times',
        explanation:
          'Many beginner questions ask "When?", "Where?", "How many?", or "How much?". Move your eyes quickly to find numbers, days, places, and capital letters.',
        steps: [
          'Read the question word (who, where, when, how much).',
          'Look for numbers, times, or capital letters in the paragraph.',
          'Read the full sentence around that word to be sure.',
        ],
        examples: [
          {
            en: 'The train leaves from platform three at 9:15 in the morning.',
            tr: 'Tren sabah 9:15\'te üçüncü perondan kalkar.',
          },
          {
            en: 'The blue backpack costs twenty-five dollars at the corner shop.',
            tr: 'Mavi sırt çantası köşedeki dükkanda yirmi beş dolara satılır.',
          },
        ],
      },
      {
        title: 'Guess New Words from Neighbors',
        explanation:
          'If you see a word you do not know, do not stop reading. Look at the easy words before and after it to guess the meaning.',
        steps: [
          'Underline or notice the unknown word.',
          'Look at the words right next to it (verbs, places, or feelings).',
          'Test a simple meaning in the sentence to see if it fits.',
        ],
        examples: [
          {
            en: 'The soup is delicious, so everyone asks for a second bowl.',
            tr: 'Çorba çok lezzetli, bu yüzden herkes ikinci bir kase istiyor.',
          },
          {
            en: 'It is chilly today, so Maya puts on her thick coat and scarf.',
            tr: 'Bugün hava serin, bu yüzden Maya kalın montunu ve atkısını giyiyor.',
          },
        ],
      },
      {
        title: 'Follow Small Pronouns Back',
        explanation:
          'Words like he, she, it, and they replace a noun from an earlier sentence. Always look back one sentence to check who or what they mean.',
        steps: [
          'Circle the pronoun (he, she, it, they, we) in the sentence.',
          'Look at the sentence right before it.',
          'Match singular/plural and person/thing to find the real noun.',
        ],
        examples: [
          {
            en: 'Leo has a new bike. He rides it to school every sunny day.',
            tr: 'Leo\'nun yeni bir bisikleti var. Her güneşli gün onu okula sürer.',
          },
          {
            en: 'Sara buys fresh apples at the market. They are sweet and cheap.',
            tr: 'Sara pazardan taze elmalar alır. Onlar tatlı ve ucuzdur.',
          },
        ],
      },
    ],
    questionTypeGuide: [
      {
        type: 'main_idea',
        title: 'Main Idea',
        howToSpot:
          'Look for prompts like "What is this paragraph mostly about?" or "What is the main idea?"',
        howToSolve:
          'Check the title, the first sentence, and the last sentence. Pick the option that covers the whole paragraph, not just one tiny detail.',
      },
      {
        type: 'detail',
        title: 'Detail (Specific Facts)',
        howToSpot:
          'Look for "What", "Where", "When", "Who", "How many", or "How much" questions.',
        howToSolve:
          'Find the matching key word or number in the text. Read that whole sentence carefully because wrong options often change one small word.',
      },
      {
        type: 'vocabulary',
        title: 'Vocabulary in Context',
        howToSpot:
          'Look for "What does the word \'...\' mean in the text?" or "Which word is closest in meaning to \'...\'?"',
        howToSolve:
          'Put each option inside the sentence instead of the target word. Choose the one that keeps the same meaning and makes sense.',
      },
      {
        type: 'reference',
        title: 'Reference (Pronouns)',
        howToSpot:
          'Look for "What does \'it\' / \'they\' / \'he\' / \'she\' refer to?"',
        howToSolve:
          'Read the sentence before the pronoun. Check whether you need one person, one thing, or more than one person/thing.',
      },
      {
        type: 'true_false',
        title: 'True / False Statements',
        howToSpot:
          'Look for "Which sentence is TRUE?" or "Which statement is FALSE according to the text?"',
        howToSolve:
          'Check every option one by one against the paragraph. Watch out for words like "never", "always", "only", and swapped numbers or names.',
      },
    ],
    workedExample: {
      title: 'Sam\'s Saturday Market',
      text: 'Every Saturday morning, Sam walks to the small market near his house. He always buys red apples, fresh bread, and yellow cheese. The market is busy at ten o\'clock, so Sam arrives early at eight. He brings a big cloth bag because he does not like plastic bags.',
      textTr:
        'Her cumartesi sabahı Sam evinin yakınındaki küçük pazara yürür. Her zaman kırmızı elma, taze ekmek ve sarı peynir alır. Pazar saat onda kalabalık olur, bu yüzden Sam sekizde erken gelir. Plastik poşetleri sevmediği için yanında büyük bir bez çanta getirir.',
      question: 'Why does Sam go to the market at eight o\'clock?',
      options: [
        'Because he buys plastic bags there.',
        'Because the market is busy at ten o\'clock.',
        'Because the market closes at nine o\'clock.',
        'Because he lives far from the market.',
      ],
      answer: 'Because the market is busy at ten o\'clock.',
      walkthrough:
        'Look for the words "eight" and "because/so" in the text. Sentence 3 says: "The market is busy at ten o\'clock, so Sam arrives early at eight." The word "so" shows the result (arriving at eight) after the reason (busy at ten). The other choices are false or not in the text.',
    },
    keyLinkers: [
      {
        word: 'and',
        role: 'Adds another similar idea or item.',
        example: 'She drinks coffee and eats an egg every morning.',
        tr: 'Her sabah kahve içer ve bir yumurta yer.',
      },
      {
        word: 'but',
        role: 'Shows a contrast or opposite idea.',
        example: 'The room is small, but it is very sunny.',
        tr: 'Oda küçük ama çok güneşli.',
      },
      {
        word: 'because',
        role: 'Gives the reason why something happens.',
        example: 'He wears a jacket because the wind is cold.',
        tr: 'Rüzgar soğuk olduğu için ceket giyiyor.',
      },
      {
        word: 'so',
        role: 'Shows the result of something.',
        example: 'The bus is late, so Nina walks to work.',
        tr: 'Otobüs gecikti, bu yüzden Nina işe yürüyor.',
      },
      {
        word: 'first / then',
        role: 'Shows the order of steps or events.',
        example: 'First, I wash the fruit. Then, I put it in a bowl.',
        tr: 'Önce meyveyi yıkarım. Sonra bir kaseye koyarım.',
      },
    ],
    commonTraps: [
      {
        trap: 'Choosing an option just because it repeats a word from the text',
        wrongApproach:
          'Picking the answer immediately when you see the same word from the paragraph.',
        rightApproach:
          'Read the entire sentence in both the text and the option to check if the meaning matches.',
      },
      {
        trap: 'Missing "NOT" or "FALSE" in the question',
        wrongApproach:
          'Reading quickly and choosing the first true sentence you see.',
        rightApproach:
          'Underline words like NOT, FALSE, or EXCEPT in the question before checking options.',
      },
      {
        trap: 'Stopping at the first unknown word',
        wrongApproach:
          'Getting stuck on one difficult word and forgetting the rest of the paragraph.',
        rightApproach:
          'Keep reading to the end of the sentence; easy words nearby usually explain the idea.',
      },
      {
        trap: 'Picking a tiny detail for a Main Idea question',
        wrongApproach:
          'Choosing an option that is true for only one sentence of the text.',
        rightApproach:
          'Choose the option that describes the whole paragraph from start to finish.',
      },
    ],
    proTips: [
      'Read the question before reading the paragraph so your eyes know what to look for.',
      'Check numbers, times, days of the week, and names twice — distractors often change just one.',
      'Eliminate options that are clearly wrong first; even at A1, crossing out two choices makes the answer clear.',
    ],
  },
  exams: [
    {
      id: 'A1_exam_01',
      examNumber: 1,
      level: 'A1',
      title: 'Exam 1: Everyday Morning & Home',
      subtitle: 'Simple routines, a sunny apartment, and a friendly pet.',
      difficulty: 'beginner',
      optionCount: 4,
      paragraphs: [
        {
          id: 'A1_e01_p1',
          title: 'Anna\'s Morning Routine',
          topic: 'daily life',
          text: 'Anna wakes up at seven o\'clock every weekday. First, she washes her face and brushes her teeth. Then she goes to the kitchen and drinks a cup of warm tea. She eats two slices of toast with jam. At eight o\'clock, she puts on her coat and walks to the bus stop near her building.',
        },
        {
          id: 'A1_e01_p2',
          title: 'A Small Sunny Apartment',
          topic: 'home',
          text: 'Tom lives in a small apartment on the third floor. It has one bedroom, a clean bathroom, a bright kitchen, and a cozy living room. In the living room, there is a soft blue sofa near the window. Tom loves the tiny balcony because he keeps four green plants there and reads outside in summer.',
        },
        {
          id: 'A1_e01_p3',
          title: 'Milo the Orange Cat',
          topic: 'pets',
          text: 'Milo is a friendly orange cat with green eyes. Every afternoon, he sleeps on a soft chair in the sunny living room. Milo loves fish, so his owner feeds him a small bowl at six o\'clock. After dinner, he runs around the rug and plays with his favorite red ball for twenty minutes.',
        },
      ],
      questions: [
        {
          id: 'A1_e01_q01',
          paragraphId: 'A1_e01_p1',
          questionType: 'main_idea',
          prompt: 'What is this paragraph mostly about?',
          options: [
            'What Anna does every weekday morning',
            'Anna\'s favorite weekend dinner',
            'How to make warm tea and toast',
            'Anna\'s job at a bus station',
          ],
          answer: 'What Anna does every weekday morning',
          hint: 'Look at the title and the first sentence.',
          evidence: 'Anna wakes up at seven o\'clock every weekday.',
          explanation:
            'The paragraph lists Anna\'s steps from waking up at seven to walking to the bus stop at eight on weekdays.',
        },
        {
          id: 'A1_e01_q02',
          paragraphId: 'A1_e01_p1',
          questionType: 'detail',
          prompt: 'What does Anna drink in the kitchen?',
          options: [
            'A glass of milk',
            'A cup of warm tea',
            'A glass of cold juice',
            'A cup of hot coffee',
          ],
          answer: 'A cup of warm tea',
          hint: 'Look for the sentence with the word "kitchen".',
          evidence:
            'Then she goes to the kitchen and drinks a cup of warm tea.',
          explanation:
            'The text directly states that she drinks a cup of warm tea in the kitchen.',
        },
        {
          id: 'A1_e01_q03',
          paragraphId: 'A1_e01_p1',
          questionType: 'detail',
          prompt: 'What time does Anna leave for the bus stop?',
          options: [
            'At six o\'clock',
            'At seven o\'clock',
            'At seven thirty',
            'At eight o\'clock',
          ],
          answer: 'At eight o\'clock',
          hint: 'Check the last sentence for a time.',
          evidence:
            'At eight o\'clock, she puts on her coat and walks to the bus stop near her building.',
          explanation:
            'Anna wakes up at seven o\'clock, and she puts on her coat and walks to the bus stop at eight o\'clock.',
        },
        {
          id: 'A1_e01_q04',
          paragraphId: 'A1_e01_p1',
          questionType: 'reference',
          prompt: 'In the third sentence, who does the word "she" refer to?',
          options: ['A bus driver', 'Anna', 'Anna\'s mother', 'Anna\'s sister'],
          answer: 'Anna',
          hint: 'Only one person is mentioned in the paragraph.',
          evidence:
            'Anna wakes up at seven o\'clock every weekday. First, she washes her face and brushes her teeth.',
          explanation:
            'The pronoun "she" refers back to Anna, the only person in the paragraph.',
        },
        {
          id: 'A1_e01_q05',
          paragraphId: 'A1_e01_p2',
          questionType: 'detail',
          prompt: 'Which floor is Tom\'s apartment on?',
          options: [
            'The first floor',
            'The second floor',
            'The third floor',
            'The fourth floor',
          ],
          answer: 'The third floor',
          hint: 'Read the first sentence carefully for a number.',
          evidence: 'Tom lives in a small apartment on the third floor.',
          explanation:
            'Sentence 1 states directly that the apartment is on the third floor. "Four" later in the text counts plants, not floors.',
        },
        {
          id: 'A1_e01_q06',
          paragraphId: 'A1_e01_p2',
          questionType: 'vocabulary',
          prompt: 'In the paragraph, what does the word "tiny" mean?',
          options: ['Very noisy', 'Very dark', 'Very old', 'Very small'],
          answer: 'Very small',
          hint: 'Look at the description of the whole apartment and the balcony.',
          evidence:
            'Tom loves the tiny balcony because he keeps four green plants there and reads outside in summer.',
          explanation:
            'In everyday English, "tiny" means very small, which fits Tom\'s small apartment.',
        },
        {
          id: 'A1_e01_q07',
          paragraphId: 'A1_e01_p2',
          questionType: 'true_false',
          prompt: 'Which sentence is TRUE about Tom\'s apartment?',
          options: [
            'It has four green plants on the balcony.',
            'It has two large bedrooms.',
            'There is a red sofa in the kitchen.',
            'It does not have a bathroom.',
          ],
          answer: 'It has four green plants on the balcony.',
          hint: 'Compare each option to the rooms and items named in the text.',
          evidence:
            'Tom loves the tiny balcony because he keeps four green plants there and reads outside in summer.',
          explanation:
            'Tom keeps four green plants on the balcony. The apartment has one bedroom, a clean bathroom, and a blue sofa in the living room.',
        },
        {
          id: 'A1_e01_q08',
          paragraphId: 'A1_e01_p3',
          questionType: 'detail',
          prompt: 'Where does Milo sleep in the afternoon?',
          options: [
            'On a soft chair',
            'Inside a big box',
            'Outside in the garden',
            'Under the kitchen table',
          ],
          answer: 'On a soft chair',
          hint: 'Look for the word "sleeps".',
          evidence:
            'Every afternoon, he sleeps on a soft chair in the sunny living room.',
          explanation:
            'The paragraph says Milo sleeps on a soft chair in the living room every afternoon.',
        },
        {
          id: 'A1_e01_q09',
          paragraphId: 'A1_e01_p3',
          questionType: 'vocabulary',
          prompt: 'What does "favorite" mean in the last sentence?',
          options: [
            'Broken and old',
            'Very heavy',
            'Hard to find',
            'Most liked',
          ],
          answer: 'Most liked',
          hint: 'Think about why Milo plays with that red ball every evening.',
          evidence:
            'After dinner, he runs around the rug and plays with his favorite red ball for twenty minutes.',
          explanation:
            'Something "favorite" is the one you like the most, so Milo plays with his red ball the most.',
        },
        {
          id: 'A1_e01_q10',
          paragraphId: 'A1_e01_p3',
          questionType: 'true_false',
          prompt: 'Which statement is FALSE about Milo?',
          options: [
            'Milo eats dinner at six o\'clock.',
            'Milo plays with a blue ball for one hour.',
            'Milo has green eyes.',
            'Milo loves fish.',
          ],
          answer: 'Milo plays with a blue ball for one hour.',
          hint: 'Check the color of the toy and how long Milo plays.',
          evidence:
            'After dinner, he runs around the rug and plays with his favorite red ball for twenty minutes.',
          explanation:
            'The text says Milo plays with a red ball for twenty minutes, not a blue ball for one hour.',
        },
      ],
    },
    {
      id: 'A1_exam_02',
      examNumber: 2,
      level: 'A1',
      title: 'Exam 2: Food, Weather & School',
      subtitle: 'Market fruit, a rainy day, English class, and a new backpack.',
      difficulty: 'beginner',
      optionCount: 4,
      paragraphs: [
        {
          id: 'A1_e02_p1',
          title: 'Fresh Fruit at the Market',
          topic: 'food',
          text: 'Every Saturday morning, Nora visits the fruit market with her dad. They buy sweet red apples, yellow bananas, and juicy oranges. The fruit at the market is fresh and cheap, so the stalls are always busy. Nora helps carry the heavy brown bag back home. Later, they make a cool fruit salad for lunch.',
        },
        {
          id: 'A1_e02_p2',
          title: 'A Rainy Tuesday',
          topic: 'weather',
          text: 'Tuesday starts with dark gray clouds in the sky. A cool wind blows leaves across the street, and light rain begins to fall. Before leaving the house, Omar puts on his warm blue raincoat and takes a big yellow umbrella. Cars drive slowly on the wet roads because it is hard to see well.',
        },
        {
          id: 'A1_e02_p3',
          title: 'Leo\'s English Class',
          topic: 'school',
          text: 'Leo goes to English class every Monday and Wednesday in room twelve. His teacher, Ms. Clark, smiles a lot and speaks clearly. First, the students read short stories together. Then they write new words in their notebooks and practice easy questions with a partner. Leo enjoys class because everyone helps each other.',
        },
        {
          id: 'A1_e02_p4',
          title: 'The Blue Backpack',
          topic: 'shopping',
          text: 'Maya needs a new bag for school, so she visits a big store downtown. She sees a nice blue backpack on the top shelf. It costs twenty-five dollars and has three strong pockets for books, pens, and a water bottle. Maya checks the zipper, smiles, and buys it right away.',
        },
      ],
      questions: [
        {
          id: 'A1_e02_q01',
          paragraphId: 'A1_e02_p1',
          questionType: 'detail',
          prompt: 'Who does Nora go to the market with?',
          options: ['Her teacher', 'Her sister', 'Her friend', 'Her dad'],
          answer: 'Her dad',
          hint: 'Read the end of the first sentence.',
          evidence:
            'Every Saturday morning, Nora visits the fruit market with her dad.',
          explanation:
            'Sentence 1 states that Nora visits the fruit market with her dad.',
        },
        {
          id: 'A1_e02_q02',
          paragraphId: 'A1_e02_p1',
          questionType: 'reference',
          prompt: 'In the last sentence, who does "they" refer to?',
          options: [
            'The apples and oranges',
            'Nora and her dad',
            'The market sellers',
            'Nora\'s classmates',
          ],
          answer: 'Nora and her dad',
          hint: 'Look at who is visiting the market and going home together.',
          evidence:
            'Nora helps carry the heavy brown bag back home. Later, they make a cool fruit salad for lunch.',
          explanation:
            '"They" refers to Nora and her dad, the two people making lunch after coming home.',
        },
        {
          id: 'A1_e02_q03',
          paragraphId: 'A1_e02_p1',
          questionType: 'detail',
          prompt: 'Why are the market stalls always busy?',
          options: [
            'The fruit is fresh and cheap.',
            'The market only opens at night.',
            'It is inside a warm mall.',
            'They sell free chocolate.',
          ],
          answer: 'The fruit is fresh and cheap.',
          hint: 'Look for the sentence containing the word "so".',
          evidence:
            'The fruit at the market is fresh and cheap, so the stalls are always busy.',
          explanation:
            'The word "so" links the reason (fresh and cheap fruit) to the result (busy stalls).',
        },
        {
          id: 'A1_e02_q04',
          paragraphId: 'A1_e02_p2',
          questionType: 'main_idea',
          prompt: 'What is the main idea of this paragraph?',
          options: [
            'How to clean a blue raincoat',
            'A sunny afternoon at the park',
            'A long car trip to another city',
            'A rainy morning and how Omar gets ready',
          ],
          answer: 'A rainy morning and how Omar gets ready',
          hint: 'Notice what happens in the sky and what Omar puts on.',
          evidence:
            'Tuesday starts with dark gray clouds in the sky. A cool wind blows leaves across the street, and light rain begins to fall.',
          explanation:
            'The paragraph describes rainy Tuesday weather, Omar\'s raincoat and umbrella, and slow cars on wet roads.',
        },
        {
          id: 'A1_e02_q05',
          paragraphId: 'A1_e02_p2',
          questionType: 'detail',
          prompt: 'What color is Omar\'s umbrella?',
          options: ['Blue', 'Yellow', 'Gray', 'Red'],
          answer: 'Yellow',
          hint: 'Be careful not to mix up the raincoat color and the umbrella color.',
          evidence:
            'Before leaving the house, Omar puts on his warm blue raincoat and takes a big yellow umbrella.',
          explanation:
            'His raincoat is blue, while his umbrella is yellow.',
        },
        {
          id: 'A1_e02_q06',
          paragraphId: 'A1_e02_p2',
          questionType: 'true_false',
          prompt: 'Which sentence is TRUE according to the text?',
          options: [
            'The sky is bright blue on Tuesday.',
            'Cars drive very fast on the street.',
            'Cars drive slowly on the wet roads.',
            'Omar stays inside all day.',
          ],
          answer: 'Cars drive slowly on the wet roads.',
          hint: 'Check the last sentence of the paragraph.',
          evidence:
            'Cars drive slowly on the wet roads because it is hard to see well.',
          explanation:
            'The text directly says cars drive slowly on the wet roads because it is hard to see well.',
        },
        {
          id: 'A1_e02_q07',
          paragraphId: 'A1_e02_p3',
          questionType: 'detail',
          prompt: 'What do the students do FIRST in Leo\'s class?',
          options: [
            'Read short stories together',
            'Take a long writing test',
            'Listen to English songs',
            'Write new words in notebooks',
          ],
          answer: 'Read short stories together',
          hint: 'Look for the signal word "First".',
          evidence: 'First, the students read short stories together.',
          explanation:
            'The linker "First" shows that reading short stories happens before writing new words.',
        },
        {
          id: 'A1_e02_q08',
          paragraphId: 'A1_e02_p3',
          questionType: 'vocabulary',
          prompt: 'What does "partner" mean in this paragraph?',
          options: [
            'Another student you work with',
            'A classroom chair',
            'A new dictionary',
            'A homework page',
          ],
          answer: 'Another student you work with',
          hint: 'Look at the verb "practice easy questions with".',
          evidence:
            'Then they write new words in their notebooks and practice easy questions with a partner.',
          explanation:
            'You practice speaking questions with a classmate — another student working with you.',
        },
        {
          id: 'A1_e02_q09',
          paragraphId: 'A1_e02_p4',
          questionType: 'detail',
          prompt: 'How much does the blue backpack cost?',
          options: [
            'Fifteen dollars',
            'Twenty dollars',
            'Twenty-five dollars',
            'Thirty dollars',
          ],
          answer: 'Twenty-five dollars',
          hint: 'Scan the paragraph for the word "dollars".',
          evidence:
            'It costs twenty-five dollars and has three strong pockets for books, pens, and a water bottle.',
          explanation:
            'The paragraph directly gives the price as twenty-five dollars.',
        },
        {
          id: 'A1_e02_q10',
          paragraphId: 'A1_e02_p4',
          questionType: 'reference',
          prompt: 'What does "it" refer to in the last sentence?',
          options: [
            'The downtown store',
            'The top shelf',
            'The water bottle',
            'The blue backpack',
          ],
          answer: 'The blue backpack',
          hint: 'What object does Maya check and buy?',
          evidence:
            'She sees a nice blue backpack on the top shelf. It costs twenty-five dollars and has three strong pockets for books, pens, and a water bottle. Maya checks the zipper, smiles, and buys it right away.',
          explanation:
            'Maya is shopping for a bag, checks the zipper, and buys the blue backpack.',
        },
      ],
    },
    {
      id: 'A1_exam_03',
      examNumber: 3,
      level: 'A1',
      title: 'Exam 3: Free Time, Jobs & Town',
      subtitle: 'Parks, work, trains, football, and a quiet street library.',
      difficulty: 'beginner',
      optionCount: 4,
      paragraphs: [
        {
          id: 'A1_e03_p1',
          title: 'Evening Park Walk',
          topic: 'hobbies',
          text: 'After dinner, Ben and his sister walk their brown dog in Green Park. The air feels cool under the tall trees. People jog on the wide path, and children wave from the grass. Ben sits on a wooden bench for ten minutes while the dog drinks clean water from a small bowl.',
        },
        {
          id: 'A1_e03_p2',
          title: 'Working at the Bakery',
          topic: 'jobs',
          text: 'David is a baker at a little shop near the main square. He starts work at five in the morning because customers want warm bread early. The shop smells wonderful with fresh rolls and sweet cakes. David likes his job because people always smile when they leave with a warm bag.',
        },
        {
          id: 'A1_e03_p3',
          title: 'The Train to Lakeville',
          topic: 'travel',
          text: 'Every Friday, Lena takes the morning train to visit her aunt in Lakeville. The train leaves from platform three at 9:15. The ride takes forty minutes, so Lena sits by the window and reads a magazine. She loves watching green farms and small rivers pass outside the glass.',
        },
        {
          id: 'A1_e03_p4',
          title: 'Sunday Football Practice',
          topic: 'sports',
          text: 'On Sunday afternoons, ten friends meet at the park field to play football. Sam is the goalkeeper, so he stands near the net and catches the ball. Everyone runs hard for one hour and laughs a lot. After the game, they sit on the grass and drink cold water together.',
        },
        {
          id: 'A1_e03_p5',
          title: 'Our Quiet Street Library',
          topic: 'town',
          text: 'Our neighborhood library is a calm place on Oak Street. It is open from Tuesday to Saturday, and a library card is free for everyone. There is a bright corner with picture books for young children. The staff are polite and always help visitors find good books to borrow.',
        },
      ],
      questions: [
        {
          id: 'A1_e03_q01',
          paragraphId: 'A1_e03_p1',
          questionType: 'detail',
          prompt: 'When do Ben and his sister go to Green Park?',
          options: [
            'Before breakfast',
            'At lunchtime',
            'After dinner',
            'Late at night',
          ],
          answer: 'After dinner',
          hint: 'Read the very first two words of the paragraph.',
          evidence:
            'After dinner, Ben and his sister walk their brown dog in Green Park.',
          explanation:
            'The opening words tell us they walk their dog after dinner.',
        },
        {
          id: 'A1_e03_q02',
          paragraphId: 'A1_e03_p1',
          questionType: 'true_false',
          prompt: 'Which statement is TRUE about the walk in Green Park?',
          options: [
            'The dog sleeps inside a car.',
            'Ben sits on a wooden bench for ten minutes.',
            'The trees in the park are very short.',
            'Ben walks alone without his sister.',
          ],
          answer: 'Ben sits on a wooden bench for ten minutes.',
          hint: 'Look at the last sentence.',
          evidence:
            'Ben sits on a wooden bench for ten minutes while the dog drinks clean water from a small bowl.',
          explanation:
            'The paragraph directly states Ben sits on a wooden bench for ten minutes while the dog drinks water.',
        },
        {
          id: 'A1_e03_q03',
          paragraphId: 'A1_e03_p2',
          questionType: 'detail',
          prompt: 'Why does David start work at five in the morning?',
          options: [
            'Because the bus only runs at five',
            'Because he cleans the park first',
            'Because customers want warm bread early',
            'Because the shop closes at seven',
          ],
          answer: 'Because customers want warm bread early',
          hint: 'Look for the word "because" in sentence 2.',
          evidence:
            'He starts work at five in the morning because customers want warm bread early.',
          explanation:
            'The sentence after "because" gives the exact reason David begins so early.',
        },
        {
          id: 'A1_e03_q04',
          paragraphId: 'A1_e03_p2',
          questionType: 'vocabulary',
          prompt: 'What does "wonderful" mean in sentence 3?',
          options: ['Very good', 'Very bad', 'Very cold', 'Very quiet'],
          answer: 'Very good',
          hint: 'Think about how a bakery with fresh rolls and sweet cakes smells.',
          evidence:
            'The shop smells wonderful with fresh rolls and sweet cakes.',
          explanation:
            'Fresh rolls and sweet cakes give the bakery a very good smell, so "wonderful" means very good.',
        },
        {
          id: 'A1_e03_q05',
          paragraphId: 'A1_e03_p3',
          questionType: 'detail',
          prompt: 'How long is the train ride to Lakeville?',
          options: [
            'Fifteen minutes',
            'Thirty minutes',
            'Forty minutes',
            'Two hours',
          ],
          answer: 'Forty minutes',
          hint: 'Do not confuse the departure time (9:15) with the length of the ride.',
          evidence:
            'The ride takes forty minutes, so Lena sits by the window and reads a magazine.',
          explanation:
            'Sentence 3 directly says the ride takes forty minutes.',
        },
        {
          id: 'A1_e03_q06',
          paragraphId: 'A1_e03_p3',
          questionType: 'main_idea',
          prompt: 'What is the main topic of this train story?',
          options: [
            'The best restaurants in Lakeville',
            'A magazine about green farms',
            'Lena\'s Friday train trip to visit her aunt',
            'How to buy a cheap train ticket online',
          ],
          answer: 'Lena\'s Friday train trip to visit her aunt',
          hint: 'Look at the title and sentence 1.',
          evidence:
            'Every Friday, Lena takes the morning train to visit her aunt in Lakeville.',
          explanation:
            'Every sentence describes Lena\'s regular morning train trip to Lakeville.',
        },
        {
          id: 'A1_e03_q07',
          paragraphId: 'A1_e03_p4',
          questionType: 'detail',
          prompt: 'What is Sam\'s role in the football game?',
          options: ['Visitor', 'Referee', 'Coach', 'Goalkeeper'],
          answer: 'Goalkeeper',
          hint: 'Find Sam\'s name in sentence 2.',
          evidence:
            'Sam is the goalkeeper, so he stands near the net and catches the ball.',
          explanation:
            'The text directly states Sam is the goalkeeper who catches the ball near the net.',
        },
        {
          id: 'A1_e03_q08',
          paragraphId: 'A1_e03_p4',
          questionType: 'reference',
          prompt: 'In the final sentence, who does "they" refer to?',
          options: [
            'Only Sam and his brother',
            'The ten friends playing football',
            'Children watching the game',
            'The park workers',
          ],
          answer: 'The ten friends playing football',
          hint: 'Look back at sentence 1 to see who meets at the park and plays for one hour.',
          evidence:
            'On Sunday afternoons, ten friends meet at the park field to play football.',
          explanation:
            '"They" refers to the group of ten friends who just finished playing football.',
        },
        {
          id: 'A1_e03_q09',
          paragraphId: 'A1_e03_p5',
          questionType: 'true_false',
          prompt: 'Which statement is FALSE about the library?',
          options: [
            'There is a corner for young children.',
            'It is open every Sunday morning.',
            'A library card is free for everyone.',
            'It is on Oak Street.',
          ],
          answer: 'It is open every Sunday morning.',
          hint: 'Check which days of the week the library is open.',
          evidence:
            'It is open from Tuesday to Saturday, and a library card is free for everyone.',
          explanation:
            'The library is open Tuesday to Saturday, so it is closed on Sundays (and Mondays).',
        },
        {
          id: 'A1_e03_q10',
          paragraphId: 'A1_e03_p5',
          questionType: 'vocabulary',
          prompt: 'What does "calm" mean in the first sentence?',
          options: ['Quiet and peaceful', 'Far away', 'Very expensive', 'Loud and fast'],
          answer: 'Quiet and peaceful',
          hint: 'Compare "calm" with the title "Our Quiet Street Library".',
          evidence:
            'Our neighborhood library is a calm place on Oak Street.',
          explanation:
            'Libraries are quiet, relaxing places; "calm" matches the word "quiet" in the title.',
        },
      ],
    },
    {
      id: 'A1_exam_04',
      examNumber: 4,
      level: 'A1',
      title: 'Exam 4: Daily Errands & Neighborhood',
      subtitle: 'Packing for the beach, a backyard garden, family dinner, and a new café.',
      difficulty: 'medium',
      optionCount: 5,
      paragraphs: [
        {
          id: 'A1_e04_p1',
          title: 'Packing for a Beach Day',
          topic: 'travel',
          text: 'The weather forecast says Sunday will be hot and sunny, so Sofia packs her beach bag on Saturday night. First, she puts in a large striped towel, a light hat, and a bottle of sunscreen. Next, she makes two cheese sandwiches and fills a cold bottle with water. She also remembers her sunglasses because the bright sun hurts her eyes near the water.\n\nBefore going to bed, Sofia checks her list one more time and adds a small paperback book to read under the umbrella. She leaves her sandals beside the front door so she can find them fast in the morning. Her friend Leo is going to meet her at the bus stop at nine o\'clock, and Sofia feels very excited for a relaxing day beside the sea.',
        },
        {
          id: 'A1_e04_p2',
          title: 'Grandpa\'s Vegetable Garden',
          topic: 'hobbies',
          text: 'Behind Grandpa\'s house, there is a small garden full of neat green rows. He grows red tomatoes, sweet carrots, and shiny green peppers every summer. Grandpa waters the plants every evening after six o\'clock, when the air is cooler. He never buys vegetables at the store because his garden gives his family plenty of fresh food.\n\nNeighbors often stop by to chat and ask for gardening tips. Sometimes Grandpa puts extra tomatoes in a brown paper bag for the old lady next door. On Saturday mornings, my brother and I help him pull out small weeds around the young plants. Grandpa smiles and says good food tastes even better when you grow it with your own hands.',
        },
        {
          id: 'A1_e04_p3',
          title: 'Dinner for Four',
          topic: 'food',
          text: 'On Thursday evenings, Marco usually cooks dinner for his parents and his younger sister. Tonight he is making warm pasta with homemade tomato sauce, garlic bread, and a crisp green salad. The kitchen smells lovely, and everyone sets the table together at half past six.\n\nWhile the pasta boils in a big pot, Marco slices fresh cucumbers and puts cold water glasses next to every plate. His parents come into the room smiling because Thursday is their favorite night of the week. Everyone talks about work and school while enjoying the warm meal together. After the meal, Marco does not wash the dishes because his sister always cleans up when he cooks.',
        },
        {
          id: 'A1_e04_p4',
          title: 'The New Corner Café',
          topic: 'town',
          text: 'A small café opened on River Street last month, and it is already popular with local students. Inside, there are warm lights, wooden tables, and quiet music. The menu is simple, with fresh coffee, herbal tea, and soft lemon cake.\n\nEvery morning at eight o\'clock, the friendly owner greets people by name and writes the daily drink specials on a small black board near the door. Near the back wall, there is also a shelf with magazines and storybooks for guests who want a peaceful break. Many students sit by the big front window with their laptops because the café has fast free Wi-Fi and comfortable chairs.',
        },
      ],
      questions: [
        {
          id: 'A1_e04_q01',
          paragraphId: 'A1_e04_p1',
          questionType: 'detail',
          prompt: 'When does Sofia pack her beach bag?',
          options: [
            'Friday afternoon',
            'Saturday morning',
            'Saturday night',
            'Sunday morning',
            'Sunday afternoon',
          ],
          answer: 'Saturday night',
          hint: 'Read the end of the first sentence carefully.',
          evidence:
            'The weather forecast says Sunday will be hot and sunny, so Sofia packs her beach bag on Saturday night.',
          explanation:
            'The beach day is Sunday, but she packs the bag the night before, on Saturday night.',
        },
        {
          id: 'A1_e04_q02',
          paragraphId: 'A1_e04_p1',
          questionType: 'inference',
          prompt: 'Why does Sofia probably pack sunscreen and a hat?',
          options: [
            'To wear them inside the house',
            'To sell them on the beach',
            'To stay warm in cold rain',
            'To share them with the bus driver',
            'To protect herself from the strong sun',
          ],
          answer: 'To protect herself from the strong sun',
          hint: 'Connect the items she packs with the weather forecast.',
          evidence:
            'First, she puts in a large striped towel, a light hat, and a bottle of sunscreen.',
          explanation:
            'Sunday will be hot and sunny, so a hat and sunscreen help protect her skin and head from the sun.',
        },
        {
          id: 'A1_e04_q03',
          paragraphId: 'A1_e04_p1',
          questionType: 'true_false',
          prompt: 'Which item does Sofia NOT mention putting in her bag?',
          options: [
            'A striped towel',
            'A pair of swimming goggles',
            'A bottle of sunscreen',
            'Cheese sandwiches',
            'Sunglasses',
          ],
          answer: 'A pair of swimming goggles',
          hint: 'Check every item named in sentences 2, 3, and 4.',
          evidence:
            'Next, she makes two cheese sandwiches and fills a cold bottle with water. She also remembers her sunglasses because the bright sun hurts her eyes near the water.',
          explanation:
            'She packs a towel, hat, sunscreen, sandwiches, water, and sunglasses, but swimming goggles are never mentioned.',
        },
        {
          id: 'A1_e04_q04',
          paragraphId: 'A1_e04_p2',
          questionType: 'detail',
          prompt: 'When does Grandpa water his plants?',
          options: [
            'Every morning at six',
            'At noon every day',
            'Every evening after six o\'clock',
            'Only on rainy weekends',
            'Once a week on Friday',
          ],
          answer: 'Every evening after six o\'clock',
          hint: 'Scan for the word "waters" and check the time of day.',
          evidence:
            'Grandpa waters the plants every evening after six o\'clock, when the air is cooler.',
          explanation:
            'The paragraph states clearly that he waters the plants every evening after six o\'clock.',
        },
        {
          id: 'A1_e04_q05',
          paragraphId: 'A1_e04_p2',
          questionType: 'vocabulary',
          prompt: 'What does "plenty of" mean in sentence 4?',
          options: [
            'More than enough',
            'Hard to wash',
            'Old and dry',
            'Almost no',
            'Very expensive',
          ],
          answer: 'More than enough',
          hint: 'Think about why Grandpa never buys vegetables at the store.',
          evidence:
            'He never buys vegetables at the store because his garden gives his family plenty of fresh food.',
          explanation:
            'Because the garden gives the family a lot of food (more than enough), they do not need to buy vegetables.',
        },
        {
          id: 'A1_e04_q06',
          paragraphId: 'A1_e04_p2',
          questionType: 'main_idea',
          prompt: 'What is the best main idea for this paragraph?',
          options: [
            'Neighbors do not like Grandpa\'s tomatoes.',
            'Grandpa works at a big supermarket.',
            'Grandpa wants to sell his small house.',
            'Grandpa grows lots of fresh vegetables behind his house.',
            'Summer is too hot for growing carrots.',
          ],
          answer: 'Grandpa grows lots of fresh vegetables behind his house.',
          hint: 'Think about the whole paragraph, not just one sentence.',
          evidence:
            'Behind Grandpa\'s house, there is a small garden full of neat green rows. He grows red tomatoes, sweet carrots, and shiny green peppers every summer.',
          explanation:
            'All five sentences describe Grandpa\'s backyard vegetable garden, how he cares for it, and how useful it is.',
        },
        {
          id: 'A1_e04_q07',
          paragraphId: 'A1_e04_p3',
          questionType: 'detail',
          prompt: 'Who washes the dishes after Thursday dinner?',
          options: [
            'A neighbor',
            'Marco\'s mother',
            'Marco',
            'Marco\'s father',
            'Marco\'s younger sister',
          ],
          answer: 'Marco\'s younger sister',
          hint: 'Look at the very last sentence carefully.',
          evidence:
            'After the meal, Marco does not wash the dishes because his sister always cleans up when he cooks.',
          explanation:
            'Because Marco cooks, his younger sister always cleans up and washes the dishes.',
        },
        {
          id: 'A1_e04_q08',
          paragraphId: 'A1_e04_p3',
          questionType: 'purpose',
          prompt: 'Why did the author write this paragraph?',
          options: [
            'To advertise a new Italian restaurant',
            'To describe Marco\'s Thursday family dinner routine',
            'To teach people how to make garlic bread',
            'To complain about washing dirty dishes',
            'To compare salads from different countries',
          ],
          answer: 'To describe Marco\'s Thursday family dinner routine',
          hint: 'Ask yourself what the writer wants to tell you overall.',
          evidence:
            'On Thursday evenings, Marco usually cooks dinner for his parents and his younger sister.',
          explanation:
            'There is no recipe or ad; the paragraph simply shares how Marco and his family share Thursday dinner.',
        },
        {
          id: 'A1_e04_q09',
          paragraphId: 'A1_e04_p4',
          questionType: 'detail',
          prompt: 'Why do many students like to sit by the big front window?',
          options: [
            'There is fast free Wi-Fi and comfortable chairs.',
            'The café sells cheap schoolbooks.',
            'The café stays open all night.',
            'They get free lemon cake every morning.',
            'The music is very loud for parties.',
          ],
          answer: 'There is fast free Wi-Fi and comfortable chairs.',
          hint: 'Look for the word "because" in the last sentence.',
          evidence:
            'Many students sit by the big front window with their laptops because the café has fast free Wi-Fi and comfortable chairs.',
          explanation:
            'The final sentence gives two clear reasons: fast free Wi-Fi and comfortable chairs.',
        },
        {
          id: 'A1_e04_q10',
          paragraphId: 'A1_e04_p4',
          questionType: 'tone',
          prompt: 'How does the author feel about the new café on River Street?',
          options: [
            'Worried and afraid',
            'Bored and tired',
            'Confused about the menu',
            'Angry and upset',
            'Positive and welcoming',
          ],
          answer: 'Positive and welcoming',
          hint: 'Notice friendly words like "warm", "quiet", "fresh", "soft", and "comfortable".',
          evidence:
            'Inside, there are warm lights, wooden tables, and quiet music.',
          explanation:
            'Words such as "warm", "fresh", "soft", "popular", and "comfortable" give the paragraph a positive, welcoming tone.',
        },
      ],
    },
    {
      id: 'A1_exam_05',
      examNumber: 5,
      level: 'A1',
      title: 'Exam 5: Clothes, Health & Routines',
      subtitle: 'Shopping for winter, visiting the dentist, snow, cycling, and goldfish.',
      difficulty: 'medium',
      optionCount: 5,
      paragraphs: [
        {
          id: 'A1_e05_p1',
          title: 'Buying a Winter Coat',
          topic: 'shopping',
          text: 'Winter is coming, so Mia goes to a clothing shop on Saturday afternoon to buy a warm coat. She tries on a bright red coat and a dark green coat in front of the tall mirror. The red one looks pretty, but the dark green one feels thicker and warmer. It also has two deep pockets for her gloves.\n\nBefore choosing, Mia buttons the coat all the way up and moves her arms to make sure it feels comfortable over a thick sweater. The shop assistant kindly puts the coat into a clean paper bag. Mia pays fifty dollars at the desk and feels ready for cold days.',
        },
        {
          id: 'A1_e05_p2',
          title: 'A Visit to the Dentist',
          topic: 'jobs',
          text: 'Omar visits Dr. Patel at the dental clinic twice a year to keep his teeth healthy. The waiting room is clean, and there are magazines on a small table. Dr. Patel always speaks in a kind, calm voice, so Omar never feels nervous.\n\nDuring the checkup, she looks carefully at every tooth and gives Omar a simple tip: brush slowly for two minutes every morning and every night. She also asks him to drink more water instead of sweet soda after meals. When the visit finishes, the nurse gives Omar a small blue toothbrush in a paper box. Omar walks home smiling because the doctor says his teeth look very strong.',
        },
        {
          id: 'A1_e05_p3',
          title: 'Snow in the Mountains',
          topic: 'weather',
          text: 'On a cold January morning, white snow covers the roofs, roads, and tall pine trees in the mountain village. The air is freezing outside, so children put on thick wool hats, warm boots, and heavy gloves before going out. They laugh and build a funny snowman near the park gate.\n\nThey give the snowman a long carrot nose, two dark stone eyes, and an old striped scarf from home. Soon their friends come down the quiet road with wooden sleds to slide down the low hill. After an hour, their noses are red, so they go inside to drink cups of hot chocolate by the fire.',
        },
        {
          id: 'A1_e05_p4',
          title: 'Riding a Bike to Work',
          topic: 'daily life',
          text: 'Elena rides her silver bike to her office every weekday morning. The ride takes about twenty minutes along a safe bike lane next to the river. Before, she sat in busy car traffic for almost an hour and often felt tired. Now she wears a bright helmet, breathes fresh air, and gets good exercise before nine o\'clock. She also saves a lot of money on bus tickets and fuel.\n\nWhen she reaches her office building, she locks her bike inside a dry covered rack near the side gate. Her coworker David sometimes rides along with her on Fridays, and they stop for hot tea near the bridge. Elena says biking helps her feel awake and happy all morning.',
        },
        {
          id: 'A1_e05_p5',
          title: 'Lucy\'s Goldfish Bowl',
          topic: 'pets',
          text: 'Lucy keeps two bright orange goldfish in a clear glass bowl on her study desk. Their names are Sunny and Fin, and she likes watching them swim slowly around small green plants. Caring for them is easy, but Lucy follows a strict routine. She feeds them a tiny pinch of fish food once every morning.\n\nShe never puts too much food in the water because extra flakes can make the bowl dirty fast. When Lucy studies English after school, the quiet fish keep her company beside her lamp. Her little brother often visits her room just to count the shiny bubbles rising to the top. Once a week, she changes half of the water so the bowl always stays clean.',
        },
      ],
      questions: [
        {
          id: 'A1_e05_q01',
          paragraphId: 'A1_e05_p1',
          questionType: 'detail',
          prompt: 'Why does Mia choose the dark green coat instead of the red one?',
          options: [
            'Because it is thicker, warmer, and has deep pockets',
            'Because her sister tells her to buy green',
            'Because the shop only has one red coat left',
            'Because it is much cheaper than the red one',
            'Because the red coat is not her size',
          ],
          answer: 'Because it is thicker, warmer, and has deep pockets',
          hint: 'Compare sentences 3 and 4.',
          evidence:
            'The red one looks pretty, but the dark green one feels thicker and warmer. It also has two deep pockets for her gloves.',
          explanation:
            'Even though the red coat looks pretty, Mia picks the dark green coat because it feels thicker and warmer and has two deep pockets for gloves.',
        },
        {
          id: 'A1_e05_q02',
          paragraphId: 'A1_e05_p1',
          questionType: 'reference',
          prompt: 'What does "It" refer to in sentence 4?',
          options: [
            'The clothing shop',
            'The dark green coat',
            'A cold winter day',
            'The tall mirror',
            'The bright red coat',
          ],
          answer: 'The dark green coat',
          hint: 'Look at the end of sentence 3 right before "It".',
          evidence:
            'The red one looks pretty, but the dark green one feels thicker and warmer. It also has two deep pockets for her gloves.',
          explanation:
            'Sentence 3 focuses on the dark green coat, and sentence 4 adds another feature of that same coat ("It also has two deep pockets").',
        },
        {
          id: 'A1_e05_q03',
          paragraphId: 'A1_e05_p2',
          questionType: 'detail',
          prompt: 'How often does Omar visit Dr. Patel?',
          options: [
            'Every single week',
            'Once every month',
            'Twice a year',
            'Once every two years',
            'Only when a tooth hurts',
          ],
          answer: 'Twice a year',
          hint: 'Read the first sentence closely.',
          evidence:
            'Omar visits Dr. Patel at the dental clinic twice a year to keep his teeth healthy.',
          explanation:
            'Sentence 1 explicitly says Omar visits the dental clinic twice a year.',
        },
        {
          id: 'A1_e05_q04',
          paragraphId: 'A1_e05_p2',
          questionType: 'vocabulary',
          prompt: 'What does "nervous" mean in sentence 3?',
          options: [
            'Proud and strong',
            'Hungry and thirsty',
            'Sleepy and slow',
            'Worried or afraid',
            'Happy and excited',
          ],
          answer: 'Worried or afraid',
          hint: 'Think about how people often feel at the dentist, and why a kind voice helps.',
          evidence:
            'Dr. Patel always speaks in a kind, calm voice, so Omar never feels nervous.',
          explanation:
            'A kind, calm voice makes a patient feel relaxed instead of worried or afraid.',
        },
        {
          id: 'A1_e05_q05',
          paragraphId: 'A1_e05_p3',
          questionType: 'logical_next',
          prompt: 'What would the children most likely do after warming up inside?',
          options: [
            'Sleep outside on the snowy grass',
            'Dry their wet gloves near the warm room',
            'Go swimming in a cold lake',
            'Plant red tomatoes in the snow',
            'Put on summer shorts and T-shirts',
          ],
          answer: 'Dry their wet gloves near the warm room',
          hint: 'Think logically about a snowy January day after coming inside from playing.',
          evidence:
            'After an hour, their noses are red, so they go inside to drink cups of hot chocolate by the fire.',
          explanation:
            'Since they just played in snow wearing heavy gloves and came inside by the fire, drying wet winter gear is the most natural next step.',
        },
        {
          id: 'A1_e05_q06',
          paragraphId: 'A1_e05_p3',
          questionType: 'true_false',
          prompt: 'Which statement is TRUE about the morning in the village?',
          options: [
            'The children stay outside for four hours.',
            'There is no snow on the pine trees.',
            'They drink cold orange juice outside.',
            'It is a warm afternoon in July.',
            'The children build a snowman near the park gate.',
          ],
          answer: 'The children build a snowman near the park gate.',
          hint: 'Check sentence 3 carefully.',
          evidence:
            'They laugh and build a funny snowman near the park gate.',
          explanation:
            'The paragraph directly states the children build a snowman near the park gate after putting on warm winter clothes.',
        },
        {
          id: 'A1_e05_q07',
          paragraphId: 'A1_e05_p4',
          questionType: 'inference',
          prompt: 'How does Elena probably feel about riding her bike compared to going by car?',
          options: [
            'She thinks riding her bike is much better.',
            'She prefers waiting in long car traffic.',
            'She wishes she could spend more on fuel.',
            'She dislikes fresh air in the morning.',
            'She finds cycling too dangerous and slow.',
          ],
          answer: 'She thinks riding her bike is much better.',
          hint: 'Compare the words used for her old trip ("busy", "tired") with her new trip ("safe", "fresh", "good", "saves").',
          evidence:
            'Now she wears a bright helmet, breathes fresh air, and gets good exercise before nine o\'clock. She also saves a lot of money on bus tickets and fuel.',
          explanation:
            'Her bike ride is faster (20 minutes vs. almost an hour), healthier, and cheaper, so she clearly prefers it.',
        },
        {
          id: 'A1_e05_q08',
          paragraphId: 'A1_e05_p4',
          questionType: 'main_idea',
          prompt: 'Which sentence best summarizes this paragraph about Elena?',
          options: [
            'Elena wants to buy a faster new car.',
            'The river road is closed to bicycles.',
            'Bus tickets are very cheap in Elena\'s city.',
            'Elena enjoys the benefits of cycling to work.',
            'Elena works at a bicycle repair shop.',
          ],
          answer: 'Elena enjoys the benefits of cycling to work.',
          hint: 'Look at all the positive points listed in sentences 2, 4, and 5.',
          evidence:
            'Elena rides her silver bike to her office every weekday morning. The ride takes about twenty minutes along a safe bike lane next to the river.',
          explanation:
            'The paragraph describes Elena\'s daily bike commute and explains why it is quicker, healthier, and cheaper than driving.',
        },
        {
          id: 'A1_e05_q09',
          paragraphId: 'A1_e05_p5',
          questionType: 'detail',
          prompt: 'How often does Lucy change half of the water in the bowl?',
          options: [
            'Every morning',
            'Twice a day',
            'Once a week',
            'Once a month',
            'Twice a year',
          ],
          answer: 'Once a week',
          hint: 'Check the very last sentence and do not mix up feeding with cleaning.',
          evidence:
            'Once a week, she changes half of the water so the bowl always stays clean.',
          explanation:
            'She feeds the fish once every morning, and she changes half of the water once a week.',
        },
        {
          id: 'A1_e05_q10',
          paragraphId: 'A1_e05_p5',
          questionType: 'true_false',
          prompt: 'Which sentence is FALSE about Lucy\'s goldfish?',
          options: [
            'The bowl sits on her study desk.',
            'She changes all of the water every morning.',
            'She has two goldfish named Sunny and Fin.',
            'She feeds them a tiny pinch of food each morning.',
            'There are small green plants in the bowl.',
          ],
          answer: 'She changes all of the water every morning.',
          hint: 'Check how much water she changes and how often.',
          evidence:
            'Once a week, she changes half of the water so the bowl always stays clean.',
          explanation:
            'Lucy changes HALF of the water ONCE A WEEK, not all of the water every morning.',
        },
      ],
    },
    {
      id: 'A1_exam_06',
      examNumber: 6,
      level: 'A1',
      title: 'Exam 6: School Life & Weekend Fun',
      subtitle: 'Art club, swimming, cleaning the attic, a birthday, flowers, and a bus stop.',
      difficulty: 'medium',
      optionCount: 5,
      paragraphs: [
        {
          id: 'A1_e06_p1',
          title: 'Art Club on Fridays',
          topic: 'school',
          text: 'Every Friday after classes end, twelve students meet in the sunny art room for Art Club. Their teacher, Mr. Lee, puts colorful paint bottles and wide brushes on every table. Today the students are learning how to mix blue and yellow to make bright green.\n\nEveryone paints a calm picture of tall trees and small boats on a lake. While they work, soft music plays quietly from Mr. Lee\'s small speaker on the shelf. Students share tips about using thin brushes for tiny clouds and waves, and Mr. Lee walks around giving kind advice. Nobody rushes because they all enjoy this peaceful hour together. At four o\'clock, they hang their wet paintings on the wall to dry.',
        },
        {
          id: 'A1_e06_p2',
          title: 'Swimming at the City Pool',
          topic: 'sports',
          text: 'Daniel goes to the indoor city swimming pool every Wednesday evening after work. He likes the indoor pool because the water stays warm even on rainy autumn nights. First, he puts on his swimming cap and goggles and walks slowly beside the water.\n\nThen he swims back and forth for thirty minutes without stopping. He does not try to swim fast like a racer; instead, he keeps an easy, steady pace and breathes calmly. Afterward, he takes a quick warm shower, dries his hair with a big blue towel, and drinks a glass of cool water from his bottle. When he leaves, his muscles feel relaxed and he always sleeps very well that night.',
        },
        {
          id: 'A1_e06_p3',
          title: 'Cleaning the Attic',
          topic: 'home',
          text: 'On Sunday morning, Sam helps his mother clean the dusty attic at the top of their house. They carry heavy cardboard boxes near the small round window so they can see better. Inside one old box, Sam finds a photo album from his parents\' wedding and a tiny wooden toy train. His mother smiles softly while holding the old pictures.\n\nShe tells Sam funny stories about his father wearing a bright blue suit on that sunny day. Together they organize the neat boxes along the left wall and put clear labels on each lid so things are easy to find later. Before going downstairs for lunch, they open the window briefly to let fresh air inside the quiet room.',
        },
        {
          id: 'A1_e06_p4',
          title: 'Grandma\'s Birthday Party',
          topic: 'daily life',
          text: 'Last Saturday, our whole family gathered at Grandma\'s house to celebrate her seventieth birthday. Aunt Rosa brought a large bouquet of pink flowers, and Uncle Max carried a rich chocolate cake with seven bright candles. We sat around the long dining table, sang a happy birthday song, and laughed at funny family stories.\n\nGrandma opened each gift slowly and thanked everyone with warm hugs. My younger cousins drew colorful cards with hearts and stars, and Grandma placed them proudly beside the living room clock. In the late afternoon, we poured hot tea and enjoyed sweet slices of cake together. Before going home, we stood near the blooming garden and took a big group photo.',
        },
        {
          id: 'A1_e06_p5',
          title: 'The Flower Shop Next Door',
          topic: 'jobs',
          text: 'Mrs. Green owns the bright little flower shop next to our bakery. She opens the front door at eight o\'clock every morning and places buckets of fresh stems outside on the sidewalk. Inside, she carefully trims yellow tulips, white roses, and sweet purple flowers for birthday gifts.\n\nThe shop always smells crisp and pleasant, and sunlight shines through the big glass door onto green pots on the floor. Many neighbors stop for a quick hello on their way to the train station, even on busy weekdays. Mrs. Green enjoys giving simple tips on keeping cut flowers fresh longer in cool water. Customers love coming in because Mrs. Green always remembers their favorite colors and wraps every bunch in neat brown paper.',
        },
        {
          id: 'A1_e06_p6',
          title: 'Waiting for the Bus',
          topic: 'town',
          text: 'A chilly wind blows across Central Street while Nora waits at the covered bus stop near the library. She checks the glowing digital screen above her head, and it shows that bus number fourteen will arrive in six minutes. Nora pulls her scarf tighter, puts in her small white headphones, and listens to soft piano music.\n\nTwo other people stand quietly under the glass roof, holding warm paper cups of coffee against the cold air. Across the street, shop lamps shine softly in the early evening dark, and a bakery worker closes a wooden door. Nora checks the clock once more and zips her backpack closed so she is ready. Soon she sees bright yellow headlights turning the corner down the street.',
        },
      ],
      questions: [
        {
          id: 'A1_e06_q01',
          paragraphId: 'A1_e06_p1',
          questionType: 'detail',
          prompt: 'Which two colors do the students mix to make green?',
          options: [
            'Red and white',
            'Purple and white',
            'Orange and blue',
            'Blue and yellow',
            'Black and yellow',
          ],
          answer: 'Blue and yellow',
          hint: 'Look for the verb "mix" in sentence 3.',
          evidence:
            'Today the students are learning how to mix blue and yellow to make bright green.',
          explanation:
            'Sentence 3 states directly that they mix blue and yellow to make bright green.',
        },
        {
          id: 'A1_e06_q02',
          paragraphId: 'A1_e06_p1',
          questionType: 'reference',
          prompt: 'What does "their" refer to in the last sentence?',
          options: [
            'The twelve students',
            'The small boats',
            'The tall trees',
            'The paint bottles',
            'The classroom tables',
          ],
          answer: 'The twelve students',
          hint: 'Who hangs the wet paintings on the wall?',
          evidence:
            'At four o\'clock, they hang their wet paintings on the wall to dry.',
          explanation:
            '"They" and "their" both refer back to the students in Art Club who painted the pictures.',
        },
        {
          id: 'A1_e06_q03',
          paragraphId: 'A1_e06_p2',
          questionType: 'detail',
          prompt: 'Why does Daniel prefer the indoor city pool?',
          options: [
            'Because he meets twelve friends there every morning',
            'Because the pool is only for fast races',
            'Because it is completely free to enter',
            'Because his house is inside the sports center',
            'Because the water stays warm even on rainy nights',
          ],
          answer: 'Because the water stays warm even on rainy nights',
          hint: 'Look for the word "because" in sentence 2.',
          evidence:
            'He likes the indoor pool because the water stays warm even on rainy autumn nights.',
          explanation:
            'Daniel likes the indoor pool specifically because the water stays warm even when it is rainy and cool outside.',
        },
        {
          id: 'A1_e06_q04',
          paragraphId: 'A1_e06_p2',
          questionType: 'inference',
          prompt: 'What does swimming do for Daniel at night?',
          options: [
            'It makes him hungry for chocolate cake.',
            'It makes his eyes hurt badly.',
            'It helps him feel relaxed and sleep well.',
            'It makes him late for work on Wednesday.',
            'It keeps him awake for hours.',
          ],
          answer: 'It helps him feel relaxed and sleep well.',
          hint: 'Check the very last sentence of the paragraph.',
          evidence:
            'When he leaves, his muscles feel relaxed and he always sleeps very well that night.',
          explanation:
            'The final sentence connects his relaxed muscles after swimming with sleeping very well that night.',
        },
        {
          id: 'A1_e06_q05',
          paragraphId: 'A1_e06_p3',
          questionType: 'vocabulary',
          prompt: 'What does "dusty" mean in the first sentence?',
          options: [
            'Very wet from rain',
            'Empty and brand new',
            'Brightly painted white',
            'Full of fresh flowers',
            'Covered in fine dry dirt',
          ],
          answer: 'Covered in fine dry dirt',
          hint: 'Think about why Sam and his mother need to clean an old attic.',
          evidence:
            'On Sunday morning, Sam helps his mother clean the dusty attic at the top of their house.',
          explanation:
            'An attic that holds old boxes often collects dust (fine dry dirt), which is why they clean it.',
        },
        {
          id: 'A1_e06_q06',
          paragraphId: 'A1_e06_p3',
          questionType: 'tone',
          prompt: 'What is the feeling when Sam\'s mother finds the old photo album?',
          options: [
            'Afraid and nervous',
            'Angry and loud',
            'Bored and sleepy',
            'Warm and happy',
            'Cold and unfriendly',
          ],
          answer: 'Warm and happy',
          hint: 'Look at the mother\'s action in sentence 4.',
          evidence:
            'His mother smiles softly while holding the old pictures.',
          explanation:
            'Smiling softly while holding wedding photos shows a warm, happy, gentle feeling.',
        },
        {
          id: 'A1_e06_q07',
          paragraphId: 'A1_e06_p4',
          questionType: 'detail',
          prompt: 'What did Uncle Max bring to Grandma\'s party?',
          options: [
            'A long dining table',
            'A rich chocolate cake',
            'A big group photo',
            'A bouquet of pink flowers',
            'A box of yellow tulips',
          ],
          answer: 'A rich chocolate cake',
          hint: 'Do not mix up what Aunt Rosa brought and what Uncle Max carried.',
          evidence:
            'Aunt Rosa brought a large bouquet of pink flowers, and Uncle Max carried a rich chocolate cake with seven bright candles.',
          explanation:
            'Aunt Rosa brought pink flowers, while Uncle Max carried the chocolate cake.',
        },
        {
          id: 'A1_e06_q08',
          paragraphId: 'A1_e06_p4',
          questionType: 'true_false',
          prompt: 'Which statement is TRUE about Grandma\'s party?',
          options: [
            'The family took a group photo near the garden.',
            'Only two guests came to Grandma\'s house.',
            'The party took place on Sunday evening.',
            'It was Grandma\'s sixtieth birthday.',
            'Nobody sang a birthday song.',
          ],
          answer: 'The family took a group photo near the garden.',
          hint: 'Read the final sentence of the paragraph.',
          evidence:
            'Before going home, we stood near the blooming garden and took a big group photo.',
          explanation:
            'The party was on Saturday for her seventieth birthday, and they took a group photo near the blooming garden before leaving.',
        },
        {
          id: 'A1_e06_q09',
          paragraphId: 'A1_e06_p5',
          questionType: 'purpose',
          prompt: 'Why did the author write about Mrs. Green\'s flower shop?',
          options: [
            'To explain how to grow white roses at home',
            'To announce that the flower shop is moving away',
            'To share why customers love the friendly local shop',
            'To warn people not to walk near the bakery',
            'To complain that flower shops open too late',
          ],
          answer: 'To share why customers love the friendly local shop',
          hint: 'Read the last sentence alongside the warm description of Mrs. Green.',
          evidence:
            'Customers love coming in because Mrs. Green always remembers their favorite colors and wraps every bunch in neat brown paper.',
          explanation:
            'The paragraph presents a friendly portrait of Mrs. Green\'s daily care and why customers enjoy visiting her shop.',
        },
        {
          id: 'A1_e06_q10',
          paragraphId: 'A1_e06_p6',
          questionType: 'logical_next',
          prompt: 'What is most likely happening right after the last sentence?',
          options: [
            'Nora falls asleep inside the library.',
            'The sun rises and turns the sky hot.',
            'Nora buys a new pair of white headphones.',
            'The bus arrives at the stop and Nora gets on.',
            'Nora walks home because the buses stopped running.',
          ],
          answer: 'The bus arrives at the stop and Nora gets on.',
          hint: 'Connect the digital screen countdown with the headlights turning the corner.',
          evidence:
            'Soon she sees bright yellow headlights turning the corner down the street.',
          explanation:
            'The screen said her bus would arrive in six minutes, and bright yellow headlights are now turning the corner toward the stop.',
        },
      ],
    },
    {
      id: 'A1_exam_07',
      examNumber: 7,
      level: 'A1',
      title: 'Exam 7: Cooking, Music & Short Trips',
      subtitle: 'Vegetable soup, learning guitar, the zoo, autumn leaves, and a bookshop sale.',
      difficulty: 'medium',
      optionCount: 5,
      paragraphs: [
        {
          id: 'A1_e07_p1',
          title: 'A Simple Soup Recipe',
          topic: 'food',
          text: 'Making vegetable soup at home is easy and healthy. First, wash two carrots, one onion, and three small potatoes, then chop them into neat pieces. Put the vegetables into a large pot with four cups of water and a spoon of olive oil. Boil everything slowly for twenty minutes until the pieces are soft.\n\nAdd a little salt and pepper at the end, and serve the hot soup with warm bread. If you want extra color on top, you can sprinkle a few green herbs right before eating. This tasty meal costs very little to make and works well for chilly autumn lunches or busy weekday dinners with your family.',
        },
        {
          id: 'A1_e07_p2',
          title: 'Learning the Guitar',
          topic: 'hobbies',
          text: 'Two months ago, Tom started learning how to play his uncle\'s old wooden guitar. He watches short video lessons and practices simple chords for twenty minutes every evening after dinner. At first, his fingers felt sore from pressing the thin strings, so he almost stopped. However, he kept trying, and last Sunday he played his very first full song for his proud mother in the living room.\n\nAfter that evening, Tom felt much more excited about music. He bought a small notebook to write down new song chords and keeps his guitar on a stand next to his chair. Next month, he plans to learn a birthday song to surprise his grandfather during their family dinner.',
        },
        {
          id: 'A1_e07_p3',
          title: 'A Day at the Zoo',
          topic: 'travel',
          text: 'Last Friday, the twin brothers visited the city zoo with their aunt and uncle. They walked through the main gate at ten o\'clock and stayed until four o\'clock with a colorful paper map. First, they watched tall giraffes eating green leaves from high branches. Next, they stood quietly near the sleepy lions resting under a wide rock.\n\nAt lunchtime, the family sat under a shady tree and ate cheese sandwiches and fresh apples from their bag. In the afternoon, they smiled at playful monkeys swinging across thick ropes and watched black-and-white penguins splashing happily in a cold blue pool. Before leaving, the boys bought a small postcard with a baby elephant on it.',
        },
        {
          id: 'A1_e07_p4',
          title: 'Autumn Leaves in October',
          topic: 'weather',
          text: 'In October, the weather changes slowly from warm summer days to cool autumn afternoons. Bright orange and yellow leaves fall off the trees and cover the quiet sidewalks like a soft carpet. The sun sets earlier now, so the evenings feel darker and colder than in August.\n\nPeople take light jackets out of their closets and enjoy walking slowly under the colorful trees with warm cups of tea. In the mornings, a thin white mist often sits over the park pond until nine o\'clock. Children love jumping into small piles of dry leaves on their way to school, laughing at the crisp sound under their boots. For many families, October is the prettiest month of the whole year.',
        },
        {
          id: 'A1_e07_p5',
          title: 'The Bookshop Sale',
          topic: 'shopping',
          text: 'A small bookshop near the train station is having a weekend sale with thirty percent off travel guides and city maps. Hana walks inside on Saturday afternoon looking for a gift for her younger sister, who loves drawing. After checking two narrow shelves, she buys a pocket English dictionary for herself and a thick blank notebook with a bright cover for her sister.\n\nBoth items cost less than twenty dollars. The kind shop clerk wraps the notebook in green paper and ties it with a thin yellow ribbon. Hana puts the small paper bag carefully into her tote and smiles as she walks home. She knows her sister will open the gift immediately and start sketching a sunny park.',
        },
      ],
      questions: [
        {
          id: 'A1_e07_q01',
          paragraphId: 'A1_e07_p1',
          questionType: 'detail',
          prompt: 'How many small potatoes do you need for the soup?',
          options: ['One', 'Two', 'Three', 'Four', 'Five'],
          answer: 'Three',
          hint: 'Do not confuse the number of carrots, water cups, and potatoes.',
          evidence:
            'First, wash two carrots, one onion, and three small potatoes, then chop them into neat pieces.',
          explanation:
            'The recipe calls for two carrots, one onion, three small potatoes, and four cups of water.',
        },
        {
          id: 'A1_e07_q02',
          paragraphId: 'A1_e07_p1',
          questionType: 'vocabulary',
          prompt: 'What does "chop" mean in sentence 2?',
          options: [
            'Cut into small pieces',
            'Eat very quickly',
            'Throw in the trash',
            'Freeze in cold ice',
            'Hide in a cupboard',
          ],
          answer: 'Cut into small pieces',
          hint: 'Look at the words right after "chop them".',
          evidence:
            'First, wash two carrots, one onion, and three small potatoes, then chop them into neat pieces.',
          explanation:
            'When cooking soup, you cut vegetables into neat small pieces, which is what "chop" means.',
        },
        {
          id: 'A1_e07_q03',
          paragraphId: 'A1_e07_p1',
          questionType: 'purpose',
          prompt: 'What is the main purpose of this paragraph?',
          options: [
            'To warn people that soup is hard to make',
            'To compare restaurants in the city center',
            'To explain where to buy fresh olive oil',
            'To tell a funny story about dinner',
            'To give simple steps to cook vegetable soup',
          ],
          answer: 'To give simple steps to cook vegetable soup',
          hint: 'Notice verbs like "wash", "chop", "put", "boil", "add", and "serve".',
          evidence:
            'Making vegetable soup at home is easy and healthy.',
          explanation:
            'The paragraph uses step-by-step instructions to teach the reader how to make simple vegetable soup.',
        },
        {
          id: 'A1_e07_q04',
          paragraphId: 'A1_e07_p2',
          questionType: 'detail',
          prompt: 'Why did Tom almost stop learning the guitar at first?',
          options: [
            'Because the guitar broke completely',
            'Because his fingers felt sore from the strings',
            'Because the video lessons cost too much',
            'Because his mother disliked music',
            'Because he had no time after dinner',
          ],
          answer: 'Because his fingers felt sore from the strings',
          hint: 'Find the sentence with the word "almost stopped".',
          evidence:
            'At first, his fingers felt sore from pressing the thin strings, so he almost stopped.',
          explanation:
            'Pressing the thin strings made his fingers sore at first, which almost made him give up.',
        },
        {
          id: 'A1_e07_q05',
          paragraphId: 'A1_e07_p2',
          questionType: 'main_idea',
          prompt: 'What is the best message of this paragraph?',
          options: [
            'Playing guitar is only for older adults.',
            'Video lessons never help beginners learn.',
            'Tom kept practicing and finally played a full song.',
            'Practice should take three hours every morning.',
            'Tom wants to sell his uncle\'s old guitar.',
          ],
          answer: 'Tom kept practicing and finally played a full song.',
          hint: 'Look at the contrast between sentence 3 and sentence 4.',
          evidence:
            'However, he kept trying, and last Sunday he played his very first full song for his proud mother in the living room.',
          explanation:
            'The story shows that even though learning was hard at first, Tom kept practicing and succeeded.',
        },
        {
          id: 'A1_e07_q06',
          paragraphId: 'A1_e07_p3',
          questionType: 'detail',
          prompt: 'How long did the family stay at the zoo?',
          options: [
            'Two hours',
            'Three hours',
            'Four hours',
            'Six hours',
            'Ten hours',
          ],
          answer: 'Six hours',
          hint: 'Subtract the entry time from the leaving time in sentence 2.',
          evidence:
            'They walked through the main gate at ten o\'clock and stayed until four o\'clock with a colorful paper map.',
          explanation:
            'They entered at ten o\'clock and stayed until four o\'clock, which is six hours.',
        },
        {
          id: 'A1_e07_q07',
          paragraphId: 'A1_e07_p3',
          questionType: 'reference',
          prompt: 'What does "it" refer to at the very end of the paragraph?',
          options: [
            'The main gate',
            'The small postcard',
            'The wide rock',
            'The baby elephant',
            'The paper map',
          ],
          answer: 'The small postcard',
          hint: 'What object has a picture of a baby elephant printed on it?',
          evidence:
            'Before leaving, the boys bought a small postcard with a baby elephant on it.',
          explanation:
            'The picture of the baby elephant is printed on the small postcard they bought.',
        },
        {
          id: 'A1_e07_q08',
          paragraphId: 'A1_e07_p4',
          questionType: 'true_false',
          prompt: 'Which statement is TRUE about October in the paragraph?',
          options: [
            'The sun sets later than in August.',
            'Sidewalks are covered with white snow.',
            'The trees have no leaves left by September.',
            'Evenings feel darker and colder than in August.',
            'People wear thin summer shorts outside.',
          ],
          answer: 'Evenings feel darker and colder than in August.',
          hint: 'Check sentence 3 carefully.',
          evidence:
            'The sun sets earlier now, so the evenings feel darker and colder than in August.',
          explanation:
            'Because the sun sets earlier in October, the evenings feel darker and colder than in August.',
        },
        {
          id: 'A1_e07_q09',
          paragraphId: 'A1_e07_p4',
          questionType: 'vocabulary',
          prompt: 'In sentence 2, why are the leaves compared to "a soft carpet"?',
          options: [
            'Because they stay wet all winter',
            'Because someone put wool rugs on the road',
            'Because nobody can walk on the sidewalks',
            'Because the leaves are very hard and heavy',
            'Because they cover the ground smoothly in bright colors',
          ],
          answer: 'Because they cover the ground smoothly in bright colors',
          hint: 'Picture a sidewalk completely covered in orange and yellow leaves.',
          evidence:
            'Bright orange and yellow leaves fall off the trees and cover the quiet sidewalks like a soft carpet.',
          explanation:
            'The writer compares the colorful layer of fallen leaves covering the sidewalk to a soft carpet.',
        },
        {
          id: 'A1_e07_q10',
          paragraphId: 'A1_e07_p5',
          questionType: 'inference',
          prompt: 'Why did Hana probably choose a blank notebook for her sister?',
          options: [
            'Because her sister loves drawing',
            'Because her sister hates bright colors',
            'Because her sister needs a city map for school',
            'Because travel guides were sold out',
            'Because the dictionary was too heavy',
          ],
          answer: 'Because her sister loves drawing',
          hint: 'Connect sentence 2 with sentence 3.',
          evidence:
            'Hana walks inside on Saturday afternoon looking for a gift for her younger sister, who loves drawing.',
          explanation:
            'A blank notebook gives her younger sister clean pages to draw on, matching her favorite hobby.',
        },
      ],
    },
    {
      id: 'A1_exam_08',
      examNumber: 8,
      level: 'A1',
      title: 'Exam 8: Busy Days & Local Stories',
      subtitle: 'Morning runs, moving flats, animal shelter work, school science, flights, and night markets.',
      difficulty: 'hard',
      optionCount: 5,
      paragraphs: [
        {
          id: 'A1_e08_p1',
          title: 'Switching to Morning Exercise',
          topic: 'sports',
          text: 'For two years, Karim always jogged in the park after work at seven o\'clock in the evening. However, he often felt hungry and tired after a long day at the office, so he skipped many sessions. Last month, he tried waking up at six in the morning instead. He now runs for twenty-five minutes before breakfast while the streets are quiet and cool.\n\nAt first, getting out of a warm bed early felt very difficult, especially on cloudy weekdays. To make it easier, Karim puts his running shoes, socks, and clean shirt beside his chair every night before going to sleep. When he returns home from the park, he takes a quick shower and makes a healthy breakfast with eggs, fruit, and warm tea. He arrives at the office feeling calm and ready to work, and he even sleeps deeper at night. Karim says this simple change gives him more energy all day long.',
        },
        {
          id: 'A1_e08_p2',
          title: 'Moving into a Bigger Flat',
          topic: 'home',
          text: 'On Saturday, Ben and his wife moved from a tiny studio into a bright two-bedroom flat near the train station. Luckily, the building has a wide lift, so carrying the heavy sofa and tall bookshelves was much easier than climbing stairs. Their cousins came over in the afternoon to carry smaller boxes and brought warm pizza for lunch.\n\nThe new living room has two large windows that look out over a quiet street lined with green trees. Ben set up the dining table near the sunny kitchen door while his wife hung family photos on the white wall. Everyone laughed when they could not find the kettle for evening tea, until they opened a blue box marked "winter coats." On Sunday morning, they bought fresh bread from the bakery downstairs and unpacked the kitchen dishes slowly. By Sunday evening, almost every room was tidy, except for two boxes of old books still sitting beside the front door.',
        },
        {
          id: 'A1_e08_p3',
          title: 'Helping at the Animal Shelter',
          topic: 'pets',
          text: 'Every Saturday morning, Maya volunteers at a small animal shelter on Elm Street without taking any pay. Most dogs there are friendly, but a few shy ones stay in the corner until they trust a new person. Maya walks slowly, speaks in a gentle voice, and brushes their soft fur with care.\n\nAfter spending time with the shy dogs, she helps wash dirty blankets and cleans the small sleeping mats in each warm room. At eleven o\'clock, Maya puts on strong walking shoes and takes two energetic dogs around the sunny park behind the shelter so they can smell the grass and exercise their legs. Later, she fills fresh water bowls and introduces visitors to pets looking for warm homes. She explains each dog\'s favorite toy and daily walking needs clearly so families know how to care for them well. She feels happiest when a family adopts one of her quiet dogs.',
        },
        {
          id: 'A1_e08_p4',
          title: 'The School Science Fair',
          topic: 'school',
          text: 'Last Thursday evening, the school gym was full of tables for the annual science fair. Students worked in pairs for three weeks to build simple models and test clever ideas. Julia and her partner made a tall paper volcano that bubbled with orange foam when they poured vinegar inside. Near their corner, other classmates showed small solar cars, growing bean plants, and neat posters about clean drinking water.\n\nBefore the event began, the students practiced explaining their projects clearly in short, easy sentences. Parents walked from table to table asking friendly questions and taking photos with their phones. Little brothers and sisters stood on their tiptoes just to see the volcano erupt one more time. Julia smiled proudly because she and her partner cleaned up quickly after each show and let younger visitors pour the vinegar safely. Two teachers gave Julia\'s pair a bright blue ribbon because their display was clear and fun to watch.',
        },
        {
          id: 'A1_e08_p5',
          title: 'A Late Flight Home',
          topic: 'travel',
          text: 'On Sunday night, Adam arrived at the airport two hours early for his flight back to Bristol. Unfortunately, thick gray fog covered the runway, so an announcement explained that the plane was delayed by one hour. Most passengers stayed calm near gate twelve, reading books or messaging their families about the new arrival time.\n\nAdam checked the large blue screen near the coffee shop every ten minutes while workers prepared the gate desk for boarding. Beside him, an older couple shared a small box of sweet biscuits and talked about their holiday by the sea. Adam bought a warm bottle of tea and waited patiently by the window, watching bright airport trucks move slowly through the white mist outside. Around ten thirty, the fog finally lifted enough for the boarding call, and everyone formed a neat line with their tickets ready. The plane finally took off smoothly and landed safely just before midnight.',
        },
        {
          id: 'A1_e08_p6',
          title: 'The Night Market',
          topic: 'shopping',
          text: 'Every Friday evening from May to September, the town square becomes a lively night market under strings of warm yellow lights. Small wooden stalls line both sides of the path, selling handmade lemon soap, colorful wool scarves, and painted cups. Shoppers enjoy chatting directly with local artists who make each item carefully at home during the week.\n\nAs the evening grows darker, the delicious smell of hot noodles and grilled corn fills the air from the food corner near the old clock tower. Some neighbors carry small folded bags from home to hold fresh bread, honey jars, and bright summer berries. There are also wooden benches near the corner bakery where older visitors sit comfortably and enjoy warm cups of sweet tea. Families walk slowly together, listening to a local man play soft guitar music near the fountain while children choose sweet fruit treats before bedtime. When the market closes at ten o\'clock, everyone leaves feeling cheerful and already excited for the next Friday.',
        },
      ],
      questions: [
        {
          id: 'A1_e08_q01',
          paragraphId: 'A1_e08_p1',
          questionType: 'detail',
          prompt: 'Why did Karim often skip his evening jogs before?',
          options: [
            'Because the park closed at six o\'clock',
            'Because he preferred riding his bicycle',
            'Because it rained every single evening',
            'Because he felt hungry and tired after work',
            'Because his running shoes were broken',
          ],
          answer: 'Because he felt hungry and tired after work',
          hint: 'Read the second sentence carefully for the word "so".',
          evidence:
            'However, he often felt hungry and tired after a long day at the office, so he skipped many sessions.',
          explanation:
            'Long office days left Karim hungry and tired, causing him to miss many evening runs.',
        },
        {
          id: 'A1_e08_q02',
          paragraphId: 'A1_e08_p1',
          questionType: 'inference',
          prompt: 'What can we guess about Karim\'s new morning running routine?',
          options: [
            'He never eats breakfast on weekdays anymore.',
            'He dislikes the quiet streets at six in the morning.',
            'He plans to stop running next week.',
            'He now runs slower because the air is too hot.',
            'He feels it works much better for him than evening runs.',
          ],
          answer: 'He feels it works much better for him than evening runs.',
          hint: 'Check what Karim says about this change in the last sentence.',
          evidence:
            'Karim says this simple change gives him more energy all day long.',
          explanation:
            'Because running before breakfast gives him more energy all day on quiet, cool streets, it is clearly working much better for him.',
        },
        {
          id: 'A1_e08_q03',
          paragraphId: 'A1_e08_p2',
          questionType: 'vocabulary',
          prompt: 'In sentence 2, what does "lift" mean?',
          options: [
            'A narrow wooden staircase',
            'An elevator that carries people and items up floors',
            'A heavy cardboard box',
            'A big moving truck',
            'A soft blue carpet',
          ],
          answer: 'An elevator that carries people and items up floors',
          hint: 'Notice how the text contrasts the lift with "climbing stairs".',
          evidence:
            'Luckily, the building has a wide lift, so carrying the heavy sofa and tall bookshelves was much easier than climbing stairs.',
          explanation:
            'In British English, a "lift" is an elevator, which makes carrying heavy furniture upstairs much easier.',
        },
        {
          id: 'A1_e08_q04',
          paragraphId: 'A1_e08_p2',
          questionType: 'true_false',
          prompt: 'Which statement is FALSE according to the text?',
          options: [
            'Every single box was unpacked before Saturday night.',
            'Their cousins helped carry smaller boxes on Saturday.',
            'They brought warm pizza for lunch.',
            'The new flat has two bedrooms near the train station.',
            'Two boxes of old books stayed beside the front door.',
          ],
          answer: 'Every single box was unpacked before Saturday night.',
          hint: 'Look closely at the word "except" in the final sentence.',
          evidence:
            'By Sunday evening, almost every room was tidy, except for two boxes of old books still sitting beside the front door.',
          explanation:
            'Even by Sunday evening, two boxes of old books were still beside the front door, so not every box was unpacked on Saturday.',
        },
        {
          id: 'A1_e08_q05',
          paragraphId: 'A1_e08_p3',
          questionType: 'detail',
          prompt: 'How do we know Maya does NOT get paid at the animal shelter?',
          options: [
            'She owns all the dogs in the shelter.',
            'She only visits once a year.',
            'The paragraph says she volunteers without taking any pay.',
            'She brings her own lunch from home.',
            'She works there after school on Tuesdays.',
          ],
          answer: 'The paragraph says she volunteers without taking any pay.',
          hint: 'Read sentence 1 closely.',
          evidence:
            'Every Saturday morning, Maya volunteers at a small animal shelter on Elm Street without taking any pay.',
          explanation:
            'Sentence 1 states directly that Maya volunteers "without taking any pay".',
        },
        {
          id: 'A1_e08_q06',
          paragraphId: 'A1_e08_p3',
          questionType: 'tone',
          prompt: 'Which words best describe Maya\'s character in the paragraph?',
          options: [
            'Loud and impatient',
            'Fast and careless',
            'Patient and kind',
            'Tired and angry',
            'Strict and cold',
          ],
          answer: 'Patient and kind',
          hint: 'Notice how she acts around the shy dogs in sentence 3.',
          evidence:
            'Maya walks slowly, speaks in a gentle voice, and brushes their soft fur with care.',
          explanation:
            'Moving slowly, speaking gently, brushing carefully, and helping dogs find warm homes show that Maya is patient and kind.',
        },
        {
          id: 'A1_e08_q07',
          paragraphId: 'A1_e08_p4',
          questionType: 'detail',
          prompt: 'Why did Julia and her partner receive a blue ribbon?',
          options: [
            'Because their display was clear and fun to watch',
            'Because they brought the most parents to the gym',
            'Because they finished their project in one hour',
            'Because they cleaned all the tables after the fair',
            'Because they took the best photos of the volcano',
          ],
          answer: 'Because their display was clear and fun to watch',
          hint: 'Look for the word "because" in the final sentence.',
          evidence:
            'Two teachers gave Julia\'s pair a bright blue ribbon because their display was clear and fun to watch.',
          explanation:
            'The teachers rewarded Julia and her partner specifically because their volcano display was clear and fun to watch.',
        },
        {
          id: 'A1_e08_q08',
          paragraphId: 'A1_e08_p4',
          questionType: 'reference',
          prompt: 'What does "their" refer to in the final sentence?',
          options: [
            'All the students in the school',
            'Julia and her partner',
            'The two teachers',
            'The photos of the gym',
            'The parents at the fair',
          ],
          answer: 'Julia and her partner',
          hint: 'Whose display earned the blue ribbon?',
          evidence:
            'Two teachers gave Julia\'s pair a bright blue ribbon because their display was clear and fun to watch.',
          explanation:
            '"Their display" refers to the volcano project created by Julia\'s pair (Julia and her partner).',
        },
        {
          id: 'A1_e08_q09',
          paragraphId: 'A1_e08_p5',
          questionType: 'detail',
          prompt: 'Why was Adam\'s flight delayed?',
          options: [
            'Because gate twelve was being painted',
            'Because the pilot was stuck in car traffic',
            'Because he arrived at the airport too late',
            'Because a passenger forgot a passport',
            'Because thick gray fog covered the runway',
          ],
          answer: 'Because thick gray fog covered the runway',
          hint: 'Read the second sentence carefully.',
          evidence:
            'Unfortunately, thick gray fog covered the runway, so an announcement explained that the plane was delayed by one hour.',
          explanation:
            'Bad weather — thick gray fog covering the runway — caused the one-hour flight delay.',
        },
        {
          id: 'A1_e08_q10',
          paragraphId: 'A1_e08_p6',
          questionType: 'true_false',
          prompt: 'Which statement is TRUE about the night market?',
          options: [
            'It is open every Monday morning all year.',
            'People are not allowed to play music near the fountain.',
            'It only sells expensive electronic items.',
            'It runs on Friday evenings from May to September.',
            'There is no food sold at the stalls.',
          ],
          answer: 'It runs on Friday evenings from May to September.',
          hint: 'Check sentence 1 for the days and months.',
          evidence:
            'Every Friday evening from May to September, the town square becomes a lively night market under strings of warm yellow lights.',
          explanation:
            'The market opens every Friday evening during the warmer months from May to September.',
        },
      ],
    },
    {
      id: 'A1_exam_09',
      examNumber: 9,
      level: 'A1',
      title: 'Exam 9: Everyday Choices & Community',
      subtitle: 'Kids cooking, the post office, firefighters, stormy days, sunrise photos, and club sports.',
      difficulty: 'hard',
      optionCount: 5,
      paragraphs: [
        {
          id: 'A1_e09_p1',
          title: 'Teaching Children to Cook',
          topic: 'food',
          text: 'Every Saturday morning, the community kitchen holds a cheerful cooking class for children aged seven to ten. Instead of watching adults cook, each child wears a small apron and helps prepare real food. Last week, they washed fresh tomatoes, spread sauce on flat dough, and added cheese to make mini pizzas. After fifteen minutes in the oven, the room smelled wonderful. The children looked very proud when they shared warm slices with their waiting parents.\n\nTwo kind teachers stay beside the tables to help with hot trays and teach safe kitchen habits. Before starting, everyone learns why washing hands with warm soap and tying back long hair matters so much. At the end of every lesson, the children wipe their tables clean and put their wooden spoons back in a neat basket. Next Saturday, the class is going to bake soft banana muffins together, and the kids already have big smiles just talking about it.',
        },
        {
          id: 'A1_e09_p2',
          title: 'The Busy Post Office',
          topic: 'town',
          text: 'Monday morning is always the busiest time at the small post office on Bridge Street. Before nine o\'clock, a short line already stretches from the wooden desk toward the glass door. The friendly clerk behind the counter moves quickly, weighing brown parcels on a silver scale and checking street names carefully.\n\nEven when the line gets long, nobody seems angry because the clerk always greets every visitor warmly and writes clear delivery numbers on each receipt. Near the side wall, a wooden table holds rolls of strong brown tape, black pens, and empty paper envelopes for customers who need to seal a box quickly before stepping forward. Outside the window, a yellow mail van parks briefly beside the blue post box to pick up heavy white bags of morning letters. Some customers buy bright postage stamps for birthday cards, while others send thick boxes of clothes to family members living abroad in distant cities.',
        },
        {
          id: 'A1_e09_p3',
          title: 'A Firefighter\'s Schedule',
          topic: 'jobs',
          text: 'Tariq works as a firefighter in the north part of the city, and his days are never boring. When there is no emergency call, he does not simply sit inside waiting. Instead, he checks the long water hoses, cleans the bright red truck, and practices climbing tall ladders with his team. He also visits nearby schools once a month to teach students simple fire safety rules.\n\nInside the clean station, every coat, helmet, and heavy pair of boots hangs in exact order so the crew can dress in less than one minute. Around noon, Tariq and his teammates take turns cooking simple lunches like vegetable rice or warm soup in the shared kitchen. Even during meals, they keep their radios turned on and listen carefully for the station bell. In the afternoon, they review maps of narrow city streets so they know the fastest path to every building. Tariq says staying prepared every day helps keep every neighbor safe.',
        },
        {
          id: 'A1_e09_p4',
          title: 'Stormy Weekend Indoors',
          topic: 'weather',
          text: 'On Sunday afternoon, a loud storm brought dark clouds and heavy rain against our living room windows. Once, the lights blinked off for a few seconds during a bright flash of lightning, so Dad placed two candles and matches on the kitchen table just in case. He also checked the small flashlight in the hallway drawer and made sure every window was shut tightly against the wet wind.\n\nNobody complained about canceling the afternoon walk in the park. Instead, we pulled out our favorite board game, made a big bowl of warm popcorn, and laughed together until evening. Our cat curled up calmly beside the sofa while raindrops tapped a steady beat on the glass outside. Mom poured cups of hot mint tea for everyone, and my brother kept score on a little yellow notepad. By eight o\'clock, the sky grew quiet again, and we agreed it was one of our coziest Sundays all year.',
        },
        {
          id: 'A1_e09_p5',
          title: 'Taking Photos at Sunrise',
          topic: 'hobbies',
          text: 'While most people in her town are still asleep, Chloe wakes up at 5:15 on Sunday mornings to practice photography. She wears a warm fleece jacket, packs her father\'s old silver camera, and walks ten minutes to the stone bridge above the river. She always brings a small flask of hot tea and keeps an extra clean cloth in her coat pocket to wipe morning mist off the glass lens.\n\nThere are no noisy cars yet, only soft birdsong and cool mist over the water. Chloe stands quietly near the middle wall, watching two white ducks swim under the wooden arch below. She loves this peaceful hobby because every sunrise paints the clouds with slightly different colors. One weekend it looks pale orange, and another weekend it turns soft violet above the trees. As the sky slowly turns pink and gold, Chloe presses the button carefully to save the quiet morning light.',
        },
        {
          id: 'A1_e09_p6',
          title: 'No-Phone Sunday Dinner',
          topic: 'daily life',
          text: 'Six months ago, the Miller family noticed that everyone looked at phone screens during meals, even while sitting at the same table. They decided to start one simple rule for Sunday dinner. Before sitting down, both parents and both teenagers place their phones inside a small woven basket on the kitchen shelf.\n\nAt first, the teenagers thought one hour without screens would feel boring and slow. However, after only two Sundays, they began laughing more and bringing funny school memories to the table. Without constant messages or buzzing sounds, dinner takes longer now because everyone tells stories about their week and actually listens carefully to each other. Sometimes Dad asks everyone to name the happiest moment from their week before dessert arrives. Nobody picks up a phone until the plates are cleared into the kitchen sink, and now even the kids remind each other about the basket if someone forgets.',
        },
        {
          id: 'A1_e09_p7',
          title: 'Table Tennis at the Club',
          topic: 'sports',
          text: 'Inside the neighborhood center, two green table tennis tables sit under bright overhead lamps every Tuesday evening. Players of all ages stop by after work or school to play fast, friendly games. Although many beginners miss the tiny white ball at first, nobody laughs in an unkind way. In fact, two retired teachers happily show new members how to hold the small paddle and serve correctly.\n\nThe club keeps extra wooden paddles and clean balls in a blue box near the door, so new visitors do not need to buy anything before trying the sport. Every player takes a turn counting points aloud and clapping after a clever shot from the other side of the net. Between short matches, people rest on benches along the wall, share cold water, and chat about work or weekend plans. It is a great place to exercise and make new friends.',
        },
      ],
      questions: [
        {
          id: 'A1_e09_q01',
          paragraphId: 'A1_e09_p1',
          questionType: 'main_idea',
          prompt: 'What is the main focus of this paragraph?',
          options: [
            'Why parents should never buy pizza from a shop',
            'A restaurant menu for children under five',
            'How to clean a large oven after baking bread',
            'A Saturday cooking class where children make real food themselves',
            'The price of cooking classes in the city',
          ],
          answer: 'A Saturday cooking class where children make real food themselves',
          hint: 'Read sentences 1, 2, and 3 together.',
          evidence:
            'Instead of watching adults cook, each child wears a small apron and helps prepare real food.',
          explanation:
            'The whole paragraph highlights kids actively preparing mini pizzas in a Saturday class and proudly sharing them with their parents.',
        },
        {
          id: 'A1_e09_q02',
          paragraphId: 'A1_e09_p1',
          questionType: 'inference',
          prompt: 'Why did the children probably feel proud at the end of the class?',
          options: [
            'Because they made tasty food by themselves to share with their parents',
            'Because the oven stayed cold the whole time',
            'Because they won a big cash prize',
            'Because the class ended one hour early',
            'Because they did not have to wash any tomatoes',
          ],
          answer: 'Because they made tasty food by themselves to share with their parents',
          hint: 'Look at what they made in sentence 3 and what they did in sentence 5.',
          evidence:
            'The children looked very proud when they shared warm slices with their waiting parents.',
          explanation:
            'Preparing the mini pizzas themselves and sharing warm slices with their parents made them feel proud.',
        },
        {
          id: 'A1_e09_q03',
          paragraphId: 'A1_e09_p2',
          questionType: 'vocabulary',
          prompt: 'What does "abroad" mean in the last sentence?',
          options: [
            'Under the wooden desk',
            'In another country',
            'At the post office door',
            'Inside the same building',
            'Across the narrow street',
          ],
          answer: 'In another country',
          hint: 'Look at the words "distant cities" and think about why people mail parcels from a post office.',
          evidence:
            'Some customers buy bright postage stamps for birthday cards, while others send thick boxes of clothes to family members living abroad in distant cities.',
          explanation:
            'Sending boxes to people "abroad" means mailing them to someone living in another country.',
        },
        {
          id: 'A1_e09_q04',
          paragraphId: 'A1_e09_p2',
          questionType: 'true_false',
          prompt: 'Which statement is TRUE about the post office on Monday morning?',
          options: [
            'The clerk ignores street names on parcels.',
            'Customers can only buy paper envelopes there.',
            'Nobody sends clothes to other countries.',
            'It is completely empty until noon.',
            'A short line forms before nine o\'clock.',
          ],
          answer: 'A short line forms before nine o\'clock.',
          hint: 'Read the second sentence carefully.',
          evidence:
            'Before nine o\'clock, a short line already stretches from the wooden desk toward the glass door.',
          explanation:
            'Sentence 2 directly tells us that a short line is already stretching toward the door before nine o\'clock.',
        },
        {
          id: 'A1_e09_q05',
          paragraphId: 'A1_e09_p3',
          questionType: 'detail',
          prompt: 'What does Tariq do when there is NO emergency call?',
          options: [
            'He sells fire safety books at the city market.',
            'He goes home early to watch television.',
            'He checks hoses, cleans the truck, and practices with his team.',
            'He sits quietly waiting at his desk all day.',
            'He washes cars for people in the neighborhood.',
          ],
          answer: 'He checks hoses, cleans the truck, and practices with his team.',
          hint: 'Read sentence 3 right after the word "Instead".',
          evidence:
            'Instead, he checks the long water hoses, cleans the bright red truck, and practices climbing tall ladders with his team.',
          explanation:
            'Even without emergencies, Tariq keeps busy maintaining equipment and practicing ladder drills with his team.',
        },
        {
          id: 'A1_e09_q06',
          paragraphId: 'A1_e09_p3',
          questionType: 'purpose',
          prompt: 'Why does the author mention Tariq visiting schools once a month?',
          options: [
            'To show that firefighters also help prevent danger through teaching',
            'To explain why students do not like fire trucks',
            'To complain that schools have no ladders',
            'To show that the fire station is closed every Tuesday',
            'To prove that Tariq wants to leave his job and become a teacher',
          ],
          answer: 'To show that firefighters also help prevent danger through teaching',
          hint: 'Connect sentence 4 with the last sentence about keeping every neighbor safe.',
          evidence:
            'He also visits nearby schools once a month to teach students simple fire safety rules.',
          explanation:
            'Teaching students simple fire safety rules shows another way Tariq keeps the community safe before emergencies happen.',
        },
        {
          id: 'A1_e09_q07',
          paragraphId: 'A1_e09_p4',
          questionType: 'detail',
          prompt: 'Why did Dad put two candles and matches on the kitchen table?',
          options: [
            'Because it was someone\'s birthday party',
            'Because the family disliked bright lamps',
            'In case the electricity went out again during the storm',
            'Because the living room window was broken',
            'To cook warm popcorn over the candles',
          ],
          answer: 'In case the electricity went out again during the storm',
          hint: 'Read what happened right before Dad grabbed the candles.',
          evidence:
            'Once, the lights blinked off for a few seconds during a bright flash of lightning, so Dad placed two candles and matches on the kitchen table just in case.',
          explanation:
            'The lights blinked off briefly during lightning, so Dad prepared candles and matches in case the power went out again.',
        },
        {
          id: 'A1_e09_q08',
          paragraphId: 'A1_e09_p5',
          questionType: 'logical_next',
          prompt: 'What will Chloe most likely do once the sky gets bright and morning traffic starts?',
          options: [
            'Stay asleep until Sunday evening',
            'Go back home and look through the sunrise photos she took',
            'Wait on the bridge all day without eating anything',
            'Buy a new blue bicycle on Elm Street',
            'Throw her father\'s old camera into the river',
          ],
          answer: 'Go back home and look through the sunrise photos she took',
          hint: 'Think about why she came to the bridge at 5:15 before cars arrived.',
          evidence:
            'As the sky slowly turns pink and gold, Chloe presses the button carefully to save the quiet morning light.',
          explanation:
            'She came early specifically to photograph the quiet pink-and-gold sunrise, so returning home to review her shots is the natural next step.',
        },
        {
          id: 'A1_e09_q09',
          paragraphId: 'A1_e09_p6',
          questionType: 'reference',
          prompt: 'In the third sentence, who does "their" refer to?',
          options: [
            'Only the two teenagers',
            'Their neighbors down the street',
            'Only the two parents',
            'All four family members (parents and teenagers)',
            'The people calling them on the phone',
          ],
          answer: 'All four family members (parents and teenagers)',
          hint: 'Look at the subject right before "place their phones".',
          evidence:
            'Before sitting down, both parents and both teenagers place their phones inside a small woven basket on the kitchen shelf.',
          explanation:
            '"Their" refers to both parents and both teenagers — all four members of the Miller family.',
        },
        {
          id: 'A1_e09_q10',
          paragraphId: 'A1_e09_p7',
          questionType: 'tone',
          prompt: 'What is the overall atmosphere of the table tennis club?',
          options: [
            'Lonely and quiet',
            'Strict and competitive',
            'Rude and impatient',
            'Serious and stressful',
            'Friendly and welcoming',
          ],
          answer: 'Friendly and welcoming',
          hint: 'Notice how players treat beginners in sentences 3 and 4.',
          evidence:
            'In fact, two retired teachers happily show new members how to hold the small paddle and serve correctly.',
          explanation:
            'Nobody laughs unkindly at mistakes, and retired teachers happily teach beginners, creating a friendly, welcoming atmosphere.',
        },
      ],
    },
    {
      id: 'A1_exam_10',
      examNumber: 10,
      level: 'A1',
      title: 'Exam 10: Memories, Plans & Real-World A1',
      subtitle: 'Choosing classes, fixing a bike, a mountain cabin, bakery changes, shared rooms, winter walks, and a new job.',
      difficulty: 'hard',
      optionCount: 5,
      paragraphs: [
        {
          id: 'A1_e10_p1',
          title: 'Choosing a Language Class',
          topic: 'school',
          text: 'Eva wanted to improve her Spanish before visiting her cousin next summer, so she compared two beginner courses at the local center. The Tuesday evening class was closer to her office, but she knew she often felt too tired after long meetings to concentrate well. The Saturday morning class started at nine thirty and had smaller groups of only eight students. Eva finally chose Saturday because she felt fresher in the morning and wanted more speaking time in class.\n\nOn Friday evening, she bought a lined notebook, two blue pens, and a small pocket dictionary from the shop across from the station. She plans to review new words for fifteen minutes every weekday morning while drinking her coffee. Eva also wrote a short list of everyday phrases she hopes to use in Spain, such as ordering lunch and asking for street directions. Her cousin sent a cheerful message saying she cannot wait to practice together next July.',
        },
        {
          id: 'A1_e10_p2',
          title: 'Repairing an Old Bicycle',
          topic: 'hobbies',
          text: 'Last weekend, Mateo pulled his grandfather\'s old green bicycle out of the garden shed. The metal chain looked rusty and squeaked loudly when he pushed the pedals, and the front light no longer worked. He wiped thick dust off the wide leather seat and checked both brakes carefully to make sure they still stopped the wheels smoothly.\n\nMateo spent Saturday afternoon cleaning the chain with oil, filling both tires with air, and screwing on a shiny new silver bell. He tested the bell three times in the driveway, and his younger brother laughed at the bright ringing sound. Seeing the green frame shine again in the afternoon sun made Mateo feel very proud of saving an old family item instead of throwing it away. On Sunday, he plans to buy a bright battery light before taking his first long ride along the sunny river path.',
        },
        {
          id: 'A1_e10_p3',
          title: 'Staying in a Mountain Cabin',
          topic: 'travel',
          text: 'For their autumn holiday, Sara and her husband rented a quiet wooden cabin high in the hills for three nights. There was no television inside and only a weak phone signal near the gate, which actually made them smile. Each morning, they woke up to birds singing outside the pine trees and drank hot herbal tea on the front porch.\n\nIn the afternoons, they walked along marked forest trails before cooking warm soup on the small stove. The air smelled fresh after the light autumn rain, and bright yellow leaves covered the quiet narrow paths beneath their boots. When night fell, the sky filled with hundreds of clear stars that they rarely noticed in the busy city. Sara read two chapters of a paperback novel by a warm yellow lamp while her husband wrote simple notes about the trip. On the final morning, both felt deeply rested and sorry to leave the calm wooden house.',
        },
        {
          id: 'A1_e10_p4',
          title: 'The Bakery\'s New Menu',
          topic: 'food',
          text: 'For many years, the corner bakery sold only white bread, sweet muffins, and plain sugar cookies. Two months ago, the owner put a tiny wooden note box beside the cash register and asked customers what they missed most. Many regulars requested healthier choices and savory snacks for quick lunches. Last week, the bakery added seeded brown bread and warm cheese rolls to the shelves.\n\nBoth new items became so popular that they usually sell out before noon. Office workers from nearby buildings now stop by at eight thirty every morning to pick up a fresh roll before starting work. The baker smiles warmly as he refills the wooden baskets and writes down new ideas from shoppers. Because the first change worked so well, he is thinking about testing a simple spinach pie next month on Friday afternoons. Customers say it feels good to visit a shop that really listens to them.',
        },
        {
          id: 'A1_e10_p5',
          title: 'Two Sisters, One Room',
          topic: 'home',
          text: 'Sisters Lily and Rosa share one sunny bedroom, even though their daily habits are very different. Lily likes bright yellow curtains, waking up early to stretch, and keeping her desk completely clear of clutter. Rosa, on the other hand, prefers reading mystery stories late at night and leaves colorful notebooks stacked beside her bed.\n\nOn weekend mornings, Lily quietly takes her school bag to the living room so Rosa can sleep an extra hour in peace. In return, Rosa helps tidy the shared shelf on Sunday afternoons and never plays loud videos when Lily is studying for a test. Their mother says she feels proud watching how kindly both daughters solve small problems without shouting. Even with opposite routines, they love chatting about their favorite music before bedtime. To avoid arguments, they agreed on one clever rule: after ten o\'clock, Lily uses a soft eye mask while Rosa reads under a tiny clip-on lamp.',
        },
        {
          id: 'A1_e10_p6',
          title: 'Walking the Dog in Winter',
          topic: 'pets',
          text: 'Even when January mornings feel freezing, Oscar puts on his thick navy coat and wool scarf to take his playful puppy, Toby, around the block. Toby loves jumping straight into piles of dry white snow and chasing blowing leaves across the empty park grass. Oscar keeps the walks shorter than in summer, usually only fifteen minutes, because the cold wind is strong.\n\nDuring the walk, Oscar keeps two spare paper bags and a few small dog treats inside his deep coat pocket. Toby always sits politely at the street corner before crossing the quiet road and wags his tail proudly to earn a snack. Near the baker\'s corner window, friendly neighbors often wave hello through the warm glass. When they return home, Oscar wipes Toby\'s muddy paws with a warm towel before giving him breakfast. After eating, the happy puppy curls up on his soft rug near the heater for a long morning nap.',
        },
        {
          id: 'A1_e10_p7',
          title: 'Preparing for a New Job',
          topic: 'jobs',
          text: 'Nadia starts her very first day as a receptionist at the city hospital on Monday morning, and she wants everything to go smoothly. On Friday, she walked there early to check the bus route and learned that the entrance near the pharmacy is closest to her desk. She also met two friendly nurses who showed her where the staff room was located.\n\nThat quick visit helped her feel much calmer over the weekend because she knew exactly where to walk and where to hang her coat. On Sunday night, Nadia carefully ironed her clean white shirt, packed her lunch bag, and set two morning alarms. Before turning off the bedroom lamp, she placed her notebook, blue pen, and new hospital ID card neatly inside her tote beside the front door. She felt a little nervous, as anyone does before something new, yet mostly excited to help patients and work with a kind team.',
        },
      ],
      questions: [
        {
          id: 'A1_e10_q01',
          paragraphId: 'A1_e10_p1',
          questionType: 'detail',
          prompt: 'Which two reasons made Eva choose the Saturday morning Spanish class?',
          options: [
            'She felt fresher in the morning and the group was smaller for more speaking time.',
            'It was cheaper and closer to her office.',
            'It had no homework and only met once a month.',
            'Her cousin was the teacher and it started at noon.',
            'Tuesday classes did not teach beginner Spanish.',
          ],
          answer: 'She felt fresher in the morning and the group was smaller for more speaking time.',
          hint: 'Combine sentences 3 and 4.',
          evidence:
            'Eva finally chose Saturday because she felt fresher in the morning and wanted more speaking time in class.',
          explanation:
            'Sentence 3 notes the smaller group of eight students, and sentence 4 explains she chose Saturday to feel fresher and get more speaking time.',
        },
        {
          id: 'A1_e10_q02',
          paragraphId: 'A1_e10_p1',
          questionType: 'vocabulary',
          prompt: 'What does "concentrate" mean in sentence 2?',
          options: [
            'Write down a street address',
            'Pay close attention and think clearly',
            'Leave the office early',
            'Fall asleep very quickly',
            'Speak very loudly to strangers',
          ],
          answer: 'Pay close attention and think clearly',
          hint: 'Think about what becomes hard to do in class when you are tired after long meetings.',
          evidence:
            'The Tuesday evening class was closer to her office, but she knew she often felt too tired after long meetings to concentrate well.',
          explanation:
            'When you are tired, it is difficult to pay close attention and focus ("concentrate") in a language class.',
        },
        {
          id: 'A1_e10_q03',
          paragraphId: 'A1_e10_p2',
          questionType: 'true_false',
          prompt: 'Which task has Mateo NOT finished yet by the end of Saturday?',
          options: [
            'Pulling the bike out of the garden shed',
            'Putting on a new silver bell',
            'Buying a bright battery light',
            'Filling both tires with air',
            'Cleaning the chain with oil',
          ],
          answer: 'Buying a bright battery light',
          hint: 'Check what tense is used in the final sentence ("plans to").',
          evidence:
            'On Sunday, he plans to buy a bright battery light before taking his first long ride along the sunny river path.',
          explanation:
            'Mateo cleaned the chain, filled the tires, and added a bell on Saturday, but he still plans to buy the battery light on Sunday.',
        },
        {
          id: 'A1_e10_q04',
          paragraphId: 'A1_e10_p2',
          questionType: 'detail',
          prompt: 'Who did the old green bicycle originally belong to?',
          options: [
            'Mateo\'s neighbor',
            'A bicycle shop owner',
            'Mateo\'s younger brother',
            'Mateo\'s grandfather',
            'Mateo\'s school teacher',
          ],
          answer: 'Mateo\'s grandfather',
          hint: 'Look at the first sentence.',
          evidence:
            'Last weekend, Mateo pulled his grandfather\'s old green bicycle out of the garden shed.',
          explanation:
            'Sentence 1 states directly that it was his grandfather\'s old green bicycle.',
        },
        {
          id: 'A1_e10_q05',
          paragraphId: 'A1_e10_p3',
          questionType: 'inference',
          prompt: 'How did Sara and her husband feel about having no TV and a weak phone signal?',
          options: [
            'They spent all day looking for a stronger signal outside.',
            'They worried because they could not watch the news.',
            'They asked the owner to buy a larger TV.',
            'They felt angry and went home after one night.',
            'They enjoyed the quiet break from screens and phones.',
          ],
          answer: 'They enjoyed the quiet break from screens and phones.',
          hint: 'Look at their reaction at the end of sentence 2.',
          evidence:
            'There was no television inside and only a weak phone signal near the gate, which actually made them smile.',
          explanation:
            'The words "which actually made them smile" show they welcomed the peaceful break from TV and phones.',
        },
        {
          id: 'A1_e10_q06',
          paragraphId: 'A1_e10_p3',
          questionType: 'reference',
          prompt: 'In sentence 3, who does "they" refer to?',
          options: [
            'The birds in the pine trees',
            'The cabin owners',
            'People calling from the city',
            'Sara and her husband',
            'Other hikers on the forest trails',
          ],
          answer: 'Sara and her husband',
          hint: 'Who stayed in the cabin and drank tea on the porch?',
          evidence:
            'Each morning, they woke up to birds singing outside the pine trees and drank hot herbal tea on the front porch.',
          explanation:
            '"They" refers to Sara and her husband throughout the paragraph.',
        },
        {
          id: 'A1_e10_q07',
          paragraphId: 'A1_e10_p4',
          questionType: 'purpose',
          prompt: 'Why did the bakery owner place a note box beside the cash register?',
          options: [
            'To learn what new items customers wanted most',
            'To tell customers the bakery was closing early',
            'To display the price of sugar cookies',
            'To collect bus tickets from shoppers',
            'To store extra paper bags for bread',
          ],
          answer: 'To learn what new items customers wanted most',
          hint: 'Read sentence 2 carefully.',
          evidence:
            'Two months ago, the owner put a tiny wooden note box beside the cash register and asked customers what they missed most.',
          explanation:
            'The box gathered customer suggestions, which led the bakery to add seeded brown bread and cheese rolls.',
        },
        {
          id: 'A1_e10_q08',
          paragraphId: 'A1_e10_p5',
          questionType: 'main_idea',
          prompt: 'What is the main lesson from Lily and Rosa\'s story?',
          options: [
            'Mystery stories should only be read in the morning.',
            'Bright yellow curtains make every room too noisy.',
            'Waking up early is always better than reading at night.',
            'Sisters should never share the same bedroom.',
            'People with different habits can find a polite rule to live happily together.',
          ],
          answer: 'People with different habits can find a polite rule to live happily together.',
          hint: 'Focus on the final sentence about how they avoid arguments.',
          evidence:
            'To avoid arguments, they agreed on one clever rule: after ten o\'clock, Lily uses a soft eye mask while Rosa reads under a tiny clip-on lamp.',
          explanation:
            'Despite very different habits, the sisters compromised with a simple, respectful rule so both stay comfortable.',
        },
        {
          id: 'A1_e10_q09',
          paragraphId: 'A1_e10_p6',
          questionType: 'detail',
          prompt: 'Why are Toby\'s winter walks shorter than his summer walks?',
          options: [
            'Because Toby dislikes playing in white snow',
            'Because Toby eats breakfast inside the park',
            'Because the cold wind is strong',
            'Because the park is locked after fifteen minutes',
            'Because Oscar wakes up too late in January',
          ],
          answer: 'Because the cold wind is strong',
          hint: 'Look for the word "because" in sentence 3.',
          evidence:
            'Oscar keeps the walks shorter than in summer, usually only fifteen minutes, because the cold wind is strong.',
          explanation:
            'Sentence 3 gives the exact reason: the cold wind is strong in January.',
        },
        {
          id: 'A1_e10_q10',
          paragraphId: 'A1_e10_p7',
          questionType: 'logical_next',
          prompt: 'Why did Nadia set two morning alarms on Sunday night?',
          options: [
            'Because she wants to visit the pharmacy at midnight',
            'To make sure she wakes up on time for her first day at work',
            'Because she plans to miss her first bus on purpose',
            'Because the nurses asked her to call them at five',
            'To remind herself to buy a white shirt next week',
          ],
          answer: 'To make sure she wakes up on time for her first day at work',
          hint: 'Connect sentence 1 ("wants everything to go smoothly") with her Sunday night preparations.',
          evidence:
            'On Sunday night, Nadia carefully ironed her clean white shirt, packed her lunch bag, and set two morning alarms.',
          explanation:
            'Setting two alarms alongside ironing her shirt and packing lunch shows Nadia is carefully making sure she wakes up on time for her very first day.',
        },
      ],
    },
  ],
};

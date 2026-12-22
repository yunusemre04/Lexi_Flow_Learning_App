/**
 * Structure & Core Grammar Topics (Orders 5–8)
 * - Topic 5: Modal Verbs (A2-B1)
 * - Topic 6: Articles & Quantifiers (A1-B1)
 * - Topic 7: Prepositions: Time, Place & Movement (A1-B1)
 * - Topic 8: Conditionals: Zero, 1st, 2nd & 3rd (B1-B2)
 */

export const STRUCTURE_TOPICS = [
  // =========================================================================
  // TOPIC 5: MODAL VERBS
  // =========================================================================
  {
    id: 'modal-verbs',
    order: 5,
    level: 'A2-B1',
    cefrBadge: 'A2',
    icon: 'shield',
    title: 'Modal Verbs',
    shortDesc: 'Master can, could, must, have to, should, may, and might to express ability, obligation, prohibition, advice, and possibility.',
    estimatedReadMin: 6,
    lesson: {
      overview:
        'Modal verbs are special auxiliary verbs that add meaning such as ability, permission, advice, obligation, or possibility to a main verb. Pure modals (can, could, must, should, may, might) never take -s in the third person, never use do/does in questions or negatives, and are always followed directly by the base verb without "to". Semi-modal "have to" expresses external rules and changes form for tense and subject (has to, had to, don\'t have to).',
      whenToUse: [
        {
          title: 'Ability & Polite Requests (can, could)',
          explanation:
            'Use "can" for present ability and informal requests or permission. Use "could" for past general ability and more polite requests or offers.',
          signalWords: ['now', 'when I was young', 'please', 'Excuse me'],
          examples: [
            { en: 'She can speak three languages fluently.', tr: 'Üç dili akıcı bir şekilde konuşabiliyor.' },
            { en: 'Could you open the window, please?', tr: 'Pencereyi açabilir misiniz lütfen?' },
            { en: 'When he was ten, he could swim across the pool.', tr: 'On yaşındayken havuzu boydan boya yüzebiliyordu.' }
          ]
        },
        {
          title: 'Obligation vs No Obligation (must, have to, don\'t have to)',
          explanation:
            'Use "must" for strong internal obligation or official written rules, and "have to" for external obligations, laws, and past/future duties (had to / will have to). Use "mustn\'t" to say something is strictly forbidden, while "don\'t have to" means something is optional (not necessary).',
          signalWords: ['mandatory', 'by law', 'forbidden', 'optional', 'rule'],
          examples: [
            { en: 'You must wear a seatbelt in the car.', tr: 'Arabada emniyet kemeri takmalısın.' },
            { en: 'Visitors mustn\'t take photos inside the museum.', tr: 'Ziyaretçiler müze içinde fotoğraf çekmemelidir.' },
            { en: 'Tomorrow is Sunday, so I don\'t have to wake up early.', tr: 'Yarın pazar, bu yüzden erken kalkmak zorunda değilim.' }
          ]
        },
        {
          title: 'Advice & Recommendations (should, shouldn\'t)',
          explanation:
            'Use "should" or "shouldn\'t" to give friendly advice, share an opinion about the right thing to do, or make a practical suggestion.',
          signalWords: ['I think', 'if you ask me', 'really', 'probably'],
          examples: [
            { en: 'You should see a doctor about that cough.', tr: 'O öksürük için bir doktora görünmelisin.' },
            { en: 'We shouldn\'t leave our bags unattended.', tr: 'Çantalarımızı gözetimsiz bırakmamalıyız.' },
            { en: 'Should I bring anything to the dinner party?', tr: 'Akşam yemeği partisine bir şey getirmeli miyim?' }
          ]
        },
        {
          title: 'Possibility & Formal Permission (may, might)',
          explanation:
            'Use "may" and "might" to talk about uncertain present or future possibilities. "Might" often feels slightly less certain than "may", and "may" is also used for formal permission.',
          signalWords: ['perhaps', 'maybe', 'not sure', 'possibly', 'it looks like'],
          examples: [
            { en: 'Take an umbrella; it might rain later.', tr: 'Yanına şemsiye al; daha sonra yağmur yağabilir.' },
            { en: 'She may arrive a few minutes late because of traffic.', tr: 'Trafik yüzünden birkaç dakika geç kalabilir.' },
            { en: 'May I sit here?', tr: 'Buraya oturabilir miyim?' }
          ]
        }
      ],
      structures: [
        {
          label: 'Pure Modals (can / could / must / should / may / might)',
          affirmative: 'Subject + modal + base verb (V1)',
          negative: 'Subject + modal + not + base verb (V1)',
          question: 'Modal + subject + base verb (V1)?',
          example: 'You should rest today. / You shouldn\'t work late. / Should I call him?'
        },
        {
          label: 'Semi-Modal: Have to (Present)',
          affirmative: 'Subject + have/has to + base verb (V1)',
          negative: 'Subject + don\'t/doesn\'t have to + base verb (V1)',
          question: 'Do/Does + subject + have to + base verb (V1)?',
          example: 'He has to wear a badge. / He doesn\'t have to stay late. / Does he have to sign?'
        },
        {
          label: 'Past Obligation (had to)',
          affirmative: 'Subject + had to + base verb (V1)',
          negative: 'Subject + didn\'t have to + base verb (V1)',
          question: 'Did + subject + have to + base verb (V1)?',
          example: 'We had to wait outside. / We didn\'t have to pay. / Did you have to leave early?'
        }
      ],
      quickTable: {
        title: 'Quick Guide to Modal Meanings',
        headers: ['Modal', 'Main Function', 'Negative Meaning', 'Example'],
        rows: [
          ['can', 'Ability / informal request', 'cannot / can\'t (not able / not allowed)', 'I can drive a manual car.'],
          ['could', 'Past ability / polite request', 'couldn\'t (past inability)', 'Could you repeat that, please?'],
          ['must', 'Strong obligation / rule', 'mustn\'t (strictly forbidden)', 'You mustn\'t park near the exit.'],
          ['have to', 'External rule / necessity', 'don\'t have to (not necessary)', 'She has to finish by Friday.'],
          ['should', 'Advice / best choice', 'shouldn\'t (bad idea)', 'You should drink more water.'],
          ['may', 'Possibility / formal permission', 'may not (possible not / not allowed)', 'May I ask a quick question?'],
          ['might', 'Less certain possibility', 'might not (possible not)', 'He might join us tonight.']
        ]
      },
      commonMistakes: [
        {
          wrong: 'She must to leave early today.',
          right: 'She must leave early today.',
          why: 'Pure modals (can, could, must, should, may, might) are never followed by "to". Only semi-modal "have to" uses "to".'
        },
        {
          wrong: 'He cans play the guitar very well.',
          right: 'He can play the guitar very well.',
          why: 'Pure modals never add -s in the third-person singular (he/she/it).'
        },
        {
          wrong: 'It\'s free, so you mustn\'t buy a ticket.',
          right: 'It\'s free, so you don\'t have to buy a ticket.',
          why: '"Mustn\'t" means something is forbidden. Use "don\'t have to" to mean something is unnecessary or optional.'
        },
        {
          wrong: 'Yesterday I must finish the report before noon.',
          right: 'Yesterday I had to finish the report before noon.',
          why: '"Must" has no past tense form for obligation. Use "had to" when talking about past necessity.'
        },
        {
          wrong: 'Do you can help me with this box?',
          right: 'Can you help me with this box?',
          why: 'Pure modals form questions by inverting the modal and the subject — never add "do/does/did".'
        }
      ],
      proTips: [
        'For "mustn\'t" vs "don\'t have to", ask yourself: "Will I get in trouble if I do this?" If yes, use "mustn\'t". If no, use "don\'t have to".',
        'Avoid "maybe" and "might" together in the same clause (say "It might snow", not "Maybe it might snow") to keep your English crisp.',
        'For questions with "may", "May I...?" sounds polite and formal; "Can I...?" is natural with friends, and "Could I...?" works smoothly in almost every situation.',
        'Remember there is no future form of "can" or "must": use "will be able to" and "will have to" when talking about future ability or obligation.'
      ]
    },
    questions: {
      multiple_choice: [
        {
          id: 'modal-verbs_mc_01',
          level: 'A2',
          prompt: 'Choose the best modal verb for prohibition.',
          sentence: 'Passengers _____ use mobile phones during takeoff when the crew asks them to switch off devices.',
          options: ['mustn\'t', 'don\'t have to', 'couldn\'t', 'might'],
          answer: 'mustn\'t',
          hint: 'Think: is it optional, or strictly forbidden by safety rules?',
          explanation: '"Mustn\'t" expresses prohibition (not allowed). "Don\'t have to" would wrongly suggest it is merely optional.'
        },
        {
          id: 'modal-verbs_mc_02',
          level: 'A2',
          prompt: 'Choose the correct modal verb to show no obligation.',
          sentence: 'Entrance to the art gallery is completely free on Sundays, so you _____ pay anything.',
          options: ['don\'t have to', 'mustn\'t', 'can\'t', 'shouldn\'t'],
          answer: 'don\'t have to',
          hint: 'You are allowed to donate, but paying is not necessary.',
          explanation: 'Use "don\'t have to" when something is unnecessary or optional.'
        },
        {
          id: 'modal-verbs_mc_03',
          level: 'A2',
          prompt: 'Select the best option for giving advice.',
          sentence: 'You look exhausted. You _____ get some rest before the presentation tomorrow.',
          options: ['should', 'have', 'may not', 'couldn\'t'],
          answer: 'should',
          hint: 'Which modal verb introduces friendly advice or a recommendation?',
          explanation: '"Should + base verb" is the standard structure for giving advice.'
        },
        {
          id: 'modal-verbs_mc_04',
          level: 'A2',
          prompt: 'Select the correct modal for past general ability.',
          sentence: 'Before I broke my wrist last winter, I _____ play tennis for hours without stopping.',
          options: ['could', 'can', 'must', 'might'],
          answer: 'could',
          hint: 'Look at the time expression "Before I broke my wrist last winter".',
          explanation: '"Could" expresses general ability in the past, whereas "can" is for present ability.'
        },
        {
          id: 'modal-verbs_mc_05',
          level: 'B1',
          prompt: 'Choose the correct verb form for past obligation.',
          sentence: 'The train was cancelled, so we _____ take a taxi to the airport last night.',
          options: ['had to', 'must', 'musted', 'have to'],
          answer: 'had to',
          hint: '"Must" does not have a past tense form for obligation.',
          explanation: 'Past obligation is always expressed with "had to + base verb".'
        },
        {
          id: 'modal-verbs_mc_06',
          level: 'B1',
          prompt: 'Choose the best modal verb for uncertain future possibility.',
          sentence: 'I\'m not sure about our weekend plans yet; we _____ drive up to the mountains if the weather improves.',
          options: ['might', 'must', 'had to', 'can\'t'],
          answer: 'might',
          hint: 'Notice "I\'m not sure" signals uncertainty rather than obligation.',
          explanation: '"Might" expresses a tentative or uncertain possibility in the future.'
        },
        {
          id: 'modal-verbs_mc_07',
          level: 'A2',
          prompt: 'Choose the most polite way to ask for help from a stranger.',
          sentence: 'Excuse me, _____ you tell me where the nearest pharmacy is?',
          options: ['could', 'must', 'should', 'do'],
          answer: 'could',
          hint: 'Which modal makes a polite request to someone you don\'t know?',
          explanation: '"Could you...?" is the standard polite form for requests.'
        },
        {
          id: 'modal-verbs_mc_08',
          level: 'A2',
          prompt: 'Pick the grammatically correct option after a modal verb.',
          sentence: 'My brother can _____ delicious Italian pasta from scratch.',
          options: ['cook', 'to cook', 'cooks', 'cooking'],
          answer: 'cook',
          hint: 'Pure modals are followed directly by the bare infinitive (V1).',
          explanation: 'After "can", use the base verb "cook" without "to", "-s", or "-ing".'
        },
        {
          id: 'modal-verbs_mc_09',
          level: 'B1',
          prompt: 'Choose the right form for third-person external obligation.',
          sentence: 'Every technician in the lab _____ wear protective goggles during experiments.',
          options: ['has to', 'have to', 'musts', 'should to'],
          answer: 'has to',
          hint: '"Every technician" is singular, so check subject-verb agreement.',
          explanation: 'With singular third-person subjects, semi-modal "have to" becomes "has to".'
        },
        {
          id: 'modal-verbs_mc_10',
          level: 'B1',
          prompt: 'Select the best modal for formal permission.',
          sentence: '_____ I leave the meeting ten minutes early to catch my flight?',
          options: ['May', 'Must', 'Should', 'Do'],
          answer: 'May',
          hint: 'Which modal asks politely and formally for permission?',
          explanation: '"May I...?" is the classic polite, formal way to ask permission.'
        }
      ],
      fill_blank: [
        {
          id: 'modal-verbs_fb_01',
          level: 'A2',
          prompt: 'Complete the sentence with the correct negative modal for prohibition (must).',
          sentence: 'You _____ smoke inside the hospital; it is strictly forbidden.',
          answer: 'mustn\'t',
          acceptedAnswers: ['mustn\'t', 'must not'],
          hint: 'Use the negative form of "must" for rules that forbid an action.',
          explanation: '"Mustn\'t" (or "must not") expresses strict prohibition.'
        },
        {
          id: 'modal-verbs_fb_02',
          level: 'A2',
          prompt: 'Complete the sentence showing that paying is NOT necessary (have to).',
          sentence: 'We already bought the groceries, so you _____ go to the supermarket today.',
          answer: 'don\'t have to',
          acceptedAnswers: ['don\'t have to', 'do not have to'],
          hint: 'Use the present negative of "have to" with "you".',
          explanation: '"Don\'t have to" means something is not necessary.'
        },
        {
          id: 'modal-verbs_fb_03',
          level: 'A2',
          prompt: 'Complete the sentence to give good advice (should).',
          sentence: 'If you want to improve your pronunciation, you _____ listen to native speakers daily.',
          answer: 'should',
          acceptedAnswers: ['should'],
          hint: 'Use the standard modal verb for giving advice.',
          explanation: '"Should" expresses practical advice or a helpful recommendation.'
        },
        {
          id: 'modal-verbs_fb_04',
          level: 'B1',
          prompt: 'Complete the sentence with the past tense form of "have to".',
          sentence: 'The elevator was broken yesterday, so I _____ walk up six flights of stairs.',
          answer: 'had to',
          acceptedAnswers: ['had to'],
          hint: 'Notice "yesterday" — use the past form of obligation.',
          explanation: 'Use "had to" to describe an obligation in the past.'
        },
        {
          id: 'modal-verbs_fb_05',
          level: 'A2',
          prompt: 'Complete the sentence with the negative past ability modal (could).',
          sentence: 'It was so foggy that the driver _____ see the road signs clearly.',
          answer: 'couldn\'t',
          acceptedAnswers: ['couldn\'t', 'could not'],
          hint: 'Use the negative past form of "can".',
          explanation: '"Couldn\'t" (or "could not") expresses inability in the past.'
        },
        {
          id: 'modal-verbs_fb_06',
          level: 'A2',
          prompt: 'Complete the sentence with the correct singular form of "have to".',
          sentence: 'Selin _____ wear a uniform at her new job at the hotel reception.',
          answer: 'has to',
          acceptedAnswers: ['has to'],
          hint: '"Selin" is third-person singular.',
          explanation: 'In the present simple, use "has to" with he, she, or it.'
        },
        {
          id: 'modal-verbs_fb_07',
          level: 'B1',
          prompt: 'Complete the sentence with a modal meaning weak/uncertain possibility (not "can").',
          sentence: 'Keep your phone nearby; the delivery driver _____ call you when he reaches the gate.',
          answer: 'might',
          acceptedAnswers: ['might', 'may'],
          hint: 'Use "might" or "may" for a future possibility that is not guaranteed.',
          explanation: 'Both "might" and "may" naturally express uncertain future possibility.'
        },
        {
          id: 'modal-verbs_fb_08',
          level: 'A2',
          prompt: 'Complete the sentence with the correct modal for present ability (can).',
          sentence: 'He speaks very softly, so I _____ hear what he is saying from the back row.',
          answer: 'can\'t',
          acceptedAnswers: ['can\'t', 'cannot', 'can not'],
          hint: 'Use the negative form of "can".',
          explanation: '"Can\'t" / "cannot" expresses present inability.'
        }
      ],
      error_correction: [
        {
          id: 'modal-verbs_ec_01',
          level: 'A2',
          prompt: 'Choose the sentence that correctly fixes the modal verb error.',
          incorrectSentence: 'You must to bring your passport to the airport.',
          options: [
            'You must bring your passport to the airport.',
            'You must bringing your passport to the airport.',
            'You musts bring your passport to the airport.',
            'You must brought your passport to the airport.'
          ],
          answer: 'You must bring your passport to the airport.',
          errorFocus: 'must to bring → must bring',
          hint: 'Never place "to" between a pure modal verb and the main verb.',
          explanation: '"Must" is a pure modal verb and takes the base verb directly without "to".'
        },
        {
          id: 'modal-verbs_ec_02',
          level: 'A2',
          prompt: 'Choose the sentence that correctly fixes the subject-modal agreement error.',
          incorrectSentence: 'My sister cans solve difficult math puzzles in seconds.',
          options: [
            'My sister can solve difficult math puzzles in seconds.',
            'My sister can to solve difficult math puzzles in seconds.',
            'My sister can solves difficult math puzzles in seconds.',
            'My sister is can solve difficult math puzzles in seconds.'
          ],
          answer: 'My sister can solve difficult math puzzles in seconds.',
          errorFocus: 'cans → can',
          hint: 'Modal verbs never take -s for he/she/it.',
          explanation: 'Pure modal verbs stay identical for all subjects: "My sister can solve".'
        },
        {
          id: 'modal-verbs_ec_03',
          level: 'B1',
          prompt: 'Choose the sentence that correctly expresses lack of necessity.',
          incorrectSentence: 'Attendance at the optional workshop is free, so students mustn\'t attend.',
          options: [
            'Attendance at the optional workshop is free, so students don\'t have to attend.',
            'Attendance at the optional workshop is free, so students couldn\'t attend.',
            'Attendance at the optional workshop is free, so students didn\'t must attend.',
            'Attendance at the optional workshop is free, so students have not attend.'
          ],
          answer: 'Attendance at the optional workshop is free, so students don\'t have to attend.',
          errorFocus: 'mustn\'t → don\'t have to',
          hint: 'The workshop is optional, not forbidden.',
          explanation: '"Mustn\'t" means prohibited, whereas "don\'t have to" correctly means not necessary.'
        },
        {
          id: 'modal-verbs_ec_04',
          level: 'B1',
          prompt: 'Choose the sentence that correctly uses a past obligation form.',
          incorrectSentence: 'Last week we must stay late to fix the server outage.',
          options: [
            'Last week we had to stay late to fix the server outage.',
            'Last week we musted stay late to fix the server outage.',
            'Last week we have to stayed late to fix the server outage.',
            'Last week we must staying late to fix the server outage.'
          ],
          answer: 'Last week we had to stay late to fix the server outage.',
          errorFocus: 'must stay → had to stay',
          hint: 'Which form expresses obligation in the past?',
          explanation: 'Use "had to + base verb" for past obligation; "must" has no past tense.'
        },
        {
          id: 'modal-verbs_ec_05',
          level: 'A2',
          prompt: 'Choose the correctly formed question.',
          incorrectSentence: 'Do you can open this jar for me?',
          options: [
            'Can you open this jar for me?',
            'Are you can open this jar for me?',
            'Do you can to open this jar for me?',
            'Can you to open this jar for me?'
          ],
          answer: 'Can you open this jar for me?',
          errorFocus: 'Do you can → Can you',
          hint: 'Pure modal verbs invert directly with the subject to form questions.',
          explanation: 'Never use "do" with "can". Invert to "Can you open...?".'
        },
        {
          id: 'modal-verbs_ec_06',
          level: 'A2',
          prompt: 'Choose the sentence that correctly uses "should".',
          incorrectSentence: 'She should calls her parents before going to bed.',
          options: [
            'She should call her parents before going to bed.',
            'She shoulds call her parents before going to bed.',
            'She should to call her parents before going to bed.',
            'She should calling her parents before going to bed.'
          ],
          answer: 'She should call her parents before going to bed.',
          errorFocus: 'should calls → should call',
          hint: 'The main verb after a modal never takes -s.',
          explanation: 'Modal + base verb: "should call", not "should calls".'
        },
        {
          id: 'modal-verbs_ec_07',
          level: 'B1',
          prompt: 'Choose the sentence that correctly forms the negative with "have to".',
          incorrectSentence: 'Tom hasn\'t to work on Saturdays anymore.',
          options: [
            'Tom doesn\'t have to work on Saturdays anymore.',
            'Tom don\'t have to work on Saturdays anymore.',
            'Tom doesn\'t has to work on Saturdays anymore.',
            'Tom didn\'t must work on Saturdays anymore.'
          ],
          answer: 'Tom doesn\'t have to work on Saturdays anymore.',
          errorFocus: 'hasn\'t to → doesn\'t have to',
          hint: 'Semi-modal "have to" uses do/does in negatives and questions.',
          explanation: 'With "Tom" (he), the present negative of "have to" is "doesn\'t have to".'
        },
        {
          id: 'modal-verbs_ec_08',
          level: 'B1',
          prompt: 'Choose the sentence that avoids a double-modal error.',
          incorrectSentence: 'Wait a minute, he might can finish the project by Monday.',
          options: [
            'Wait a minute, he might be able to finish the project by Monday.',
            'Wait a minute, he might cans finish the project by Monday.',
            'Wait a minute, he may could finish the project by Monday.',
            'Wait a minute, he might to can finish the project by Monday.'
          ],
          answer: 'Wait a minute, he might be able to finish the project by Monday.',
          errorFocus: 'might can → might be able to',
          hint: 'In standard English, you cannot put two pure modals right next to each other.',
          explanation: 'Replace the second modal "can" with "be able to": "might be able to finish".'
        }
      ],
      sentence_order: [
        {
          id: 'modal-verbs_so_01',
          level: 'A2',
          prompt: 'Arrange the words into a correct sentence giving advice.',
          tokens: ['You', 'should', 'check', 'the', 'weather', 'before', 'leaving'],
          answer: 'You should check the weather before leaving.',
          acceptedAnswers: ['You should check the weather before leaving.'],
          punctuation: '.',
          hint: 'Start with the subject + modal + base verb.',
          explanation: 'Subject ("You") + modal ("should") + base verb ("check") + object + time phrase.'
        },
        {
          id: 'modal-verbs_so_02',
          level: 'A2',
          prompt: 'Arrange the words into a polite request.',
          tokens: ['Could', 'you', 'please', 'pass', 'me', 'the', 'salt'],
          answer: 'Could you please pass me the salt?',
          acceptedAnswers: ['Could you please pass me the salt?'],
          punctuation: '?',
          hint: 'Begin with the modal verb to form a polite question.',
          explanation: 'In polite questions, "Could" comes before the subject "you", followed by "please" and the base verb.'
        },
        {
          id: 'modal-verbs_so_03',
          level: 'A2',
          prompt: 'Arrange the words to state a strict rule.',
          tokens: ['Visitors', 'must', 'not', 'feed', 'the', 'animals'],
          answer: 'Visitors must not feed the animals.',
          acceptedAnswers: ['Visitors must not feed the animals.'],
          punctuation: '.',
          hint: 'Put "not" directly after "must".',
          explanation: 'Prohibition structure: Subject + "must not" + base verb + object.'
        },
        {
          id: 'modal-verbs_so_04',
          level: 'B1',
          prompt: 'Arrange the words to describe something unnecessary.',
          tokens: ['We', 'do', 'not', 'have', 'to', 'hurry', 'today'],
          answer: 'We do not have to hurry today.',
          acceptedAnswers: ['We do not have to hurry today.'],
          punctuation: '.',
          hint: 'Use the negative semi-modal phrase "do not have to".',
          explanation: 'Lack of necessity: "We" + "do not have to" + base verb ("hurry") + time word.'
        },
        {
          id: 'modal-verbs_so_05',
          level: 'B1',
          prompt: 'Arrange the words to express an uncertain possibility.',
          tokens: ['She', 'might', 'arrive', 'later', 'than', 'expected'],
          answer: 'She might arrive later than expected.',
          acceptedAnswers: ['She might arrive later than expected.'],
          punctuation: '.',
          hint: 'Follow "She might" with the base verb.',
          explanation: 'Possibility structure: Subject + "might" + base verb ("arrive") + comparison phrase.'
        },
        {
          id: 'modal-verbs_so_06',
          level: 'B1',
          prompt: 'Arrange the words to form a past obligation sentence.',
          tokens: ['I', 'had', 'to', 'cancel', 'my', 'dentist', 'appointment'],
          answer: 'I had to cancel my dentist appointment.',
          acceptedAnswers: ['I had to cancel my dentist appointment.'],
          punctuation: '.',
          hint: 'Use "had to" directly after the subject "I".',
          explanation: 'Past obligation uses "had to + base verb": "I had to cancel my dentist appointment."'
        }
      ]
    }
  },

  // =========================================================================
  // TOPIC 6: ARTICLES & QUANTIFIERS
  // =========================================================================
  {
    id: 'articles-quantifiers',
    order: 6,
    level: 'A1-B1',
    cefrBadge: 'A2',
    icon: 'layers',
    title: 'Articles & Quantifiers',
    shortDesc: 'Know when to use a, an, the, or no article, and choose accurately between some, any, much, many, a few, and a little.',
    estimatedReadMin: 7,
    lesson: {
      overview:
        'Articles (a, an, the, and the zero article) tell listeners whether a noun is general, introduced for the first time, or specific and already known. Quantifiers (some, any, much, many, a few, a little) describe amounts and depend on whether the noun is countable or uncountable. Mastering sound rules ("an hour", "a university") and countability ("much advice", "many books") prevents some of the most frequent English mistakes.',
      whenToUse: [
        {
          title: 'Indefinite Articles (a / an) — Sound, Not Spelling',
          explanation:
            'Use "a" or "an" only with singular countable nouns when talking about something non-specific or mentioned for the first time. Choose "a" before a consonant SOUND and "an" before a vowel SOUND.',
          signalWords: ['first mention', 'one of many', 'jobs', 'per/every'],
          examples: [
            { en: 'She bought a university sweatshirt and an umbrella.', tr: 'Bir üniversite sweatshirt\'ü ve bir şemsiye satın aldı.' },
            { en: 'He waited for an hour outside the clinic.', tr: 'Kliniğin dışında bir saat bekledi.' },
            { en: 'My cousin is an engineer in Berlin.', tr: 'Kuzenim Berlin\'de bir mühendis.' }
          ]
        },
        {
          title: 'Definite Article (the) vs Zero Article (Ø)',
          explanation:
            'Use "the" when both speaker and listener know the exact item, for second mention, unique objects (the sun), superlatives, and musical instruments. Use NO article (zero article) for plural or uncountable nouns spoken about in general, plus sports, languages, and most countries.',
          signalWords: ['second mention', 'only one', 'superlatives (the best)', 'general plurals'],
          examples: [
            { en: 'I saw a cat in the garden. The cat looked very sleepy.', tr: 'Bahçede bir kedi gördüm. Kedi çok uykulu görünüyordu.' },
            { en: 'Music helps me focus while I study.', tr: 'Müzik, ders çalışırken odaklanmama yardımcı oluyor.' },
            { en: 'They traveled to Japan after visiting the United Kingdom.', tr: 'Birleşik Krallık\'ı ziyaret ettikten sonra Japonya\'ya seyahat ettiler.' }
          ]
        },
        {
          title: 'Some vs Any & Much vs Many',
          explanation:
            'Use "some" in affirmative sentences and polite offers or requests; use "any" in negatives and general questions. Use "many" with plural countable nouns and "much" with uncountable nouns (especially in negatives and questions), while "a lot of" works comfortably with both.',
          signalWords: ['Would you like...?', 'Do you have...?', 'not much', 'how many'],
          examples: [
            { en: 'Would you like some coffee?', tr: 'Biraz kahve ister misiniz?' },
            { en: 'We don\'t have any milk left in the fridge.', tr: 'Buzdolabında hiç sütümüz kalmadı.' },
            { en: 'How many emails do you receive every day?', tr: 'Her gün kaç e-posta alıyorsun?' }
          ]
        },
        {
          title: 'A Few / Few vs A Little / Little',
          explanation:
            'Use "a few" / "few" with plural countable nouns and "a little" / "little" with uncountable nouns. Adding "a" gives a positive feeling ("a small amount, enough"), while dropping "a" gives a negative feeling ("almost none, not enough").',
          signalWords: ['a small number', 'some enough', 'almost none', 'hardly any'],
          examples: [
            { en: 'I have a few close friends who live nearby.', tr: 'Yakınlarda yaşayan birkaç yakın arkadaşım var.' },
            { en: 'We still have a little time before the bus arrives.', tr: 'Otobüs gelmeden önce hâlâ biraz vaktimiz var.' },
            { en: 'Very few people attended the early lecture.', tr: 'Sabahki derse çok az kişi katıldı.' }
          ]
        }
      ],
      structures: [
        {
          label: 'Countable Plural Nouns (books, ideas, emails)',
          affirmative: 'some / a lot of / many / a few + plural noun',
          negative: 'not any / not many / few + plural noun',
          question: 'Are there any / How many + plural noun?',
          example: 'She has a few questions. / We don\'t have many chairs. / How many chairs are there?'
        },
        {
          label: 'Uncountable Nouns (water, advice, traffic, money)',
          affirmative: 'some / a lot of / a little + uncountable noun',
          negative: 'not any / not much / little + uncountable noun',
          question: 'Is there any / How much + uncountable noun?',
          example: 'He gave me some useful advice. / There isn\'t much sugar left. / How much time do we have?'
        },
        {
          label: 'Article Choice (Singular Countable Noun)',
          affirmative: 'a / an + noun (general, first mention) | the + noun (specific)',
          negative: 'not a / an + noun | not the + noun',
          question: 'Do you have a / an + noun? | Where is the + noun?',
          example: 'I need a pen. / Pass me the blue pen on the desk.'
        }
      ],
      quickTable: {
        title: 'Articles & Quantifiers at a Glance',
        headers: ['Word', 'Noun Type', 'Main Meaning / Tone', 'Example'],
        rows: [
          ['a / an', 'Singular countable', 'Non-specific (sound rule)', 'a uniform, an honest man'],
          ['the', 'Any specific noun', 'Known, unique, or second mention', 'the moon, the tallest building'],
          ['Ø (none)', 'Plural / uncountable', 'General ideas, sports, languages', 'Coffee keeps me awake.'],
          ['some', 'Plural / uncountable', 'Positive sentences, offers/requests', 'Can I have some water?'],
          ['any', 'Plural / uncountable', 'Negatives & general questions', 'Is there any bread left?'],
          ['many', 'Plural countable', 'Large number (mostly Q / neg)', 'There aren\'t many seats.'],
          ['much', 'Uncountable', 'Large amount (mostly Q / neg)', 'How much luggage do you have?'],
          ['a few / a little', 'Countable / uncountable', 'Small but positive / enough', 'a few minutes, a little salt']
        ]
      },
      commonMistakes: [
        {
          wrong: 'He is studying at an university in London.',
          right: 'He is studying at a university in London.',
          why: '"University" starts with a /j/ consonant sound ("yoo"), so it takes "a", not "an". Choose based on sound, not spelling.'
        },
        {
          wrong: 'Thank you for giving me an useful advice.',
          right: 'Thank you for giving me some useful advice.',
          why: '"Advice" is uncountable in English — never use "a/an" or add "-s" ("advices").'
        },
        {
          wrong: 'How many money do you need for the trip?',
          right: 'How much money do you need for the trip?',
          why: '"Money" is uncountable. Use "much" for money, and "many" for countable units like dollars or coins.'
        },
        {
          wrong: 'I love the dogs because they are loyal animals.',
          right: 'I love dogs because they are loyal animals.',
          why: 'When speaking about plural nouns in general, do not use "the".'
        },
        {
          wrong: 'There are a little students waiting outside.',
          right: 'There are a few students waiting outside.',
          why: '"Students" is a plural countable noun, so use "a few" rather than "a little".'
        }
      ],
      proTips: [
        'Watch out for classic uncountable nouns that look countable in other languages: information, advice, furniture, luggage, news, homework, traffic, and equipment.',
        'Test "a" vs "an" out loud: if your mouth makes a "y" or "w" sound (a European city, a one-way ticket), use "a"; if the letter is silent before a vowel sound (an hour, an honest answer), use "an".',
        'Even though "some" usually stays in affirmative sentences, it is the natural polite choice in offers and requests: "Would you like some tea?" sounds warmer than "any tea".',
        'Use "a lot of" whenever you want a safe, natural quantifier in affirmative sentences — it works with both plural countable and uncountable nouns.'
      ]
    },
    questions: {
      multiple_choice: [
        {
          id: 'articles-quantifiers_mc_01',
          level: 'A1',
          prompt: 'Choose the correct indefinite article based on pronunciation.',
          sentence: 'Please wait here; the doctor will be ready in about _____ hour.',
          options: ['an', 'a', 'the', 'any'],
          answer: 'an',
          hint: 'Say the word "hour" aloud — is the "h" pronounced?',
          explanation: 'The "h" in "hour" is silent, so it begins with a vowel sound (/aʊər/) and takes "an".'
        },
        {
          id: 'articles-quantifiers_mc_02',
          level: 'A2',
          prompt: 'Choose the right article for a word starting with a /j/ sound.',
          sentence: 'They stayed at _____ European boutique hotel near the harbor.',
          options: ['a', 'an', 'some', 'much'],
          answer: 'a',
          hint: 'Listen to the first sound of "European" ("yoo-").',
          explanation: '"European" begins with a consonant /j/ sound, so we use "a", not "an".'
        },
        {
          id: 'articles-quantifiers_mc_03',
          level: 'A2',
          prompt: 'Choose the correct article for a second mention.',
          sentence: 'I ordered a salad and a soup. _____ soup was delicious, but the salad was too salty.',
          options: ['The', 'A', 'An', 'Some'],
          answer: 'The',
          hint: 'The soup was already introduced in the first sentence.',
          explanation: 'Use "the" when referring back to a specific item that has already been mentioned.'
        },
        {
          id: 'articles-quantifiers_mc_04',
          level: 'A2',
          prompt: 'Choose the best option for speaking in general.',
          sentence: 'In general, _____ dolphins are among the most intelligent marine mammals.',
          options: ['— (no article)', 'the', 'a', 'an'],
          answer: '— (no article)',
          hint: 'Are we talking about specific dolphins, or dolphins as a whole species?',
          explanation: 'Use the zero article (no article) with plural nouns when making general statements.'
        },
        {
          id: 'articles-quantifiers_mc_05',
          level: 'A2',
          prompt: 'Choose the best quantifier for a polite offer.',
          sentence: 'You look cold. Would you like _____ hot tea while you wait?',
          options: ['some', 'any', 'many', 'a few'],
          answer: 'some',
          hint: 'Which quantifier sounds natural in polite offers?',
          explanation: 'Use "some" in offers and requests when you expect or hope the listener says yes.'
        },
        {
          id: 'articles-quantifiers_mc_06',
          level: 'A2',
          prompt: 'Choose the correct quantifier for an uncountable noun in a question.',
          sentence: 'How _____ luggage are you allowed to take on the economy flight?',
          options: ['much', 'many', 'a few', 'an'],
          answer: 'much',
          hint: 'Is "luggage" countable or uncountable in English?',
          explanation: '"Luggage" is uncountable, so we ask "How much luggage...?".'
        },
        {
          id: 'articles-quantifiers_mc_07',
          level: 'B1',
          prompt: 'Choose the quantifier that expresses a small but positive amount.',
          sentence: 'Don\'t worry, we still have _____ minutes before the movie starts.',
          options: ['a few', 'few', 'a little', 'little'],
          answer: 'a few',
          hint: '"Minutes" is countable plural, and the tone is reassuring ("Don\'t worry").',
          explanation: '"A few" goes with countable plural nouns and conveys a positive, sufficient small amount.'
        },
        {
          id: 'articles-quantifiers_mc_08',
          level: 'B1',
          prompt: 'Choose the quantifier meaning "almost none / not enough".',
          sentence: 'Unfortunately, there is very _____ hope of finishing the bridge before winter.',
          options: ['little', 'a little', 'few', 'many'],
          answer: 'little',
          hint: 'Notice "Unfortunately" signals a negative tone, and "hope" is uncountable here.',
          explanation: '"Little" (without "a") goes with uncountable nouns and conveys a negative meaning ("almost none").'
        },
        {
          id: 'articles-quantifiers_mc_09',
          level: 'A2',
          prompt: 'Choose the correct article before a superlative.',
          sentence: 'Mount Everest is _____ highest mountain above sea level on Earth.',
          options: ['the', 'a', 'an', '— (no article)'],
          answer: 'the',
          hint: 'Superlative adjectives like "highest" normally take one specific article.',
          explanation: 'Use "the" before superlative adjectives because they identify one unique item.'
        },
        {
          id: 'articles-quantifiers_mc_10',
          level: 'B1',
          prompt: 'Choose the correct quantifier for a negative sentence with an uncountable noun.',
          sentence: 'She didn\'t give us _____ information about the venue change.',
          options: ['any', 'many', 'a few', 'an'],
          answer: 'any',
          hint: 'The sentence is negative ("didn\'t") and "information" is uncountable.',
          explanation: 'Use "any" in negative sentences with both uncountable and plural countable nouns.'
        }
      ],
      fill_blank: [
        {
          id: 'articles-quantifiers_fb_01',
          level: 'A1',
          prompt: 'Fill in the blank with the correct article (a / an / the).',
          sentence: 'He gave _____ honest answer even though it was difficult.',
          answer: 'an',
          acceptedAnswers: ['an'],
          hint: 'The "h" in "honest" is silent.',
          explanation: '"Honest" begins with a vowel sound (/ɒ/), so it requires "an".'
        },
        {
          id: 'articles-quantifiers_fb_02',
          level: 'A1',
          prompt: 'Fill in the blank with the correct article (a / an / the).',
          sentence: 'Close _____ door, please; it is getting chilly in here.',
          answer: 'the',
          acceptedAnswers: ['the'],
          hint: 'Both people clearly know which door is being referenced.',
          explanation: 'Use "the" for a specific item known to both the speaker and the listener.'
        },
        {
          id: 'articles-quantifiers_fb_03',
          level: 'A2',
          prompt: 'Fill in the blank with "much" or "many".',
          sentence: 'How _____ volunteers signed up for the beach cleanup?',
          answer: 'many',
          acceptedAnswers: ['many'],
          hint: '"Volunteers" is a plural countable noun.',
          explanation: 'Use "many" with plural countable nouns.'
        },
        {
          id: 'articles-quantifiers_fb_04',
          level: 'A2',
          prompt: 'Fill in the blank with "some" or "any".',
          sentence: 'Are there _____ vegetarian options on the lunch menu?',
          answer: 'any',
          acceptedAnswers: ['any'],
          hint: 'This is a general yes/no question asking whether options exist.',
          explanation: 'Use "any" in standard information-seeking questions.'
        },
        {
          id: 'articles-quantifiers_fb_05',
          level: 'B1',
          prompt: 'Fill in the blank with "a few" or "a little".',
          sentence: 'Could you add _____ olive oil to the pan before frying the garlic?',
          answer: 'a little',
          acceptedAnswers: ['a little'],
          hint: '"Olive oil" is uncountable, and you want a small positive amount.',
          explanation: 'Use "a little" with uncountable nouns to mean a small amount.'
        },
        {
          id: 'articles-quantifiers_fb_06',
          level: 'A2',
          prompt: 'Fill in the blank with "much" or "many".',
          sentence: 'There isn\'t _____ traffic on this road early on Sunday mornings.',
          answer: 'much',
          acceptedAnswers: ['much'],
          hint: '"Traffic" is uncountable.',
          explanation: 'Use "much" with uncountable nouns in negative sentences.'
        },
        {
          id: 'articles-quantifiers_fb_07',
          level: 'B1',
          prompt: 'Fill in the blank with "a few" or "a little".',
          sentence: 'I took _____ photographs of the sunset from the ferry.',
          answer: 'a few',
          acceptedAnswers: ['a few'],
          hint: '"Photographs" is plural and countable.',
          explanation: 'Use "a few" with plural countable nouns.'
        },
        {
          id: 'articles-quantifiers_fb_08',
          level: 'A2',
          prompt: 'Fill in the blank with the correct article (a / an / the).',
          sentence: 'My nephew plays _____ piano beautifully for someone his age.',
          answer: 'the',
          acceptedAnswers: ['the'],
          hint: 'In English, musical instruments take a specific article after "play".',
          explanation: 'Use "the" when talking about playing musical instruments (play the piano, the violin).'
        }
      ],
      error_correction: [
        {
          id: 'articles-quantifiers_ec_01',
          level: 'A2',
          prompt: 'Choose the sentence that fixes the article sound error.',
          incorrectSentence: 'She works at an university near the city center.',
          options: [
            'She works at a university near the city center.',
            'She works at an university near a city center.',
            'She works at the universitys near the city center.',
            'She works at much university near the city center.'
          ],
          answer: 'She works at a university near the city center.',
          errorFocus: 'an university → a university',
          hint: '"University" starts with the consonant sound /j/.',
          explanation: 'Use "a" before words beginning with a consonant sound, including "university".'
        },
        {
          id: 'articles-quantifiers_ec_02',
          level: 'A2',
          prompt: 'Choose the sentence that treats an uncountable noun properly.',
          incorrectSentence: 'My mentor gave me an useful advice about the interview.',
          options: [
            'My mentor gave me some useful advice about the interview.',
            'My mentor gave me a useful advice about the interview.',
            'My mentor gave me many useful advices about the interview.',
            'My mentor gave me a few useful advice about the interview.'
          ],
          answer: 'My mentor gave me some useful advice about the interview.',
          errorFocus: 'an useful advice → some useful advice',
          hint: '"Advice" is uncountable and cannot take "a/an" or "-s".',
          explanation: 'Use "some" (or "a piece of") with uncountable nouns like "advice".'
        },
        {
          id: 'articles-quantifiers_ec_03',
          level: 'A2',
          prompt: 'Choose the sentence with the correct quantifier for "money".',
          incorrectSentence: 'How many money did you spend on those headphones?',
          options: [
            'How much money did you spend on those headphones?',
            'How a few money did you spend on those headphones?',
            'How many moneys did you spend on those headphones?',
            'How little moneys did you spend on those headphones?'
          ],
          answer: 'How much money did you spend on those headphones?',
          errorFocus: 'How many money → How much money',
          hint: '"Money" is an uncountable noun.',
          explanation: 'Always ask "How much money...?", never "How many money...?".'
        },
        {
          id: 'articles-quantifiers_ec_04',
          level: 'A2',
          prompt: 'Choose the sentence that fixes the general plural article error.',
          incorrectSentence: 'The children generally enjoy playing outside in the summer.',
          options: [
            'Children generally enjoy playing outside in the summer.',
            'A children generally enjoy playing outside in the summer.',
            'Any children generally enjoy playing outside in the summer.',
            'Childrens generally enjoy playing outside in the summer.'
          ],
          answer: 'Children generally enjoy playing outside in the summer.',
          errorFocus: 'The children → Children',
          hint: 'We mean children in general, not a specific group.',
          explanation: 'Drop "the" before plural nouns when talking generally ("Children generally enjoy...").'
        },
        {
          id: 'articles-quantifiers_ec_05',
          level: 'B1',
          prompt: 'Choose the sentence with the right quantifier for a countable noun.',
          incorrectSentence: 'I only invited a little colleagues to the lunch.',
          options: [
            'I only invited a few colleagues to the lunch.',
            'I only invited much colleagues to the lunch.',
            'I only invited little colleagues to the lunch.',
            'I only invited an colleagues to the lunch.'
          ],
          answer: 'I only invited a few colleagues to the lunch.',
          errorFocus: 'a little colleagues → a few colleagues',
          hint: '"Colleagues" is plural countable.',
          explanation: 'Use "a few" with plural countable nouns; "a little" is only for uncountable nouns.'
        },
        {
          id: 'articles-quantifiers_ec_06',
          level: 'B1',
          prompt: 'Choose the sentence that corrects the quantifier with "furniture".',
          incorrectSentence: 'We need to buy many new furnitures for the office.',
          options: [
            'We need to buy some new furniture for the office.',
            'We need to buy a new furniture for the office.',
            'We need to buy a few new furnitures for the office.',
            'We need to buy many new furniture for the office.'
          ],
          answer: 'We need to buy some new furniture for the office.',
          errorFocus: 'many new furnitures → some new furniture',
          hint: '"Furniture" is always uncountable and has no plural -s form.',
          explanation: 'Use "some" (or "a lot of") with the singular uncountable form "furniture".'
        },
        {
          id: 'articles-quantifiers_ec_07',
          level: 'A2',
          prompt: 'Choose the sentence with the correct article before a country name.',
          incorrectSentence: 'She flew to the Japan last October for a conference.',
          options: [
            'She flew to Japan last October for a conference.',
            'She flew to a Japan last October for a conference.',
            'She flew to the Japan last October for conference.',
            'She flew to an Japan last October for a conference.'
          ],
          answer: 'She flew to Japan last October for a conference.',
          errorFocus: 'the Japan → Japan',
          hint: 'Most singular country names do not take "the".',
          explanation: 'Country names like Japan, Turkey, and Brazil use no article (exceptions include the US, the UK, the Netherlands).'
        },
        {
          id: 'articles-quantifiers_ec_08',
          level: 'B1',
          prompt: 'Choose the sentence that fixes the negative quantifier error.',
          incorrectSentence: 'Sorry, we don\'t have some butter left for baking.',
          options: [
            'Sorry, we don\'t have any butter left for baking.',
            'Sorry, we don\'t have many butter left for baking.',
            'Sorry, we don\'t have a few butter left for baking.',
            'Sorry, we don\'t have a butter left for baking.'
          ],
          answer: 'Sorry, we don\'t have any butter left for baking.',
          errorFocus: 'don\'t have some → don\'t have any',
          hint: 'Use "any" after negative verbs like "don\'t have".',
          explanation: 'In standard negative sentences, use "any" instead of "some" with uncountable nouns like "butter".'
        }
      ],
      sentence_order: [
        {
          id: 'articles-quantifiers_so_01',
          level: 'A2',
          prompt: 'Arrange the words to make a polite offer.',
          tokens: ['Would', 'you', 'like', 'some', 'fresh', 'orange', 'juice'],
          answer: 'Would you like some fresh orange juice?',
          acceptedAnswers: ['Would you like some fresh orange juice?'],
          punctuation: '?',
          hint: 'Start with "Would you like".',
          explanation: 'Polite offer pattern: "Would you like" + "some" + noun phrase ("fresh orange juice")?'
        },
        {
          id: 'articles-quantifiers_so_02',
          level: 'A2',
          prompt: 'Arrange the words into a question about quantity.',
          tokens: ['How', 'many', 'books', 'did', 'you', 'borrow', 'today'],
          answer: 'How many books did you borrow today?',
          acceptedAnswers: ['How many books did you borrow today?'],
          punctuation: '?',
          hint: 'Keep "How many books" together at the start.',
          explanation: 'Question word phrase ("How many books") + auxiliary ("did") + subject + base verb + time word.'
        },
        {
          id: 'articles-quantifiers_so_03',
          level: 'A2',
          prompt: 'Arrange the words to describe a small amount of time.',
          tokens: ['We', 'still', 'have', 'a', 'little', 'time', 'left'],
          answer: 'We still have a little time left.',
          acceptedAnswers: ['We still have a little time left.'],
          punctuation: '.',
          hint: 'Keep "a little time" together before "left".',
          explanation: '"We still have" + quantifier ("a little") + uncountable noun ("time") + "left".'
        },
        {
          id: 'articles-quantifiers_so_04',
          level: 'A2',
          prompt: 'Arrange the words into a negative sentence with "any".',
          tokens: ['There', 'are', 'not', 'any', 'empty', 'seats', 'here'],
          answer: 'There are not any empty seats here.',
          acceptedAnswers: ['There are not any empty seats here.'],
          punctuation: '.',
          hint: 'Start with "There are not any".',
          explanation: 'Negative existence pattern: "There are not any" + adjective + plural noun + place adverb.'
        },
        {
          id: 'articles-quantifiers_so_05',
          level: 'A2',
          prompt: 'Arrange the words into a sentence with "a" and "an".',
          tokens: ['I', 'bought', 'an', 'umbrella', 'and', 'a', 'raincoat'],
          answer: 'I bought an umbrella and a raincoat.',
          acceptedAnswers: ['I bought an umbrella and a raincoat.', 'I bought a raincoat and an umbrella.'],
          punctuation: '.',
          hint: 'Pair "an" with the vowel-sound noun and "a" with the consonant-sound noun.',
          explanation: '"An umbrella" (vowel sound) and "a raincoat" (consonant sound) can appear in either order around "and".'
        },
        {
          id: 'articles-quantifiers_so_06',
          level: 'B1',
          prompt: 'Arrange the words into a sentence about general truth.',
          tokens: ['The', 'sun', 'always', 'rises', 'in', 'the', 'east'],
          answer: 'The sun always rises in the east.',
          acceptedAnswers: ['The sun always rises in the east.'],
          punctuation: '.',
          hint: 'Unique objects like "sun" and compass directions take "the".',
          explanation: 'Subject ("The sun") + adverb ("always") + verb ("rises") + direction phrase ("in the east").'
        }
      ]
    }
  },

  // =========================================================================
  // TOPIC 7: PREPOSITIONS (TIME, PLACE & MOVEMENT)
  // =========================================================================
  {
    id: 'prepositions',
    order: 7,
    level: 'A1-B1',
    cefrBadge: 'B1',
    icon: 'map-pin',
    title: 'Prepositions (Time, Place & Movement)',
    shortDesc: 'Build accuracy with in, on, at for time and location, plus essential movement prepositions like into, across, through, and towards.',
    estimatedReadMin: 7,
    lesson: {
      overview:
        'Prepositions connect nouns to information about time, place, and direction. For both time and place, English follows a helpful pyramid from broad ("in") to medium ("on") to exact ("at"). Movement prepositions show how someone or something changes position — entering ("into"), crossing a flat surface ("across"), passing inside a tunnel or forest ("through"), or moving without a preposition before "home".',
      whenToUse: [
        {
          title: 'Prepositions of Time: IN, ON, AT (and Zero Preposition)',
          explanation:
            'Use "in" for long periods and parts of the day (months, years, seasons, in the morning). Use "on" for days and dates (on Monday, on June 5th, on Friday night). Use "at" for exact clock times and specific points (at 7:30, at midnight, at night). Do NOT use a preposition before this, next, last, every, yesterday, or tomorrow.',
          signalWords: ['in 2026', 'on Tuesday', 'at noon', 'next week (no prep)'],
          examples: [
            { en: 'The conference starts at 9:00 a.m. on Thursday.', tr: 'Konferans perşembe günü sabah saat 9.00\'da başlıyor.' },
            { en: 'We usually travel to the coast in July.', tr: 'Genellikle temmuz ayında sahile gideriz.' },
            { en: 'Let\'s meet again next Friday.', tr: 'Gelecek cuma tekrar buluşalım.' }
          ]
        },
        {
          title: 'Prepositions of Place: IN, ON, AT',
          explanation:
            'Use "in" for enclosed spaces, rooms, cities, countries, cars, and taxis. Use "on" for surfaces, floors, streets, screens, and public transport (on the bus, on the train). Use "at" for exact points, events, full addresses with house numbers, and fixed phrases like "at home", "at work", and "at the bus stop".',
          signalWords: ['in Istanbul', 'on the table', 'at the station', 'in a taxi'],
          examples: [
            { en: 'Your keys are on the kitchen counter.', tr: 'Anahtarların mutfak tezgâhının üzerinde.' },
            { en: 'I left my jacket in the car.', tr: 'Ceketimi arabada bıraktım.' },
            { en: 'She is waiting for us at the main entrance.', tr: 'Ana girişte bizi bekliyor.' }
          ]
        },
        {
          title: 'Prepositions of Movement',
          explanation:
            'Use "to" for destinations (except "go home"), "into" when entering an enclosed space, "out of" when exiting, "across" for moving from one side of a flat surface to the other, "through" for moving inside a 3D space (a tunnel, crowd, or forest), and "along" for following a line like a road or river.',
          signalWords: ['walk into', 'swim across', 'drive through', 'walk along'],
          examples: [
            { en: 'The cat jumped into the cardboard box.', tr: 'Kedi karton kutunun içine atladı.' },
            { en: 'They walked across the bridge to reach the old town.', tr: 'Eski şehre ulaşmak için köprüden karşıya yürüdüler.' },
            { en: 'The train passed through a long mountain tunnel.', tr: 'Tren uzun bir dağ tünelinden geçti.' }
          ]
        },
        {
          title: 'Duration & Deadlines (for, since, during, by, until)',
          explanation:
            'Use "for" with a length of time (for two weeks), "since" with a starting point (since 2021), and "during" with a named event or period (during the meeting). Use "by" for a deadline (at or before) and "until" for an action continuing up to a stopping point.',
          signalWords: ['for 3 hours', 'since Monday', 'during class', 'by Friday', 'until 6 p.m.'],
          examples: [
            { en: 'Please submit the form by Friday afternoon.', tr: 'Lütfen formu cuma öğleden sonraya kadar teslim edin.' },
            { en: 'The library stays open until nine o\'clock.', tr: 'Kütüphane saat dokuza kadar açık kalıyor.' },
            { en: 'She fell asleep during the movie.', tr: 'Film sırasında uyuyakaldı.' }
          ]
        }
      ],
      structures: [
        {
          label: 'The IN → ON → AT Time Pyramid',
          affirmative: 'IN (months/years/seasons/morning) | ON (days/dates) | AT (exact times/night)',
          negative: 'NO preposition with: this / next / last / every / tomorrow / yesterday',
          question: 'When / What time does the event start?',
          example: 'in winter / in the evening | on Monday morning / on April 2nd | at 6:30 / at midnight'
        },
        {
          label: 'Place: Enclosed vs Surface vs Point',
          affirmative: 'IN (box, room, city, car) | ON (wall, floor, bus, train) | AT (corner, door, event)',
          negative: 'Say "arrive at" (place/building) or "arrive in" (city/country), NOT "arrive to".',
          question: 'Where are you? / Where did you leave it?',
          example: 'in Izmir / on the second floor / at the airport'
        },
        {
          label: 'Movement Verbs + Preposition',
          affirmative: 'Subject + movement verb + into / out of / across / through / along / towards + noun',
          negative: 'Do NOT use "to" before "home": go home, drive home, arrive home.',
          question: 'Where did they run / walk / drive?',
          example: 'She walked along the river and went straight home.'
        }
      ],
      quickTable: {
        title: 'Prepositions Cheat Sheet',
        headers: ['Category', 'Preposition', 'Core Idea', 'Examples'],
        rows: [
          ['Time', 'in', 'Long periods & parts of day', 'in May, in 2025, in the afternoon'],
          ['Time', 'on', 'Specific days & dates', 'on Sunday, on July 4th, on my birthday'],
          ['Time', 'at', 'Clock times & exact points', 'at 8:15, at noon, at night, at midnight'],
          ['Place', 'in', 'Inside / bounded area / car', 'in the bag, in Rome, in a taxi'],
          ['Place', 'on', 'Surface / floor / public transit', 'on the desk, on the bus, on the wall'],
          ['Place', 'at', 'Point / station / address / event', 'at the door, at work, at the concert'],
          ['Movement', 'across', 'Flat surface side-to-side', 'walk across the street / bridge'],
          ['Movement', 'through', '3D space (in and out)', 'drive through the tunnel / park']
        ]
      },
      commonMistakes: [
        {
          wrong: 'Our flight leaves in Monday morning.',
          right: 'Our flight leaves on Monday morning.',
          why: 'When a part of the day is paired with a specific day name ("Monday morning"), use "on", not "in".'
        },
        {
          wrong: 'After the exam, I am going to go to home.',
          right: 'After the exam, I am going to go home.',
          why: '"Home" acts as an adverb of direction after verbs of movement, so never put "to" before it.'
        },
        {
          wrong: 'We finally arrived to the hotel at midnight.',
          right: 'We finally arrived at the hotel at midnight.',
          why: 'Use "arrive at" for buildings/places and "arrive in" for cities/countries — never "arrive to".'
        },
        {
          wrong: 'Let\'s meet in the next Tuesday.',
          right: 'Let\'s meet next Tuesday.',
          why: 'Never use "in", "on", or "at" before "next", "last", "this", or "every".'
        },
        {
          wrong: 'She dropped her phone on the taxi.',
          right: 'She dropped her phone in the taxi.',
          why: 'Use "in" for small enclosed vehicles you sit inside (car, taxi, van), and "on" for larger public transit you can walk inside (bus, train, plane).'
        }
      ],
      proTips: [
        'Use the "stand up and walk" trick for transport: if you can walk along an aisle (bus, train, plane, ship), use "on"; if you squeeze right into a seat (car, taxi), use "in".',
        'Picture "across" as a flat pancake (a street, a river, a field) and "through" as a straw or tunnel (a pipe, trees, a doorway, a crowd).',
        'Say "at night" (not "in the night" for general habits), even though morning, afternoon, and evening all use "in the...".',
        'With "by" vs "until": "by 5 p.m." means finish at or before 5 p.m. (a deadline); "until 5 p.m." means keep doing the action continuously up to 5 p.m.'
      ]
    },
    questions: {
      multiple_choice: [
        {
          id: 'prepositions_mc_01',
          level: 'A1',
          prompt: 'Choose the correct time preposition for a specific day and morning.',
          sentence: 'The plumber is coming _____ Tuesday morning to fix the sink.',
          options: ['on', 'in', 'at', 'by'],
          answer: 'on',
          hint: 'When a day of the week is named, use the preposition for days.',
          explanation: 'Even with "morning", naming the day ("Tuesday morning") requires "on".'
        },
        {
          id: 'prepositions_mc_02',
          level: 'A1',
          prompt: 'Choose the correct time preposition for a habit at night.',
          sentence: 'The street lamps automatically turn on _____ night.',
          options: ['at', 'on', 'in', 'to'],
          answer: 'at',
          hint: 'Remember the exception to "in the morning / afternoon / evening".',
          explanation: 'Use "at night" (without "the") for general nighttime references.'
        },
        {
          id: 'prepositions_mc_03',
          level: 'A2',
          prompt: 'Choose the correct place preposition for a train.',
          sentence: 'I accidentally left my umbrella _____ the train this morning.',
          options: ['on', 'at', 'in', 'into'],
          answer: 'on',
          hint: 'Think of the transport rule for large public vehicles where you can walk.',
          explanation: 'Use "on" for buses, trains, planes, and ships ("on the train").'
        },
        {
          id: 'prepositions_mc_04',
          level: 'A2',
          prompt: 'Choose the correct place preposition for a city.',
          sentence: 'My aunt has lived _____ Ankara for more than twenty years.',
          options: ['in', 'on', 'at', 'to'],
          answer: 'in',
          hint: 'Cities and countries are large enclosed geographical areas.',
          explanation: 'Use "in" for cities, regions, and countries.'
        },
        {
          id: 'prepositions_mc_05',
          level: 'A2',
          prompt: 'Choose the correct movement preposition for a 3D passage.',
          sentence: 'We drove _____ a dark tunnel under the river to reach the other island.',
          options: ['through', 'across', 'onto', 'at'],
          answer: 'through',
          hint: 'A tunnel encloses you on all sides as you move from one end to the other.',
          explanation: 'Use "through" for moving inside an enclosed or three-dimensional space.'
        },
        {
          id: 'prepositions_mc_06',
          level: 'A2',
          prompt: 'Choose the correct movement preposition for a flat surface.',
          sentence: 'Look both ways before you walk _____ the busy road.',
          options: ['across', 'through', 'into', 'between'],
          answer: 'across',
          hint: 'You move from one side of a flat surface to the opposite side.',
          explanation: 'Use "across" for moving from one side to the other side of a road, bridge, or field.'
        },
        {
          id: 'prepositions_mc_07',
          level: 'B1',
          prompt: 'Choose the right preposition after "arrive" for a building/point.',
          sentence: 'Please text me as soon as you arrive _____ the airport.',
          options: ['at', 'to', 'onto', 'into'],
          answer: 'at',
          hint: 'Never use "to" after the verb "arrive".',
          explanation: 'Use "arrive at" for specific places/buildings (airport, station, hotel) and "arrive in" for cities/countries.'
        },
        {
          id: 'prepositions_mc_08',
          level: 'B1',
          prompt: 'Choose the correct preposition to express a deadline.',
          sentence: 'All scholarship applications must be submitted _____ 5 p.m. on Friday.',
          options: ['by', 'until', 'during', 'since'],
          answer: 'by',
          hint: 'The action needs to be completed at or before that moment.',
          explanation: 'Use "by" for deadlines; "until" refers to a state or action continuing up to that time.'
        },
        {
          id: 'prepositions_mc_09',
          level: 'B1',
          prompt: 'Choose the correct preposition for a duration continuing up to a stopping point.',
          sentence: 'The café stays open _____ midnight on weekends.',
          options: ['until', 'by', 'at', 'since'],
          answer: 'until',
          hint: 'The café remains open continuously up to midnight.',
          explanation: 'Use "until" to show when a continuing situation ends.'
        },
        {
          id: 'prepositions_mc_10',
          level: 'A2',
          prompt: 'Choose the correct preposition for a date.',
          sentence: 'Their wedding anniversary is _____ October 14th.',
          options: ['on', 'in', 'at', 'from'],
          answer: 'on',
          hint: 'Notice there is a specific day number (14th), not just a month.',
          explanation: 'Full dates take "on", whereas a month alone takes "in" ("in October").'
        }
      ],
      fill_blank: [
        {
          id: 'prepositions_fb_01',
          level: 'A1',
          prompt: 'Fill in the blank with the correct preposition (in / on / at).',
          sentence: 'Our English lesson starts _____ 8:30 every morning.',
          answer: 'at',
          acceptedAnswers: ['at'],
          hint: 'Exact clock times always use the same preposition.',
          explanation: 'Use "at" for exact clock times.'
        },
        {
          id: 'prepositions_fb_02',
          level: 'A1',
          prompt: 'Fill in the blank with the correct preposition (in / on / at).',
          sentence: 'The leaves turn bright orange and red _____ autumn.',
          answer: 'in',
          acceptedAnswers: ['in'],
          hint: 'Seasons are long time periods.',
          explanation: 'Use "in" for seasons, months, and years.'
        },
        {
          id: 'prepositions_fb_03',
          level: 'A2',
          prompt: 'Fill in the blank with the correct preposition (in / on / at).',
          sentence: 'There is a beautiful watercolor painting hanging _____ the living room wall.',
          answer: 'on',
          acceptedAnswers: ['on'],
          hint: 'A wall is a flat vertical surface.',
          explanation: 'Use "on" for things attached to or resting on a surface (walls, ceilings, desks).'
        },
        {
          id: 'prepositions_fb_04',
          level: 'A2',
          prompt: 'Fill in the blank with the correct preposition of movement (into / out of / along).',
          sentence: 'She walked _____ the room carrying a tray of fresh lemonade.',
          answer: 'into',
          acceptedAnswers: ['into'],
          hint: 'She moved from outside the room to inside.',
          explanation: 'Use "into" to describe movement entering an enclosed space.'
        },
        {
          id: 'prepositions_fb_05',
          level: 'B1',
          prompt: 'Fill in the blank with "during", "for", or "since".',
          sentence: 'Nobody is allowed to leave the hall _____ the final exam.',
          answer: 'during',
          acceptedAnswers: ['during'],
          hint: 'We have a noun phrase ("the final exam"), not a measured length of time.',
          explanation: 'Use "during" before a noun representing an event or named period.'
        },
        {
          id: 'prepositions_fb_06',
          level: 'A2',
          prompt: 'Fill in the blank with the correct preposition (in / on / at).',
          sentence: 'I will meet you _____ the bus stop outside the library.',
          answer: 'at',
          acceptedAnswers: ['at'],
          hint: 'A bus stop is treated as a specific meeting point.',
          explanation: 'Use "at" for exact meeting points like "at the bus stop" or "at the entrance".'
        },
        {
          id: 'prepositions_fb_07',
          level: 'A2',
          prompt: 'Fill in the blank with the correct preposition of movement (across / along / onto).',
          sentence: 'Every evening, they jog _____ the seaside path for five kilometers.',
          answer: 'along',
          acceptedAnswers: ['along'],
          hint: 'They follow the length of a narrow path.',
          explanation: 'Use "along" for moving forward following a line such as a road, river, or path.'
        },
        {
          id: 'prepositions_fb_08',
          level: 'B1',
          prompt: 'Fill in the blank with "by" or "until".',
          sentence: 'Wait here _____ I come back with the car keys.',
          answer: 'until',
          acceptedAnswers: ['until', 'till'],
          hint: 'The action of waiting continues up to the moment I return.',
          explanation: 'Use "until" for an action that continues up to a specific event or time.'
        }
      ],
      error_correction: [
        {
          id: 'prepositions_ec_01',
          level: 'A1',
          prompt: 'Choose the sentence that fixes the time preposition error.',
          incorrectSentence: 'The museum closes early in Sundays.',
          options: [
            'The museum closes early on Sundays.',
            'The museum closes early at Sundays.',
            'The museum closes early to Sundays.',
            'The museum closes early by Sundays.'
          ],
          answer: 'The museum closes early on Sundays.',
          errorFocus: 'in Sundays → on Sundays',
          hint: 'Days of the week always take the same preposition.',
          explanation: 'Use "on" with days of the week ("on Sunday", "on Sundays").'
        },
        {
          id: 'prepositions_ec_02',
          level: 'A2',
          prompt: 'Choose the sentence that fixes the movement error with "home".',
          incorrectSentence: 'I felt tired, so I walked to home after class.',
          options: [
            'I felt tired, so I walked home after class.',
            'I felt tired, so I walked at home after class.',
            'I felt tired, so I walked into home after class.',
            'I felt tired, so I walked on home after class.'
          ],
          answer: 'I felt tired, so I walked home after class.',
          errorFocus: 'walked to home → walked home',
          hint: 'Do not use a preposition of direction before "home".',
          explanation: 'With movement verbs (go, walk, drive, run), omit "to" before "home".'
        },
        {
          id: 'prepositions_ec_03',
          level: 'B1',
          prompt: 'Choose the sentence that fixes the preposition after "arrive".',
          incorrectSentence: 'Our train arrived to London ten minutes ahead of schedule.',
          options: [
            'Our train arrived in London ten minutes ahead of schedule.',
            'Our train arrived on London ten minutes ahead of schedule.',
            'Our train arrived for London ten minutes ahead of schedule.',
            'Our train arrived into London ten minutes ahead of schedule.'
          ],
          answer: 'Our train arrived in London ten minutes ahead of schedule.',
          errorFocus: 'arrived to London → arrived in London',
          hint: 'London is a city, and "arrive" never takes "to".',
          explanation: 'Use "arrive in" for cities and countries, and "arrive at" for buildings/stations.'
        },
        {
          id: 'prepositions_ec_04',
          level: 'A2',
          prompt: 'Choose the sentence that removes the unnecessary preposition.',
          incorrectSentence: 'We are flying to Berlin on next Wednesday.',
          options: [
            'We are flying to Berlin next Wednesday.',
            'We are flying to Berlin in next Wednesday.',
            'We are flying to Berlin at next Wednesday.',
            'We are flying to Berlin by next Wednesday.'
          ],
          answer: 'We are flying to Berlin next Wednesday.',
          errorFocus: 'on next Wednesday → next Wednesday',
          hint: 'Never put in/on/at before "next", "last", "this", or "every".',
          explanation: 'Expressions like "next Wednesday" and "last week" take no preposition.'
        },
        {
          id: 'prepositions_ec_05',
          level: 'A2',
          prompt: 'Choose the sentence with the correct vehicle preposition.',
          incorrectSentence: 'He read a magazine while sitting on the taxi.',
          options: [
            'He read a magazine while sitting in the taxi.',
            'He read a magazine while sitting at the taxi.',
            'He read a magazine while sitting onto the taxi.',
            'He read a magazine while sitting to the taxi.'
          ],
          answer: 'He read a magazine while sitting in the taxi.',
          errorFocus: 'on the taxi → in the taxi',
          hint: 'Taxis and cars are small enclosed spaces where you cannot walk around.',
          explanation: 'Use "in" for cars and taxis; use "on" for buses, trains, planes, and ships.'
        },
        {
          id: 'prepositions_ec_06',
          level: 'B1',
          prompt: 'Choose the sentence that correctly distinguishes "across" and "through".',
          incorrectSentence: 'The sunlight poured across the tiny window into the studio.',
          options: [
            'The sunlight poured through the tiny window into the studio.',
            'The sunlight poured onto the tiny window into the studio.',
            'The sunlight poured along the tiny window into the studio.',
            'The sunlight poured at the tiny window into the studio.'
          ],
          answer: 'The sunlight poured through the tiny window into the studio.',
          errorFocus: 'across the tiny window → through the tiny window',
          hint: 'Light passes from outside to inside via an opening.',
          explanation: 'Use "through" when something passes inside an opening or 3D space like a window or tunnel.'
        },
        {
          id: 'prepositions_ec_07',
          level: 'A2',
          prompt: 'Choose the sentence that fixes the part-of-day preposition.',
          incorrectSentence: 'I always drink a glass of water at the morning.',
          options: [
            'I always drink a glass of water in the morning.',
            'I always drink a glass of water on the morning.',
            'I always drink a glass of water to the morning.',
            'I always drink a glass of water at morning.'
          ],
          answer: 'I always drink a glass of water in the morning.',
          errorFocus: 'at the morning → in the morning',
          hint: 'Only "night" (without "the") uses "at".',
          explanation: 'Use "in the morning", "in the afternoon", and "in the evening".'
        },
        {
          id: 'prepositions_ec_08',
          level: 'B1',
          prompt: 'Choose the sentence that fixes the deadline preposition error.',
          incorrectSentence: 'Make sure you return the library books until Friday.',
          options: [
            'Make sure you return the library books by Friday.',
            'Make sure you return the library books during Friday.',
            'Make sure you return the library books since Friday.',
            'Make sure you return the library books in Friday.'
          ],
          answer: 'Make sure you return the library books by Friday.',
          errorFocus: 'until Friday → by Friday',
          hint: 'Returning books is a single action with a deadline, not a continuous action.',
          explanation: 'Use "by Friday" for deadlines ("at or before Friday").'
        }
      ],
      sentence_order: [
        {
          id: 'prepositions_so_01',
          level: 'A2',
          prompt: 'Arrange the words to describe a scheduled event.',
          tokens: ['The', 'concert', 'begins', 'at', 'eight', 'on', 'Saturday'],
          answer: 'The concert begins at eight on Saturday.',
          acceptedAnswers: [
            'The concert begins at eight on Saturday.',
            'The concert begins on Saturday at eight.'
          ],
          punctuation: '.',
          hint: 'Pair "at" with the time and "on" with the day.',
          explanation: 'Both "at eight on Saturday" and "on Saturday at eight" are natural English word orders.'
        },
        {
          id: 'prepositions_so_02',
          level: 'A2',
          prompt: 'Arrange the words to describe a movement across a river.',
          tokens: ['We', 'walked', 'across', 'the', 'old', 'stone', 'bridge'],
          answer: 'We walked across the old stone bridge.',
          acceptedAnswers: ['We walked across the old stone bridge.'],
          punctuation: '.',
          hint: 'Place the movement preposition right after "walked".',
          explanation: 'Subject + verb ("We walked") + "across" + noun phrase ("the old stone bridge").'
        },
        {
          id: 'prepositions_so_03',
          level: 'A2',
          prompt: 'Arrange the words to say where the keys are.',
          tokens: ['I', 'left', 'my', 'keys', 'on', 'the', 'desk'],
          answer: 'I left my keys on the desk.',
          acceptedAnswers: ['I left my keys on the desk.'],
          punctuation: '.',
          hint: 'Use "on" with the flat surface at the end.',
          explanation: 'Subject + verb + object ("I left my keys") + place phrase ("on the desk").'
        },
        {
          id: 'prepositions_so_04',
          level: 'B1',
          prompt: 'Arrange the words to express a deadline.',
          tokens: ['Please', 'send', 'the', 'report', 'by', 'Friday', 'noon'],
          answer: 'Please send the report by Friday noon.',
          acceptedAnswers: ['Please send the report by Friday noon.'],
          punctuation: '.',
          hint: 'Start with "Please send" and finish with the deadline.',
          explanation: 'Imperative request + object ("the report") + deadline phrase ("by Friday noon").'
        },
        {
          id: 'prepositions_so_05',
          level: 'A2',
          prompt: 'Arrange the words into a sentence about passing through a tunnel.',
          tokens: ['The', 'train', 'rushed', 'through', 'the', 'mountain', 'tunnel'],
          answer: 'The train rushed through the mountain tunnel.',
          acceptedAnswers: ['The train rushed through the mountain tunnel.'],
          punctuation: '.',
          hint: 'Follow "rushed" with the 3D movement preposition.',
          explanation: 'Subject + verb ("The train rushed") + "through" + noun phrase ("the mountain tunnel").'
        },
        {
          id: 'prepositions_so_06',
          level: 'A2',
          prompt: 'Arrange the words to ask for a meeting point.',
          tokens: ['Are', 'you', 'waiting', 'at', 'the', 'main', 'gate'],
          answer: 'Are you waiting at the main gate?',
          acceptedAnswers: ['Are you waiting at the main gate?'],
          punctuation: '?',
          hint: 'Begin with "Are you" to form a present continuous question.',
          explanation: 'Question order: "Are you waiting" + place phrase ("at the main gate")?'
        }
      ]
    }
  },

  // =========================================================================
  // TOPIC 8: CONDITIONALS (ZERO, 1ST, 2ND & 3RD)
  // =========================================================================
  {
    id: 'conditionals',
    order: 8,
    level: 'B1-B2',
    cefrBadge: 'B2',
    icon: 'git-branch',
    title: 'Conditionals (Zero, 1st, 2nd & 3rd)',
    shortDesc: 'Express facts, real future possibilities, imaginary present situations, and past regrets with the four core if-clauses.',
    estimatedReadMin: 8,
    lesson: {
      overview:
        'Conditional sentences connect a condition ("if"-clause) with a result (main clause). English organizes them into four classic patterns based on how real and when the situation happens: Zero (always true), First (real future), Second (imaginary present/future), and Third (impossible past/regret). One golden rule applies across all four types: never put "will" or "would" inside the "if"-clause itself.',
      whenToUse: [
        {
          title: 'Zero Conditional — Facts, Rules & Habits',
          explanation:
            'Use the Zero Conditional for scientific truths, automatic results, and routines that are always true whenever the condition happens. You can often replace "if" with "when".',
          signalWords: ['always', 'whenever', 'every time', 'if/when'],
          examples: [
            { en: 'If you heat ice, it melts.', tr: 'Buzu ısıtırsan erir.' },
            { en: 'If I drink coffee after 6 p.m., I can\'t sleep.', tr: 'Akşam 6\'dan sonra kahve içersem uyuyamıyorum.' },
            { en: 'Plants die if they don\'t get enough sunlight.', tr: 'Bitkiler yeterli güneş ışığı almazsa ölür.' }
          ]
        },
        {
          title: 'First Conditional — Real Future Possibilities',
          explanation:
            'Use the First Conditional for realistic situations in the future and their likely results. Put Present Simple in the "if"-clause and "will / won\'t / can / may" (or an imperative) in the result clause. "Unless" means "if ... not".',
          signalWords: ['tomorrow', 'later', 'next week', 'unless', 'as soon as'],
          examples: [
            { en: 'If it rains tomorrow, we will cancel the picnic.', tr: 'Yarın yağmur yağarsa pikniği iptal edeceğiz.' },
            { en: 'She won\'t catch the train unless she leaves now.', tr: 'Şimdi çıkmazsa treni yakalayamayacak.' },
            { en: 'Call me if you need any help with the luggage.', tr: 'Bagajlarla ilgili yardıma ihtiyacın olursa beni ara.' }
          ]
        },
        {
          title: 'Second Conditional — Unreal or Imaginary Present / Future',
          explanation:
            'Use the Second Conditional for hypothetical, unlikely, or impossible situations in the present or future, and for giving advice ("If I were you..."). Use Past Simple in the "if"-clause and "would / could / might + V1" in the result clause.',
          signalWords: ['If I were you', 'imagine', 'right now (unreal)', 'dream'],
          examples: [
            { en: 'If I had more free time, I would learn Japanese.', tr: 'Daha fazla boş vaktim olsaydı Japonca öğrenirdim.' },
            { en: 'If I were you, I would accept that job offer.', tr: 'Senin yerinde olsam o iş teklifini kabul ederdim.' },
            { en: 'What would you do if you found a wallet on the bus?', tr: 'Otobüste bir cüzdan bulsan ne yapardın?' }
          ]
        },
        {
          title: 'Third Conditional — Imaginary Past & Regrets',
          explanation:
            'Use the Third Conditional to imagine a different past outcome — something that is impossible to change now, such as a regret or relief. Use Past Perfect ("had + V3") in the "if"-clause and "would/could/might have + V3" in the result clause.',
          signalWords: ['yesterday', 'last year', 'regret', 'if only', 'back then'],
          examples: [
            { en: 'If we had left earlier, we wouldn\'t have missed the flight.', tr: 'Daha erken çıksaydık uçağı kaçırmazdık.' },
            { en: 'She would have passed the exam if she had studied harder.', tr: 'Daha sıkı çalışsaydı sınavı geçerdi.' },
            { en: 'If they hadn\'t warned us, we might have taken the wrong road.', tr: 'Bizi uyarmasalardı yanlış yola girebilirdik.' }
          ]
        }
      ],
      structures: [
        {
          label: 'Zero & First Conditional (Real)',
          affirmative: 'Zero: If + V1, V1  |  First: If + V1, will + V1',
          negative: 'If + don\'t/doesn\'t + V1, won\'t + V1',
          question: 'Will + subject + V1 + if + subject + V1?',
          example: 'If you press this button, the screen turns on. / If she studies, she will pass.'
        },
        {
          label: 'Second Conditional (Imaginary Present/Future)',
          affirmative: 'If + V2 (or were), would/could/might + V1',
          negative: 'If + didn\'t + V1 (or weren\'t), wouldn\'t + V1',
          question: 'Would + subject + V1 + if + subject + V2?',
          example: 'If I lived by the sea, I would swim every morning.'
        },
        {
          label: 'Third Conditional (Imaginary Past)',
          affirmative: 'If + had + V3, would/could/might + have + V3',
          negative: 'If + hadn\'t + V3, wouldn\'t + have + V3',
          question: 'Would + subject + have + V3 + if + subject + had + V3?',
          example: 'If he had saved the file, he wouldn\'t have lost his work.'
        }
      ],
      quickTable: {
        title: 'The Four Conditionals Side by Side',
        headers: ['Type', 'If-Clause Tense', 'Result Clause', 'Reality / Time'],
        rows: [
          ['Zero', 'Present Simple (V1)', 'Present Simple (V1)', 'Always true (facts, rules)'],
          ['First (1st)', 'Present Simple (V1)', 'will / can / may + V1', 'Real & likely future'],
          ['Second (2nd)', 'Past Simple (V2 / were)', 'would / could / might + V1', 'Imaginary present or future'],
          ['Third (3rd)', 'Past Perfect (had + V3)', 'would / could / might + have + V3', 'Imaginary past / regret'],
          ['Unless (= if not)', 'Positive verb after unless', 'will / would + V1', 'Negative condition without "not"']
        ]
      },
      commonMistakes: [
        {
          wrong: 'If it will snow tomorrow, the schools will close.',
          right: 'If it snows tomorrow, the schools will close.',
          why: 'In the First Conditional, NEVER put "will" inside the "if"-clause. Use Present Simple after "if".'
        },
        {
          wrong: 'If I would have a car, I would drive to work.',
          right: 'If I had a car, I would drive to work.',
          why: 'In the Second Conditional, use Past Simple ("had") in the "if"-clause, never "would + verb".'
        },
        {
          wrong: 'If you had told me, I would help you yesterday.',
          right: 'If you had told me, I would have helped you yesterday.',
          why: 'In the Third Conditional, the result clause about the past must use "would have + V3", not "would + V1".'
        },
        {
          wrong: 'You won\'t succeed unless you don\'t try harder.',
          right: 'You won\'t succeed unless you try harder.',
          why: '"Unless" already means "if ... not". Adding "don\'t" creates a double negative and reverses the meaning.'
        },
        {
          wrong: 'If I was you, I would apologize right away.',
          right: 'If I were you, I would apologize right away.',
          why: 'In standard written English and exams, always use the subjunctive "were" in the advice expression "If I were you".'
        }
      ],
      proTips: [
        'Use a comma ONLY when the "if"-clause comes first ("If it rains, we\'ll stay home."). Drop the comma when the main clause comes first ("We\'ll stay home if it rains.").',
        'Spot the difference between "would" and "had" in contractions: "\'d + V1" means "would" (I\'d go), while "\'d + V3" means "had" (If I\'d gone).',
        'To tell 2nd and 3rd apart fast, check the time word: imaginary "now / tomorrow" → 2nd Conditional; imaginary "yesterday / last year" → 3rd Conditional.',
        'You can replace "would" with "could" (ability/possibility) or "might" (uncertainty) in both 2nd and 3rd Conditionals to add nuance.'
      ]
    },
    questions: {
      multiple_choice: [
        {
          id: 'conditionals_mc_01',
          level: 'B1',
          prompt: 'Choose the correct form for a Zero Conditional scientific fact.',
          sentence: 'If you mix blue and yellow paint, you _____ green.',
          options: ['get', 'will get', 'would get', 'got'],
          answer: 'get',
          hint: 'This result is always true every time, not a single future prediction.',
          explanation: 'Zero Conditional uses Present Simple in both clauses for facts that are always true.'
        },
        {
          id: 'conditionals_mc_02',
          level: 'B1',
          prompt: 'Choose the correct verb for the First Conditional "if"-clause.',
          sentence: 'If the bus _____ on time, we will reach the theater before the curtain rises.',
          options: ['arrives', 'will arrive', 'arrived', 'would arrive'],
          answer: 'arrives',
          hint: 'Remember: never use "will" inside the "if"-clause.',
          explanation: 'In the First Conditional, the "if"-clause uses Present Simple ("arrives") with a singular subject.'
        },
        {
          id: 'conditionals_mc_03',
          level: 'B1',
          prompt: 'Choose the best result clause for a First Conditional sentence.',
          sentence: 'If you keep skipping breakfast, you _____ exhausted by noon.',
          options: ['will feel', 'felt', 'would have felt', 'would feel'],
          answer: 'will feel',
          hint: 'This describes a real, likely consequence in the near future.',
          explanation: 'First Conditional structure: "If + Present Simple, will + base verb".'
        },
        {
          id: 'conditionals_mc_04',
          level: 'B1',
          prompt: 'Choose the correct verb for "If I ... you" advice.',
          sentence: 'If I _____ you, I would back up those photos immediately.',
          options: ['were', 'am', 'will be', 'had been'],
          answer: 'were',
          hint: 'This is a classic Second Conditional advice phrase.',
          explanation: 'Standard Second Conditional advice uses "If I were you, I would...".'
        },
        {
          id: 'conditionals_mc_05',
          level: 'B2',
          prompt: 'Choose the correct result clause for an imaginary present situation.',
          sentence: 'If she spoke Spanish fluently, she _____ for that position in Madrid.',
          options: ['would apply', 'will apply', 'applies', 'would have applied'],
          answer: 'would apply',
          hint: 'Notice "spoke" (Past Simple) signals the Second Conditional.',
          explanation: 'Second Conditional pairs "If + Past Simple" with "would + base verb" ("would apply").'
        },
        {
          id: 'conditionals_mc_06',
          level: 'B2',
          prompt: 'Choose the correct "if"-clause tense for a Third Conditional regret.',
          sentence: 'If he _____ the warning sign, he wouldn\'t have slipped on the wet floor.',
          options: ['had noticed', 'noticed', 'would notice', 'has noticed'],
          answer: 'had noticed',
          hint: 'Look at "wouldn\'t have slipped" in the main clause.',
          explanation: 'Third Conditional uses Past Perfect ("had + V3") in the "if"-clause.'
        },
        {
          id: 'conditionals_mc_07',
          level: 'B2',
          prompt: 'Choose the correct main clause for a Third Conditional sentence.',
          sentence: 'We _____ the museum if it hadn\'t closed early for renovations.',
          options: ['would have visited', 'would visit', 'will visit', 'visited'],
          answer: 'would have visited',
          hint: '"Hadn\'t closed" (Past Perfect) signals an unreal past event.',
          explanation: 'Third Conditional result clause uses "would have + V3" ("would have visited").'
        },
        {
          id: 'conditionals_mc_08',
          level: 'B1',
          prompt: 'Choose the correct word meaning "if ... not".',
          sentence: 'You won\'t get into the concert _____ you show your digital ticket at the door.',
          options: ['unless', 'if', 'would', 'when'],
          answer: 'unless',
          hint: 'Which word means "if you do NOT show"?',
          explanation: '"Unless" introduces a negative condition ("if you don\'t show your ticket").'
        },
        {
          id: 'conditionals_mc_09',
          level: 'B2',
          prompt: 'Choose the correct Second Conditional "if"-clause.',
          sentence: 'What would you buy if you _____ the lottery tomorrow?',
          options: ['won', 'win', 'will win', 'had won'],
          answer: 'won',
          hint: 'Notice "would you buy" indicates an imaginary future event.',
          explanation: 'Second Conditional uses Past Simple ("won") inside the "if"-clause.'
        },
        {
          id: 'conditionals_mc_10',
          level: 'B2',
          prompt: 'Choose the correct modal result to express a past ability that did not happen.',
          sentence: 'If you had called me earlier, I _____ you up from the station.',
          options: ['could have picked', 'can pick', 'could pick', 'picked'],
          answer: 'could have picked',
          hint: 'Third Conditional can use "could have + V3" instead of "would have + V3".',
          explanation: 'Use "could have + V3" to show what was possible in an unreal past situation.'
        }
      ],
      fill_blank: [
        {
          id: 'conditionals_fb_01',
          level: 'B1',
          prompt: 'Complete the Zero Conditional sentence with the correct form of "freeze".',
          sentence: 'If the temperature drops below zero, water _____ (freeze).',
          answer: 'freezes',
          acceptedAnswers: ['freezes'],
          hint: '"Water" is singular and this is a scientific fact.',
          explanation: 'Zero Conditional uses Present Simple in both clauses: "water freezes".'
        },
        {
          id: 'conditionals_fb_02',
          level: 'B1',
          prompt: 'Complete the First Conditional "if"-clause (not / hurry).',
          sentence: 'If they _____ (not / hurry), they will miss the opening speech.',
          answer: 'don\'t hurry',
          acceptedAnswers: ['don\'t hurry', 'do not hurry'],
          hint: 'Use Present Simple negative inside the First Conditional "if"-clause.',
          explanation: 'Never put "won\'t" in the "if"-clause; use "don\'t hurry".'
        },
        {
          id: 'conditionals_fb_03',
          level: 'B1',
          prompt: 'Complete the First Conditional result clause (not / pass).',
          sentence: 'Unless she studies harder, she _____ (not / pass) the final exam.',
          answer: 'won\'t pass',
          acceptedAnswers: ['won\'t pass', 'will not pass'],
          hint: 'Use future negative ("will not") in the result clause.',
          explanation: 'First Conditional result clause: "she won\'t pass" / "she will not pass".'
        },
        {
          id: 'conditionals_fb_04',
          level: 'B1',
          prompt: 'Complete the Second Conditional advice phrase (be — formal subjunctive).',
          sentence: 'If I _____ (be) you, I would read the contract carefully before signing.',
          answer: 'were',
          acceptedAnswers: ['were'],
          hint: 'Use the standard subjunctive form for "If I ___ you".',
          explanation: 'In the advice expression "If I were you", standard grammar requires "were".'
        },
        {
          id: 'conditionals_fb_05',
          level: 'B2',
          prompt: 'Complete the Second Conditional "if"-clause (have).',
          sentence: 'We would travel around the world if we _____ (have) enough savings.',
          answer: 'had',
          acceptedAnswers: ['had'],
          hint: '"We would travel" signals the Second Conditional.',
          explanation: 'Second Conditional "if"-clause takes Past Simple: "had".'
        },
        {
          id: 'conditionals_fb_06',
          level: 'B2',
          prompt: 'Complete the Third Conditional "if"-clause (not / leave).',
          sentence: 'If I _____ (not / leave) my laptop at home, I could have finished the slides on the train.',
          answer: 'hadn\'t left',
          acceptedAnswers: ['hadn\'t left', 'had not left'],
          hint: 'Use Past Perfect negative ("had not + V3").',
          explanation: 'Third Conditional "if"-clause uses Past Perfect: "hadn\'t left" / "had not left".'
        },
        {
          id: 'conditionals_fb_07',
          level: 'B2',
          prompt: 'Complete the Third Conditional result clause (win).',
          sentence: 'Our team _____ (win) the match if the goalkeeper hadn\'t been injured.',
          answer: 'would have won',
          acceptedAnswers: ['would have won', '\'d have won'],
          hint: 'Use "would have + V3" for the unreal past result.',
          explanation: 'Third Conditional result clause: "would have won".'
        },
        {
          id: 'conditionals_fb_08',
          level: 'B2',
          prompt: 'Complete the Third Conditional result clause (not / be).',
          sentence: 'If we had checked the map earlier, we _____ (not / be) lost in the forest.',
          answer: 'wouldn\'t have been',
          acceptedAnswers: ['wouldn\'t have been', 'would not have been'],
          hint: 'Use negative "would not have + V3" of "be".',
          explanation: 'Third Conditional negative result clause: "wouldn\'t have been" / "would not have been".'
        }
      ],
      error_correction: [
        {
          id: 'conditionals_ec_01',
          level: 'B1',
          prompt: 'Choose the sentence that fixes the First Conditional tense error.',
          incorrectSentence: 'If it will rain this evening, we will order pizza.',
          options: [
            'If it rains this evening, we will order pizza.',
            'If it rained this evening, we will order pizza.',
            'If it rain this evening, we will order pizza.',
            'If it will rain this evening, we order pizza.'
          ],
          answer: 'If it rains this evening, we will order pizza.',
          errorFocus: 'If it will rain → If it rains',
          hint: 'Never use "will" inside the "if"-clause.',
          explanation: 'In the First Conditional, use Present Simple ("rains") in the "if"-clause.'
        },
        {
          id: 'conditionals_ec_02',
          level: 'B2',
          prompt: 'Choose the sentence that fixes the Second Conditional error.',
          incorrectSentence: 'If I would have more time, I would paint the bedroom.',
          options: [
            'If I had more time, I would paint the bedroom.',
            'If I have more time, I would paint the bedroom.',
            'If I would have more time, I painted the bedroom.',
            'If I had more time, I will paint the bedroom.'
          ],
          answer: 'If I had more time, I would paint the bedroom.',
          errorFocus: 'If I would have → If I had',
          hint: 'Do not put "would" in both clauses of a Second Conditional sentence.',
          explanation: 'Use Past Simple ("had") in the "if"-clause and "would + V1" in the main clause.'
        },
        {
          id: 'conditionals_ec_03',
          level: 'B2',
          prompt: 'Choose the sentence that fixes the Third Conditional main clause.',
          incorrectSentence: 'If she had left five minutes earlier, she would catch the ferry.',
          options: [
            'If she had left five minutes earlier, she would have caught the ferry.',
            'If she had left five minutes earlier, she will catch the ferry.',
            'If she left five minutes earlier, she would have caught the ferry.',
            'If she had left five minutes earlier, she caught the ferry.'
          ],
          answer: 'If she had left five minutes earlier, she would have caught the ferry.',
          errorFocus: 'would catch → would have caught',
          hint: 'When the "if"-clause is Past Perfect ("had left"), what goes in the result clause?',
          explanation: 'Third Conditional pairs "had + V3" with "would have + V3" ("would have caught").'
        },
        {
          id: 'conditionals_ec_04',
          level: 'B1',
          prompt: 'Choose the sentence that fixes the double negative with "unless".',
          incorrectSentence: 'The alarm won\'t stop unless you don\'t enter the code.',
          options: [
            'The alarm won\'t stop unless you enter the code.',
            'The alarm won\'t stop unless you won\'t enter the code.',
            'The alarm won\'t stop unless you entered the code.',
            'The alarm stops unless you don\'t enter the code.'
          ],
          answer: 'The alarm won\'t stop unless you enter the code.',
          errorFocus: 'unless you don\'t enter → unless you enter',
          hint: '"Unless" already contains the meaning "not".',
          explanation: 'Use an affirmative verb after "unless": "unless you enter the code".'
        },
        {
          id: 'conditionals_ec_05',
          level: 'B2',
          prompt: 'Choose the sentence that fixes the Third Conditional "if"-clause.',
          incorrectSentence: 'If you would have reminded me, I wouldn\'t have forgotten the tickets.',
          options: [
            'If you had reminded me, I wouldn\'t have forgotten the tickets.',
            'If you reminded me, I wouldn\'t have forgotten the tickets.',
            'If you have reminded me, I wouldn\'t have forgotten the tickets.',
            'If you would reminded me, I wouldn\'t have forgotten the tickets.'
          ],
          answer: 'If you had reminded me, I wouldn\'t have forgotten the tickets.',
          errorFocus: 'If you would have reminded → If you had reminded',
          hint: 'Never place "would have" inside the "if"-clause.',
          explanation: 'The Third Conditional "if"-clause must use Past Perfect: "If you had reminded me".'
        },
        {
          id: 'conditionals_ec_06',
          level: 'B1',
          prompt: 'Choose the sentence that correctly states a Zero Conditional fact.',
          incorrectSentence: 'If you will heat water to 100 degrees Celsius, it boils.',
          options: [
            'If you heat water to 100 degrees Celsius, it boils.',
            'If you heated water to 100 degrees Celsius, it boils.',
            'If you heat water to 100 degrees Celsius, it boiled.',
            'If you heating water to 100 degrees Celsius, it boils.'
          ],
          answer: 'If you heat water to 100 degrees Celsius, it boils.',
          errorFocus: 'If you will heat → If you heat',
          hint: 'Both clauses in a Zero Conditional take Present Simple.',
          explanation: 'General scientific truths use Present Simple + Present Simple ("If you heat..., it boils").'
        },
        {
          id: 'conditionals_ec_07',
          level: 'B1',
          prompt: 'Choose the sentence that correctly uses the subjunctive in advice.',
          incorrectSentence: 'If I am you, I would ask for a second opinion.',
          options: [
            'If I were you, I would ask for a second opinion.',
            'If I will be you, I would ask for a second opinion.',
            'If I been you, I would ask for a second opinion.',
            'If I were you, I will ask for a second opinion.'
          ],
          answer: 'If I were you, I would ask for a second opinion.',
          errorFocus: 'If I am you → If I were you',
          hint: 'The result uses "would ask", so the "if"-clause must be Second Conditional.',
          explanation: 'Use "If I were you, I would..." for hypothetical advice.'
        },
        {
          id: 'conditionals_ec_08',
          level: 'B2',
          prompt: 'Choose the sentence that fixes the mixed/incorrect past participle.',
          incorrectSentence: 'They could have arrived sooner if they had took the highway.',
          options: [
            'They could have arrived sooner if they had taken the highway.',
            'They could have arrived sooner if they took the highway.',
            'They could arrived sooner if they had taken the highway.',
            'They could have arrived sooner if they would have taken the highway.'
          ],
          answer: 'They could have arrived sooner if they had taken the highway.',
          errorFocus: 'had took → had taken',
          hint: 'Past Perfect requires the past participle (V3) of "take".',
          explanation: 'The past participle of "take" is "taken", so Third Conditional uses "had taken".'
        }
      ],
      sentence_order: [
        {
          id: 'conditionals_so_01',
          level: 'B1',
          prompt: 'Arrange the words into a Zero Conditional sentence.',
          tokens: ['Ice', 'melts', 'if', 'you', 'leave', 'it', 'in', 'the', 'sun'],
          answer: 'Ice melts if you leave it in the sun.',
          acceptedAnswers: ['Ice melts if you leave it in the sun.'],
          punctuation: '.',
          hint: 'Start with the result clause ("Ice melts").',
          explanation: 'Result clause first + "if" + Present Simple condition requires no comma.'
        },
        {
          id: 'conditionals_so_02',
          level: 'B1',
          prompt: 'Arrange the words into a First Conditional sentence.',
          tokens: ['I', 'will', 'call', 'you', 'if', 'the', 'flight', 'is', 'delayed'],
          answer: 'I will call you if the flight is delayed.',
          acceptedAnswers: ['I will call you if the flight is delayed.'],
          punctuation: '.',
          hint: 'Put the main clause ("I will call you") before "if".',
          explanation: 'Main clause ("will + V1") + "if" + Present Simple ("is delayed").'
        },
        {
          id: 'conditionals_so_03',
          level: 'B1',
          prompt: 'Arrange the words into a classic advice sentence.',
          tokens: ['If', 'I', 'were', 'you,', 'I', 'would', 'accept', 'the', 'offer'],
          answer: 'If I were you, I would accept the offer.',
          acceptedAnswers: ['If I were you, I would accept the offer.'],
          punctuation: '.',
          hint: 'Start with "If I were you," followed by the recommendation.',
          explanation: 'Second Conditional advice pattern: "If I were you," + "I would" + base verb.'
        },
        {
          id: 'conditionals_so_04',
          level: 'B2',
          prompt: 'Arrange the words into a Second Conditional question.',
          tokens: ['What', 'would', 'you', 'do', 'if', 'you', 'lost', 'your', 'passport'],
          answer: 'What would you do if you lost your passport?',
          acceptedAnswers: ['What would you do if you lost your passport?'],
          punctuation: '?',
          hint: 'Start with the question "What would you do".',
          explanation: 'Question clause ("What would you do") + "if" + Past Simple ("you lost your passport")?'
        },
        {
          id: 'conditionals_so_05',
          level: 'B2',
          prompt: 'Arrange the words into a Third Conditional sentence.',
          tokens: ['She', 'would', 'have', 'passed', 'if', 'she', 'had', 'studied', 'harder'],
          answer: 'She would have passed if she had studied harder.',
          acceptedAnswers: ['She would have passed if she had studied harder.'],
          punctuation: '.',
          hint: 'Start with the unreal past result ("She would have passed").',
          explanation: 'Third Conditional: "would have + V3" + "if" + Past Perfect ("had studied harder").'
        },
        {
          id: 'conditionals_so_06',
          level: 'B1',
          prompt: 'Arrange the words into a sentence using "unless".',
          tokens: ['We', 'will', 'miss', 'the', 'train', 'unless', 'we', 'leave', 'now'],
          answer: 'We will miss the train unless we leave now.',
          acceptedAnswers: ['We will miss the train unless we leave now.'],
          punctuation: '.',
          hint: 'Start with the consequence ("We will miss the train").',
          explanation: 'First Conditional result clause + "unless" + positive Present Simple verb ("leave now").'
        }
      ]
    }
  }
];

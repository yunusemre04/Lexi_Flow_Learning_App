export const LEVEL_B1 = {
  id: 'B1',
  order: 3,
  cefrBadge: 'B1',
  title: 'B1 — Intermediate Reading',
  shortDesc: 'Connected articles and narratives developing inference, purpose, tone, and vocabulary-in-context.',
  estimatedReadMin: 6,
  lesson: {
    overview:
      'At B1 level, reading stops being only about finding isolated facts and becomes about following how ideas connect across a full paragraph. You will encounter short articles, explanations, and opinionated descriptions where the writer implies reasons, shifts direction with linkers, or signals an attitude through word choice. Mastering B1 reading means combining quick structural scanning with careful evidence checking before you choose an answer.',
    strategies: [
      {
        title: 'Map the Paragraph Flow Before Answering',
        explanation:
          'Most B1 paragraphs follow a predictable arc: a topic sentence introduces the idea, supporting sentences explain or contrast it, and a closing line gives a result or evaluation. Seeing that map helps you quickly locate where each question points.',
        steps: [
          'Read the first sentence closely to capture the main topic.',
          'Circle or notice contrast and result linkers such as nevertheless, whereas, and as a result.',
          'Underline the key shift or conclusion in the final sentence.'
        ],
        examples: [
          {
            en: 'Many commuters disliked the bike lane at first; nevertheless, traffic delays dropped within three months.',
            tr: 'Birçok yolcu ilk başta bisiklet şeridini sevmedi; buna rağmen üç ay içinde trafik gecikmeleri azaldı.'
          },
          {
            en: 'Because the study followed only fifty students, the researchers advised against drawing broad conclusions.',
            tr: 'Çalışma yalnızca elli öğrenciyi izlediği için araştırmacılar geniş çıkarımlar yapılmamasını tavsiye etti.'
          }
        ]
      },
      {
        title: 'Separate Facts from Reasonable Inferences',
        explanation:
          'Inference questions ask what is strongly suggested without being stated word for word. A valid inference stays tightly linked to a clue in the text rather than leaping to personal opinion or extreme claims.',
        steps: [
          'Find the sentence that connects directly to the question prompt.',
          'Ask what must logically be true if that sentence is true.',
          'Reject options that add new facts or use words like always, never, or completely without support.'
        ],
        examples: [
          {
            en: 'The museum extended its Friday hours after queues stretched around the block for four straight weeks.',
            tr: 'Kuyruklar dört hafta üst üste binanın etrafını sarınca müze cuma akşamı saatlerini uzattı.'
          },
          {
            en: 'In fact, several local cafés reported higher evening sales once the new timetable began.',
            tr: 'Aslında yeni saatler başlayınca birkaç yerel kafe akşam satışlarının arttığını bildirdi.'
          }
        ]
      },
      {
        title: 'Use Context Clues to Unlock Unfamiliar Words',
        explanation:
          'You do not need to know every word in a B1 article to understand what it means. Writers often explain new terms through definitions, examples, contrasts, or cause-and-effect clues right beside them.',
        steps: [
          'Read the full sentence containing the target word and the sentence right before or after it.',
          'Check whether a linker signals similarity (in addition, in fact) or contrast (whereas, despite).',
          'Substitute each option back into the original sentence to see which one preserves both meaning and tone.'
        ],
        examples: [
          {
            en: 'Unlike fragile glass bottles, the new steel containers remain intact after repeated drops.',
            tr: 'Kırılgan cam şişelerin aksine yeni çelik kaplar tekrar tekrar düşürüldükten sonra sağlam kalır.'
          },
          {
            en: 'As a result of the sudden drought, farmers switched to hardy crops that need minimal irrigation.',
            tr: 'Ani kuraklığın sonucunda çiftçiler çok az sulama gerektiren dayanıklı ürünlere yöneldi.'
          }
        ]
      },
      {
        title: 'Read for Author Purpose and Tone',
        explanation:
          'At B1, writers do more than report neutral data—they encourage, warn, compare, or reflect. Notice adjectives, modal verbs, and evaluative adverbs to judge why the paragraph was written and how the author feels.',
        steps: [
          'Scan evaluative words such as promising, risky, surprising, practical, or disappointing.',
          'Ask what the writer wants the reader to think, feel, or do after reading.',
          'Match the answer to the strength of the writer\'s language—cautious praise is not blind enthusiasm.'
        ],
        examples: [
          {
            en: 'Although the app saves time, learners should still practice speaking with real people.',
            tr: 'Uygulama zaman kazandırsa da öğrenciler yine de gerçek insanlarla konuşma pratiği yapmalıdır.'
          },
          {
            en: 'Despite early doubts, the neighborhood tool library quickly became a model for nearby towns.',
            tr: 'Başlangıçtaki şüphelere rağmen mahalle alet kütüphanesi kısa sürede komşu kasabalar için örnek oldu.'
          }
        ]
      }
    ],
    questionTypeGuide: [
      {
        type: 'main_idea',
        title: 'Main Idea',
        howToSpot: 'Prompts ask what the paragraph is mainly about, the central message, or the best title.',
        howToSolve: 'Combine the topic in the opening sentence with the key point developed across the rest of the text. Eliminate options that are too narrow (just one example) or too broad.'
      },
      {
        type: 'detail',
        title: 'Specific Detail',
        howToSpot: 'Prompts ask according to the paragraph, why something happened, or which fact is mentioned.',
        howToSolve: 'Scan for keywords or synonyms from the prompt, read the whole matching sentence carefully, and verify names, numbers, causes, and conditions.'
      },
      {
        type: 'inference',
        title: 'Inference',
        howToSpot: 'Prompts use verbs like infer, suggest, imply, or most likely conclude.',
        howToSolve: 'Locate the clue sentence and choose the safest logical step that follows from it without introducing unstated assumptions or extreme absolutes.'
      },
      {
        type: 'vocabulary',
        title: 'Vocabulary in Context',
        howToSpot: 'Prompts quote a word or short phrase and ask what it is closest in meaning to.',
        howToSolve: 'Ignore the word\'s dictionary default if it clashes with the sentence. Test each option inside the original blank to confirm meaning, grammar, and tone.'
      },
      {
        type: 'purpose',
        title: 'Author Purpose',
        howToSpot: 'Prompts ask why the author mentions a detail, includes an example, or wrote the paragraph.',
        howToSolve: 'Step back from what the sentence says and ask what job it performs: does it introduce a problem, offer evidence, contrast two views, or warn the reader?'
      },
      {
        type: 'tone',
        title: 'Author Tone & Attitude',
        howToSpot: 'Prompts ask about the author\'s tone, attitude, or feeling toward the subject.',
        howToSolve: 'Collect positive, negative, and hedging words (such as perhaps, partly, encouraging, or worrying). Pick the adjective that matches the overall balance.'
      }
    ],
    workedExample: {
      title: 'Urban Pocket Parks',
      text: 'Over the past decade, several crowded cities have transformed unused parking spaces and narrow alleys into pocket parks. Although these green corners are rarely larger than a tennis court, planners report that residents pause there to read, eat lunch, and chat with neighbors. In addition, the trees and shrubs cool surrounding pavements during hot summers and absorb heavy rainwater after storms. Critics sometimes argue that such tiny sites cannot solve major environmental problems; nevertheless, most city councils continue funding them because they visibly improve daily life at a modest cost.',
      textTr: 'Son on yılda birçok kalabalık şehir, kullanılmayan otopark alanlarını ve dar sokak aralarını cep parklarına dönüştürdü. Bu yeşil köşeler nadiren bir tenis kortundan büyük olsa da şehir plancıları, sakinlerin burada kitap okumak, öğle yemeği yemek ve komşularıyla sohbet etmek için durakladığını bildiriyor. Buna ek olarak ağaçlar ve çalılar sıcak yazlarda çevredeki kaldırımları serinletiyor ve fırtınalardan sonra yoğun yağmur suyunu emiyor. Eleştirmenler bazen bu kadar küçük alanların büyük çevre sorunlarını çözemeyeceğini savunuyor; buna rağmen çoğu belediye meclisi, mütevazı bir maliyetle günlük yaşamı gözle görülür biçimde iyileştirdikleri için bu parklara destek vermeye devam ediyor.',
      question: 'Why does the author mention critics in the final sentence?',
      options: [
        'To prove that pocket parks waste too much public money',
        'To acknowledge a limitation before explaining why cities still support pocket parks',
        'To show that most residents refuse to visit narrow urban spaces',
        'To suggest that tennis courts should be replaced with parking lots',
        'To argue that environmental problems can only be solved by large forests'
      ],
      answer: 'To acknowledge a limitation before explaining why cities still support pocket parks',
      walkthrough: 'Start by locating the word "Critics" in the final sentence. The clause states their objection ("cannot solve major environmental problems"), followed immediately by the contrast linker "nevertheless" and the main reason councils keep funding the parks ("they visibly improve daily life at a modest cost"). The author is not agreeing with critics to reject pocket parks; instead, the writer recognizes a fair limit to show a balanced view before giving the stronger practical benefit. Options referencing wasted money, unwilling residents, or replacing tennis courts contradict the text, and the final option overstates what the critics said.'
    },
    keyLinkers: [
      {
        word: 'nevertheless',
        role: 'Contrast / Concession',
        example: 'The climb was exhausting; nevertheless, every hiker smiled at the summit view.',
        tr: 'Tırmanış çok yorucuydu; buna rağmen her yürüyüşçü zirve manzarasına gülümsedi.'
      },
      {
        word: 'in addition',
        role: 'Addition',
        example: 'The library lends books for free. In addition, it hosts weekly coding workshops.',
        tr: 'Kütüphane kitapları ücretsiz ödünç veriyor. Buna ek olarak haftalık kodlama atölyeleri düzenliyor.'
      },
      {
        word: 'as a result',
        role: 'Cause and Effect',
        example: 'Bus fares were reduced by half; as a result, passenger numbers grew sharply.',
        tr: 'Otobüs ücretleri yarı yarıya düşürüldü; sonuç olarak yolcu sayısı hızla arttı.'
      },
      {
        word: 'whereas',
        role: 'Direct Comparison / Contrast',
        example: 'Northern districts receive heavy snow, whereas coastal towns stay mild all winter.',
        tr: 'Kuzey ilçeleri yoğun kar alırken kıyı kasabaları tüm kış ılıman kalıyor.'
      },
      {
        word: 'despite',
        role: 'Contrast before a noun phrase',
        example: 'Despite the light rain, the outdoor concert attracted hundreds of listeners.',
        tr: 'Hafif yağmura rağmen açık hava konseri yüzlerce dinleyiciyi çekti.'
      },
      {
        word: 'in fact',
        role: 'Emphasis / Clarification',
        example: 'She was not nervous before the talk; in fact, she looked forward to the questions.',
        tr: 'Konuşmadan önce gergin değildi; aslında soruları dört gözle bekliyordu.'
      }
    ],
    commonTraps: [
      {
        trap: 'Word-Matching Without Meaning',
        wrongApproach: 'Choosing an option simply because it repeats exact words from the paragraph.',
        rightApproach: 'Check whether the option keeps the same subject, relationship, and condition—wrong answers often twist repeated words into a false claim.'
      },
      {
        trap: 'Extreme Language',
        wrongApproach: 'Picking options containing always, never, only, completely, or impossible when the text sounds careful.',
        rightApproach: 'Compare the strength of the claim: B1 writers usually hedge with often, some, may, tend to, or partly.'
      },
      {
        trap: 'Half-True Options',
        wrongApproach: 'Stopping after the first half of an option looks accurate.',
        rightApproach: 'Read every word of an option to the end. One added incorrect detail makes the entire choice wrong.'
      },
      {
        trap: 'Bringing Outside Knowledge',
        wrongApproach: 'Answering based on what seems true in the real world rather than what the passage says.',
        rightApproach: 'Verify every answer against a specific verbatim clue in the paragraph itself.'
      }
    ],
    proTips: [
      'Read the question prompt before re-reading the paragraph so your eyes immediately hunt for the relevant sentence.',
      'For vocabulary questions, always check the words immediately before and after the target word for contrast or example signals.',
      'When stuck between two options, ask which one needs fewer extra assumptions beyond the written evidence.',
      'Pay special attention to pronouns like it, this, these, and such ideas—they often hide the exact link tested by reference and inference questions.'
    ]
  },
  exams: [
    {
      id: 'B1_exam_01',
      examNumber: 1,
      level: 'B1',
      title: 'Exam 1: Everyday Shifts',
      subtitle: 'Short accessible articles on city life, human biology, and effective study habits.',
      difficulty: 'beginner',
      optionCount: 4,
      paragraphs: [
        {
          id: 'B1_e01_p1',
          title: 'Rooftop Gardens in the City',
          topic: 'urban life',
          text: 'Across many busy neighborhoods, flat apartment rooftops are quietly turning into shared vegetable gardens. Residents carry up lightweight wooden boxes, fill them with soil, and plant tomatoes, herbs, and leafy greens. Because rooftops receive steady sunlight throughout the afternoon, the crops often grow faster than those in shaded street-level yards. In addition, the plants lower indoor temperatures during August, which helps families spend less on cooling fans. Just as important, neighbors who rarely spoke in the elevator now exchange watering duties, gardening tips, and extra harvests every weekend.'
        },
        {
          id: 'B1_e01_p2',
          title: 'Why We Yawn',
          topic: 'science',
          text: 'Most people assume that yawning simply means someone is tired or bored, yet scientists believe the habit serves a more practical purpose. When you take a deep yawn, cool air enters your mouth and increases blood flow around your face and head. Several studies suggest this quick refresh may slightly lower brain temperature and help you stay alert during long meetings or late drives. Furthermore, yawning is famously contagious: seeing another person yawn often triggers the same response within seconds, possibly reflecting an ancient form of social empathy inside groups.'
        },
        {
          id: 'B1_e01_p3',
          title: 'Learning by Teaching',
          topic: 'education',
          text: 'Students who want to remember difficult lessons often reread their notes several times before an exam. However, educational researchers recommend a more active method: explaining the topic out loud to a classmate, or even to an empty chair. When you try to teach an idea in simple language, you quickly discover which parts you truly understand and which gaps remain unclear. As a result, you review only the confusing points instead of wasting hours on familiar facts. This approach boosts confidence and helps information stay organized in memory.'
        }
      ],
      questions: [
        {
          id: 'B1_e01_q01',
          paragraphId: 'B1_e01_p1',
          questionType: 'main_idea',
          prompt: 'What is the paragraph mainly about?',
          options: [
            'The cost of installing air conditioning in tall apartments',
            'Why tomatoes grow better in shaded yards than on open roofs',
            'How shared rooftop gardens bring practical and social benefits to city residents',
            'The rules apartment managers set for using elevators on weekends'
          ],
          answer: 'How shared rooftop gardens bring practical and social benefits to city residents',
          hint: 'Look at the benefits listed across the middle and final sentences.',
          evidence: 'the plants lower indoor temperatures during August, which helps families spend less on cooling fans. Just as important, neighbors who rarely spoke in the elevator now exchange watering duties, gardening tips, and extra harvests every weekend.',
          explanation: 'The paragraph covers turning rooftops into gardens, faster plant growth, lower cooling costs, and stronger neighborly connections.'
        },
        {
          id: 'B1_e01_q02',
          paragraphId: 'B1_e01_p1',
          questionType: 'detail',
          prompt: 'According to the paragraph, why do crops often grow faster on rooftops?',
          options: [
            'Rooftops get consistent sunlight during the afternoon',
            'Wooden boxes keep the soil cold even in August',
            'Apartment owners water them twice as much as yard plants',
            'Neighbors use special chemical fertilizers every weekend'
          ],
          answer: 'Rooftops get consistent sunlight during the afternoon',
          hint: 'Scan for the sentence beginning with "Because rooftops".',
          evidence: 'Because rooftops receive steady sunlight throughout the afternoon, the crops often grow faster than those in shaded street-level yards.',
          explanation: 'The text directly credits steady afternoon sunlight for the faster growth compared with shaded ground-level yards.'
        },
        {
          id: 'B1_e01_q03',
          paragraphId: 'B1_e01_p1',
          questionType: 'reference',
          prompt: 'In the third sentence, what does the word "those" refer to?',
          options: [
            'rooftops',
            'families',
            'wooden boxes',
            'crops'
          ],
          answer: 'crops',
          hint: 'Replace "those" with each option to compare two similar things.',
          evidence: 'the crops often grow faster than those in shaded street-level yards.',
          explanation: '"Those" stands in for "crops" so the writer avoids repeating the noun while comparing rooftop plants with yard plants.'
        },
        {
          id: 'B1_e01_q04',
          paragraphId: 'B1_e01_p1',
          questionType: 'inference',
          prompt: 'What can be inferred about the neighbors before the rooftop garden started?',
          options: [
            'They had frequent arguments over elevator repairs',
            'They did not interact with one another very much',
            'They refused to pay for building maintenance',
            'They moved away from the neighborhood every summer'
          ],
          answer: 'They did not interact with one another very much',
          hint: 'Check the contrast in the final sentence.',
          evidence: 'neighbors who rarely spoke in the elevator now exchange watering duties, gardening tips, and extra harvests every weekend.',
          explanation: 'The phrase "rarely spoke in the elevator" strongly implies limited social contact prior to creating the garden.'
        },
        {
          id: 'B1_e01_q05',
          paragraphId: 'B1_e01_p2',
          questionType: 'vocabulary',
          prompt: 'The word "alert" in the paragraph is closest in meaning to:',
          options: [
            'sleepy',
            'silent',
            'hungry',
            'awake and focused'
          ],
          answer: 'awake and focused',
          hint: 'Think about what helps you during long meetings or late drives.',
          evidence: 'may slightly lower brain temperature and help you stay alert during long meetings or late drives.',
          explanation: 'Being alert means staying mentally awake and attentive, which contrasts with tiredness or boredom.'
        },
        {
          id: 'B1_e01_q06',
          paragraphId: 'B1_e01_p2',
          questionType: 'true_false',
          prompt: 'Which statement is TRUE according to the paragraph?',
          options: [
            'Seeing someone else yawn can quickly cause you to yawn too',
            'Scientists have proven yawning never occurs during daytime meetings',
            'Yawning raises brain temperature and causes sudden fatigue',
            'Yawning only happens when people feel socially isolated'
          ],
          answer: 'Seeing someone else yawn can quickly cause you to yawn too',
          hint: 'Look at the explanation of why yawning is called contagious.',
          evidence: 'seeing another person yawn often triggers the same response within seconds',
          explanation: 'The final sentence confirms that watching someone yawn frequently triggers a yawn within seconds.'
        },
        {
          id: 'B1_e01_q07',
          paragraphId: 'B1_e01_p2',
          questionType: 'purpose',
          prompt: 'Why does the author mention "late drives" in the third sentence?',
          options: [
            'To warn readers that driving at night is against the law',
            'To argue that cars should include stronger air conditioning',
            'To give a familiar situation where staying awake matters',
            'To prove that drivers yawn less often than office workers'
          ],
          answer: 'To give a familiar situation where staying awake matters',
          hint: 'Notice how it is paired with "long meetings".',
          evidence: 'help you stay alert during long meetings or late drives.',
          explanation: 'Long meetings and late drives serve as everyday examples illustrating moments when alertness is useful.'
        },
        {
          id: 'B1_e01_q08',
          paragraphId: 'B1_e01_p3',
          questionType: 'detail',
          prompt: 'What problem does teaching a topic aloud help students spot right away?',
          options: [
            'Which exam dates have been changed by the teacher',
            'Which parts of the material they still do not clearly understand',
            'Which classmates prefer studying silently in libraries',
            'How many pages of notes they should rewrite each night'
          ],
          answer: 'Which parts of the material they still do not clearly understand',
          hint: 'Read the sentence starting with "When you try to teach".',
          evidence: 'you quickly discover which parts you truly understand and which gaps remain unclear.',
          explanation: 'Explaining simply exposes gaps in comprehension immediately so learners know where to focus.'
        },
        {
          id: 'B1_e01_q09',
          paragraphId: 'B1_e01_p3',
          questionType: 'tone',
          prompt: 'What is the author\'s tone in this paragraph?',
          options: [
            'Helpful and encouraging',
            'Angry and impatient',
            'Doubtful and fearful',
            'Sad and nostalgic'
          ],
          answer: 'Helpful and encouraging',
          hint: 'Look at words like "recommend", "boosts confidence", and "helps".',
          evidence: 'This approach boosts confidence and helps information stay organized in memory.',
          explanation: 'The writer gives practical study advice in a positive, supportive tone aimed at helping students improve.'
        },
        {
          id: 'B1_e01_q10',
          paragraphId: 'B1_e01_p3',
          questionType: 'logical_next',
          prompt: 'What would the next paragraph most logically discuss?',
          options: [
            'Reasons why university campuses need larger cafeterias',
            'The history of printed textbooks in the nineteenth century',
            'Practical steps or sample questions for practicing the teach-aloud method',
            'How to choose comfortable office chairs for video games'
          ],
          answer: 'Practical steps or sample questions for practicing the teach-aloud method',
          hint: 'Think about the natural follow-up after recommending a study technique.',
          evidence: 'educational researchers recommend a more active method: explaining the topic out loud to a classmate, or even to an empty chair.',
          explanation: 'After explaining why teaching aloud works, the most natural continuation gives students tips on how to apply it.'
        }
      ]
    },
    {
      id: 'B1_exam_02',
      examNumber: 2,
      level: 'B1',
      title: 'Exam 2: People and Places',
      subtitle: 'Travel, daily habits, community repair workshops, and neighborhood art.',
      difficulty: 'beginner',
      optionCount: 4,
      paragraphs: [
        {
          id: 'B1_e02_p1',
          title: 'Night Trains Across Europe',
          topic: 'travel',
          text: 'Over the past few years, night trains have returned to many European rail routes after nearly disappearing. Instead of arriving at an airport hours early, travelers board a sleeper cabin in the evening and wake up in another city center the next morning. Tickets are not always cheaper than budget flights; nevertheless, passengers appreciate avoiding luggage fees, long security queues, and overnight hotel costs. Environmental groups also welcome the trend because trains produce far fewer carbon emissions per passenger than short-distance planes.'
        },
        {
          id: 'B1_e02_p2',
          title: 'The Power of Small Habits',
          topic: 'psychology',
          text: 'Many people set ambitious New Year resolutions, such as running ten kilometers daily or reading fifty books in a year. Unfortunately, dramatic goals often feel exhausting after two weeks, so people quit completely. Psychologists suggest starting with tiny habits that require almost no willpower, like stretching for three minutes after waking up or reading two pages before bed. Once an action feels automatic, increasing its length becomes much easier. In fact, consistency matters far more than intensity when building lasting routines.'
        },
        {
          id: 'B1_e02_p3',
          title: 'Repair Cafes Cut Waste',
          topic: 'environment',
          text: 'On the first Saturday of every month, community centers in hundreds of towns open temporary workshops called repair cafes. Residents bring broken toasters, torn backpacks, or wobbly wooden chairs and sit beside volunteer technicians. Rather than handing the item over and leaving, visitors watch closely and help fix it themselves. Because these events keep usable goods out of landfills, they reduce waste while also teaching practical skills. Most visitors arrive frustrated about a broken object and leave proud of learning something new.'
        },
        {
          id: 'B1_e02_p4',
          title: 'Street Murals and Local Pride',
          topic: 'arts',
          text: 'Blank concrete walls along busy avenues can make a district feel cold, noisy, and forgotten. When city councils invite local artists to paint large murals, however, the atmosphere shifts quickly. Bright scenes celebrating local history, musicians, or wildlife give pedestrians something enjoyable to notice during their daily commute. Shop owners often report that visitors stop to take photographs and step inside nearby stores. Whereas old graffiti once suggested neglect, well-planned murals signal that residents care deeply about their shared streets.'
        }
      ],
      questions: [
        {
          id: 'B1_e02_q01',
          paragraphId: 'B1_e02_p1',
          questionType: 'detail',
          prompt: 'Which convenience of night trains is mentioned in the paragraph?',
          options: [
            'They guarantee free meals in every sleeper cabin',
            'They allow passengers to arrive in a city center the next morning',
            'They always cost half as much as budget airline tickets',
            'They depart every twenty minutes from major airports'
          ],
          answer: 'They allow passengers to arrive in a city center the next morning',
          hint: 'Read the second sentence about boarding and waking up.',
          evidence: 'travelers board a sleeper cabin in the evening and wake up in another city center the next morning.',
          explanation: 'Passengers depart in the evening and wake up directly in the destination city center.'
        },
        {
          id: 'B1_e02_q02',
          paragraphId: 'B1_e02_p1',
          questionType: 'true_false',
          prompt: 'Which statement is NOT true according to the paragraph?',
          options: [
            'Short-distance flights produce more carbon emissions per passenger than trains',
            'European night train routes have increased again in recent years',
            'Travelers avoid paying for a separate hotel night on sleeper routes',
            'Night train tickets are always cheaper than budget flights'
          ],
          answer: 'Night train tickets are always cheaper than budget flights',
          hint: 'Look closely at the sentence containing "nevertheless".',
          evidence: 'Tickets are not always cheaper than budget flights',
          explanation: 'The text explicitly says night train tickets are NOT always cheaper than budget flights.'
        },
        {
          id: 'B1_e02_q03',
          paragraphId: 'B1_e02_p1',
          questionType: 'inference',
          prompt: 'Why do environmental groups support the return of night trains?',
          options: [
            'They want travelers to switch from higher-emission short flights to rail',
            'They hope people will stop visiting European city centers',
            'They believe airports should be converted into public museums',
            'They run the sleeper cabins as charity businesses'
          ],
          answer: 'They want travelers to switch from higher-emission short flights to rail',
          hint: 'Check the final sentence for the environmental comparison.',
          evidence: 'trains produce far fewer carbon emissions per passenger than short-distance planes.',
          explanation: 'Lower carbon emissions per passenger make rail travel a cleaner alternative to short-haul flying.'
        },
        {
          id: 'B1_e02_q04',
          paragraphId: 'B1_e02_p2',
          questionType: 'main_idea',
          prompt: 'What is the main message of the paragraph?',
          options: [
            'New Year resolutions should only involve physical exercise',
            'Reading fifty books a year is required for strong willpower',
            'Small, consistent habits succeed more reliably than exhausting big goals',
            'People should avoid setting any personal routines at all'
          ],
          answer: 'Small, consistent habits succeed more reliably than exhausting big goals',
          hint: 'Read the final sentence summarizing the psychologists\' advice.',
          evidence: 'In fact, consistency matters far more than intensity when building lasting routines.',
          explanation: 'The paragraph contrasts dramatic goals that lead to quitting with tiny, repeatable actions that stick.'
        },
        {
          id: 'B1_e02_q05',
          paragraphId: 'B1_e02_p2',
          questionType: 'vocabulary',
          prompt: 'The word "automatic" in the paragraph is closest in meaning to:',
          options: [
            'expensive to maintain',
            'difficult to explain to others',
            'written on a strict schedule',
            'done easily without much conscious effort'
          ],
          answer: 'done easily without much conscious effort',
          hint: 'Notice how it relates to requiring "almost no willpower".',
          evidence: 'Once an action feels automatic, increasing its length becomes much easier.',
          explanation: 'An automatic habit feels natural and effortless because it has been repeated regularly.'
        },
        {
          id: 'B1_e02_q06',
          paragraphId: 'B1_e02_p2',
          questionType: 'purpose',
          prompt: 'Why does the author mention "reading two pages before bed"?',
          options: [
            'To criticize people who fall asleep quickly at night',
            'To illustrate a tiny habit that is easy to keep doing',
            'To recommend a specific bestseller for beginners',
            'To prove that bedrooms should not have televisions'
          ],
          answer: 'To illustrate a tiny habit that is easy to keep doing',
          hint: 'Check what follows the phrase "like stretching for three minutes".',
          evidence: 'starting with tiny habits that require almost no willpower, like stretching for three minutes after waking up or reading two pages before bed.',
          explanation: 'It gives a concrete example of a low-effort daily habit compared with aiming for fifty books right away.'
        },
        {
          id: 'B1_e02_q07',
          paragraphId: 'B1_e02_p3',
          questionType: 'detail',
          prompt: 'How do visitors participate during a repair cafe session?',
          options: [
            'They drop off broken objects and collect them the next month',
            'They pay professional fees to buy replacement electronics',
            'They watch volunteers and help repair their own items',
            'They ship damaged chairs directly to city recycling plants'
          ],
          answer: 'They watch volunteers and help repair their own items',
          hint: 'Look for the sentence beginning with "Rather than".',
          evidence: 'Rather than handing the item over and leaving, visitors watch closely and help fix it themselves.',
          explanation: 'Visitors stay actively involved alongside volunteer technicians rather than simply leaving the items behind.'
        },
        {
          id: 'B1_e02_q08',
          paragraphId: 'B1_e02_p3',
          questionType: 'tone',
          prompt: 'How does the author view repair cafes?',
          options: [
            'With clear appreciation for their environmental and educational value',
            'With skepticism about whether volunteers can fix appliances',
            'With frustration about monthly crowds in community centers',
            'With indifference toward household waste reduction'
          ],
          answer: 'With clear appreciation for their environmental and educational value',
          hint: 'Look at the closing description of how visitors feel.',
          evidence: 'they reduce waste while also teaching practical skills. Most visitors arrive frustrated about a broken object and leave proud of learning something new.',
          explanation: 'Words like "practical skills" and "leave proud" convey a warm, admiring attitude.'
        },
        {
          id: 'B1_e02_q09',
          paragraphId: 'B1_e02_p4',
          questionType: 'reference',
          prompt: 'In the final sentence, "their" refers to:',
          options: [
            'local artists',
            'residents',
            'shop owners',
            'musicians'
          ],
          answer: 'residents',
          hint: 'Find the nearest subject directly before the verb "care deeply".',
          evidence: 'well-planned murals signal that residents care deeply about their shared streets.',
          explanation: '"Their" refers back to "residents", showing pride in the streets they share.'
        },
        {
          id: 'B1_e02_q10',
          paragraphId: 'B1_e02_p4',
          questionType: 'inference',
          prompt: 'What can be inferred about nearby stores after murals are painted?',
          options: [
            'They lose regular customers because sidewalks become too crowded',
            'They stop selling everyday products and turn into galleries',
            'They must close during the week so artists can paint safely',
            'They may gain extra foot traffic from people stopping to look at the art'
          ],
          answer: 'They may gain extra foot traffic from people stopping to look at the art',
          hint: 'Read what shop owners often notice.',
          evidence: 'Shop owners often report that visitors stop to take photographs and step inside nearby stores.',
          explanation: 'Visitors pausing for photos and stepping inside implies potential new customers for local businesses.'
        }
      ]
    },
    {
      id: 'B1_exam_03',
      examNumber: 3,
      level: 'B1',
      title: 'Exam 3: Modern Work and Tools',
      subtitle: 'Reading habits, flexible offices, surprising inventions, car-free streets, and nature.',
      difficulty: 'beginner',
      optionCount: 4,
      paragraphs: [
        {
          id: 'B1_e03_p1',
          title: 'Paper Books vs E-Readers',
          topic: 'technology',
          text: 'Although digital tablets let readers carry thousands of titles in a single bag, printed books have refused to disappear. E-readers clearly shine during long flights because their screens adjust brightness and save valuable luggage space. On the other hand, many readers say they remember story details better on paper, perhaps because turning physical pages gives a clear sense of progress. Rather than choosing one format forever, most book lovers now switch between both depending on whether they are traveling or relaxing at home.'
        },
        {
          id: 'B1_e03_p2',
          title: 'Flexible Hours in Small Offices',
          topic: 'workplace',
          text: 'Small companies that cannot offer huge salaries often attract talented staff by offering flexible working hours. When employees can arrive at eight or ten depending on their family schedule, morning stress drops noticeably and daily commutes feel calmer. Managers also observe fewer sick days and steadier focus during core afternoon hours when everyone meets online or in person. Nevertheless, flexibility requires clear rules: teams still need agreed deadlines and quick communication so projects do not stall while colleagues work different shifts.'
        },
        {
          id: 'B1_e03_p3',
          title: 'The Invention of the Post-it Note',
          topic: 'history',
          text: 'One of the world\'s most familiar office supplies began as a failed experiment in 1968. Scientist Spencer Silver tried to create an extra-strong glue, but instead produced a weak adhesive that peeled off surfaces easily without leaving marks. For years, nobody knew how to use it. Eventually, his colleague Art Fry grew annoyed when paper bookmarks kept falling out of his choir book during practice. He realized Silver\'s light glue could keep notes firmly in place yet let them move freely, leading to the famous yellow sticky note.'
        },
        {
          id: 'B1_e03_p4',
          title: 'Car-Free Sundays',
          topic: 'urban life',
          text: 'Several major capitals now close central boulevards to private cars on one Sunday each month. Without constant engine noise, families push strollers down wide lanes while cyclists and skaters glide freely past historic landmarks. Local air monitors usually record a sharp drop in harmful exhaust levels by early afternoon. Some shopkeepers worried at first that customers without parking would stay home; in fact, cafés along the closed avenues often serve more guests because pedestrians linger longer in the calm streets.'
        },
        {
          id: 'B1_e03_p5',
          title: 'How Honeybees Navigate',
          topic: 'science',
          text: 'A single honeybee may fly several kilometers from its hive to gather nectar, yet it rarely gets lost on the way back. Researchers found that bees combine several natural cues, including the sun\'s angle and distinct landmarks such as tall trees or rivers. Even more remarkably, they calculate direction accurately despite the sun slowly moving across the sky. Once back inside the hive, a scout performs a rhythmic figure-eight dance that informs other workers about both the distance and direction of fresh flowers.'
        }
      ],
      questions: [
        {
          id: 'B1_e03_q01',
          paragraphId: 'B1_e03_p1',
          questionType: 'main_idea',
          prompt: 'What is the main point of the paragraph?',
          options: [
            'Printed books are rapidly losing value among travelers',
            'Modern readers are reading far fewer stories than previous generations',
            'Physical pages are damaging luggage limits on international flights',
            'E-readers and printed books each have strengths, so many readers use both'
          ],
          answer: 'E-readers and printed books each have strengths, so many readers use both',
          hint: 'Look at the conclusion drawn in the last sentence.',
          evidence: 'most book lovers now switch between both depending on whether they are traveling or relaxing at home.',
          explanation: 'The writer balances the convenience of e-readers with the memory benefits of paper and concludes that readers enjoy both.'
        },
        {
          id: 'B1_e03_q02',
          paragraphId: 'B1_e03_p1',
          questionType: 'detail',
          prompt: 'Why might some readers recall story details better in printed books?',
          options: [
            'Paper pages glow brightly in dark rooms',
            'Turning physical pages provides a clear feeling of progress',
            'Printed editions always contain shorter chapters',
            'Libraries ban digital files from reading competitions'
          ],
          answer: 'Turning physical pages provides a clear feeling of progress',
          hint: 'Check the phrase beginning with "perhaps because".',
          evidence: 'perhaps because turning physical pages gives a clear sense of progress.',
          explanation: 'The paragraph specifically suggests physical page-turning supports a sense of progress and memory.'
        },
        {
          id: 'B1_e03_q03',
          paragraphId: 'B1_e03_p2',
          questionType: 'vocabulary',
          prompt: 'In the final sentence, the word "stall" is closest in meaning to:',
          options: [
            'stop moving forward',
            'finish early',
            'save money',
            'double in size'
          ],
          answer: 'stop moving forward',
          hint: 'Think about what happens to a team project when communication breaks down.',
          evidence: 'teams still need agreed deadlines and quick communication so projects do not stall while colleagues work different shifts.',
          explanation: 'Here "stall" means slow down or come to a stop due to lack of coordination.'
        },
        {
          id: 'B1_e03_q04',
          paragraphId: 'B1_e03_p2',
          questionType: 'inference',
          prompt: 'What does the paragraph suggest about flexible working hours?',
          options: [
            'They only succeed when managers eliminate all deadlines',
            'They work best for employees who never collaborate with colleagues',
            'They help small firms compete for skilled workers despite tighter pay budgets',
            'They force companies to close their offices every afternoon'
          ],
          answer: 'They help small firms compete for skilled workers despite tighter pay budgets',
          hint: 'Connect the opening sentence with the rest of the paragraph.',
          evidence: 'Small companies that cannot offer huge salaries often attract talented staff by offering flexible working hours.',
          explanation: 'Flexibility acts as a strong non-salary benefit that lets smaller employers recruit talented people.'
        },
        {
          id: 'B1_e03_q05',
          paragraphId: 'B1_e03_p3',
          questionType: 'detail',
          prompt: 'What originally frustrated Art Fry during choir practice?',
          options: [
            'Yellow paper cost too much for his office budget',
            'His paper bookmarks kept slipping out of his book',
            'The glue stained his piano keys permanently',
            'Spencer Silver refused to share his laboratory notes'
          ],
          answer: 'His paper bookmarks kept slipping out of his book',
          hint: 'Scan for the name "Art Fry".',
          evidence: 'his colleague Art Fry grew annoyed when paper bookmarks kept falling out of his choir book during practice.',
          explanation: 'Falling bookmarks sparked the idea of using a weak, removable adhesive to hold notes in place.'
        },
        {
          id: 'B1_e03_q06',
          paragraphId: 'B1_e03_p3',
          questionType: 'purpose',
          prompt: 'Why does the author call the Post-it Note a "failed experiment" at the start?',
          options: [
            'To argue that office supplies rarely receive scientific testing',
            'To suggest that weak glue should never be manufactured',
            'To claim Spencer Silver lost his job in 1968',
            'To highlight the irony that a mistake later became an iconic invention'
          ],
          answer: 'To highlight the irony that a mistake later became an iconic invention',
          hint: 'Contrast the opening phrase with the ending.',
          evidence: 'One of the world\'s most familiar office supplies began as a failed experiment in 1968.',
          explanation: 'Calling it a failed experiment immediately sets up the surprising success story of how the weak glue found its perfect use.'
        },
        {
          id: 'B1_e03_q07',
          paragraphId: 'B1_e03_p4',
          questionType: 'true_false',
          prompt: 'Which statement is TRUE about car-free Sundays according to the paragraph?',
          options: [
            'All cafés must close until private cars return in the evening',
            'Air monitors show pollution rises sharply during the afternoon',
            'Shopkeepers\' early fears turned out to be wrong for many cafés',
            'Only cyclists are legally allowed to enter closed streets'
          ],
          answer: 'Shopkeepers\' early fears turned out to be wrong for many cafés',
          hint: 'Look after the semicolon and "in fact" in the final sentence.',
          evidence: 'Some shopkeepers worried at first that customers without parking would stay home; in fact, cafés along the closed avenues often serve more guests',
          explanation: 'Rather than losing guests due to no parking, many cafés actually attracted more visitors.'
        },
        {
          id: 'B1_e03_q08',
          paragraphId: 'B1_e03_p4',
          questionType: 'vocabulary',
          prompt: 'In the final sentence, the word "linger" is closest in meaning to:',
          options: [
            'stay longer in a relaxed way',
            'rush away quickly',
            'complain loudly',
            'park illegally'
          ],
          answer: 'stay longer in a relaxed way',
          hint: 'Connect "linger longer" with "in the calm streets".',
          evidence: 'cafés along the closed avenues often serve more guests because pedestrians linger longer in the calm streets.',
          explanation: 'Pedestrians stay around unhurriedly in quiet streets, which leads them to visit cafés more often.'
        },
        {
          id: 'B1_e03_q09',
          paragraphId: 'B1_e03_p5',
          questionType: 'reference',
          prompt: 'In the first sentence, what does "it" refer to?',
          options: [
            'the hive',
            'a tall tree',
            'nectar',
            'a single honeybee'
          ],
          answer: 'a single honeybee',
          hint: 'Check which noun can get lost on the way back.',
          evidence: 'A single honeybee may fly several kilometers from its hive to gather nectar, yet it rarely gets lost on the way back.',
          explanation: '"It" refers back to the subject, "a single honeybee".'
        },
        {
          id: 'B1_e03_q10',
          paragraphId: 'B1_e03_p5',
          questionType: 'logical_next',
          prompt: 'What would the following paragraph most likely explain?',
          options: [
            'How supermarkets package glass jars of honey for export',
            'Why winter clothing colors affect hikers in deep forests',
            'How the angles and speed of the figure-eight dance share specific food details',
            'Why modern airplanes rely on satellite signals over oceans'
          ],
          answer: 'How the angles and speed of the figure-eight dance share specific food details',
          hint: 'Look at the new idea introduced in the last sentence.',
          evidence: 'a scout performs a rhythmic figure-eight dance that informs other workers about both the distance and direction of fresh flowers.',
          explanation: 'Because the paragraph ends by introducing the figure-eight dance, explaining how that dance encodes distance and direction is the logical next step.'
        }
      ]
    },
    {
      id: 'B1_exam_04',
      examNumber: 4,
      level: 'B1',
      title: 'Exam 4: Choices and Focus',
      subtitle: 'Decision fatigue, slower travel, green energy from waste, and audio learning.',
      difficulty: 'medium',
      optionCount: 5,
      paragraphs: [
        {
          id: 'B1_e04_p1',
          title: 'The Paradox of Too Many Choices',
          topic: 'psychology',
          text: 'Shoppers generally assume that more variety guarantees a happier purchase, whether they are choosing toothpaste or a streaming movie. However, behavioral psychologists have repeatedly observed the opposite pattern, often called choice overload. In one well-known supermarket experiment, customers presented with twenty-four flavors of jam stopped to sample more often than those shown only six. Nevertheless, shoppers at the smaller table were far more likely to actually buy a jar.\n\nSimilar reactions appear far outside grocery aisles. When young adults scroll through hundreds of streaming films on a Friday night, they frequently spend half an hour reading summaries and still turn off the television without watching anything. Online stores have noticed this pattern too; many now highlight three recommended models instead of forcing buyers to compare forty nearly identical pages. Fewer clear choices reduce mental fatigue and help customers feel confident once they finally pay. Even so, people continue asking for bigger menus because abundance feels exciting before the moment of decision arrives. When faced with dozens of similar alternatives, people worry about making a mistake and fear missing a slightly better option; as a result, many delay their decision or walk away dissatisfied.'
        },
        {
          id: 'B1_e04_p2',
          title: 'Slow Travel in Rural Villages',
          topic: 'travel',
          text: 'While traditional package tours rush visitors through five landmarks in a single afternoon, a growing number of travelers now embrace slow travel. Instead of treating destinations like items on a checklist, they stay a full week in one rural village or small coastal town. They shop at morning markets, ride local buses, and revisit the same bakery until the owner learns their names.\n\nStaying longer also transforms the practical side of a trip. Travelers spend far less time packing suitcases, checking train platforms, or searching anxiously for dinner near crowded tourist squares. Instead, they wake without alarms, walk side streets after shops close, and ask neighbors where locals gather on sunny weekends. Small family guesthouses benefit too, since longer visits keep money inside the community rather than sending most profits to distant tour agencies. Guests often leave with handwritten recipes, regional phrases, and genuine curiosity rather than blurred snapshots taken from a moving bus window. This rhythm rarely produces dramatic social media photos of every famous monument; nevertheless, travelers report returning home genuinely rested and better informed about how local residents live, work, and celebrate seasonal traditions throughout the year.'
        },
        {
          id: 'B1_e04_p3',
          title: 'Turning Food Scraps into Energy',
          topic: 'environment',
          text: 'Every day, supermarkets, cafeterias, and homes throw away tons of uneaten bread, fruit peels, and coffee grounds. When buried in ordinary landfills, these rotting scraps release methane, a powerful greenhouse gas that traps heat in the atmosphere. Several progressive cities now prevent that waste by collecting organic scraps separately and sealing them inside large oxygen-free tanks. Inside these chambers, helpful bacteria break down the waste and capture clean biogas.\n\nParticipation usually begins in ordinary apartment kitchens. Councils distribute small ventilated bins lined with compostable bags, and pickup trucks collect them twice a week alongside glass and paper recycling. At the treatment plant, workers first remove stray plastic stickers or metal clips before feeding the organic load into warm sealed digesters. Over several weeks, steady temperatures help the bacteria convert wet leftovers into usable gas and dark earthy residue. The captured biogas is cleaned and stored safely in insulated tanks until local power stations or transit depots are ready to use it. Cities can then burn that gas to generate electricity or fuel municipal buses, while the leftover solid material becomes nutrient-rich fertilizer for public parks and nearby farms.'
        },
        {
          id: 'B1_e04_p4',
          title: 'Podcasts as New Classrooms',
          topic: 'education',
          text: 'Commuters who once stared blankly out of train windows are increasingly turning daily travel time into informal study sessions using educational podcasts. Short, well-edited audio episodes explore subjects ranging from marine biology and ancient trade routes to practical personal finance. Unlike textbooks, spoken storytelling relies on vivid sound effects, conversational tone, and real interviews, which can make abstract theories feel unexpectedly lively.\n\nAccessibility helps explain why this habit has spread so quickly among busy adults. Listeners need only headphones and a free app, and episodes download automatically over home Wi-Fi before morning buses depart. Parents folding laundry, runners jogging through parks, and office workers washing dishes can follow university professors or investigative reporters without rearranging their evening schedules. Many shows also publish short transcripts and reading lists online, allowing curious listeners to check unfamiliar dates or spellings later. Still, educators caution that passive listening rarely replaces active practice. Learners who pause to summarize key ideas in a notebook or discuss an episode with friends remember far more than those who simply let audio play in the background.'
        }
      ],
      questions: [
        {
          id: 'B1_e04_q01',
          paragraphId: 'B1_e04_p1',
          questionType: 'detail',
          prompt: 'In the supermarket jam experiment, how did the twenty-four-flavor display compare with the six-flavor display?',
          options: [
            'It attracted fewer tasters but generated twice as many sales',
            'It sold out completely before customers visited the smaller table',
            'It caused shoppers to complain angrily about high store prices',
            'It drew more people to sample, yet led to fewer actual purchases',
            'It encouraged people to buy three different jars at once'
          ],
          answer: 'It drew more people to sample, yet led to fewer actual purchases',
          hint: 'Compare the third and fourth sentences carefully.',
          evidence: 'customers presented with twenty-four flavors of jam stopped to sample more often than those shown only six. Nevertheless, shoppers at the smaller table were far more likely to actually buy a jar.',
          explanation: 'More variety boosted curiosity (sampling), while fewer options converted shoppers into buyers.'
        },
        {
          id: 'B1_e04_q02',
          paragraphId: 'B1_e04_p1',
          questionType: 'inference',
          prompt: 'What does the paragraph suggest causes shoppers to walk away without buying?',
          options: [
            'Anxiety about picking the wrong choice among too many similar items',
            'A lack of trustworthy expiry dates on small supermarket jars',
            'A strong preference for buying groceries only from online stores',
            'Boredom caused by seeing the same six flavors every season',
            'Confusion about whether tasting samples costs extra money'
          ],
          answer: 'Anxiety about picking the wrong choice among too many similar items',
          hint: 'Focus on the final sentence after "When faced with dozens".',
          evidence: 'When faced with dozens of similar alternatives, people worry about making a mistake and fear missing a slightly better option; as a result, many delay their decision or walk away dissatisfied.',
          explanation: 'Fear of regret and picking a suboptimal product creates hesitation that prevents purchase.'
        },
        {
          id: 'B1_e04_q03',
          paragraphId: 'B1_e04_p1',
          questionType: 'vocabulary',
          prompt: 'The word "alternatives" in the final sentence is closest in meaning to:',
          options: [
            'discounts',
            'recipes',
            'advertisements',
            'receipts',
            'options'
          ],
          answer: 'options',
          hint: 'Notice how the same sentence later says "a slightly better option".',
          evidence: 'When faced with dozens of similar alternatives, people worry about making a mistake and fear missing a slightly better option',
          explanation: 'Here "alternatives" refers to the various choices available to shoppers.'
        },
        {
          id: 'B1_e04_q04',
          paragraphId: 'B1_e04_p2',
          questionType: 'main_idea',
          prompt: 'What is the central contrast developed in this paragraph?',
          options: [
            'Affordable mountain hostels versus expensive luxury resorts',
            'Digital photography versus buying printed postcards at markets',
            'Rushed sightseeing tours versus slower, deeper stays in one community',
            'Traveling alone in winter versus joining school trips in summer',
            'Working remotely from cafes versus taking unpaid vacation leave'
          ],
          answer: 'Rushed sightseeing tours versus slower, deeper stays in one community',
          hint: 'Read the opening sentence and compare it with how slow travelers spend their week.',
          evidence: 'While traditional package tours rush visitors through five landmarks in a single afternoon, a growing number of travelers now embrace slow travel.',
          explanation: 'The writer contrasts hurried landmark checklists with lingering in one town to understand local life and genuinely rest.'
        },
        {
          id: 'B1_e04_q05',
          paragraphId: 'B1_e04_p2',
          questionType: 'purpose',
          prompt: 'Why does the author mention "social media photos" in the final sentence?',
          options: [
            'To criticize villagers who refuse to let visitors use cameras',
            'To note a surface-level perk that slow travelers willingly trade for deeper experiences',
            'To prove that slow travel is only popular among young photographers',
            'To warn readers that local buses prohibit taking photographs',
            'To argue that famous monuments are no longer worth visiting'
          ],
          answer: 'To note a surface-level perk that slow travelers willingly trade for deeper experiences',
          hint: 'Look at the contrast signalled by "nevertheless".',
          evidence: 'This rhythm rarely produces dramatic social media photos of every famous monument; nevertheless, travelers report returning home genuinely rested',
          explanation: 'The writer admits slow travel may yield fewer flashy monument shots before highlighting the richer reward of rest and cultural insight.'
        },
        {
          id: 'B1_e04_q06',
          paragraphId: 'B1_e04_p2',
          questionType: 'tone',
          prompt: 'How can the author\'s attitude toward slow travel best be described?',
          options: [
            'Strongly critical',
            'Anxious and alarming',
            'Confused and hesitant',
            'Cold and indifferent',
            'Sympathetic and positive'
          ],
          answer: 'Sympathetic and positive',
          hint: 'Check phrases like "genuinely rested" and "better informed".',
          evidence: 'travelers report returning home genuinely rested and better informed about how local residents live, work, and celebrate seasonal traditions throughout the year.',
          explanation: 'The author portrays slow travel warmly, emphasizing its relaxing pace and meaningful connection to local communities.'
        },
        {
          id: 'B1_e04_q07',
          paragraphId: 'B1_e04_p3',
          questionType: 'detail',
          prompt: 'What happens to the solid material left over after bacteria break down organic scraps?',
          options: [
            'It is used as nutrient-rich fertilizer for parks and farms',
            'It is burned directly inside municipal bus engines',
            'It is buried deep inside ordinary city landfills',
            'It is packaged for resale in local supermarket bakeries',
            'It is mixed with coffee grounds to produce drinking water'
          ],
          answer: 'It is used as nutrient-rich fertilizer for parks and farms',
          hint: 'Scan the end of the final sentence.',
          evidence: 'while the leftover solid material becomes nutrient-rich fertilizer for public parks and nearby farms.',
          explanation: 'The text states the remaining solids are turned into fertilizer for parks and agricultural fields.'
        },
        {
          id: 'B1_e04_q08',
          paragraphId: 'B1_e04_p3',
          questionType: 'true_false',
          prompt: 'Which statement is TRUE according to the paragraph?',
          options: [
            'Rotting food in ordinary landfills helps cool the atmosphere',
            'Electricity generated from waste can only power park streetlamps',
            'Only restaurants are permitted to separate organic waste in progressive cities',
            'Biogas is produced when helpful bacteria break down scraps in oxygen-free tanks',
            'Methane escapes faster when food scraps are sealed inside special chambers'
          ],
          answer: 'Biogas is produced when helpful bacteria break down scraps in oxygen-free tanks',
          hint: 'Check the third and fourth sentences about the tanks.',
          evidence: 'sealing them inside large oxygen-free tanks. Inside these chambers, helpful bacteria break down the waste and capture clean biogas.',
          explanation: 'Sealing scraps without oxygen enables bacteria to break down the organic matter and yield captured biogas.'
        },
        {
          id: 'B1_e04_q09',
          paragraphId: 'B1_e04_p4',
          questionType: 'reference',
          prompt: 'In the final sentence, who does the word "those" refer to?',
          options: [
            'educators',
            'learners',
            'friends',
            'train commuters only',
            'interview guests'
          ],
          answer: 'learners',
          hint: 'Match the two groups being compared in the last sentence.',
          evidence: 'Learners who pause to summarize key ideas in a notebook or discuss an episode with friends remember far more than those who simply let audio play in the background.',
          explanation: '"Those" stands for "learners", contrasting active listeners with passive ones.'
        },
        {
          id: 'B1_e04_q10',
          paragraphId: 'B1_e04_p4',
          questionType: 'logical_next',
          prompt: 'What would the next paragraph most logically discuss?',
          options: [
            'Why textbook printing paper costs more during summer months',
            'A complete history of railroad ticket pricing across Europe',
            'Simple active-listening strategies learners can try while using podcasts',
            'Tips for designing quiet acoustic walls inside recording studios',
            'How marine biologists tag whales in deep northern oceans'
          ],
          answer: 'Simple active-listening strategies learners can try while using podcasts',
          hint: 'Look at the caution and advice introduced in the last two sentences.',
          evidence: 'Still, educators caution that passive listening rarely replaces active practice. Learners who pause to summarize key ideas in a notebook or discuss an episode with friends remember far more',
          explanation: 'After noting that active engagement beats passive playback, a logical follow-up offers practical ways to study actively with audio.'
        }
      ]
    },
    {
      id: 'B1_exam_05',
      examNumber: 5,
      level: 'B1',
      title: 'Exam 5: Changing Connections',
      subtitle: 'Smarter streetlamps, public libraries, silent meetings, senior theater, and tiny forests.',
      difficulty: 'medium',
      optionCount: 5,
      paragraphs: [
        {
          id: 'B1_e05_p1',
          title: 'Smart Lamps and Night Skies',
          topic: 'technology',
          text: 'Streetlights keep pedestrians safe after sunset, yet overly bright bulbs create light pollution that hides stars and disrupts local wildlife. In response, several European municipalities have replaced older lamps with smart LED poles equipped with motion sensors. When a quiet street is empty at two in the morning, the lights automatically dim to a soft glow rather than shining at full strength. As soon as a cyclist, walker, or car approaches, nearby poles brighten ahead of them smoothly.\n\nEngineers also adjust the color and angle of these new lamps carefully. Older yellow or harsh blue fixtures often scattered light sideways straight into bedroom windows and upper tree branches where night birds rest. Smart LEDs are shielded so beams point downward onto pavements and crosswalks instead of wasting energy into the open sky. Local technicians can monitor every pole from a central tablet, spotting broken sensors quickly without sending maintenance vans down every dark block. Residents appreciate feeling secure when walking home late while noticing clearer night skies above familiar parks. Cities adopting the system cut electricity bills by nearly half while still helping migratory birds and sleepy residents enjoy darker skies.'
        },
        {
          id: 'B1_e05_p2',
          title: 'A History of Public Libraries',
          topic: 'history',
          text: 'Before free public libraries spread in the nineteenth century, large book collections belonged mainly to universities, monasteries, or wealthy families. Ordinary workers rarely had spare money to buy printed volumes, which limited who could study history, science, or law. Early public libraries changed that landscape dramatically by opening reading rooms where anyone could borrow books without paying fees. Donors and local councils funded buildings with warm lamps, sturdy tables, and quiet shelves.\n\nFor many families, those welcoming rooms represented their first real chance to continue learning after finishing basic schooling. Mechanics read manuals after long factory shifts, young students practiced foreign languages, and curious travelers borrowed maps of distant continents. Librarians quickly became trusted guides who helped visitors locate reliable information among growing shelves of biographies, novels, and newspapers. Even during economic downturns, local citizens often fought hard to protect library hours because the buildings served everyone equally regardless of income or background. Over time, these spaces grew beyond lending printed pages; in fact, modern branches now provide computers, job-search workshops, and safe after-school programs for children.'
        },
        {
          id: 'B1_e05_p3',
          title: 'Silent Meetings at Work',
          topic: 'workplace',
          text: 'Traditional office meetings often reward the loudest speaker in the room rather than the strongest idea. To fix that imbalance, several technology firms and design teams have experimented with silent meetings. Participants still gather together in person or online, yet they spend the first fifteen minutes quietly reading a shared summary memo and typing written comments directly in the margin. Because everyone thinks privately before speaking, quieter colleagues contribute thoughtful observations without being interrupted by faster talkers.\n\nAdapting to the format feels slightly awkward during the very first week. People used to lively brainstorming sessions sometimes glance nervously around the quiet room, unsure whether the meeting has truly begun. However, once the timer rings and spoken conversation starts, teams already share the exact same background facts and main questions. Instead of repeating basic project updates aloud, participants jump straight into resolving genuine disagreements and weighing practical risks. Junior employees report feeling far more respected because managers read every written suggestion before reacting. As a result, discussions finish sooner, agendas stay focused, and final team decisions rest on clear evidence rather than quick improvisation.'
        },
        {
          id: 'B1_e05_p4',
          title: 'Community Theater for Seniors',
          topic: 'arts',
          text: 'Retirement can unexpectedly shrink a person\'s daily social circle, especially after lifelong coworkers move on to different routines. In many towns, community theater clubs designed for adults over sixty offer an energetic antidote. Rehearsing scripts together challenges memory, whereas performing comedy or drama on stage builds genuine pride and laughter. Participants do not need prior acting experience; some happily design costumes, manage lighting cues, or welcome guests at the door.\n\nTwice a week, church halls and neighborhood centers fill with warm coffee mugs, painted wooden sets, and spirited debates about character voices. Directors adapt rehearsals thoughtfully so members can learn lines gradually without pressure or harsh criticism. Many clubs choose lively stories inspired by local history or everyday family humor, drawing packed audiences of grandchildren, neighbors, and former colleagues. Afterwards, cast members linger over tea celebrating small victories and planning the next seasonal show months ahead. That steady calendar of creative teamwork keeps minds sharp and combats quiet winter afternoons indoors. Despite occasional stage fright on opening night, members frequently describe the troupe as a supportive second family that gives every week meaningful structure and joyful anticipation.'
        },
        {
          id: 'B1_e05_p5',
          title: 'Tiny Forests in Busy Neighborhoods',
          topic: 'urban life',
          text: 'Inspired by a Japanese planting method, urban planners are squeezing dense micro-forests onto unused lots no bigger than a basketball court. Unlike conventional city parks lined with single rows of decorative trees, these plots pack dozens of native shrubs and saplings tightly together in rich soil. Because the young plants compete gently for sunlight, they grow faster and form a thick green canopy within just a few years.\n\nBuilding each tiny woodland takes careful teamwork long before the first roots take hold. Volunteers clear old concrete debris, loosen packed earth, and mix in natural compost so heavy summer rain can soak deeply underground instead of pooling on nearby roads. Once planted with thirty or more regional species, the plot needs regular watering and weeding for only the first two summers. After that early stage, fallen leaves feed the soil naturally and the miniature ecosystem largely sustains itself. Songbirds and pollinators soon return to blocks that once held only parked cars. Residents gain a shady pocket that muffles traffic roar and cools neighboring sidewalks. Moreover, local schools often visit the sites as living laboratories to monitor insects, birds, and seasonal rainfall.'
        }
      ],
      questions: [
        {
          id: 'B1_e05_q01',
          paragraphId: 'B1_e05_p1',
          questionType: 'detail',
          prompt: 'How do the smart LED poles save energy during quiet night hours?',
          options: [
            'They switch off completely for the entire winter season',
            'They run strictly on batteries charged by parked bicycles',
            'They dim to a softer glow when nobody is moving along the street',
            'They illuminate only rooftops rather than sidewalks and roads',
            'They send text alerts asking residents to unplug home lamps'
          ],
          answer: 'They dim to a softer glow when nobody is moving along the street',
          hint: 'Read the sentence describing two in the morning.',
          evidence: 'When a quiet street is empty at two in the morning, the lights automatically dim to a soft glow rather than shining at full strength.',
          explanation: 'Motion sensors allow the lamps to lower brightness on empty streets and brighten when someone approaches.'
        },
        {
          id: 'B1_e05_q02',
          paragraphId: 'B1_e05_p1',
          questionType: 'inference',
          prompt: 'What can be inferred about older streetlights compared with the smart LED system?',
          options: [
            'They were installed only in rural farming villages',
            'They helped migratory birds navigate more easily through cities',
            'They used advanced motion detectors that often broke during storms',
            'They were too dim to protect pedestrians after sunset',
            'They consumed roughly double the electricity while staying bright on empty streets'
          ],
          answer: 'They consumed roughly double the electricity while staying bright on empty streets',
          hint: 'Combine the phrase "cut electricity bills by nearly half" with how old bulbs stayed bright.',
          evidence: 'Cities adopting the system cut electricity bills by nearly half while still helping migratory birds and sleepy residents enjoy darker skies.',
          explanation: 'Cutting bills by nearly half implies the older system used close to twice as much power.'
        },
        {
          id: 'B1_e05_q03',
          paragraphId: 'B1_e05_p2',
          questionType: 'main_idea',
          prompt: 'What is the paragraph mainly about?',
          options: [
            'How public libraries opened knowledge to ordinary people and broadened their role over time',
            'Why university libraries stopped lending legal books to students',
            'The architectural mistakes made in nineteenth-century reading rooms',
            'Why wealthy donors stopped supporting community education programs',
            'How digital tablets completely replaced physical library shelves'
          ],
          answer: 'How public libraries opened knowledge to ordinary people and broadened their role over time',
          hint: 'Trace the timeline from before the nineteenth century to modern branches.',
          evidence: 'Early public libraries changed that landscape dramatically by opening reading rooms where anyone could borrow books without paying fees.',
          explanation: 'The passage traces how libraries democratized reading and later expanded into community support hubs.'
        },
        {
          id: 'B1_e05_q04',
          paragraphId: 'B1_e05_p2',
          questionType: 'vocabulary',
          prompt: 'The word "sturdy" in the fourth sentence is closest in meaning to:',
          options: [
            'fragile and light',
            'colorful and noisy',
            'tiny and portable',
            'strong and well-built',
            'temporary and cheap'
          ],
          answer: 'strong and well-built',
          hint: 'Picture tables built to serve generations of public readers.',
          evidence: 'Donors and local councils funded buildings with warm lamps, sturdy tables, and quiet shelves.',
          explanation: '"Sturdy" means solid, durable, and built strongly enough for heavy everyday use.'
        },
        {
          id: 'B1_e05_q05',
          paragraphId: 'B1_e05_p3',
          questionType: 'true_false',
          prompt: 'Which statement is TRUE about silent meetings according to the paragraph?',
          options: [
            'Participants stay in separate buildings and never discuss ideas aloud',
            'Everyone spends the opening minutes reading a memo and adding written comments',
            'Managers prohibit employees from looking at shared notes before talking',
            'Only senior executives are allowed to type observations in the margin',
            'The meetings last longer because people write lengthy essays during them'
          ],
          answer: 'Everyone spends the opening minutes reading a memo and adding written comments',
          hint: 'Read the third sentence closely.',
          evidence: 'they spend the first fifteen minutes quietly reading a shared summary memo and typing written comments directly in the margin.',
          explanation: 'Silent meetings begin with fifteen minutes of shared silent reading and margin commenting before spoken discussion.'
        },
        {
          id: 'B1_e05_q06',
          paragraphId: 'B1_e05_p3',
          questionType: 'purpose',
          prompt: 'Why does the author say traditional meetings "reward the loudest speaker"?',
          options: [
            'To joke about office air conditioning being too loud',
            'To praise rapid improvisation over careful written preparation',
            'To prove that quiet employees rarely understand business data',
            'To recommend giving microphones to every staff member',
            'To explain the problem that silent meetings are designed to solve'
          ],
          answer: 'To explain the problem that silent meetings are designed to solve',
          hint: 'Connect the opening sentence to "To fix that imbalance".',
          evidence: 'Traditional office meetings often reward the loudest speaker in the room rather than the strongest idea. To fix that imbalance, several technology firms and design teams have experimented with silent meetings.',
          explanation: 'The phrase frames the fairness and quality problem that motivates trying silent reading before discussion.'
        },
        {
          id: 'B1_e05_q07',
          paragraphId: 'B1_e05_p4',
          questionType: 'vocabulary',
          prompt: 'The word "antidote" in the second sentence is closest in meaning to:',
          options: [
            'a serious complaint',
            'a strict ticket policy',
            'a helpful solution or remedy',
            'a forgotten memory',
            'an expensive hobby'
          ],
          answer: 'a helpful solution or remedy',
          hint: 'Notice what problem community theater responds to in sentence one.',
          evidence: 'Retirement can unexpectedly shrink a person\'s daily social circle, especially after lifelong coworkers move on to different routines. In many towns, community theater clubs designed for adults over sixty offer an energetic antidote.',
          explanation: 'Literally a cure for poison, "antidote" is used figuratively here to mean a positive remedy for social isolation.'
        },
        {
          id: 'B1_e05_q08',
          paragraphId: 'B1_e05_p4',
          questionType: 'detail',
          prompt: 'What is required for older adults who want to join these theater clubs?',
          options: [
            'No prior acting experience is needed',
            'At least five years of professional acting credits',
            'Personal ownership of sewing machines for costumes',
            'Written recommendations from former coworkers',
            'Weekly attendance at dramatic writing exams'
          ],
          answer: 'No prior acting experience is needed',
          hint: 'Check the fourth sentence.',
          evidence: 'Participants do not need prior acting experience; some happily design costumes, manage lighting cues, or welcome guests at the door.',
          explanation: 'Members can contribute both on stage and backstage with no previous acting background.'
        },
        {
          id: 'B1_e05_q09',
          paragraphId: 'B1_e05_p5',
          questionType: 'reference',
          prompt: 'In the final sentence, "the sites" refers to:',
          options: [
            'conventional city parks',
            'basketball courts',
            'traffic intersections',
            'dense micro-forests',
            'neighboring sidewalks'
          ],
          answer: 'dense micro-forests',
          hint: 'Identify what the whole paragraph describes as an outdoor living laboratory.',
          evidence: 'Moreover, local schools often visit the sites as living laboratories to monitor insects, birds, and seasonal rainfall.',
          explanation: '"The sites" refers back to the tiny urban micro-forests that schools visit to study wildlife and rainfall.'
        },
        {
          id: 'B1_e05_q10',
          paragraphId: 'B1_e05_p5',
          questionType: 'tone',
          prompt: 'What best describes the author\'s tone toward tiny forests?',
          options: [
            'Bitter and disappointed',
            'Enthusiastic and informative',
            'Sarcastic and mocking',
            'Fearful and uncertain',
            'Harsh and critical'
          ],
          answer: 'Enthusiastic and informative',
          hint: 'Notice how the author highlights rapid growth, noise reduction, cooling, and educational benefits.',
          evidence: 'Residents gain a shady pocket that muffles traffic roar and cools neighboring sidewalks. Moreover, local schools often visit the sites as living laboratories',
          explanation: 'The writer clearly explains how micro-forests work while presenting their ecological and community benefits warmly.'
        }
      ]
    },
    {
      id: 'B1_exam_06',
      examNumber: 6,
      level: 'B1',
      title: 'Exam 6: Science, Habits, and Craft',
      subtitle: 'Glowing seas, unplugging online, coastal reefs, note-taking, farm stays, and maker kits.',
      difficulty: 'medium',
      optionCount: 5,
      paragraphs: [
        {
          id: 'B1_e06_p1',
          title: 'Bioluminescent Waves',
          topic: 'science',
          text: 'At certain warm coastlines after dark, crashing waves suddenly glow electric blue, as if someone switched on underwater neon lights. This natural spectacle is caused by millions of microscopic sea organisms called dinoflagellates. When moving water disturbs them, a chemical reaction inside each tiny cell briefly releases bright blue light. Marine biologists believe the flash evolved as a defensive trick: suddenly glowing can startle hungry predators or attract larger fish that hunt those predators instead. The display rarely lasts all season, since water temperature, wind direction, and nutrients must align precisely.\n\nDuring the daytime, the very same waters can look ordinary or faintly reddish-brown if dense clouds of organisms drift near shore. Only after sunset, when city lights fade and a kayak paddle, leaping dolphin, or rolling breaker stirs the surface, does the hidden blue trail flare brightly across the dark tide. Curious travelers sometimes wade ankle-deep just to watch sparkling footprints fade behind them across wet sand. Coastal guides advise turning off bright flashlights and choosing moonless nights so visitors can appreciate the subtle natural radiance without disturbing nesting shorebirds or fragile dune grass. Nevertheless, lucky swimmers often remember the shimmering surf for years.'
        },
        {
          id: 'B1_e06_p2',
          title: 'Digital Detox Weekends',
          topic: 'psychology',
          text: 'Checking notifications dozens of times a day trains the brain to expect constant interruptions, making deep concentration feel surprisingly uncomfortable. To reset their attention, some professionals now schedule a monthly digital detox weekend. From Friday evening until Sunday night, they switch off smartphones, log out of work email, and rely on paper maps or printed books instead. The first few hours often trigger mild restlessness, as habits formed over years push hands toward empty pockets.\n\nPreparation usually makes the pause far easier to keep. Before powering down, participants tell close family members how to reach them in a genuine emergency and print train tickets, recipes, or hiking directions on ordinary sheets of paper. Without glowing screens competing for focus, Saturday afternoons suddenly stretch longer than expected. People cook unhurried meals from scratch, finish novels abandoned months earlier, and enjoy face-to-face conversations free from buzzing tables or glancing eyes. Many say boredom itself feels refreshing again, sparking creative ideas that constant scrolling normally crowds out. By Sunday morning, however, participants commonly report sleeping more soundly, noticing small sounds outdoors, and returning on Monday with calmer boundaries around screen time.'
        },
        {
          id: 'B1_e06_p3',
          title: 'Oyster Reefs as Coastal Shields',
          topic: 'environment',
          text: 'Rising sea levels and fierce storms are eroding sandy shorelines around the globe, prompting engineers to look beyond concrete seawalls. One promising alternative uses living oyster reefs built near shallow harbors. Young oysters attach firmly to submerged shells and gradually stack into tough, bumpy underwater ridges that weaken incoming waves before they strike land. In addition, a single adult oyster filters up to fifty gallons of water each day, clearing algae and creating healthier habitats for crabs and small fish.\n\nBuilding these living breakwaters often starts inside local restaurants and neighborhood recycling hubs. Volunteers collect empty shells that would otherwise end up in trash bins, rinse them outdoors under sunny skies, and pack them into sturdy mesh bags or reef blocks. Barges then lower the clean bases carefully along eroded shorelines where tides move steadily. Within months, drifting oyster larvae settle onto the rough surfaces and begin growing together naturally. Coastal towns also value the cleaner harbor water, which brings back seagrass beds and attracts recreational kayakers and birdwatchers. Whereas concrete walls crack over time and require costly repairs, restored reefs actually repair themselves whenever new oysters grow.'
        },
        {
          id: 'B1_e06_p4',
          title: 'Handwriting Notes vs Typing',
          topic: 'education',
          text: 'Laptops allow university students to type nearly every word a lecturer speaks during a crowded seminar. Yet several cognitive studies indicate that faster typing does not automatically produce deeper learning. Because handwriting is slower, students cannot copy sentences mechanically; instead, they must listen carefully, pick out main arguments, and rephrase ideas in their own words. That extra mental processing strengthens recall days later, especially on conceptual essay questions.\n\nPaper notebooks also remove a quiet barrier to focus inside large lecture halls. Without flashing message badges, news tabs, or online shopping windows one click away, students stay tuned to the speaker\'s tone and follow complex diagrams sketched on the board. Drawing quick arrows, circling key terms, and adding personal margin questions helps visual memory connect related themes smoothly during exam revision. Of course, not every class moves at a comfortable writing pace, and some students with physical discomfort rely on assistive keyboards for long sessions. Typing still excels when organizing large research bibliographies or sharing notes across study groups. Consequently, some instructors suggest combining both habits: drafting raw understanding on paper, then summarizing cleanly on a screen.'
        },
        {
          id: 'B1_e06_p5',
          title: 'Working Holidays on Organic Farms',
          topic: 'travel',
          text: 'Travelers on modest budgets are increasingly trading resort packages for volunteer stays on small organic farms across the countryside. Through international host networks, guests work roughly four to five hours each morning planting vegetables, tending goats, or repairing wooden fences in exchange for meals and a simple bedroom. Afternoons stay free for cycling along country lanes or visiting nearby markets.\n\nChoosing a suitable host requires careful reading before booking a ticket. Online profiles list typical tasks, seasonal harvests, dietary options, and whether guests sleep in spare farmhouses, wooden cabins, or canvas tents. Experienced volunteers recommend asking directly about daily start times, shared kitchen duties, and bus connections to the nearest village. That clear communication prevents disappointment on both sides, especially for city visitors who have never woken at sunrise to weed muddy rows of carrots. Hosts appreciate reliable helpers who stay eager to learn practical traditions like baking sourdough bread or pressing olive oil. The arrangement is not effortless, since outdoor chores depend heavily on unpredictable weather and muddy boots. Still, hosts and visitors gain a genuine cultural exchange that typical hotel stays rarely provide, often ending with shared recipes and lasting friendships.'
        },
        {
          id: 'B1_e06_p6',
          title: 'Open-Source Hardware Kits',
          topic: 'technology',
          text: 'Not long ago, building a weather sensor or simple garden robot required specialized university labs and expensive commercial parts. Today, open-source hardware kits let curious teenagers, teachers, and hobbyists assemble working devices at a kitchen table. Because the circuit diagrams and software code are freely shared online, users worldwide improve designs together and publish step-by-step troubleshooting guides. When a beginner gets stuck wiring a screen or coding a timer, answers usually appear in community forums within hours.\n\nSchools have embraced these modular kits as a lively bridge between abstract textbooks and real problem-solving. Instead of merely reading chapters about electricity or temperature graphs, students wire tiny sensors, test their code outdoors, and measure results directly in the schoolyard. Mistakes stop feeling like failed exam answers and become clues that encourage calm debugging and teamwork. Libraries and community workshops now lend starter boxes alongside basic soldering irons so families without large budgets can join in too. Makers regularly trade spare switches, upgraded cases, and short tutorial videos online without waiting for corporate permission. This collaborative culture lowers the barrier to inventing practical solutions—from low-cost air monitors in classrooms to automatic irrigation tools for dry balcony plants.'
        }
      ],
      questions: [
        {
          id: 'B1_e06_q01',
          paragraphId: 'B1_e06_p1',
          questionType: 'detail',
          prompt: 'What triggers dinoflagellates to release blue light?',
          options: [
            'Movement in the water that disturbs the microscopic organisms',
            'Heavy rainfall cooling the surface of the ocean',
            'Bright reflections from underwater neon lamps near beaches',
            'High levels of salt added by coastal harbor workers',
            'Direct moonlight hitting the sand at low tide'
          ],
          answer: 'Movement in the water that disturbs the microscopic organisms',
          hint: 'Read the third sentence carefully.',
          evidence: 'When moving water disturbs them, a chemical reaction inside each tiny cell briefly releases bright blue light.',
          explanation: 'Physical disturbance from moving water sets off the light-producing chemical reaction.'
        },
        {
          id: 'B1_e06_q02',
          paragraphId: 'B1_e06_p1',
          questionType: 'inference',
          prompt: 'What does the paragraph imply about trying to see bioluminescent waves?',
          options: [
            'They occur predictably every single evening throughout the entire year',
            'They happen exclusively when hungry sharks swim close to tourists',
            'They are safe to observe only from large glass-bottom research ships',
            'They cannot be promised on any trip because several natural factors must match',
            'They are brighter during winter snowstorms than warm seasons'
          ],
          answer: 'They cannot be promised on any trip because several natural factors must match',
          hint: 'Check the fifth sentence beginning with "The display rarely lasts".',
          evidence: 'The display rarely lasts all season, since water temperature, wind direction, and nutrients must align precisely.',
          explanation: 'Because multiple environmental conditions must align, sightings are rare and unpredictable.'
        },
        {
          id: 'B1_e06_q03',
          paragraphId: 'B1_e06_p2',
          questionType: 'vocabulary',
          prompt: 'The word "restlessness" in the fourth sentence is closest in meaning to:',
          options: [
            'deep tiredness',
            'total boredom',
            'sudden anger',
            'joyful relief',
            'uneasy impatience'
          ],
          answer: 'uneasy impatience',
          hint: 'Look at the action following the comma: hands reaching toward empty pockets.',
          evidence: 'The first few hours often trigger mild restlessness, as habits formed over years push hands toward empty pockets.',
          explanation: 'Restlessness captures the fidgety, uneasy urge to check a phone out of ingrained habit.'
        },
        {
          id: 'B1_e06_q04',
          paragraphId: 'B1_e06_p2',
          questionType: 'true_false',
          prompt: 'Which statement is NOT true according to the paragraph?',
          options: [
            'Constant notifications make sustained focus feel uncomfortable',
            'Participants feel completely calm from the very first minute without phones',
            'Participants use printed books or paper maps during detox weekends',
            'Many participants sleep better by the end of the weekend',
            'Detox weekends can help people set healthier screen habits on Monday'
          ],
          answer: 'Participants feel completely calm from the very first minute without phones',
          hint: 'Check what happens during "The first few hours".',
          evidence: 'The first few hours often trigger mild restlessness, as habits formed over years push hands toward empty pockets.',
          explanation: 'The text directly states people feel restless at first rather than immediately calm.'
        },
        {
          id: 'B1_e06_q05',
          paragraphId: 'B1_e06_p3',
          questionType: 'main_idea',
          prompt: 'What is the main advantage of living oyster reefs emphasized in the paragraph?',
          options: [
            'They replace the entire seafood fishing industry inside crowded ports',
            'They completely halt global sea-level rise within five years',
            'They protect coastlines, filter water, and repair themselves naturally unlike concrete walls',
            'They eliminate all algae permanently from every northern ocean',
            'They cost zero money to design or install anywhere on Earth'
          ],
          answer: 'They protect coastlines, filter water, and repair themselves naturally unlike concrete walls',
          hint: 'Summarize the three benefits contrasted with concrete seawalls.',
          evidence: 'Whereas concrete walls crack over time and require costly repairs, restored reefs actually repair themselves whenever new oysters grow.',
          explanation: 'The paragraph highlights three combined advantages: weakening storm waves, filtering seawater, and self-repairing naturally over time.'
        },
        {
          id: 'B1_e06_q06',
          paragraphId: 'B1_e06_p3',
          questionType: 'reference',
          prompt: 'In the final sentence, what does the word "themselves" refer to?',
          options: [
            'concrete walls',
            'costly repairs',
            'incoming waves',
            'restored reefs',
            'crabs and small fish'
          ],
          answer: 'restored reefs',
          hint: 'Find the plural subject directly before "actually repair".',
          evidence: 'restored reefs actually repair themselves whenever new oysters grow.',
          explanation: '"Themselves" refers to "restored reefs", highlighting their self-sustaining nature.'
        },
        {
          id: 'B1_e06_q07',
          paragraphId: 'B1_e06_p4',
          questionType: 'detail',
          prompt: 'Why does handwriting often strengthen recall of essay concepts?',
          options: [
            'Professors give bonus points solely for neat cursive pages',
            'Typing hides formatting errors inside research bibliographies',
            'Handwritten notebooks can automatically share files with study groups',
            'Students who write by hand never miss a single word of a lecture',
            'Its slower pace forces students to select key points and rephrase ideas'
          ],
          answer: 'Its slower pace forces students to select key points and rephrase ideas',
          hint: 'Read the third and fourth sentences closely.',
          evidence: 'Because handwriting is slower, students cannot copy sentences mechanically; instead, they must listen carefully, pick out main arguments, and rephrase ideas in their own words.',
          explanation: 'Selective listening and paraphrasing force deeper cognitive processing than verbatim typing.'
        },
        {
          id: 'B1_e06_q08',
          paragraphId: 'B1_e06_p4',
          questionType: 'purpose',
          prompt: 'Why does the author mention organizing "large research bibliographies"?',
          options: [
            'To argue that universities should ban handwritten exams completely',
            'To show a practical task where typing remains superior to handwriting',
            'To prove that laptops are distracting during morning seminars',
            'To criticize students who forget to cite sources properly',
            'To suggest paper notebooks last longer than digital hard drives'
          ],
          answer: 'To show a practical task where typing remains superior to handwriting',
          hint: 'Notice how the sentence begins with "Typing still excels when".',
          evidence: 'Typing still excels when organizing large research bibliographies or sharing notes across study groups.',
          explanation: 'It adds balance by showing contexts where digital note-taking is clearly more effective.'
        },
        {
          id: 'B1_e06_q09',
          paragraphId: 'B1_e06_p5',
          questionType: 'tone',
          prompt: 'What is the author\'s tone toward working holidays on organic farms?',
          options: [
            'Balanced and warm',
            'Bitter and warning',
            'Ridiculing and sarcastic',
            'Strict and demanding',
            'Detached and statistical'
          ],
          answer: 'Balanced and warm',
          hint: 'Look at both the honest drawback ("not effortless") and the closing reward ("lasting friendships").',
          evidence: 'The arrangement is not effortless, since outdoor chores depend heavily on unpredictable weather and muddy boots. Still, hosts and visitors gain a genuine cultural exchange that typical hotel stays rarely provide, often ending with shared recipes and lasting friendships.',
          explanation: 'The writer honestly admits physical effort and weather challenges while warmly praising the friendships and cultural exchange.'
        },
        {
          id: 'B1_e06_q10',
          paragraphId: 'B1_e06_p6',
          questionType: 'logical_next',
          prompt: 'What would the following paragraph most likely describe?',
          options: [
            'Why traditional kitchens require wider wooden dining tables',
            'The price of commercial weather satellites launched in the 1970s',
            'A specific example of a school or hobbyist project built with open-source hardware',
            'Rules banning teenagers from buying balcony plants in apartments',
            'Why computer companies never share repair manuals online'
          ],
          answer: 'A specific example of a school or hobbyist project built with open-source hardware',
          hint: 'Look at the two examples briefly introduced at the very end.',
          evidence: 'This collaborative culture lowers the barrier to inventing practical solutions—from low-cost air monitors in classrooms to automatic irrigation tools for dry balcony plants.',
          explanation: 'Expanding on a concrete example such as classroom air monitors naturally follows the closing overview sentence.'
        }
      ]
    },
    {
      id: 'B1_exam_07',
      examNumber: 7,
      level: 'B1',
      title: 'Exam 7: Voices and Spaces',
      subtitle: 'Vinyl culture, four-day weeks, historic coffeehouses, tool sharing, and sleep science.',
      difficulty: 'medium',
      optionCount: 5,
      paragraphs: [
        {
          id: 'B1_e07_p1',
          title: 'The Return of Vinyl Records',
          topic: 'arts',
          text: 'Streaming platforms put tens of millions of songs inside every smartphone, yet sales of vinyl records have climbed steadily for over a decade. Surprisingly, many new buyers are teenagers and young adults who never grew up with turntables in the living room. Record store owners explain that listeners tired of endless algorithmic playlists enjoy the deliberate ritual of lifting a needle, studying large sleeve artwork, and hearing an entire album in its intended order.\n\nIndependent music shops have benefited noticeably from this quiet revival. On weekend afternoons, friends flip unhurriedly through wooden crates, trade recommendations with knowledgeable clerks, and discover classic jazz or local rock bands by chance. Many contemporary pop artists now release colorful limited-edition pressings with printed lyrics and backstage photos tucked inside the cardboard jacket. Listening at home also feels more social when guests gather around a single living-room speaker instead of retreating behind individual headphones. Of course, collectors admit that building a shelf full of heavy discs takes patience, storage space, and careful handling around scratches. While vinyl requires dusting and cannot fit inside a running pocket, fans argue that owning a physical object deepens their emotional connection to favorite musicians.'
        },
        {
          id: 'B1_e07_p2',
          title: 'Four-Day Workweeks in Practice',
          topic: 'workplace',
          text: 'Pilot programs testing a four-day workweek without reducing salaries have attracted global headlines from offices, clinics, and software startups. Many participating employers discovered that shortening the week forced teams to cut unnecessary status meetings and focus sharply on priority tasks. As a result, reported stress fell, staff turnover declined, and total output often matched previous five-day averages. Nevertheless, managers stress that the model is not effortless to introduce across every sector. Hospitals, retail shops, and emergency services cannot simply close on Fridays, so leaders must redesign rotating schedules carefully to prevent remaining staff from feeling overloaded.\n\nFor workers in participating companies, the change often brings meaningful benefits beyond extra rest. Parents attend morning school events without requesting urgent leave, commuters spend fewer hours burning fuel in rush-hour traffic, and employees schedule medical visits calmly during open weekday hours. Several firms also reported an unexpected hiring advantage, receiving far more applications from skilled candidates willing to stay loyal long term. Still, running the schedule smoothly requires clear communication habits: clients must know response windows in advance, and coworkers need reliable handoff notes before signing off on Thursday evening.'
        },
        {
          id: 'B1_e07_p3',
          title: 'How Coffeehouses Shaped News',
          topic: 'history',
          text: 'During the seventeenth century, newly opened coffeehouses in London and Vienna functioned as far more than fashionable cafes. For the price of a single cup, merchants, writers, scientists, and curious apprentices could read printed newspapers, debate public affairs, and exchange fresh rumors from arriving ships. Because alcohol was absent, discussions tended to stay sharper and more productive than those inside crowded taverns. Some establishments even specialized in particular professions, gradually evolving into famous insurance exchanges and literary clubs.\n\nAt a time when mail traveled slowly and ordinary citizens rarely attended formal universities, these smoky wooden rooms served as remarkably open classrooms. A single wooden table might hold a wealthy banker seated right beside a printer or young clockmaker, sharing the same steaming pot and freshly inked pamphlet. Owners posted short house rules encouraging polite disagreement and welcoming newcomers who brought reliable news from abroad. Critics in royal courts occasionally feared such energetic debate and tried restricting gatherings, yet popularity kept spreading across busy port cities anyway. Historians therefore describe these lively rooms as early information networks that helped prepare the ground for modern journalism and public debate.'
        },
        {
          id: 'B1_e07_p4',
          title: 'Borrowing Tools Instead of Buying',
          topic: 'urban life',
          text: 'An average electric drill sits unused inside a closet for almost its entire lifespan, coming out only briefly to hang a mirror or tighten loose shelves. Recognizing how wasteful individual ownership can be, neighborhood associations have launched lending libraries filled with ladders, sewing machines, tile cutters, and camping tents. Members pay a modest annual fee and reserve whatever equipment their weekend project demands.\n\nInside the small storefront, shelves look much like a tidy hardware shop, except every barcode leads back to a shared community calendar rather than a cash register. Renters who live in compact apartments no longer have to squeeze bulky hedge trimmers or pressure washers into crowded hallways. New residents also find unexpected friendship while chatting across the pickup counter about painting tips, bicycle repairs, or sturdy wall anchors. Some branches even host monthly beginner nights where retired carpenters demonstrate safe saw handling and simple furniture fixes. Beyond saving household cash and scarce apartment storage space, the model reduces manufacturing demand. Volunteers also inspect every returned tool before lending it again, ensuring beginners receive safe, properly maintained gear alongside quick operating advice.'
        },
        {
          id: 'B1_e07_p5',
          title: 'Sleep and Short-Term Memory',
          topic: 'science',
          text: 'Students often stay awake past midnight cramming dates and definitions before a morning test, assuming extra study hours always translate into higher scores. Neuroscience research paints a very different picture of how memory actually stabilizes. During deep sleep stages, the brain replays fresh information collected during the day and transfers fragile short-term traces into durable long-term storage. Missing even two hours of rest disrupts that consolidation process and weakens concentration the next morning.\n\nLack of sleep also harms the calm judgment needed to handle tricky exam questions. Tired test-takers often misread simple instructions, overlook small negative words in prompts, or struggle to link ideas across chapters even when they recognize isolated terms. Short afternoon naps can partly refresh attention during heavy weeks, yet they rarely replace uninterrupted nighttime cycles. Study coaches therefore encourage spreading review across several evenings, closing textbooks at a steady bedtime, and waking with a rested mind ready to retrieve organized knowledge smoothly. In fact, participants who sleep a full eight hours after studying regularly outperform tired peers who spent the extra time rereading the same pages.'
        }
      ],
      questions: [
        {
          id: 'B1_e07_q01',
          paragraphId: 'B1_e07_p1',
          questionType: 'inference',
          prompt: 'Why is the rise in vinyl record sales described as surprising?',
          options: [
            'Vinyl records are now cheaper than free online songs',
            'Streaming platforms removed all music from independent artists',
            'Turntables can only be sold legally inside antique museums',
            'Record stores stopped printing album covers a decade ago',
            'Many buyers are young people who did not grow up using record players'
          ],
          answer: 'Many buyers are young people who did not grow up using record players',
          hint: 'Read the sentence starting with "Surprisingly".',
          evidence: 'Surprisingly, many new buyers are teenagers and young adults who never grew up with turntables in the living room.',
          explanation: 'Young listeners raised in the digital streaming era unexpectedly lead demand for an older physical format.'
        },
        {
          id: 'B1_e07_q02',
          paragraphId: 'B1_e07_p1',
          questionType: 'vocabulary',
          prompt: 'The word "deliberate" in the third sentence is closest in meaning to:',
          options: [
            'accidental and rushed',
            'intentional and unhurried',
            'secret and illegal',
            'noisy and crowded',
            'automated and digital'
          ],
          answer: 'intentional and unhurried',
          hint: 'Contrast it with passive "endless algorithmic playlists".',
          evidence: 'enjoy the deliberate ritual of lifting a needle, studying large sleeve artwork, and hearing an entire album in its intended order.',
          explanation: '"Deliberate" emphasizes a conscious, careful, slow-paced listening experience.'
        },
        {
          id: 'B1_e07_q03',
          paragraphId: 'B1_e07_p1',
          questionType: 'detail',
          prompt: 'What practical drawback of vinyl records does the paragraph mention?',
          options: [
            'They play albums out of order on older turntables',
            'They forbid listeners from reading sleeve artwork aloud',
            'They erase favorite songs after being played five times',
            'They need cleaning from dust and are not portable for exercise',
            'They cost more per minute than buying live concert tickets'
          ],
          answer: 'They need cleaning from dust and are not portable for exercise',
          hint: 'Check the clause beginning with "While vinyl requires".',
          evidence: 'While vinyl requires dusting and cannot fit inside a running pocket',
          explanation: 'Dust maintenance and lack of portability while running are the two limitations noted.'
        },
        {
          id: 'B1_e07_q04',
          paragraphId: 'B1_e07_p2',
          questionType: 'main_idea',
          prompt: 'What is the paragraph mainly about?',
          options: [
            'The promising results of four-day workweek trials alongside challenges in certain sectors',
            'Why hospitals must permanently cut operating hours on Fridays',
            'How status meetings increase software company profits every year',
            'Why employees voluntarily prefer lower salaries for extra vacation days',
            'Steps required to launch a small retail shop in an empty office'
          ],
          answer: 'The promising results of four-day workweek trials alongside challenges in certain sectors',
          hint: 'Balance the first half before "Nevertheless" with the second half after it.',
          evidence: 'reported stress fell, staff turnover declined, and total output often matched previous five-day averages. Nevertheless, managers stress that the model is not effortless to introduce across every sector.',
          explanation: 'The writer reports gains in wellbeing and output while recognizing scheduling challenges for continuous-service industries.'
        },
        {
          id: 'B1_e07_q05',
          paragraphId: 'B1_e07_p2',
          questionType: 'true_false',
          prompt: 'Which statement is TRUE according to the paragraph?',
          options: [
            'Participating trials cut worker pay by twenty percent on Fridays',
            'Emergency services were the easiest workplaces to close every Friday',
            'Teams often maintained five-day output by trimming unnecessary meetings',
            'Shortened schedules sharply increased employee turnover in clinics',
            'Managers recommended giving remaining staff double workloads on Mondays'
          ],
          answer: 'Teams often maintained five-day output by trimming unnecessary meetings',
          hint: 'Look at the second and third sentences.',
          evidence: 'shortening the week forced teams to cut unnecessary status meetings and focus sharply on priority tasks. As a result, reported stress fell, staff turnover declined, and total output often matched previous five-day averages.',
          explanation: 'Greater focus and fewer unnecessary meetings allowed teams to match prior output.'
        },
        {
          id: 'B1_e07_q06',
          paragraphId: 'B1_e07_p3',
          questionType: 'reference',
          prompt: 'In the third sentence, what does the word "those" refer to?',
          options: [
            'ships',
            'discussions',
            'newspapers',
            'merchants',
            'professions'
          ],
          answer: 'discussions',
          hint: 'Compare what happened inside coffeehouses with what happened inside taverns.',
          evidence: 'Because alcohol was absent, discussions tended to stay sharper and more productive than those inside crowded taverns.',
          explanation: '"Those" refers back to "discussions" to compare the tone of conversation in both venues.'
        },
        {
          id: 'B1_e07_q07',
          paragraphId: 'B1_e07_p3',
          questionType: 'purpose',
          prompt: 'Why does the author mention that some coffeehouses "specialized in particular professions"?',
          options: [
            'To explain why London coffee prices tripled during the seventeenth century',
            'To prove that apprentices were banned from ordering coffee after noon',
            'To criticize merchants who refused to share newspapers with writers',
            'To claim that modern insurance companies began inside old taverns',
            'To show how coffeehouses grew into influential business and literary institutions'
          ],
          answer: 'To show how coffeehouses grew into influential business and literary institutions',
          hint: 'Read the clause following the comma in sentence four.',
          evidence: 'Some establishments even specialized in particular professions, gradually evolving into famous insurance exchanges and literary clubs.',
          explanation: 'Specialization demonstrates how coffeehouses matured from simple cafes into lasting civic and commercial networks.'
        },
        {
          id: 'B1_e07_q08',
          paragraphId: 'B1_e07_p4',
          questionType: 'detail',
          prompt: 'Besides saving money and closet space, what extra benefit does the tool library provide?',
          options: [
            'It delivers free electric drills permanently to every apartment door',
            'It replaces local hardware stores with overnight camping grounds',
            'It pays members an hourly wage whenever they hang mirrors at home',
            'It lowers demand for manufacturing new tools and offers safety checks',
            'It forbids beginners from borrowing ladders without a city license'
          ],
          answer: 'It lowers demand for manufacturing new tools and offers safety checks',
          hint: 'Read the final two sentences of the paragraph.',
          evidence: 'Beyond saving household cash and scarce apartment storage space, the model reduces manufacturing demand. Volunteers also inspect every returned tool before lending it again, ensuring beginners receive safe, properly maintained gear',
          explanation: 'Shared lending cuts manufacturing waste while volunteer inspections keep tools safe for borrowers.'
        },
        {
          id: 'B1_e07_q09',
          paragraphId: 'B1_e07_p4',
          questionType: 'tone',
          prompt: 'How does the author feel about neighborhood tool-lending libraries?',
          options: [
            'Strongly suspicious',
            'Bored and dismissive',
            'Clearly supportive and practical',
            'Nostalgic and regretful',
            'Alarmed and hostile'
          ],
          answer: 'Clearly supportive and practical',
          hint: 'Notice how the paragraph contrasts "wasteful individual ownership" with saving cash, space, and manufacturing demand.',
          evidence: 'Beyond saving household cash and scarce apartment storage space, the model reduces manufacturing demand.',
          explanation: 'The author praises tool libraries clearly using concrete, practical benefits.'
        },
        {
          id: 'B1_e07_q10',
          paragraphId: 'B1_e07_p5',
          questionType: 'inference',
          prompt: 'What advice would the author most likely give a student preparing for tomorrow\'s exam?',
          options: [
            'Stop cramming early enough to get a full eight hours of sleep',
            'Drink strong coffee and keep rereading notes until sunrise',
            'Avoid studying dates and definitions during daytime hours',
            'Memorize answers only inside noisy group cafes before midnight',
            'Skip the morning exam whenever two hours of sleep are lost'
          ],
          answer: 'Stop cramming early enough to get a full eight hours of sleep',
          hint: 'Check the comparison in the final sentence.',
          evidence: 'participants who sleep a full eight hours after studying regularly outperform tired peers who spent the extra time rereading the same pages.',
          explanation: 'Full sleep strengthens memory consolidation and outperforms late-night rereading.'
        }
      ]
    },
    {
      id: 'B1_exam_08',
      examNumber: 8,
      level: 'B1',
      title: 'Exam 8: Hidden Systems',
      subtitle: 'Social psychology, island energy, travel storage, voice privacy, apprenticeships, and concert acoustics.',
      difficulty: 'hard',
      optionCount: 5,
      paragraphs: [
        {
          id: 'B1_e08_p1',
          title: 'The Bystander Effect Reconsidered',
          topic: 'psychology',
          text: 'For decades, psychology textbooks taught the bystander effect as an almost universal rule: the more strangers witness an emergency, the less likely any single person is to step forward and help. Early laboratory studies blamed this hesitation on diffused responsibility, meaning everyone assumes someone else will call for assistance. Recently, however, researchers analyzing real street surveillance footage from several major cities uncovered a much more hopeful picture. In roughly nine out of ten recorded conflicts, at least one passerby intervened—and larger crowds actually increased the odds that someone acted.\n\nThose earlier textbook conclusions came largely from staged indoor settings rather than genuine public emergencies. Volunteers sitting alone in small testing rooms heard odd noises or saw faint smoke creeping under a door, unsure whether anything serious was actually happening. Because social etiquette discourages overreacting in front of strangers, many waited politely for someone else to check first. On real city sidewalks, however, researchers observed a strikingly different dynamic: gestures, raised voices, and shared eye contact quickly signaled genuine urgency across a crowd.\n\nEven more encouragingly, assistance often looked like teamwork rather than one heroic figure acting alone. One pedestrian might calm an upset commuter while another called emergency services and a third kept approaching cyclists at a safe distance. Although rare severe situations still frighten observers, the video evidence challenges the cynical assumption that modern cities make residents cold or indifferent toward neighbors in trouble. Scientists now suggest that context matters greatly: when danger appears unmistakable rather than confusing, ordinary citizens frequently cooperate quickly to protect strangers despite personal risk.'
        },
        {
          id: 'B1_e08_p2',
          title: 'Solar Microgrids in Remote Islands',
          topic: 'environment',
          text: 'Small islands located far from mainland power stations have traditionally depended on imported diesel fuel to keep lights, clinics, and water pumps running. Whenever storms delayed supply barges or global oil prices spiked, residents endured sudden blackouts alongside steep electricity bills. To escape that vulnerability, several island communities have constructed local solar microgrids paired with industrial battery banks. During bright afternoons, rooftop and field panels generate surplus electricity, which flows into the batteries for quiet use overnight.\n\nDaily life on these islands changes noticeably once the sun replaces noisy generators as the primary source. Medical clinics can refrigerate vaccines reliably without worrying about rationing fuel after hurricanes, and small guesthouses advertise steady air conditioning and internet access throughout peak summer travel months. Local fishermen also benefit from dependable ice machines near the harbor, reducing spoiled catches during hot stretches. Even when thick clouds hang overhead for two straight days, intelligent control software balances power across essential schools, water pumps, and homes before tapping compact backup generators only as a rare reserve.\n\nPreparing residents to maintain the equipment long term has proven just as vital as shipping the panels themselves. Young islanders now complete technical apprenticeships learning how to inspect wiring, track battery health on tablets, and clear salt spray from glass frames after winter gales. Those steady jobs keep expertise inside the village rather than flying outside contractors in whenever minor faults appear. Although installing the first network requires substantial outside funding and technician training, operators recoup costs steadily over several years by slashing fuel imports. Just as importantly, clean local power cuts noise and exhaust across fragile coastal ecosystems.'
        },
        {
          id: 'B1_e08_p3',
          title: 'Overnight Luggage Lockers and Tourism',
          topic: 'travel',
          text: 'Strict check-in schedules often trap visitors between checking out of an apartment at ten in the morning and boarding an evening flight eight hours later. Dragging heavy suitcases across cobblestone streets or crowded museum lobbies quickly turns a final vacation day into an exhausting chore. Automated luggage locker networks placed near central train stations and ferry piers quietly solve that mismatch. Using a smartphone code, travelers store bags securely for a few hours and reclaim freedom to visit a gallery, eat a relaxed lunch, or pick up souvenirs.\n\nBeyond individual convenience, the growing service reflects broader shifts in how European cities welcome short-stay guests. As peer-to-peer apartment rentals multiplied without traditional hotel front desks, millions of visitors lost access to complimentary bag rooms before check-in or after departure. Entrepreneurs spotted the gap rapidly, converting narrow ground-floor shops near transport hubs into brightly lit self-service walls monitored by cameras and digital locks. Customers appreciate clear hourly pricing, multilingual screens, and the peace of mind that comes from avoiding long lines at old staffed railway counters.\n\nLocal urban planners, however, are beginning to examine the street-level effects of that rapid expansion. Ground floors along historic walking avenues are prized precisely because independent cafés, workshops, and family retailers keep neighborhoods lively for year-round residents rather than serving only passing tourists. Some municipalities have already introduced zoning caps requiring operators to place new units inside underground garages or station concourses instead of primary shopping streets. Nevertheless, some historic districts debate how many locker storefronts should be permitted, fearing that rows of metal boxes could slowly crowd out independent bakeries and small bookshops.'
        },
        {
          id: 'B1_e08_p4',
          title: 'Voice Assistants and Privacy Trade-Offs',
          topic: 'technology',
          text: 'Smart speakers have migrated rapidly from novelty gadgets to everyday kitchen helpers that set pasta timers, read weather forecasts, and dim hallway bulbs on command. Behind that effortless convenience sits continuous audio listening, as microphones remain alert for a short wake phrase before sending recorded clips to distant cloud servers for processing. Privacy advocates warn that accidental activations occasionally capture sensitive family conversations or home routines without users noticing. Manufacturers have responded by adding physical mute buttons and options to erase voice histories automatically.\n\nFor many households, the practical appeal genuinely outweighs abstract digital worries. Older adults with limited vision listen to audiobooks and news headlines hands-free, busy parents add groceries to shared lists while carrying toddlers, and commuters check train delays while tying their shoes. Because the devices blend quietly into bookshelves or countertops, it is surprisingly easy to forget they remain powered on around the clock. Few owners read long privacy policies before plugging in a new unit, and fewer still know how long anonymized snippets remain stored for software training or quality checks.\n\nIndependent security researchers therefore urge families to treat smart speakers like guests rather than invisible furniture. Reviewing account permissions every few months, disabling microphone access during private calls, and placing units away from bedrooms all reduce unnecessary exposure without sacrificing everyday usefulness. Technology firms, meanwhile, are testing local chips that process basic commands directly on the speaker instead of uploading audio elsewhere. Still, consumers face an ongoing trade-off: the smarter and more personalized these assistants become, the more behavioral data they typically expect in exchange for seamless service.'
        },
        {
          id: 'B1_e08_p5',
          title: 'Apprenticeships Beyond Traditional Trades',
          topic: 'education',
          text: 'When people hear the word apprenticeship, they usually picture carpenters, plumbers, or electricians learning on construction sites alongside seasoned mentors. In recent years, however, educators and employers have expanded that earn-while-you-learn model into software engineering, cybersecurity, accounting, and hospital administration. Participants split their week between structured classroom theory and supervised paid work on genuine company projects, graduating with practical portfolios and little or no student debt. Whereas conventional degree programs sometimes lag behind rapidly shifting workplace tools, modern apprenticeships adjust quickly through regular employer feedback.\n\nStudents from varied backgrounds often find the pathway far less intimidating than traditional four-year university routes. Instead of spending thousands of dollars before discovering whether they enjoy a career, apprentices test real responsibilities from month one while covering rent and groceries with a modest salary. Experienced mentors review their spreadsheets, patient records, or code line by line, accelerating habits that classroom lectures rarely capture fully. Employers benefit equally because training newcomers inside actual team workflows builds loyalty and reduces the steep cost of hiring scarce specialists from competing firms.\n\nEven so, education policy experts warn against viewing apprenticeships as a complete replacement for broad higher education. Careers now span forty years or more, during which software platforms, regulatory rules, and entire business sectors can transform beyond recognition. Employees trained strictly on one company\'s proprietary system may feel stranded if economic shifts close their department later. Nevertheless, critics caution that narrowly tailored company training must still preserve broad analytical skills so young workers can adapt if their industry changes later.'
        },
        {
          id: 'B1_e08_p6',
          title: 'Acoustic Design in Modern Concert Halls',
          topic: 'arts',
          text: 'Great symphonies do not depend solely on talented musicians and rare instruments; the shape and materials of the hall itself act like a giant acoustic shell. Architects designing modern performance spaces work closely with physicists and computer simulations to prevent dull dead zones or muddy echoes from spoiling quiet violin passages. Curved wooden panels suspended above the stage bounce early sound waves toward listeners\' ears, creating warmth and clarity even in the highest balcony rows. Ironically, seats packed with audience members absorb more energy than empty plush chairs, so engineers test reverberation carefully under realistic crowd conditions.\n\nBuilding such precision requires attention to details visitors rarely notice from their seats. Outside traffic noise and subway vibrations must be isolated completely, so many halls sit on giant rubber springs separated from surrounding street structures. Inside, seemingly decorative ridges carved into side walls scatter high notes evenly across every aisle instead of trapping harsh glare in one corner. Material choices matter deeply as well: thin plaster, heavy velvet curtains, and untreated oak each reflect sound differently, letting designers fine-tune whether a room feels better suited for crisp chamber quartets or thunderous full orchestras.\n\nBefore opening night, acousticians frequently stage full test concerts using scale models or adjustable ceiling reflectors raised and lowered by silent motors. Musicians play passages from different corners of the stage while sensitive microphones record arrival times across hundreds of seats simultaneously. Even tiny tweaks based on those measurements—and honest feedback from tired violinists—help turn a striking architectural sculpture into a balanced musical instrument. Consequently, adjusting a single wall angle by centimeters can transform how intimately an audience experiences live orchestral music.'
        }
      ],
      questions: [
        {
          id: 'B1_e08_q01',
          paragraphId: 'B1_e08_p1',
          questionType: 'main_idea',
          prompt: 'What is the central point of the paragraph?',
          options: [
            'Surveillance cameras should be banned from crowded downtown streets',
            'Laboratory psychologists intentionally hid helpful street footage from students',
            'Real-world evidence challenges the old claim that crowds usually prevent people from helping',
            'People only assist strangers during emergencies when police officers pay them',
            'Diffused responsibility happens more often in small families than in large crowds'
          ],
          answer: 'Real-world evidence challenges the old claim that crowds usually prevent people from helping',
          hint: 'Compare the textbook rule in sentence one with the recent footage findings.',
          evidence: 'Recently, however, researchers analyzing real street surveillance footage from several major cities uncovered a much more hopeful picture. In roughly nine out of ten recorded conflicts, at least one passerby intervened—and larger crowds actually increased the odds that someone acted.',
          explanation: 'New street-footage analysis revises the classic bystander rule by showing bystanders frequently intervene, especially when danger is clear.'
        },
        {
          id: 'B1_e08_q02',
          paragraphId: 'B1_e08_p1',
          questionType: 'inference',
          prompt: 'What does the final sentence imply about why people sometimes hesitated in early lab studies?',
          options: [
            'Emergencies may have seemed ambiguous or less clearly dangerous than real street conflicts',
            'Lab volunteers lacked working mobile phones to reach doctors',
            'Strangers in laboratories refused to cooperate under bright lighting',
            'Larger crowds always reduce visibility inside indoor testing rooms',
            'Textbook authors preferred ignoring all statistical data before 2000'
          ],
          answer: 'Emergencies may have seemed ambiguous or less clearly dangerous than real street conflicts',
          hint: 'Read closely after "when danger appears unmistakable rather than confusing".',
          evidence: 'when danger appears unmistakable rather than confusing, ordinary citizens frequently cooperate quickly to protect strangers despite personal risk.',
          explanation: 'Distinguishing unmistakable danger from confusing situations implies ambiguity can delay help.'
        },
        {
          id: 'B1_e08_q03',
          paragraphId: 'B1_e08_p2',
          questionType: 'vocabulary',
          prompt: 'The word "vulnerability" in the third sentence is closest in meaning to:',
          options: [
            'rapid population growth',
            'exposure to risk or disruption',
            'strict legal independence',
            'abundance of fossil fuel',
            'financial profit margin'
          ],
          answer: 'exposure to risk or disruption',
          hint: 'Look back at sentence two: storms delayed barges, prices spiked, blackouts occurred.',
          evidence: 'Whenever storms delayed supply barges or global oil prices spiked, residents endured sudden blackouts alongside steep electricity bills. To escape that vulnerability',
          explanation: '"Vulnerability" summarizes being easily harmed by supply delays and oil price spikes.'
        },
        {
          id: 'B1_e08_q04',
          paragraphId: 'B1_e08_p2',
          questionType: 'true_false',
          prompt: 'Which statement is NOT true according to the paragraph?',
          options: [
            'Battery banks store surplus daytime solar power for nighttime demand',
            'Local clean energy lowers both noise and exhaust near fragile coastlines',
            'Cutting diesel imports helps operators gradually recover installation expenses',
            'Remote islands previously suffered blackouts when storms halted fuel barges',
            'Solar microgrids require zero outside funding or training to set up initially'
          ],
          answer: 'Solar microgrids require zero outside funding or training to set up initially',
          hint: 'Check the sentence beginning with "Although installing".',
          evidence: 'Although installing the first network requires substantial outside funding and technician training',
          explanation: 'The text explicitly notes substantial initial funding and training are needed, contradicting "zero".'
        },
        {
          id: 'B1_e08_q05',
          paragraphId: 'B1_e08_p3',
          questionType: 'purpose',
          prompt: 'Why does the author mention "independent bakeries and small bookshops" in the final sentence?',
          options: [
            'To advertise where travelers can buy the cheapest souvenirs after checkout',
            'To suggest bakeries should store heavy suitcases behind their counters',
            'To prove that tourists dislike staying inside rented city apartments',
            'To explain why some historic neighborhoods worry about unchecked locker expansion',
            'To compare train station construction costs with ferry pier maintenance'
          ],
          answer: 'To explain why some historic neighborhoods worry about unchecked locker expansion',
          hint: 'Read the final clause beginning with "fearing that rows of metal boxes".',
          evidence: 'fearing that rows of metal boxes could slowly crowd out independent bakeries and small bookshops.',
          explanation: 'The author names local shops to illustrate the neighborhood character that residents fear losing to automated storefronts.'
        },
        {
          id: 'B1_e08_q06',
          paragraphId: 'B1_e08_p3',
          questionType: 'detail',
          prompt: 'What creates the travel problem that automated luggage lockers help solve?',
          options: [
            'A gap between morning checkout times and much later departure times',
            'Airlines charging triple fees for carry-on backpacks on morning flights',
            'Historic train stations banning smartphone apps inside ticket halls',
            'Museum lobbies refusing to sell water to tired afternoon visitors',
            'Ferry piers closing permanently during peak summer weekends'
          ],
          answer: 'A gap between morning checkout times and much later departure times',
          hint: 'Look at the opening sentence describing ten in the morning and eight hours later.',
          evidence: 'Strict check-in schedules often trap visitors between checking out of an apartment at ten in the morning and boarding an evening flight eight hours later.',
          explanation: 'The awkward hours between checkout and evening departures leave travelers stuck carrying heavy luggage.'
        },
        {
          id: 'B1_e08_q07',
          paragraphId: 'B1_e08_p4',
          questionType: 'tone',
          prompt: 'Which best describes the author\'s tone regarding voice assistants?',
          options: [
            'Panic-stricken and demanding an immediate global ban',
            'Playfully sarcastic about home cooking timers',
            'Balanced and cautiously analytical',
            'Blindly enthusiastic without mentioning risks',
            'Angry toward customers who buy kitchen electronics'
          ],
          answer: 'Balanced and cautiously analytical',
          hint: 'Notice how both convenience and privacy trade-offs are weighed calmly.',
          evidence: 'Still, consumers face an ongoing trade-off: the smarter and more personalized these assistants become, the more behavioral data they typically expect in exchange for seamless service.',
          explanation: 'The writer presents everyday benefits, privacy risks, and manufacturer responses neutrally before framing the ongoing trade-off.'
        },
        {
          id: 'B1_e08_q08',
          paragraphId: 'B1_e08_p4',
          questionType: 'reference',
          prompt: 'In the final sentence, who or what does "they" refer to?',
          options: [
            'consumers',
            'privacy advocates',
            'family conversations',
            'physical mute buttons',
            'these assistants'
          ],
          answer: 'these assistants',
          hint: 'Match the pronoun to the subject that becomes "smarter and more personalized".',
          evidence: 'the smarter and more personalized these assistants become, the more behavioral data they typically expect in exchange for seamless service.',
          explanation: '"They" refers back to "these assistants", the smart speakers demanding more data for personalization.'
        },
        {
          id: 'B1_e08_q09',
          paragraphId: 'B1_e08_p5',
          questionType: 'inference',
          prompt: 'What do critics fear might happen if an apprenticeship is designed too narrowly?',
          options: [
            'Employers will refuse to pay apprentices during structured classroom theory weeks',
            'Graduates could struggle to adjust if their field evolves significantly later',
            'Software engineers will replace carpenters on residential building sites',
            'Students will accidentally accumulate twice the debt of a university degree',
            'Hospitals will stop accepting feedback from experienced senior mentors'
          ],
          answer: 'Graduates could struggle to adjust if their field evolves significantly later',
          hint: 'Read the final sentence beginning with "Nevertheless, critics caution".',
          evidence: 'critics caution that narrowly tailored company training must still preserve broad analytical skills so young workers can adapt if their industry changes later.',
          explanation: 'Without broad analytical skills, hyper-specific training could leave workers vulnerable during industry shifts.'
        },
        {
          id: 'B1_e08_q10',
          paragraphId: 'B1_e08_p6',
          questionType: 'logical_next',
          prompt: 'What would the following paragraph most logically explore?',
          options: [
            'Why empty stadiums increase rainfall across surrounding urban neighborhoods',
            'How modern violin makers harvest rare pine trees in alpine valleys',
            'Ticket pricing rules used by downtown theater box offices on weekends',
            'A specific famous concert hall renovated using curved wood and reverberation tests',
            'The biography of a nineteenth-century opera singer from Milan'
          ],
          answer: 'A specific famous concert hall renovated using curved wood and reverberation tests',
          hint: 'Look for a concrete illustration that extends the general design principles just explained.',
          evidence: 'Consequently, adjusting a single wall angle by centimeters can transform how intimately an audience experiences live orchestral music.',
          explanation: 'After detailing acoustic theory and panel adjustments, highlighting a real hall example naturally illustrates those ideas.'
        }
      ]
    },
    {
      id: 'B1_exam_09',
      examNumber: 9,
      level: 'B1',
      title: 'Exam 9: Tradition Meets Tomorrow',
      subtitle: 'Intergenerational work, Roman concrete, sponge cities, plant touch, nostalgia, textiles, and language learning.',
      difficulty: 'hard',
      optionCount: 5,
      paragraphs: [
        {
          id: 'B1_e09_p1',
          title: 'Mentoring Across Generations at Work',
          topic: 'workplace',
          text: 'For generations, workplace mentoring followed a predictable one-way path: senior employees passed institutional habits down to newly hired graduates while younger staff listened politely. Today, rapid shifts in software tools, hybrid teamwork, and digital customer behavior have begun turning that hierarchy upside down. Many forward-looking companies now run reverse mentoring programs, pairing experienced executives with twenty-something colleagues for monthly coffee chats. Senior leaders gain candid insight into emerging platforms and younger employee expectations, whereas junior staff learn strategic judgment, conflict resolution, and long-term career navigation from seasoned mentors.\n\nCareful structure determines whether these pairings spark genuine growth or merely produce polite small talk. Successful programs avoid assigning direct supervisors, because employees rarely speak openly when worried about performance reviews or promotions. Instead, coordinators match pairs across unrelated departments and provide simple conversation prompts, ranging from testing new customer apps to unpacking why remote workers feel isolated. Meeting outside formal boardrooms—over lunch or during a brief neighborhood walk—further lowers invisible rank barriers so both participants feel comfortable asking honest questions without sounding unprepared.\n\nOver a single year, unexpected cultural benefits frequently ripple far beyond the original pairs. Executives discover practical bottlenecks buried beneath layers of middle management, while younger employees gain rare visibility into how budgets, legal risks, and long-term priorities actually shape company strategy. Instead of viewing generational differences as a source of friction, teams begin treating varied life stages as complementary strengths worth sharing deliberately. Far from weakening authority, shared humility often replaces awkward stereotypes between age groups with genuine mutual respect and stronger team retention.'
        },
        {
          id: 'B1_e09_p2',
          title: 'Roman Concrete\'s Secret Durability',
          topic: 'history',
          text: 'Modern concrete bridges and piers frequently show troubling cracks after just fifty years of rain, frost, and heavy traffic, yet several ancient Roman harbors and domes remain remarkably intact after nearly two millennia. For decades, engineers credited volcanic ash mixed into Roman recipes for that longevity, although the full chemical secret remained puzzling. Recently, microscopic imaging revealed tiny white mineral pockets known as lime clasts scattered throughout ancient samples. Researchers discovered that when hairline cracks form and rainwater seeps inward, those lime pockets react with moisture and recrystallize, automatically sealing small fractures before structural failure spreads.\n\nEarlier scholars had actually dismissed those bright white specks as sloppy mixing errors by hurried laborers. Upon closer laboratory testing, however, archaeologists noticed something remarkable about the mixing heat itself. Roman builders appear to have used a technique called hot mixing, combining dry quicklime directly with volcanic ash and water at extreme temperatures. That intense chemical process created reactive mineral inclusions distributed evenly inside the hardened stone rather than dissolved completely. In laboratory trials mimicking harsh marine exposure, modern concrete samples built with the revived recipe healed measurable cracks within just two weeks of flowing water.\n\nExtending the lifespan of everyday concrete offers enormous environmental promise as well. Producing ordinary cement accounts for a surprisingly large share of global carbon emissions because factories must bake limestone in scorching kilns. Bridges, sidewalks, and coastal seawalls that repair minor damage naturally would need far fewer replacements and far less demolition waste over each century. Today, materials scientists are testing adapted recipes to make modern construction both greener and longer lasting.'
        },
        {
          id: 'B1_e09_p3',
          title: 'Sponge Cities and Urban Flooding',
          topic: 'urban life',
          text: 'As climate change drives heavier downpours, cities paved wall-to-wall with asphalt and waterproof concrete increasingly struggle with sudden flash floods. Traditional underground drains simply cannot swallow huge volumes of runoff all at once, sending muddy water surging into basements and subway stations. In response, urban designers are embracing the concept of sponge cities, reshaping surfaces to absorb rather than repel rain. Porous sidewalks let water slip straight into gravel beds beneath the street, while sunken neighborhood gardens and wetland parks temporarily catch overflow during severe storms.\n\nMany cities layer several modest interventions together across entire river basins rather than relying on one giant reservoir. Bus-stop roofs sprout drought-tolerant grasses that slow dripping rainwater, parking lanes switch from sealed tarmac to slotted stone grids, and narrow canals reopen beside pedestrian paths after decades buried inside concrete pipes. During dry weather, residents enjoy cooler, greener boulevards filled with shade and resting birds instead of bare gray concrete reflecting summer heat. When an intense storm finally hits, each small patch holds back thousands of liters, buying crucial time for older drainage tunnels downhill.\n\nAdopting the approach naturally demands patience, maintenance budgets, and close cooperation between road engineers and park departments. Porous pavements must be swept periodically so dirt and autumn leaves do not clog tiny gaps, and older dense neighborhoods often retrofit only one block at a time during scheduled pipe upgrades. Nevertheless, planners argue those investments cost far less than repairing flooded hospitals, ruined storefronts, and halted transit lines every decade. Once the skies clear, the captured moisture gradually recharges underground aquifers and keeps urban trees healthy throughout dry summer heatwaves.'
        },
        {
          id: 'B1_e09_p4',
          title: 'How Plants Respond to Touch',
          topic: 'science',
          text: 'Because plants lack brains and visible muscles, people rarely think of them as sensitive organisms reacting actively to their surroundings. Nevertheless, botanical experiments demonstrate that many species detect even gentle physical contact with surprising precision. A classic example is the sensitive fern Mimosa pudica, whose delicate leaves fold tightly within seconds after a brush from a finger or gust of wind. Even ordinary garden plants respond slowly to repeated touching, such as steady coastal breezes: many grow shorter, thicker stems that resist snapping during winter gales.\n\nResearchers study these subtle reactions using time-lapse cameras, gentle mechanical arms, and tiny sensors pressed softly against stems. When a climbing vine brushes against a wooden trellis, cells on the touching side slow their stretching while cells on the opposite side keep growing normally, allowing the tendril to coil tightly around its support within hours. Other species react defensively to chewing insects; vibrating leaves caused by hungry caterpillars can trigger rapid chemical signals that make foliage taste bitter across nearby branches. Even raindrops striking tomato leaves can activate genes linked to fungus defense before damp spores settle deeply into tissue.\n\nUnderstanding plant touch sensitivity carries practical rewards beyond pure botanical curiosity. Greenhouse growers sometimes brush young seedlings gently with soft fabric bars or controlled fans so stems toughen naturally before moving outdoors into windy fields. That low-cost habit reduces crop losses without extra fertilizers or plastic stakes. Scientists believe chemical and electrical signals travel through plant tissues, allowing silent rooted life to adapt constantly to unpredictable mechanical forces.'
        },
        {
          id: 'B1_e09_p5',
          title: 'Nostalgia as a Mental Anchor',
          topic: 'psychology',
          text: 'A century ago, doctors routinely dismissed nostalgia as a discouraging symptom of homesickness that trapped minds unhelpfully in the past. Contemporary psychologists take a markedly warmer view after tracking how everyday memories influence emotional resilience. When people recall cherished family meals, childhood trips, or old friendships during stressful transitions—such as moving abroad or starting a demanding job—heart rates often grow steadier and feelings of loneliness decline.\n\nWhat distinguishes healthy nostalgia from painful regret is its bittersweet yet comforting balance. Participants in laboratory studies often report smiling first at familiar sensory triggers—the scent of roasting coffee, an old radio song, or a faded ticket stub tucked inside a jacket pocket. Although a touch of sadness sometimes surfaces because those moments cannot return exactly as they were, people typically finish remembering with stronger confidence and eagerness to call relatives or reach out to friends. In fact, brief nostalgic pauses frequently occur naturally when seasons change, milestones arrive, or daily routines shift unexpectedly.\n\nPsychologists now explore how thoughtfully revisiting meaningful memories can support wellbeing across different age groups. University counselors encourage homesick first-year students to share family recipes and favorite hometown playlists with new roommates, transforming solitary memories into bridges toward fresh friendships. Older adults living in care residences often brighten noticeably when music or photo albums spark lively storytelling afternoons across generations. Rather than encouraging unhealthy escape from reality, brief reflection reminds individuals that their lives possess continuity, meaning, and lasting social bonds. Consequently, researchers describe nostalgia not as weakness, but as a gentle psychological anchor that boosts optimism when facing an uncertain future.'
        },
        {
          id: 'B1_e09_p6',
          title: 'Textile Recycling Challenges',
          topic: 'environment',
          text: 'Dropping unwanted shirts into a colorful street donation bin feels effortless, yet surprisingly little discarded clothing actually gets recycled into fresh garments. The main obstacle lies hidden inside the fabric labels: modern sweaters and sportswear frequently blend cotton with stretchy synthetic fibers such as polyester and elastane. While pure cotton can be shredded and respun relatively easily, separating microscopic mixed threads requires complex chemical processes that remain costly at industrial scale. In addition, tiny metal zippers, plastic buttons, and printed logos must be removed before machines can handle the cloth.\n\nConsumer shopping habits deepen the bottleneck behind sorting warehouses every season. Fast-fashion stores release inexpensive new styles almost weekly, encouraging buyers to treat jackets and dresses as short-lived items worn only a handful of times. As sorting centers receive towering mountains of lightweight garments, manual workers can inspect only a small fraction for resale or careful repair. Items showing stains, broken seams, or worn elastic often travel thousands of miles to overseas secondhand markets, where local dumps still struggle to absorb overflowing textile piles that resist rotting for decades.\n\nNew sorting technologies offer cautious hope for tackling the backlog. Optical scanners mounted above conveyor belts now identify fabric compositions quickly using infrared light, helping automated arms group pure cotton, wool, and polyester far more accurately than human hands alone. Still, technology cannot easily salvage weak, cheaply spun yarns that break apart after minimal mechanical processing. Consequently, textile engineers increasingly urge fashion brands to design simpler single-fiber garments built first for long wear rather than quick disposal.'
        },
        {
          id: 'B1_e09_p7',
          title: 'Language Apps vs Real Conversations',
          topic: 'education',
          text: 'Gamified language apps have brought daily vocabulary practice within reach of millions, turning morning commutes into streaks of points, audio quizzes, and cheerful reminders. For absolute beginners memorizing core greetings and sentence patterns, such playful repetition clearly removes early intimidation and builds steady momentum. Nevertheless, applied linguists observe that tapping multiple-choice tiles rarely develops spontaneous speaking confidence under real social pressure. Natural conversations involve hesitation, unexpected jokes, background noise, and subtle cultural expressions that neat scripted exercises seldom imitate.\n\nWhy does that gap feel so startling the first time a learner travels abroad? Inside an app, the screen pauses patiently while you search for the right verb ending, offers helpful visual icons, and accepts predictable textbook replies. Real waiters, neighbors, and coworkers rarely wait silently through long calculations or repeat questions at uniform slow speed. Emotions shift mid-sentence, accents vary between towns, and polite phrasing changes depending on whether you are speaking to a close friend or a bus driver. As a result, learners who excel at maintaining long digital streaks sometimes freeze completely when ordering lunch aloud.\n\nEven so, experienced teachers strongly discourage deleting helpful study apps altogether. Short daily drills reinforce spelling, train the ear to recognize common rhythms, and keep motivation alive during busy workweeks when longer lessons feel impossible. The real breakthrough arrives once learners recognize what technology handles well and where human interaction becomes irreplaceable. Therefore, learners who advance fastest typically treat apps as a reliable warm-up tool while deliberately seeking live exchanges, conversation clubs, or tutors to stretch active fluency.'
        }
      ],
      questions: [
        {
          id: 'B1_e09_q01',
          paragraphId: 'B1_e09_p1',
          questionType: 'main_idea',
          prompt: 'What is the paragraph mainly about?',
          options: [
            'Why young employees dislike drinking coffee with experienced managers',
            'How reverse mentoring allows different generations to learn valuable skills from each other',
            'Why traditional companies are firing senior executives to hire digital experts',
            'How software tools eliminated conflict resolution completely inside offices',
            'Why newly hired graduates should avoid sharing opinions during meetings'
          ],
          answer: 'How reverse mentoring allows different generations to learn valuable skills from each other',
          hint: 'Read the contrast between senior insight and junior skill growth.',
          evidence: 'Senior leaders gain candid insight into emerging platforms and younger employee expectations, whereas junior staff learn strategic judgment, conflict resolution, and long-term career navigation from seasoned mentors.',
          explanation: 'The writer explains how two-way mentoring benefits both younger and older colleagues while fostering mutual respect.'
        },
        {
          id: 'B1_e09_q02',
          paragraphId: 'B1_e09_p1',
          questionType: 'vocabulary',
          prompt: 'The word "candid" in the fourth sentence is closest in meaning to:',
          options: [
            'secret and coded',
            'hesitant and vague',
            'formal and distant',
            'rare and expensive',
            'honest and direct'
          ],
          answer: 'honest and direct',
          hint: 'Think about what executives rarely hear during stiff formal meetings.',
          evidence: 'Senior leaders gain candid insight into emerging platforms and younger employee expectations',
          explanation: '"Candid" means open, frank, and honest feedback free from awkward filtering.'
        },
        {
          id: 'B1_e09_q03',
          paragraphId: 'B1_e09_p2',
          questionType: 'detail',
          prompt: 'How do lime clasts help Roman concrete stay intact when small cracks appear?',
          options: [
            'They dissolve immediately and release volcanic dust onto passing ships',
            'They turn white to warn Roman builders where bridges need painting',
            'They react with seeping rainwater and recrystallize to seal fractures',
            'They absorb winter frost so modern trucks drive more smoothly',
            'They replace the surrounding stone pillars whenever storms hit harbors'
          ],
          answer: 'They react with seeping rainwater and recrystallize to seal fractures',
          hint: 'Read the fourth sentence describing moisture inside hairline cracks.',
          evidence: 'when hairline cracks form and rainwater seeps inward, those lime pockets react with moisture and recrystallize, automatically sealing small fractures before structural failure spreads.',
          explanation: 'Moisture triggers a recrystallization reaction inside the lime pockets that fills small cracks automatically.'
        },
        {
          id: 'B1_e09_q04',
          paragraphId: 'B1_e09_p2',
          questionType: 'inference',
          prompt: 'What does the final sentence imply about modern concrete engineers?',
          options: [
            'They plan to abandon all bridges in favor of wooden piers',
            'They claim Roman domes lasted solely because traffic did not exist',
            'They believe volcanic ash can only be found underwater near Rome',
            'They are studying ancient techniques to reduce cracks and environmental impact today',
            'They stopped using microscopic imaging after uncovering lime clasts'
          ],
          answer: 'They are studying ancient techniques to reduce cracks and environmental impact today',
          hint: 'Check what materials scientists hope adapted recipes will achieve.',
          evidence: 'Today, materials scientists are testing adapted recipes to make modern construction both greener and longer lasting.',
          explanation: 'Adapting Roman chemistry aims to improve both durability and sustainability in contemporary building.'
        },
        {
          id: 'B1_e09_q05',
          paragraphId: 'B1_e09_p3',
          questionType: 'purpose',
          prompt: 'Why does the author compare traditional pavement with "sponge cities"?',
          options: [
            'To contrast hard surfaces that trap floodwater with designs that soak it up safely',
            'To argue that underground subways should be converted into swimming pools',
            'To criticize gravel mining companies working near dry parks',
            'To show that asphalt costs far less to repair after heavy snowstorms',
            'To prove that climate change only affects cities without large rivers'
          ],
          answer: 'To contrast hard surfaces that trap floodwater with designs that soak it up safely',
          hint: 'Focus on the phrase "absorb rather than repel rain".',
          evidence: 'urban designers are embracing the concept of sponge cities, reshaping surfaces to absorb rather than repel rain.',
          explanation: 'The sponge metaphor clarifies the shift from blocking water toward absorbing and reusing it.'
        },
        {
          id: 'B1_e09_q06',
          paragraphId: 'B1_e09_p3',
          questionType: 'true_false',
          prompt: 'Which statement is TRUE about sponge city features according to the paragraph?',
          options: [
            'Porous sidewalks trap rainwater permanently on top of busy streets',
            'Underground drains completely replace the need for gravel beds',
            'Sunken neighborhood gardens cause subway stations to flood faster',
            'Wetland parks are designed to remain completely dry during severe storms',
            'Stored rainwater eventually helps refill underground water supplies and nourish trees'
          ],
          answer: 'Stored rainwater eventually helps refill underground water supplies and nourish trees',
          hint: 'Read the final sentence beginning with "Once the skies clear".',
          evidence: 'the captured moisture gradually recharges underground aquifers and keeps urban trees healthy throughout dry summer heatwaves.',
          explanation: 'Captured runoff slowly restores aquifers and sustains urban trees in hot dry spells.'
        },
        {
          id: 'B1_e09_q07',
          paragraphId: 'B1_e09_p4',
          questionType: 'reference',
          prompt: 'In the third sentence, what does "whose" refer to?',
          options: [
            'botanical experiments',
            'the sensitive fern Mimosa pudica',
            'a gust of wind',
            'ordinary garden plants',
            'winter gales'
          ],
          answer: 'the sensitive fern Mimosa pudica',
          hint: 'Check which noun owns the delicate leaves that fold tightly.',
          evidence: 'A classic example is the sensitive fern Mimosa pudica, whose delicate leaves fold tightly within seconds after a brush from a finger or gust of wind.',
          explanation: '"Whose" introduces a clause describing the leaves of Mimosa pudica.'
        },
        {
          id: 'B1_e09_q08',
          paragraphId: 'B1_e09_p5',
          questionType: 'tone',
          prompt: 'How has the medical and psychological attitude toward nostalgia changed, according to the paragraph?',
          options: [
            'From dismissive criticism to warm recognition of its emotional benefits',
            'From neutral acceptance to strict medical warning',
            'From joyful celebration to fear of childhood memories',
            'From scientific curiosity to total lack of interest',
            'From nostalgic affection to bitter regret over modern stress'
          ],
          answer: 'From dismissive criticism to warm recognition of its emotional benefits',
          hint: 'Compare the first sentence ("dismissed nostalgia") with the second and final sentences.',
          evidence: 'doctors routinely dismissed nostalgia as a discouraging symptom of homesickness that trapped minds unhelpfully in the past. Contemporary psychologists take a markedly warmer view',
          explanation: 'Views shifted sharply from treating nostalgia as harmful homesickness to seeing it as a healthy anchor during transitions.'
        },
        {
          id: 'B1_e09_q09',
          paragraphId: 'B1_e09_p6',
          questionType: 'inference',
          prompt: 'What does the paragraph imply makes textile recycling much harder than people assume?',
          options: [
            'Donors refuse to drop old shirts inside colorful neighborhood bins',
            'Pure cotton melts permanently whenever it touches shredding machines',
            'Mixed-fiber fabrics and attached trims complicate industrial separation',
            'Fashion brands already stopped using polyester and elastane completely',
            'Metal zippers are far more valuable than wool sweaters in landfills'
          ],
          answer: 'Mixed-fiber fabrics and attached trims complicate industrial separation',
          hint: 'Combine sentences two through four about blended threads, zippers, buttons, and logos.',
          evidence: 'separating microscopic mixed threads requires complex chemical processes that remain costly at industrial scale. In addition, tiny metal zippers, plastic buttons, and printed logos must be removed before machines can handle the cloth.',
          explanation: 'Blended fibers and small non-fabric parts create costly processing barriers that limit actual recycling rates.'
        },
        {
          id: 'B1_e09_q10',
          paragraphId: 'B1_e09_p7',
          questionType: 'logical_next',
          prompt: 'What would the following paragraph most logically cover?',
          options: [
            'History of cheerful alarm ringtones invented in early mobile phones',
            'How smartphone manufacturers increase battery capacity for morning commutes',
            'Why traditional grammar textbooks banned colorful drawings decades ago',
            'Practical ways learners can transition smoothly from app exercises to real conversations',
            'Why tourists rarely visit conversation clubs during summer holidays'
          ],
          answer: 'Practical ways learners can transition smoothly from app exercises to real conversations',
          hint: 'Look at the closing recommendation for learners who advance fastest.',
          evidence: 'learners who advance fastest typically treat apps as a reliable warm-up tool while deliberately seeking live exchanges, conversation clubs, or tutors to stretch active fluency.',
          explanation: 'Showing concrete methods to bridge app warm-ups into live speaking naturally develops the concluding insight.'
        }
      ]
    },
    {
      id: 'B1_exam_10',
      examNumber: 10,
      level: 'B1',
      title: 'Exam 10: Balancing Progress',
      subtitle: 'Music algorithms, museum loans, airport design, feedback, star navigation, quiet parks, and citizen science.',
      difficulty: 'hard',
      optionCount: 5,
      paragraphs: [
        {
          id: 'B1_e10_p1',
          title: 'Algorithmic Playlists and Musical Taste',
          topic: 'technology',
          text: 'Music streaming algorithms excel at predicting what listeners want to hear next, studying skip rates, replay counts, and listening hours to construct seamless mood playlists. For busy fans, discovering fresh tracks effortlessly feels like magic compared with flipping nervously through plastic discs at a shop. Yet several music critics worry that extreme personalization quietly narrows cultural curiosity. When automated queues serve songs matching yesterday\'s preferences, surprising genres, challenging rhythms, and unfamiliar local artists rarely break through. True taste often grows from mild friction—hearing something puzzling on a friend\'s stereo or college radio before learning to appreciate it.\n\nThe subtle narrowing affects musicians just as deeply as listeners. Independent songwriters often feel subtle pressure to write catchy openings within the first ten seconds, fearful that listeners will tap skip before a slower melody unfolds and push the track down automated ranking lists. Over time, songs tailored to blend smoothly into background study or workout queues can begin sounding remarkably similar across borders. Even listeners who love discovering obscure jazz, traditional folk, or experimental electronics notice their home screens gradually repeating familiar moods instead of steering them toward genuinely bold leaps.\n\nTo push back gently against algorithmic comfort, curious fans are rediscovering older human pathways to music. Small online radio stations run by passionate hosts tell stories behind recordings, invite guest collectors, and weave wildly different eras into a single hour without tracking every click. Record newsletters, neighborhood live venues, and swapped playlists among friends reintroduce the joyful surprise of trusting another person\'s enthusiasm. Consequently, adventurous listeners increasingly mix smart recommendations with human-curated shows to keep discovery genuinely unpredictable.'
        },
        {
          id: 'B1_e10_p2',
          title: 'Museum Loans and Cultural Memory',
          topic: 'arts',
          text: 'World-famous museums house priceless sculptures, manuscripts, and textiles inside vast climate-controlled vaults, yet only a small fraction can fit inside public galleries at one time. Rather than leaving hidden treasures unseen in dark storage, many major institutions coordinate rotating loan agreements with regional museums and university galleries. These partnerships carry delicate logistical demands, requiring armored transport, strict humidity monitoring, and tailored insurance policies across borders. Nevertheless, the cultural payoff extends far beyond ticket revenue.\n\nCurators and conservators often spend more than a year preparing a single touring painting for its journey. Specialists inspect wood panels or fragile canvases under bright angled lamps, build cushioned wooden crates engineered to absorb road vibration, and travel directly alongside trucks or cargo planes as couriers. Once the crate arrives at a smaller host institution, teams allow the object a full day to adjust quietly to gallery air before hanging it under UV-filtered lighting. Many agreements also include knowledge sharing, giving local curators hands-on workshops in restoration techniques, catalog research, and accessible exhibition storytelling.\n\nCommunity response regularly reminds institutions why those careful months matter. Local schools plan science and history projects around visiting artifacts, and regional libraries host free evening talks connecting borrowed objects to neighborhood stories. Smaller galleries often see first-time visitors walk through their doors and stay curious long after the headline loan returns home to its permanent collection. When rural students or elderly neighbors view an original painting steps from home without affording an international flight, shared heritage feels vivid and accessible rather than locked inside distant capital cities.'
        },
        {
          id: 'B1_e10_p3',
          title: 'Airport Architecture and Traveler Stress',
          topic: 'travel',
          text: 'Few modern environments generate anxiety as reliably as a crowded airport terminal during delayed departures. Harsh overhead fluorescent bulbs, echoing announcements, and windowless corridors silently elevate heart rates long before boarding begins. Recognizing how strongly physical space shapes mood, contemporary architects are rethinking terminal layouts using practical insights from environmental psychology. Floor-to-ceiling glass walls admit shifting daylight so travelers stay oriented naturally, while timber ceilings and planted courtyards soften harsh noise across busy gates.\n\nFlow and predictability play an equally important role once passengers clear security checks. Long winding queues feel far more frustrating when travelers cannot see how close they are to the front desk or where departure boards appear next. Modern designs open wide sightlines straight toward gates, cluster quiet reading corners away from clattering food courts, and replace shouting PA speakers with softer localized zones near specific boarding doors. Even small touches—curved wooden seating, visible drinking fountains, and warm lamps—lower tension among parents soothing tired children or solo flyers worried about tight international connections.\n\nPassenger behavior shifts noticeably inside these calmer hubs. Travelers wander freely through landscaped gardens, drink coffee calmly near sunny windows, and respond with greater patience when airline agents announce minor schedule changes. Retail shops and cafes often report stronger satisfaction as well, because relaxed guests prefer pausing inside inviting spaces instead of rushing blindly toward the nearest bench. Clear color-coded signs reduce decision fatigue for tired visitors navigating unfamiliar languages. While design cannot eliminate sudden weather delays, calmer surroundings measurably turn tense waiting hours into far more tolerable journeys.'
        },
        {
          id: 'B1_e10_p4',
          title: 'Why Feedback Often Feels Personal',
          topic: 'workplace',
          text: 'Even constructive suggestions at work can trigger immediate defensiveness, causing thoughtful professionals to stop listening halfway through a performance review. Psychologists explain that the brain rarely separates criticism of a finished report from perceived threats to personal identity or social belonging. When phrasing sounds vague or judgmental—such as telling someone they "lack leadership"—the listener spends mental energy preparing excuses instead of considering practical improvements.\n\nTiming, privacy, and everyday trust shape how any hard message lands. Delivering sharp comments publicly during a crowded team call almost guarantees embarrassment, regardless of how well-meaning the speaker feels. Even well-intentioned written emails can misfire easily because flat text strips away facial warmth, leaving readers guessing whether a short note signals mild irritation or routine haste. By contrast, brief private check-ins held regularly throughout the year lower emotional stakes dramatically, turning adjustment into an ordinary professional habit rather than an annual ambush.\n\nTone and shared problem-solving matter most once both people sit down together. Asking curious questions first lets the employee explain hidden obstacles—like delayed supplier files or unclear priorities—that managers may never have spotted from afar. When criticism arrives balanced with honest recognition of what already went well, listeners keep their defenses lowered and stay eager to experiment with fresh methods. Conversely, effective managers anchor feedback to specific observable moments, explain the concrete impact on a project, and invite the employee to propose next steps together. Shifting focus from personal traits to shared goals transforms uncomfortable conversations into productive coaching rather than silent resentment.'
        },
        {
          id: 'B1_e10_p5',
          title: 'The Lost Art of Celestial Navigation',
          topic: 'history',
          text: 'Long before satellites orbited overhead, Polynesian voyagers and European sailors crossed vast, featureless oceans by reading subtle clues written in sky and water. Using brass sextants, memorized star charts, and careful observations of ocean swells and drifting cloud reflections, navigators tracked direction across thousands of open miles without seeing land for weeks. This demanding mastery required years of apprenticeship because miscalculating a single angle or ignoring shifting currents could push vessels dangerously off course.\n\nDifferent seafaring traditions built remarkably diverse mental maps of the open sea. European mariners relied heavily on printed tables, magnetic compasses, and precise marine clocks that helped determine east-west position relative to fixed ports. Pacific island wayfinders, meanwhile, trained without metal instruments at all, lying quietly inside wooden canoes to feel how distant atolls bent rolling waves beneath the hull. Watching where seabirds flew at dusk revealed nearby nesting islands well before palm trees poked above the flat horizon. Senior navigators passed those subtle observations down through rhythmic chants and evening storytelling so critical routes survived intact across generations.\n\nModern society depends deeply on invisible radio waves beamed from orbiting clocks miles above the clouds. That effortless accuracy allows cargo ships, fishing boats, and rescue helicopters to coordinate within meters even through blinding fog. Yet experts remain uneasy about losing direct physical intuition for weather, wind, and stars altogether. Modern GPS units certainly save lives and simplify shipping schedules worldwide. Even so, naval academies still teach basic star navigation as an essential backup, aware that fragile electronics can fail abruptly during fierce storms or power outages.'
        },
        {
          id: 'B1_e10_p6',
          title: 'Quiet Parks in Loud Metropolises',
          topic: 'urban life',
          text: 'When urban planners measure public health, air quality and cycling infrastructure rightly claim headlines, yet chronic noise pollution rarely receives equal attention. Constant rumble from highways, sirens, and construction drills gradually raises stress hormones and fragments restorative sleep even for residents who believe they have adapted to city roar. In response, conservation groups have begun mapping and protecting rare urban quiet zones inside large wooded parks and sheltered courtyards. Acoustic barriers of dense evergreen trees, lower speed limits nearby, and limits on motorized garden tools preserve pockets where birdsong outweighs engines.\n\nScientific monitoring explains why even brief visits to quieter corners deliver measurable relief. Heart rate variability improves, tense shoulder muscles soften, and children studying nearby show steadier reading concentration compared with peers exposed to roaring intersections all afternoon. Wildlife responds dramatically as well: urban songbirds sometimes sing at exhausting higher pitches simply to be heard over rush-hour trucks, yet protected quiet meadows let them communicate naturally and raise chicks more successfully. Finding true silence inside a thriving capital may sound unrealistic, so preservationists focus on keeping average background levels gentle enough for natural acoustic textures—rustling leaves, trickling fountains, distant footsteps—to shine through.\n\nCreating more of these restorative pockets requires thoughtful choices rather than expensive land purchases. Simple measures like quieter asphalt textures, electric delivery vans, and car-free footpaths near schools sharply lower everyday hum across dense blocks. Some cities now publish online maps guiding exhausted commuters straight toward verified calm benches during short lunch breaks. Researchers emphasize that quietness is not a luxury reserved for remote mountains, but an essential civic resource benefiting dense neighborhoods daily.'
        },
        {
          id: 'B1_e10_p7',
          title: 'Citizen Science and Bird Counts',
          topic: 'science',
          text: 'Professional biologists cannot possibly monitor every forest, backyard, and coastline across an entire continent simultaneously. To bridge that vast geographical gap, universities increasingly partner with ordinary volunteers through structured citizen science projects. Each winter and spring, tens of thousands of amateur birdwatchers spend twenty minutes logging bird species spotted near garden feeders or local neighborhood ponds via simple smartphone apps. Although individual checklists occasionally contain minor misidentifications, researchers apply statistical filters and cross-check unusual reports with photographs to protect data accuracy.\n\nModern mobile apps have lowered the entry barrier dramatically for curious beginners. Users no longer need bulky field guides or handwritten postal forms to contribute meaningful observations; sound-recognition tools help newcomers distinguish unfamiliar warblers while GPS stamps automatically record time and habitat details. Teachers frequently invite middle-school classes to join seasonal counts, turning ordinary schoolyards into active field stations where students learn patience, careful note-taking, and respect for local biodiversity. Retirees, urban balcony gardeners, and weekend hikers alike take quiet pride knowing their morning walk feeds real peer-reviewed ecology studies.\n\nThat vast human network also helps uncover urgent local trends before they vanish unnoticed beneath broader national averages. A sudden drop in swallows around one wetland or an unusually early robin arrival in a chilly northern town quickly lights up regional dashboards, prompting targeted follow-up visits by trained scientists. When communities collect evidence side by side with universities, residents often become stronger advocates for preserving healthy parks and dark migratory skies. Over decades, these massive crowd-sourced records reveal subtle shifts in migration timing and declining populations early enough for conservation teams to protect threatened nesting habitats.'
        }
      ],
      questions: [
        {
          id: 'B1_e10_q01',
          paragraphId: 'B1_e10_p1',
          questionType: 'main_idea',
          prompt: 'What tension does the paragraph examine regarding streaming algorithms?',
          options: [
            'They charge double subscriptions whenever listeners skip unfamiliar tracks',
            'They intentionally erase replay histories from independent local musicians',
            'They forbid human DJs from broadcasting music on college radio stations',
            'Their effortless convenience can reduce exposure to surprising and diverse music',
            'They function far more accurately inside old plastic record shops'
          ],
          answer: 'Their effortless convenience can reduce exposure to surprising and diverse music',
          hint: 'Balance the opening praise with the worry introduced by "Yet several music critics worry".',
          evidence: 'Yet several music critics worry that extreme personalization quietly narrows cultural curiosity. When automated queues serve songs matching yesterday\'s preferences, surprising genres, challenging rhythms, and unfamiliar local artists rarely break through.',
          explanation: 'The writer contrasts convenient personalization with the risk of limiting musical discovery and variety.'
        },
        {
          id: 'B1_e10_q02',
          paragraphId: 'B1_e10_p1',
          questionType: 'vocabulary',
          prompt: 'In the fifth sentence, "mild friction" most nearly refers to:',
          options: [
            'damaging a physical plastic disc inside a stereo',
            'arguing angrily with friends over playlist subscriptions',
            'encountering slightly unfamiliar or challenging sounds at first',
            'struggling to adjust smartphone speaker volume outdoors',
            'paying extra fees to access live human-curated radio shows'
          ],
          answer: 'encountering slightly unfamiliar or challenging sounds at first',
          hint: 'Read the explanation directly after the dash.',
          evidence: 'True taste often grows from mild friction—hearing something puzzling on a friend\'s stereo or college radio before learning to appreciate it.',
          explanation: 'Here "mild friction" figuratively means the gentle surprise or challenge of hearing unfamiliar music outside one\'s comfort zone.'
        },
        {
          id: 'B1_e10_q03',
          paragraphId: 'B1_e10_p2',
          questionType: 'inference',
          prompt: 'What can be inferred about most artworks owned by world-famous museums?',
          options: [
            'Many remain in storage because gallery floor space cannot display everything at once',
            'They are sold secretly at regional university auctions every winter',
            'They survive safely without humidity monitoring inside local schools',
            'They attract more international tourists when locked inside dark vaults',
            'They can only be insured inside distant capital cities'
          ],
          answer: 'Many remain in storage because gallery floor space cannot display everything at once',
          hint: 'Read the first sentence closely.',
          evidence: 'only a small fraction can fit inside public galleries at one time.',
          explanation: 'If only a small fraction fits on display, most museum holdings remain stored behind the scenes unless loaned out.'
        },
        {
          id: 'B1_e10_q04',
          paragraphId: 'B1_e10_p2',
          questionType: 'purpose',
          prompt: 'Why does the author list "armored transport, strict humidity monitoring, and tailored insurance policies"?',
          options: [
            'To prove that university galleries should never borrow historical objects',
            'To suggest rural students damage delicate paintings more often than tourists',
            'To advertise specialized shipping companies operating across borders',
            'To explain why regional museum ticket prices exceed capital city rates',
            'To emphasize the serious logistical challenges behind loan partnerships before noting their value'
          ],
          answer: 'To emphasize the serious logistical challenges behind loan partnerships before noting their value',
          hint: 'Look at the linker "Nevertheless" starting the next sentence.',
          evidence: 'These partnerships carry delicate logistical demands, requiring armored transport, strict humidity monitoring, and tailored insurance policies across borders. Nevertheless, the cultural payoff extends far beyond ticket revenue.',
          explanation: 'Listing the heavy logistical requirements makes the cultural payoff that follows more compelling and balanced.'
        },
        {
          id: 'B1_e10_q05',
          paragraphId: 'B1_e10_p3',
          questionType: 'detail',
          prompt: 'Which architectural feature is mentioned specifically to reduce noise inside busy airport gates?',
          options: [
            'Fluorescent overhead bulbs glowing along windowless halls',
            'Timber ceilings and planted courtyards',
            'Color-coded directional signs hung beside ticket counters',
            'Echoing loudspeakers repeated every five minutes',
            'Thick steel shutters blocking natural daylight at sunrise'
          ],
          answer: 'Timber ceilings and planted courtyards',
          hint: 'Scan the fourth sentence for what softens harsh noise.',
          evidence: 'while timber ceilings and planted courtyards soften harsh noise across busy gates.',
          explanation: 'Wood ceilings and indoor greenery help absorb and soften loud terminal sounds.'
        },
        {
          id: 'B1_e10_q06',
          paragraphId: 'B1_e10_p3',
          questionType: 'true_false',
          prompt: 'Which statement is NOT true according to the paragraph?',
          options: [
            'Daylight through glass walls helps keep passengers naturally oriented',
            'Clear signs help tired travelers cope with unfamiliar languages',
            'Calmer airport architecture can completely prevent weather-related flight delays',
            'Windowless corridors and echoing announcements can increase traveler stress',
            'Environmental psychology now informs how architects redesign modern terminals'
          ],
          answer: 'Calmer airport architecture can completely prevent weather-related flight delays',
          hint: 'Check the opening clause of the final sentence.',
          evidence: 'While design cannot eliminate sudden weather delays, calmer surroundings measurably turn tense waiting hours into far more tolerable journeys.',
          explanation: 'The text explicitly notes design cannot eliminate weather delays, only make waiting calmer.'
        },
        {
          id: 'B1_e10_q07',
          paragraphId: 'B1_e10_p4',
          questionType: 'reference',
          prompt: 'In the final sentence, what does the transition "Shifting focus from personal traits to shared goals" refer back to?',
          options: [
            'Focusing on specific observable moments, concrete impact, and joint next steps',
            'Preparing excuses while feeling judged during a vague review',
            'Avoiding uncomfortable performance conversations altogether',
            'Hiring external psychologists to replace department managers',
            'Sending anonymous critical emails rather than holding live reviews'
          ],
          answer: 'Focusing on specific observable moments, concrete impact, and joint next steps',
          hint: 'Read the sentence immediately before the final sentence.',
          evidence: 'effective managers anchor feedback to specific observable moments, explain the concrete impact on a project, and invite the employee to propose next steps together. Shifting focus from personal traits to shared goals transforms uncomfortable conversations into productive coaching rather than silent resentment.',
          explanation: 'The closing phrase summarizes the constructive method detailed in the preceding sentence.'
        },
        {
          id: 'B1_e10_q08',
          paragraphId: 'B1_e10_p5',
          questionType: 'inference',
          prompt: 'Why do naval academies continue teaching celestial navigation despite accurate GPS technology?',
          options: [
            'Satellite networks turn off completely every winter across open oceans',
            'Apprentices find star charts far easier to learn than pressing GPS buttons',
            'Modern shipping companies ban digital maps to honor ancient voyagers',
            'Brass sextants calculate storm speeds faster than computerized forecasts',
            'Electronic tools can fail unexpectedly, so sailors still need reliable non-digital backup skills'
          ],
          answer: 'Electronic tools can fail unexpectedly, so sailors still need reliable non-digital backup skills',
          hint: 'Read the final sentence after "as an essential backup".',
          evidence: 'naval academies still teach basic star navigation as an essential backup, aware that fragile electronics can fail abruptly during fierce storms or power outages.',
          explanation: 'Relying solely on electronics poses danger if storms or outages knock out GPS devices.'
        },
        {
          id: 'B1_e10_q09',
          paragraphId: 'B1_e10_p6',
          questionType: 'tone',
          prompt: 'Which best captures the author\'s tone toward urban quiet zones?',
          options: [
            'Mocking and indifferent',
            'Hesitant and pessimistic about city trees',
            'Cold and purely mathematical',
            'Concerned yet constructive and advocating',
            'Nostalgic for life without modern transportation'
          ],
          answer: 'Concerned yet constructive and advocating',
          hint: 'Notice how the author highlights health harm from noise and champions quietness as "an essential civic resource".',
          evidence: 'Researchers emphasize that quietness is not a luxury reserved for remote mountains, but an essential civic resource benefiting dense neighborhoods daily.',
          explanation: 'The author raises concern over ignored noise harm while constructively advocating quiet parks as necessary urban infrastructure.'
        },
        {
          id: 'B1_e10_q10',
          paragraphId: 'B1_e10_p7',
          questionType: 'logical_next',
          prompt: 'What would the following paragraph most likely describe?',
          options: [
            'How smartphone camera lenses are polished inside manufacturing plants',
            'A specific endangered bird species saved partly thanks to citizen-science tracking data',
            'Why winter bird feeders attract squirrels away from apartment balconies',
            'The biography of a sailor who mapped Pacific islands using ocean swells',
            'How universities grade final exams in introductory statistics lectures'
          ],
          answer: 'A specific endangered bird species saved partly thanks to citizen-science tracking data',
          hint: 'Look at the final phrase: "early enough for conservation teams to protect threatened nesting habitats".',
          evidence: 'these massive crowd-sourced records reveal subtle shifts in migration timing and declining populations early enough for conservation teams to protect threatened nesting habitats.',
          explanation: 'Giving a concrete conservation success story naturally illustrates the real-world impact introduced at the close.'
        }
      ]
    }
  ]
};

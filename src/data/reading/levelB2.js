export const LEVEL_B2 = {
  id: 'B2',
  order: 4,
  cefrBadge: 'B2',
  title: 'B2 — Upper-Intermediate Reading',
  shortDesc:
    'Analytical essays and reports focusing on author attitude, implied claims, and nuanced phrasing.',
  estimatedReadMin: 7,
  lesson: {
    overview:
      'At B2 level, reading moves beyond locating explicit facts to evaluating how an author argues, qualifies claims, and shapes reader expectations. Passages frequently introduce a common view before refining or overturning it with hedging language, subtle contrasts, and precise academic vocabulary. Strong B2 readers track both the main line of reasoning and the signals that reveal attitude, scope, and logical progression.',
    strategies: [
      {
        title: 'Separate Claim, Evidence, and Concession',
        explanation:
          'Upper-intermediate essays rarely state a single opinion from start to finish. Authors often concede a partial truth before presenting their central argument, so you must identify which clause carries the writer\'s real stance and which merely acknowledges an opposing view.',
        steps: [
          'Circle concession markers such as "albeit", "while", "admittedly", and "even though".',
          'Label each sentence mentally as background, counter-view, main claim, or supporting evidence.',
          'When answering main idea or attitude questions, prioritize the main clause introduced after a contrast pivot.',
        ],
        examples: [
          {
            en: 'Although digital maps eliminate the need to fold bulky paper sheets, they can weaken our intuitive sense of neighborhood layout.',
            tr: 'Dijital haritalar hacimli kağıt haritaları katlama ihtiyacını ortadan kaldırsa da, mahalle düzenine dair sezgisel algımızı zayıflatabilir.',
          },
          {
            en: 'The reform reduced administrative delays; nonetheless, frontline staff reported heavier caseloads within six months.',
            tr: 'Reform idari gecikmeleri azalttı; buna rağmen sahadaki personel altı ay içinde daha ağır iş yükü bildirdi.',
          },
        ],
      },
      {
        title: 'Decode Hedging and Author Attitude',
        explanation:
          'Analytical writers avoid sweeping claims unless they have airtight proof. Modals, adverbs, and reporting verbs such as "may", "tends to", "ostensibly", "argues", and "remains debatable" signal how strongly the writer endorses a point.',
        steps: [
          'Notice whether the author attributes a claim to someone else ("critics contend") or states it directly.',
          'Highlight qualifiers like "largely", "occasionally", "under certain conditions", or "scarcely".',
          'Eliminate answer choices that exaggerate a cautious statement into an absolute rule ("always", "proves", "never").',
        ],
        examples: [
          {
            en: 'Early trials suggest that flexible scheduling may curb burnout, though the evidence remains too narrow for sweeping mandates.',
            tr: 'İlk denemeler esnek çalışma düzeninin tükenmişliği azaltabileceğini gösteriyor; ancak kanıtlar kapsamlı zorunluluklar için hâlâ fazla sınırlı.',
          },
          {
            en: 'Rather than solving congestion, wider roads frequently postpone it by attracting additional drivers.',
            tr: 'Genişletilen yollar trafiği çözmek yerine ek sürücüler çekerek sorunu sıklıkla erteler.',
          },
        ],
      },
      {
        title: 'Infer Meaning from Collocation and Contrast',
        explanation:
          'When you meet an unfamiliar B2 word or idiom, resisting a wild guess matters more than memorizing rare definitions. Look at the surrounding tone, parallel phrasing, and structural contrast to narrow the word down to its exact function in the sentence.',
        steps: [
          'Replace the target word with a blank and read the sentences immediately before and after it.',
          'Check whether a linker signals similarity (positive/negative match) or opposition (opposite charge).',
          'Test each option back inside the original sentence to verify both meaning and grammatical fit.',
        ],
        examples: [
          {
            en: 'Far from being a fleeting novelty, community tool libraries have become an enduring fixture of urban neighborhoods.',
            tr: 'Geçici bir yenilik olmaktan çok uzak olan topluluk alet kütüphaneleri, kent mahallelerinin kalıcı bir parçası haline geldi.',
          },
          {
            en: 'Because the guidelines were phrased in ambiguous terms, regional offices interpreted them inconsistently.',
            tr: 'Yönergeler muğlak ifadelerle yazıldığı için bölge ofisleri bunları tutarsız biçimde yorumladı.',
          },
        ],
      },
      {
        title: 'Track Coherence and Reference Chains',
        explanation:
          'Dense paragraphs compress complex ideas into short labels like "this shift", "such reluctance", or "the latter". Tracing these backward links keeps you from losing track of cause and effect and makes logical-next-sentence questions straightforward.',
        steps: [
          'Whenever you see "this", "these", "such", or "its", pause and name the exact phrase it summarizes.',
          'Look at the final sentence of a paragraph to detect whether it ends with a limitation, a recommendation, or a new question.',
          'Choose continuation options that match both the topic and the logical direction set by that closing sentence.',
        ],
        examples: [
          {
            en: 'Municipalities often celebrate pilot projects without funding their upkeep. This oversight explains why promising initiatives quietly stall.',
            tr: 'Belediyeler çoğu zaman pilot projelerin bakım maliyetini fonlamadan bunları kutlar. Bu ihmal, umut vaat eden girişimlerin neden sessizce durduğunu açıklar.',
          },
          {
            en: 'Two factors shaped the downturn: tighter credit and falling household confidence. The latter proved far harder to reverse.',
            tr: 'Gerilemeyi iki etken şekillendirdi: sıkılaşan kredi koşulları ve düşen hane halkı güveni. İkincisini tersine çevirmek çok daha zor oldu.',
          },
        ],
      },
    ],
    questionTypeGuide: [
      {
        type: 'main_idea',
        title: 'Main Idea & Central Claim',
        howToSpot:
          'Prompts ask for the "central point", "primary argument", "best title", or "overall focus" of the paragraph.',
        howToSolve:
          'Synthesize the opening frame and the concluding pivot. Reject options that are merely one example or broaden the claim beyond the text.',
      },
      {
        type: 'inference',
        title: 'Implied Meaning & Inference',
        howToSpot:
          'Look for verbs like "suggests", "implies", "can be inferred", or "most likely agrees".',
        howToSolve:
          'Combine two stated facts without adding outside assumptions. The right answer must be logically supported even though it is paraphrased rather than copied.',
      },
      {
        type: 'vocabulary',
        title: 'Vocabulary & Nuance in Context',
        howToSpot:
          'Prompts quote a word or short phrase and ask what it "most closely means" or "conveys" in the passage.',
        howToSolve:
          'Substitute each option back into the sentence. Watch out for common secondary meanings that beat the textbook dictionary sense.',
      },
      {
        type: 'purpose',
        title: 'Rhetorical Purpose',
        howToSpot:
          'Prompts ask "Why does the author mention...?" or "What is the function of the sentence about...?"',
        howToSolve:
          'Read the sentence immediately before the target detail. Focus on the action verb in each option (illustrate, challenge, qualify, concede, contrast).',
      },
      {
        type: 'tone',
        title: 'Author Attitude & Tone',
        howToSpot:
          'Look for "attitude toward", "tone of the passage", or adjectives such as "cautious", "skeptical", "pragmatic", or "dismissive".',
        howToSolve:
          'Collect evaluative adjectives, adverbs, and hedging phrases. Distinguish measured skepticism from outright hostility, and cautious optimism from blind praise.',
      },
      {
        type: 'true_false',
        title: 'Statement Verification (True / Not True)',
        howToSpot:
          'Prompts ask which statement "is supported", "is NOT supported", or "contradicts the paragraph".',
        howToSolve:
          'Verify every detail independently: subject, quantity, timeframe, cause-effect direction, and degree of certainty. A single swapped quantifier ruins a distractor.',
      },
      {
        type: 'logical_next',
        title: 'Logical Continuation',
        howToSpot:
          'Prompts ask what the paragraph "would most logically discuss next" or which sentence "best follows".',
        howToSolve:
          'Anchor your choice to the final sentence. If it introduces a problem, expect responses or trade-offs; if it mentions a second factor, expect that factor to be unpacked.',
      },
    ],
    workedExample: {
      title: 'The Limits of Workplace Metrics',
      text: 'Many organizations assume that replacing subjective performance reviews with quantitative dashboards automatically produces fairer evaluations. Clear numbers do curb personal favoritism, albeit only for tasks that can be counted reliably. When staff realize that promotion depends on easily tallied outputs, they predictably neglect quieter duties such as mentoring junior colleagues or flagging long-term risks. Consequently, a system designed to reward effectiveness may inadvertently distort the very cooperation it relies upon.',
      textTr:
        'Birçok kurum, öznel performans değerlendirmelerini nicel göstergelerle değiştirmenin otomatik olarak daha adil sonuçlar üreteceğini varsayar. Net sayılar kişisel kayırmacılığı gerçekten sınırlar, ancak bu yalnızca güvenilir biçimde sayılabilen görevler için geçerlidir. Çalışanlar terfinin kolayca ölçülebilen çıktılara bağlı olduğunu fark ettiğinde, genç meslektaşlara rehberlik etmek veya uzun vadeli risklere dikkat çekmek gibi daha sessiz görevleri tahmin edilebilir şekilde ihmal ederler. Dolayısıyla etkililiği ödüllendirmek üzere tasarlanan bir sistem, dayandığı iş birliğini istemeden bozabilir.',
      question:
        'Which statement best captures the author\'s attitude toward quantitative performance dashboards?',
      options: [
        'They eliminate every form of unfairness in modern workplaces.',
        'They offer genuine benefits for measurable tasks yet carry unintended behavioral costs.',
        'They should be banned immediately because employees refuse to follow them.',
        'They work only when companies stop promoting junior staff members.',
        'They are less reliable than informal gossip between managers.',
      ],
      answer:
        'They offer genuine benefits for measurable tasks yet carry unintended behavioral costs.',
      walkthrough:
        'Notice the concession in sentence 2: "Clear numbers do curb personal favoritism, albeit only for tasks that can be counted reliably." This rules out total rejection (options C and E). Sentence 3 explains the unintended behavioral shift (neglecting mentoring and risk reporting), and "Consequently" seals the balanced critique. Option A overstates the benefit by saying "every form of unfairness", and Option D invents an unrelated condition. Only Option B mirrors both the acknowledged upside and the unintended trade-off.',
    },
    keyLinkers: [
      {
        word: 'nonetheless',
        role: 'Strong concession / contrast',
        example:
          'The bridge retrofit exceeded its original budget; nonetheless, engineers rated it vital for seismic safety.',
        tr: 'Köprü güçlendirme çalışması başlangıç bütçesini aştı; buna rağmen mühendisler bunu deprem güvenliği açısından hayati değerlendirdi.',
      },
      {
        word: 'consequently',
        role: 'Logical result / effect',
        example:
          'Ticket prices doubled overnight; consequently, off-peak ridership fell by nearly a third.',
        tr: 'Bilet fiyatları bir gecede iki katına çıktı; dolayısıyla yoğun olmayan saatlerdeki yolcu sayısı neredeyse üçte bir düştü.',
      },
      {
        word: 'conversely',
        role: 'Mirror-image opposition',
        example:
          'Compact cities shorten average commutes; conversely, sprawling suburbs force residents to rely heavily on private cars.',
        tr: 'Kompakt şehirler ortalama işe gidip gelme sürelerini kısaltır; tersine, yayılmış banliyöler sakinleri özel araçlara büyük ölçüde bağımlı kılar.',
      },
      {
        word: 'moreover',
        role: 'Reinforcing additional argument',
        example:
          'Street trees cool sidewalks during heatwaves; moreover, their roots help absorb sudden stormwater runoff.',
        tr: 'Sokak ağaçları sıcak hava dalgalarında kaldırımları serinletir; üstelik kökleri ani yağmur suyu akışını emmeye yardımcı olur.',
      },
      {
        word: 'by contrast',
        role: 'Sharp comparison between two groups or cases',
        example:
          'Print subscribers tend to read full investigations; by contrast, social-media visitors often stop at the headline.',
        tr: 'Basılı yayın aboneleri araştırmaların tamamını okuma eğilimindedir; buna karşılık sosyal medya ziyaretçileri çoğu zaman başlıkta durur.',
      },
      {
        word: 'albeit',
        role: 'Narrowing concession ("even though / though limited to")',
        example:
          'The treaty lowered industrial emissions, albeit far more slowly than climate scientists had urged.',
        tr: 'Antlaşma endüstriyel emisyonları düşürdü, gerçi bu iklim bilimcilerin çağrılarından çok daha yavaş gerçekleşti.',
      },
    ],
    commonTraps: [
      {
        trap: 'Extreme Language Distortion',
        wrongApproach:
          'Selecting an option containing "always", "never", "solely", or "completely" because it matches the topic words.',
        rightApproach:
          'Check the strength of the author\'s wording. B2 passages usually qualify points with "often", "tend to", "partially", or "can".',
      },
      {
        trap: 'Word-Spotting Without Logic',
        wrongApproach:
          'Picking an answer simply because it repeats rare phrases lifted directly from the paragraph.',
        rightApproach:
          'Expect correct B2 answers to paraphrase the idea, while distractors often recycle exact vocabulary in a reversed or twisted claim.',
      },
      {
        trap: 'Confusing Counter-Argument With Author View',
        wrongApproach:
          'Treating an opinion introduced by "critics argue" or "many assume" as the writer\'s own conclusion.',
        rightApproach:
          'Always verify whether the following sentence endorses, refines, or dismantles the cited belief.',
      },
      {
        trap: 'Over-Inferring From Outside Knowledge',
        wrongApproach:
          'Choosing a factually plausible statement that feels true in real life even though the passage never implies it.',
        rightApproach:
          'Ask yourself which exact sentence in the paragraph forces that conclusion; if none does, eliminate the option.',
      },
    ],
    proTips: [
      'Read the first sentence, the final sentence, and every contrast linker before touching the questions to build a quick mental map.',
      'In tone questions, eliminate emotionally extreme adjectives like "furious" or "ecstatic" unless the passage genuinely displays that intensity.',
      'Verify every "NOT" or "EXCEPT" question by literally matching each wrong option to its supporting phrase in the text.',
      'Spend ten extra seconds checking pronoun referents ("it", "they", "this tendency") whenever a sentence feels dense or abstract.',
    ],
  },
  exams: [
    {
      id: 'B2_exam_01',
      examNumber: 1,
      level: 'B2',
      title: 'Exam 1: Everyday Trends & Decisions',
      subtitle:
        'Explore behavioral economics, urban micro-spaces, and the cognitive benefits of walking.',
      difficulty: 'beginner',
      optionCount: 4,
      paragraphs: [
        {
          id: 'B2_e01_p1',
          title: 'Why Free Trials Change Our Spending',
          topic: 'Economics',
          text: 'Subscription services rarely offer free trials purely out of generosity. Retailers rely on a well-documented habit known as status quo bias, meaning people prefer to leave existing arrangements alone rather than make an active change. Once a viewer spends a month saving favorite shows or customizing playlists, cancelling feels like losing something already owned. Even customers who initially planned to stop before the first bill often postpone the decision for weeks. Consequently, companies earn far higher retention rates from trial sign-ups than from standard monthly advertisements, albeit at the cost of providing several free weeks of access to newcomers.',
        },
        {
          id: 'B2_e01_p2',
          title: 'Pocket Parks in Dense Cities',
          topic: 'Urban Planning',
          text: 'When land prices climb in crowded metropolitan districts, building a sprawling public park becomes virtually impossible. In response, city planners increasingly create pocket parks—tiny green spaces tucked between office blocks, empty lots, or widened sidewalks. Although a single corner garden cannot replace a central park, networks of small shaded benches meaningfully lower summer surface temperatures and give commuters brief relief from traffic noise. Critics sometimes worry that privately managed pocket parks quietly discourage loitering by removing comfortable seating or closing gates early. Still, residents generally welcome these micro-spaces whenever municipalities guarantee open hours and reliable basic maintenance.',
        },
        {
          id: 'B2_e01_p3',
          title: 'How Short Walks Unlock Creativity',
          topic: 'Neuroscience',
          text: 'Psychologists studying creative problem-solving have long noticed that prolonged, rigid desk work does not always produce the sharpest or most flexible ideas. In controlled experiments, participants asked to brainstorm unusual uses for everyday objects generated significantly more original responses while walking than while sitting still. Interestingly, this boost appeared indoors on a plain treadmill as well as outdoors on a leafy path, suggesting that gentle physical movement itself plays a central role. Researchers caution, however, that walking helps far less with tasks demanding one single correct calculation. It seems to stimulate open-ended thinking rather than replace focused analytical revision.',
        },
      ],
      questions: [
        {
          id: 'B2_e01_q01',
          paragraphId: 'B2_e01_p1',
          questionType: 'main_idea',
          prompt: 'What is the main purpose of the paragraph?',
          options: [
            'To warn consumers that streaming platforms violate pricing regulations.',
            'To prove that traditional advertisements no longer reach younger viewers.',
            'To explain why free trials effectively turn newcomers into paying subscribers.',
            'To compare the monthly fees charged by major subscription retailers.',
          ],
          answer:
            'To explain why free trials effectively turn newcomers into paying subscribers.',
          hint: 'Look at how status quo bias and customization lead to the final sentence about retention rates.',
          evidence:
            'Consequently, companies earn far higher retention rates from trial sign-ups than from standard monthly advertisements',
          explanation:
            'The paragraph explains the psychological mechanism—status quo bias and a sense of ownership—that explains why free trials generate strong long-term customer retention.',
        },
        {
          id: 'B2_e01_q02',
          paragraphId: 'B2_e01_p1',
          questionType: 'vocabulary',
          prompt:
            'In the passage, the word "retention" is closest in meaning to:',
          options: [
            'Keeping existing customers subscribed over time.',
            'Lowering membership prices during slow seasons.',
            'Collecting detailed surveys from new users.',
            'Replacing older software with newer versions.',
          ],
          answer: 'Keeping existing customers subscribed over time.',
          hint: 'Connect "retention rates" with the earlier description of users who postpone cancelling.',
          evidence:
            'companies earn far higher retention rates from trial sign-ups than from standard monthly advertisements',
          explanation:
            'In a subscription context, "retention" refers to retaining—continuing to keep—customers who might otherwise cancel.',
        },
        {
          id: 'B2_e01_q03',
          paragraphId: 'B2_e01_p1',
          questionType: 'inference',
          prompt: 'What can be inferred about customers who customize playlists during a free trial?',
          options: [
            'They receive discounted billing after the trial period concludes.',
            'They are legally required to remain subscribed for one year.',
            'They rarely watch any of the shows they have saved.',
            'They feel a stronger psychological reluctance to cancel the service.',
          ],
          answer:
            'They feel a stronger psychological reluctance to cancel the service.',
          hint: 'Notice how saving shows changes what cancelling "feels like".',
          evidence:
            'Once a viewer spends a month saving favorite shows or customizing playlists, cancelling feels like losing something already owned.',
          explanation:
            'Investing time in personalization creates a feeling of ownership, making cancellation emotionally resemble a loss rather than a neutral stop.',
        },
        {
          id: 'B2_e01_q04',
          paragraphId: 'B2_e01_p1',
          questionType: 'purpose',
          prompt: 'Why does the author include the phrase "albeit at the cost of providing several free weeks of access"?',
          options: [
            'To argue that free trials bankrupt most subscription retailers.',
            'To acknowledge the short-term trade-off companies accept for stronger results.',
            'To introduce an unrelated historical example of retail marketing.',
            'To prove that advertisers prefer printed coupons over online campaigns.',
          ],
          answer:
            'To acknowledge the short-term trade-off companies accept for stronger results.',
          hint: 'Remember the narrowing role of "albeit" at the end of a positive result.',
          evidence:
            'albeit at the cost of providing several free weeks of access to newcomers.',
          explanation:
            'Using "albeit", the writer qualifies the success of free trials by noting the upfront expense of giving access without immediate payment.',
        },
        {
          id: 'B2_e01_q05',
          paragraphId: 'B2_e01_p2',
          questionType: 'detail',
          prompt: 'According to the paragraph, what makes large public parks difficult to build in dense districts?',
          options: [
            'Local residents refuse to walk across green spaces.',
            'Office workers prefer indoor shopping galleries.',
            'Traffic noise prevents trees from growing near streets.',
            'Rising land costs make acquiring large areas impractical.',
          ],
          answer:
            'Rising land costs make acquiring large areas impractical.',
          hint: 'Check the opening sentence for the economic obstacle.',
          evidence:
            'When land prices climb in crowded metropolitan districts, building a sprawling public park becomes virtually impossible.',
          explanation:
            'The passage directly ties the impossibility of sprawling parks in crowded cities to climbing land prices.',
        },
        {
          id: 'B2_e01_q06',
          paragraphId: 'B2_e01_p2',
          questionType: 'true_false',
          prompt: 'Which of the following is NOT supported by the paragraph?',
          options: [
            'Pocket parks can help reduce summer surface heat.',
            'Small green corners offer brief breaks from street noise.',
            'Every privately managed pocket park keeps its gates open all night.',
            'Public approval depends partly on open hours and basic upkeep.',
          ],
          answer:
            'Every privately managed pocket park keeps its gates open all night.',
          hint: 'Compare the claim about gates staying open all night with what critics specifically worry about.',
          evidence:
            'Critics sometimes worry that privately managed pocket parks quietly discourage loitering by removing comfortable seating or closing gates early.',
          explanation:
            'The text notes the opposite concern—that some privately managed pocket parks close gates early—so claiming they all stay open all night is false.',
        },
        {
          id: 'B2_e01_q07',
          paragraphId: 'B2_e01_p2',
          questionType: 'reference',
          prompt: 'What does the phrase "these micro-spaces" refer to in the final sentence?',
          options: [
            'Pocket parks inserted into small urban gaps.',
            'Major central parks located outside cities.',
            'Empty office blocks awaiting demolition.',
            'Privately owned parking garages.',
          ],
          answer: 'Pocket parks inserted into small urban gaps.',
          hint: 'Look back at the paragraph\'s core subject introduced in sentence 2.',
          evidence:
            'Still, residents generally welcome these micro-spaces whenever municipalities guarantee open hours and reliable basic maintenance.',
          explanation:
            '"These micro-spaces" summarizes the tiny urban pocket parks discussed throughout the paragraph.',
        },
        {
          id: 'B2_e01_q08',
          paragraphId: 'B2_e01_p3',
          questionType: 'inference',
          prompt: 'What does the treadmill finding imply about the source of the creative boost?',
          options: [
            'Seeing green scenery is strictly necessary for better ideas.',
            'Light physical motion alone contributes to divergent idea generation.',
            'Indoor gyms improve mathematics scores more than desks do.',
            'Only outdoor runners experience measurable cognitive benefits.',
          ],
          answer:
            'Light physical motion alone contributes to divergent idea generation.',
          hint: 'Compare the plain indoor treadmill with the leafy outdoor path.',
          evidence:
            'this boost appeared indoors on a plain treadmill as well as outdoors on a leafy path, suggesting that gentle physical movement itself plays a central role.',
          explanation:
            'Because creativity rose even without natural scenery on a plain treadmill, movement itself—not just nature—appears responsible.',
        },
        {
          id: 'B2_e01_q09',
          paragraphId: 'B2_e01_p3',
          questionType: 'tone',
          prompt: 'Which word best describes the researchers\' tone regarding walking and thinking?',
          options: [
            'Dismissive and skeptical.',
            'Measured and nuanced.',
            'Overly enthusiastic and uncritical.',
            'Angry and defensive.',
          ],
          answer: 'Measured and nuanced.',
          hint: 'Note how they pair positive findings with a clear limitation.',
          evidence:
            'Researchers caution, however, that walking helps far less with tasks demanding one single correct calculation.',
          explanation:
            'By highlighting a real benefit while carefully stating where walking does not apply, the tone is measured and nuanced.',
        },
        {
          id: 'B2_e01_q10',
          paragraphId: 'B2_e01_p3',
          questionType: 'logical_next',
          prompt: 'Which topic would most logically follow this paragraph?',
          options: [
            'Reasons why schools should eliminate all mathematics examinations.',
            'A history of early twentieth-century treadmill manufacturing.',
            'Strategies for reducing shoe wear during urban marathons.',
            'How companies might combine walking meetings for brainstorming with quiet desks for editing.',
          ],
          answer:
            'How companies might combine walking meetings for brainstorming with quiet desks for editing.',
          hint: 'Look at the final contrast between open-ended thinking and focused analytical revision.',
          evidence:
            'It seems to stimulate open-ended thinking rather than replace focused analytical revision.',
          explanation:
            'A natural continuation applies this distinction practically—showing how workplaces can alternate movement for ideation with seated focus for analysis.',
        },
      ],
    },
    {
      id: 'B2_exam_02',
      examNumber: 2,
      level: 'B2',
      title: 'Exam 2: Language, Media & History',
      subtitle:
        'Examine how words migrate, local journalism adapts, railcars transform food, and maps simplify chaos.',
      difficulty: 'beginner',
      optionCount: 4,
      paragraphs: [
        {
          id: 'B2_e02_p1',
          title: 'Loanwords and Cultural Borrowing',
          topic: 'Linguistics',
          text: 'Languages rarely evolve inside sealed borders. Whenever traders, scholars, or musicians meet across cultures, vocabulary travels right alongside goods and ideas. Speakers commonly borrow foreign terms either to name an unfamiliar object or to add a stylish nuance missing from everyday speech. Over time, borrowed words settle quietly into local grammar, taking native plural endings and adjusted pronunciations. Purists occasionally argue that such borrowing erodes linguistic purity. Yet historians of language point out that even the most admired literary languages accumulated vast layers of loanwords centuries ago. Resistance to new vocabulary often reflects anxiety about cultural change rather than any measurable decline in expressive clarity.',
        },
        {
          id: 'B2_e02_p2',
          title: 'The Decline of Local Print Newspapers',
          topic: 'Media',
          text: 'When regional print newspapers shut down, residents lose more than movie listings or sports scores. Studies of civic participation reveal that communities without local reporters experience lower voter turnout and weaker oversight of municipal budgets. National news outlets excel at covering dramatic political controversies, yet they seldom attend routine school-board meetings or zoning hearings where everyday decisions occur. Online neighborhood forums sometimes fill part of this gap by sharing urgent traffic alerts or lost-pet notices. Nonetheless, unpaid volunteers rarely possess the legal training or investigative time required to verify rumors and hold local institutions properly accountable.',
        },
        {
          id: 'B2_e02_p3',
          title: 'How Refrigerated Railcars Reshaped Diets',
          topic: 'History',
          text: 'Before the late nineteenth century, fresh produce and meat spoiled rapidly if transported far from the rural farms and orchards that originally raised them. Consequently, urban diets depended heavily on seasonal harvests and heavily salted or smoked goods. The introduction of ice-cooled railway cars abruptly broke that geographic barrier. Farmers in warmer regions could ship fruit thousands of miles northward, while meatpacking centers grew rapidly near major rail junctions. Ironically, wider availability did not automatically improve culinary variety everywhere. Standardized shipping favored sturdy, uniform crop varieties that tolerated rough journeys over delicate heirloom produce valued primarily for flavor.',
        },
        {
          id: 'B2_e02_p4',
          title: 'The Quiet Genius of Subway Maps',
          topic: 'Design',
          text: 'A faithful geographic map of a sprawling underground network can confuse even experienced travelers. Real tunnels twist unevenly, and central stations cluster tightly together while outer stops sit far apart. When designer Harry Beck reimagined London\'s Tube map in the 1930s, he abandoned accurate surface distances and drew lines like clean electrical circuits. Stops appeared evenly spaced along horizontal, vertical, and diagonal paths. Passengers initially questioned whether a distorted diagram could be trusted. Once they realized it answered their real question—which line connects here and where to transfer—Beck\'s simplified logic became the global standard for transit signage.',
        },
      ],
      questions: [
        {
          id: 'B2_e02_q01',
          paragraphId: 'B2_e02_p1',
          questionType: 'main_idea',
          prompt: 'Which sentence best summarizes the author\'s view on loanwords?',
          options: [
            'Only musicians introduce genuinely useful vocabulary into other languages.',
            'Languages should ban foreign terms to safeguard grammar rules.',
            'Borrowing words is a normal historical process that rarely harms communication.',
            'Borrowed words prevent literary traditions from developing clarity.',
          ],
          answer:
            'Borrowing words is a normal historical process that rarely harms communication.',
          hint: 'Read the contrast between "Purists" and "historians of language".',
          evidence:
            'Yet historians of language point out that even the most admired literary languages accumulated vast layers of loanwords centuries ago.',
          explanation:
            'The writer defends lexical borrowing as longstanding and natural, reframing purist objections as cultural anxiety rather than linguistic harm.',
        },
        {
          id: 'B2_e02_q02',
          paragraphId: 'B2_e02_p1',
          questionType: 'vocabulary',
          prompt: 'What does "erodes" most closely mean as used in the passage?',
          options: [
            'Gradually weakens or wears away.',
            'Rapidly doubles in number.',
            'Accurately translates for readers.',
            'Permanently preserves in archives.',
          ],
          answer: 'Gradually weakens or wears away.',
          hint: 'Consider what purists fear loanwords do to "linguistic purity".',
          evidence:
            'Purists occasionally argue that such borrowing erodes linguistic purity.',
          explanation:
            'To "erode" means to wear down gradually—here expressing purists\' fear that foreign words diminish a language\'s perceived purity.',
        },
        {
          id: 'B2_e02_q03',
          paragraphId: 'B2_e02_p1',
          questionType: 'inference',
          prompt: 'What is implied about complaints against new borrowed words?',
          options: [
            'They are often motivated by broader concerns about social change.',
            'They come exclusively from professional historians.',
            'They prove that speakers no longer understand native plural endings.',
            'They have completely stopped international trade.',
          ],
          answer:
            'They are often motivated by broader concerns about social change.',
          hint: 'Look closely at the last sentence of the paragraph.',
          evidence:
            'Resistance to new vocabulary often reflects anxiety about cultural change rather than any measurable decline in expressive clarity.',
          explanation:
            'The author suggests resistance is tied to cultural unease rather than objective evidence that language is becoming less clear.',
        },
        {
          id: 'B2_e02_q04',
          paragraphId: 'B2_e02_p2',
          questionType: 'detail',
          prompt: 'According to the text, what do national news outlets rarely cover?',
          options: [
            'Major nationwide political disputes.',
            'Sports scores from regional universities.',
            'Routine local hearings on schools and zoning.',
            'Severe weather emergencies affecting cities.',
          ],
          answer: 'Routine local hearings on schools and zoning.',
          hint: 'Contrast what national outlets excel at with what they seldom attend.',
          evidence:
            'yet they seldom attend routine school-board meetings or zoning hearings where everyday decisions occur.',
          explanation:
            'National outlets focus on major controversies and usually skip routine municipal meetings where local policy is decided.',
        },
        {
          id: 'B2_e02_q05',
          paragraphId: 'B2_e02_p2',
          questionType: 'purpose',
          prompt: 'Why does the author mention "online neighborhood forums"?',
          options: [
            'To prove that print newspapers are no longer needed anywhere.',
            'To show a partial replacement whose limits still leave a reporting gap.',
            'To explain how municipal governments advertise tax increases.',
            'To criticize social media companies for banning local journalists.',
          ],
          answer:
            'To show a partial replacement whose limits still leave a reporting gap.',
          hint: 'Follow the transition from "sometimes fill part of this gap" to "Nonetheless".',
          evidence:
            'Nonetheless, unpaid volunteers rarely possess the legal training or investigative time required to verify rumors and hold local institutions properly accountable.',
          explanation:
            'Forums illustrate an imperfect substitute: helpful for quick alerts, yet lacking the training and resources for accountable journalism.',
        },
        {
          id: 'B2_e02_q06',
          paragraphId: 'B2_e02_p2',
          questionType: 'tone',
          prompt: 'What is the author\'s attitude toward the closure of local newspapers?',
          options: [
            'Sarcastic about voters\' intelligence.',
            'Indifferent to local political participation.',
            'Delighted by the rise of volunteer bloggers.',
            'Concerned about its civic consequences.',
          ],
          answer: 'Concerned about its civic consequences.',
          hint: 'Examine the link drawn to voter turnout and budget oversight.',
          evidence:
            'communities without local reporters experience lower voter turnout and weaker oversight of municipal budgets.',
          explanation:
            'By highlighting measurable losses in turnout and accountability, the author expresses clear concern over local journalism\'s decline.',
        },
        {
          id: 'B2_e02_q07',
          paragraphId: 'B2_e02_p3',
          questionType: 'true_false',
          prompt: 'Which statement is TRUE according to the paragraph?',
          options: [
            'Ice-cooled railcars encouraged farmers to ship delicate heirloom varieties.',
            'Meatpacking centers relocated away from railway junctions after cooling arrived.',
            'Before refrigerated transport, city diets relied heavily on preserved foods.',
            'Northern regions refused to import produce grown in warmer climates.',
          ],
          answer:
            'Before refrigerated transport, city diets relied heavily on preserved foods.',
          hint: 'Check sentence 2 regarding salted or smoked goods.',
          evidence:
            'urban diets depended heavily on seasonal harvests and heavily salted or smoked goods.',
          explanation:
            'Before refrigeration enabled long-distance shipping of fresh goods, urban populations relied on seasonal crops and preserved foods.',
        },
        {
          id: 'B2_e02_q08',
          paragraphId: 'B2_e02_p3',
          questionType: 'vocabulary',
          prompt: 'In this context, "heirloom produce" refers to:',
          options: [
            'Traditional crop varieties prized mainly for their taste.',
            'Synthetic vegetables created in modern laboratories.',
            'Heavy crates built to withstand train vibrations.',
            'Imported fruits reserved strictly for royal courts.',
          ],
          answer: 'Traditional crop varieties prized mainly for their taste.',
          hint: 'Look at the contrast between "sturdy, uniform crop varieties" and "delicate heirloom produce".',
          evidence:
            'Standardized shipping favored sturdy, uniform crop varieties that tolerated rough journeys over delicate heirloom produce valued primarily for flavor.',
          explanation:
            'The sentence explicitly contrasts hardy uniform crops with fragile, flavor-rich heirloom varieties.',
        },
        {
          id: 'B2_e02_q09',
          paragraphId: 'B2_e02_p4',
          questionType: 'inference',
          prompt: 'Why did Harry Beck\'s design eventually succeed despite initial doubt?',
          options: [
            'It accurately measured every kilometer between underground stations.',
            'It lowered electricity costs across London\'s transit tunnels.',
            'It forced commuters to memorize official street addresses first.',
            'It prioritized passengers\' practical navigation needs over geographic realism.',
          ],
          answer:
            'It prioritized passengers\' practical navigation needs over geographic realism.',
          hint: 'Look at the "real question" passengers needed the map to answer.',
          evidence:
            'Once they realized it answered their real question—which line connects here and where to transfer—Beck\'s simplified logic became the global standard',
          explanation:
            'Beck intentionally distorted distances so riders could effortlessly trace connections and transfers, which matched how travelers actually used the map.',
        },
        {
          id: 'B2_e02_q10',
          paragraphId: 'B2_e02_p4',
          questionType: 'reference',
          prompt: 'In the fifth sentence, what does "it" refer to?',
          options: [
            'A faithful geographic street map.',
            'Beck\'s distorted, simplified diagram.',
            'London\'s central electrical system.',
            'The distance between outer stops.',
          ],
          answer: 'Beck\'s distorted, simplified diagram.',
          hint: 'Trace the pronoun back to the previous sentence about passengers questioning the map.',
          evidence:
            'Passengers initially questioned whether a distorted diagram could be trusted. Once they realized it answered their real question',
          explanation:
            '"It" refers directly back to "a distorted diagram"—Harry Beck\'s schematic redesign of the Tube map.',
        },
      ],
    },
    {
      id: 'B2_exam_03',
      examNumber: 3,
      level: 'B2',
      title: 'Exam 3: Work, Climate & Technology',
      subtitle:
        'Read concise reports on passive cooling, adaptive software, repair laws, resale markets, and study noise.',
      difficulty: 'beginner',
      optionCount: 4,
      paragraphs: [
        {
          id: 'B2_e03_p1',
          title: 'Cool Roofs as a Simple Heat Defense',
          topic: 'Climate',
          text: 'Dark asphalt rooftops absorb most of the sunlight that strikes them, radiating trapped warmth back into dense urban neighborhoods long after sunset. Painting those surfaces with reflective white coatings—often called cool roofs—offers an unexpectedly straightforward remedy. Field measurements across warm climates show that reflective membranes can slash peak rooftop temperatures dramatically, easing pressure on air-conditioning units inside top-floor apartments. Of course, cool roofs are not a universal solution. In cold northern cities where winter heating dominates energy bills, reflecting winter sunshine may slightly raise gas consumption. Planners therefore weigh seasonal trade-offs carefully before adopting citywide mandates.',
        },
        {
          id: 'B2_e03_p2',
          title: 'When Spam Filters Learned to Adapt',
          topic: 'AI',
          text: 'Early email spam filters depended on rigid lists of forbidden phrases written by human engineers. Whenever a marketer substituted a digit for a letter or changed a greeting slightly, messages slipped straight into readers\' inboxes. Machine-learning filters reversed that losing race by studying millions of real emails marked as unwanted by users. Instead of hunting for one exact word, modern systems weigh dozens of faint clues simultaneously, including sender history, unusual punctuation, and suspicious link destinations. Nonetheless, adaptive filters are not infallible; legitimate newsletters occasionally vanish into junk folders, reminding engineers that convenience always involves fine-tuning sensitivity.',
        },
        {
          id: 'B2_e03_p3',
          title: 'The Debate Over Right-to-Repair Laws',
          topic: 'Ethics',
          text: 'For decades, fixing a broken appliance usually meant opening a back panel with a screwdriver and replacing a worn part. Many modern electronics, however, rely on glued casings, specialized screws, and software locks that restrict repairs to authorized dealers. Advocates of right-to-repair legislation argue that such designs artificially shorten product lifespans, pushing consumers to discard costly devices that still have working screens or motors. Manufacturers counter that open repair guides could compromise safety standards or leak proprietary blueprints. Lawmakers now search for a workable compromise that expands independent repair access without weakening basic device reliability.',
        },
        {
          id: 'B2_e03_p4',
          title: 'Second-Hand Markets Going Mainstream',
          topic: 'Economics',
          text: 'Buying used clothing, vintage furniture, or refurbished phones once carried a lingering social stigma, as though ordinary shoppers turned to resale strictly out of financial hardship. Digital marketplaces have largely overturned that perception by organizing second-hand goods with clean photos, buyer guarantees, and searchable ratings. Younger buyers in particular increasingly treat online resale as both a practical budget strategy and a visible environmental gesture against rapid, wasteful production cycles. Established retail brands have responded cautiously: some now operate official trade-in programs to retain brand loyalty, whereas others fear that brisk used-goods trading may cannibalize demand for full-priced seasonal launches.',
        },
        {
          id: 'B2_e03_p5',
          title: 'Why Background Noise Helps Some Learners',
          topic: 'Neuroscience',
          text: 'Quiet public libraries are traditionally treated as the unquestioned gold standard for focused studying, yet many adults insist they concentrate better inside a bustling neighborhood cafe. Cognitive scientists propose a nuanced explanation based on listening experiments: moderate, steady ambient noise—neither dead silence nor chaotic shouting—can gently elevate alertness and prevent the mind from drifting toward intrusive worries. In contrast, intelligible speech right beside a learner often competes directly with reading comprehension because the brain automatically tries to parse familiar words. That distinction explains why soft rainfall tracks or distant cafe murmurs frequently feel productive, while a nearby phone conversation quickly breaks concentration.',
        },
      ],
      questions: [
        {
          id: 'B2_e03_q01',
          paragraphId: 'B2_e03_p1',
          questionType: 'detail',
          prompt: 'Why might cool roofs be less advantageous in cold northern cities?',
          options: [
            'White coatings peel immediately when exposed to light wind.',
            'Urban planners forbid painted roofs near public parks.',
            'Top-floor apartments in cold regions rarely have solid rooftops.',
            'Reflecting winter sun can modestly increase heating demand.',
          ],
          answer:
            'Reflecting winter sun can modestly increase heating demand.',
          hint: 'Look at the sentence beginning "In cold northern cities".',
          evidence:
            'In cold northern cities where winter heating dominates energy bills, reflecting winter sunshine may slightly raise gas consumption.',
          explanation:
            'Where heating matters more than summer cooling, bouncing sunlight away in winter can raise fuel use slightly.',
        },
        {
          id: 'B2_e03_q02',
          paragraphId: 'B2_e03_p1',
          questionType: 'tone',
          prompt: 'Which description best matches the author\'s tone toward cool roofs?',
          options: [
            'Hostile and dismissive of passive cooling methods.',
            'Overconfident that white paint solves climate change.',
            'Practical and balanced about where they work best.',
            'Indifferent to urban energy consumption.',
          ],
          answer: 'Practical and balanced about where they work best.',
          hint: 'Notice how the passage praises simplicity yet highlights seasonal trade-offs.',
          evidence:
            'Planners therefore weigh seasonal trade-offs carefully before adopting citywide mandates.',
          explanation:
            'The writer recognizes clear benefits in hot climates while stressing that cities must weigh local winter trade-offs.',
        },
        {
          id: 'B2_e03_q03',
          paragraphId: 'B2_e03_p2',
          questionType: 'vocabulary',
          prompt: 'The word "infallible" in the final sentence is closest in meaning to:',
          options: [
            'Incapable of making errors.',
            'Extremely expensive to operate.',
            'Unusually slow to respond.',
            'Completely illegal to distribute.',
          ],
          answer: 'Incapable of making errors.',
          hint: 'Read the clause right after the semicolon about legitimate newsletters vanishing.',
          evidence:
            'adaptive filters are not infallible; legitimate newsletters occasionally vanish into junk folders',
          explanation:
            'Because safe newsletters still get wrongly filtered, "not infallible" means not error-free or not immune to mistakes.',
        },
        {
          id: 'B2_e03_q04',
          paragraphId: 'B2_e03_p2',
          questionType: 'inference',
          prompt: 'Why did rule-based spam filters struggle against marketers?',
          options: [
            'Human engineers stopped updating email servers after 2005.',
            'Minor text tweaks easily bypassed fixed lists of banned phrases.',
            'Users refused to delete suspicious emails manually.',
            'Spam messages contained no sender addresses at all.',
          ],
          answer:
            'Minor text tweaks easily bypassed fixed lists of banned phrases.',
          hint: 'Check sentence 2 for what happened when marketers altered one character.',
          evidence:
            'Whenever a marketer substituted a digit for a letter or changed a greeting slightly, messages slipped straight into readers\' inboxes.',
          explanation:
            'Fixed keyword lists cannot generalize, so tiny spelling or phrasing alterations defeated them effortlessly.',
        },
        {
          id: 'B2_e03_q05',
          paragraphId: 'B2_e03_p3',
          questionType: 'purpose',
          prompt: 'Why does the author mention "glued casings, specialized screws, and software locks"?',
          options: [
            'To advertise premium electronics built for outdoor travel.',
            'To illustrate design barriers that discourage independent repair.',
            'To describe tools recommended for beginner hobbyists.',
            'To explain why older appliances consumed more electricity.',
          ],
          answer:
            'To illustrate design barriers that discourage independent repair.',
          hint: 'Compare these modern features with opening a panel using a simple screwdriver.',
          evidence:
            'Many modern electronics, however, rely on glued casings, specialized screws, and software locks that restrict repairs to authorized dealers.',
          explanation:
            'These concrete examples show how modern manufacturing limits repair access to approved service channels.',
        },
        {
          id: 'B2_e03_q06',
          paragraphId: 'B2_e03_p3',
          questionType: 'true_false',
          prompt: 'Which statement accurately reflects manufacturers\' argument?',
          options: [
            'Consumers should discard appliances after six months of use.',
            'Independent repair shops charge lower fees than authorized dealers.',
            'Lawmakers have already banned software locks worldwide.',
            'Opening repair documentation could create safety or intellectual-property risks.',
          ],
          answer:
            'Opening repair documentation could create safety or intellectual-property risks.',
          hint: 'Read the sentence starting "Manufacturers counter that".',
          evidence:
            'Manufacturers counter that open repair guides could compromise safety standards or leak proprietary blueprints.',
          explanation:
            'Producers raise two concerns: maintaining safety standards and protecting proprietary design information.',
        },
        {
          id: 'B2_e03_q07',
          paragraphId: 'B2_e03_p4',
          questionType: 'vocabulary',
          prompt: 'What does "cannibalize" most closely mean in this context?',
          options: [
            'Lower international shipping times overnight.',
            'Improve customer reviews on retail websites.',
            'Reduce sales of a company\'s own newer products.',
            'Attract government subsidies for clothing factories.',
          ],
          answer: 'Reduce sales of a company\'s own newer products.',
          hint: 'Think about why brands worry when used goods compete with "full-priced seasonal launches".',
          evidence:
            'others fear that brisk used-goods trading may cannibalize demand for full-priced seasonal launches.',
          explanation:
            'In business English, "cannibalize" means a company\'s own alternative offering eats into demand for its primary full-price line.',
        },
        {
          id: 'B2_e03_q08',
          paragraphId: 'B2_e03_p4',
          questionType: 'main_idea',
          prompt: 'What is the central focus of the paragraph?',
          options: [
            'How resale platforms shifted second-hand shopping into the mainstream and challenged retailers.',
            'Why refurbished smartphones outperform brand-new laptops in battery tests.',
            'How online ratings eliminated fraud across every digital marketplace.',
            'Why older consumers avoid buying seasonal clothing online.',
          ],
          answer:
            'How resale platforms shifted second-hand shopping into the mainstream and challenged retailers.',
          hint: 'Combine the change in consumer perception with brands\' mixed reactions.',
          evidence:
            'Digital marketplaces have largely overturned that perception by organizing second-hand goods with clean photos, buyer guarantees, and searchable ratings.',
          explanation:
            'The paragraph traces how digital platforms removed resale\'s stigma and describes the strategic tension this creates for traditional brands.',
        },
        {
          id: 'B2_e03_q09',
          paragraphId: 'B2_e03_p5',
          questionType: 'reference',
          prompt: 'What does "That distinction" in the final sentence refer to?',
          options: [
            'The contrast between soft ambient noise and intelligible nearby speech.',
            'The price difference between public libraries and busy cafes.',
            'The gap between adult learners and university undergraduates.',
            'The choice between studying at dawn or late at night.',
          ],
          answer:
            'The contrast between soft ambient noise and intelligible nearby speech.',
          hint: 'Check the two preceding sentences explaining helpful hum vs understandable words.',
          evidence:
            'In contrast, intelligible speech right beside a learner often competes directly with reading comprehension',
          explanation:
            '"That distinction" points directly back to the cognitive difference between moderate background sound and clear speech the brain tries to decode.',
        },
        {
          id: 'B2_e03_q10',
          paragraphId: 'B2_e03_p5',
          questionType: 'logical_next',
          prompt: 'Which sentence would most logically continue this paragraph?',
          options: [
            'For this reason, cognitive scientists now advise learners never to read printed novels outdoors.',
            'Therefore, municipal libraries plan to replace all bookshelves with espresso machines by next winter.',
            'Consequently, students choosing a study soundtrack often perform best with steady instrumental sounds rather than lyrical podcasts.',
            'As a result, smartphone manufacturers stopped installing volume buttons on newer headsets.',
          ],
          answer:
            'Consequently, students choosing a study soundtrack often perform best with steady instrumental sounds rather than lyrical podcasts.',
          hint: 'Apply the warning against "familiar words" to practical study audio choices.',
          evidence:
            'That distinction explains why soft rainfall tracks or distant cafe murmurs frequently feel productive, while a nearby phone conversation quickly breaks concentration.',
          explanation:
            'Extending the finding about intelligible speech directly leads to advising non-lyrical background audio over word-heavy media.',
        },
      ],
    },
    {
      id: 'B2_exam_04',
      examNumber: 4,
      level: 'B2',
      title: 'Exam 4: Systems Beneath the Surface',
      subtitle:
        'Analyze counterintuitive patterns in traffic engineering, wetland ecology, written tone, and social algorithms.',
      difficulty: 'medium',
      optionCount: 5,
      paragraphs: [
        {
          id: 'B2_e04_p1',
          title: 'Induced Demand on Widened Highways',
          topic: 'Urban Planning',
          text: 'Few infrastructure policies seem as intuitive as widening a congested highway to relieve daily bottlenecks. Intuitively, adding two extra lanes should divide existing traffic more evenly and cut commuting times across the region. Yet decades of urban transportation audits reveal a stubborn counter-effect called induced demand. When fresh road capacity temporarily speeds up travel, drivers who previously took trains, shifted their schedules, or skipped optional trips quickly return to the highway.\n\nLonger-term studies show that the pattern reaches beyond existing commuters changing their departure times. Reliable, wider corridors encourage households to accept cheaper housing farther from city centers and prompt businesses to locate warehouses beside suburban interchanges, gradually generating brand-new car journeys that would not otherwise have existed. Within a few years, average rush-hour delays frequently creep back near their original levels—albeit with far more vehicles burning fuel along the corridor. While newly poured lanes may ease freight movement on quiet afternoons, peak commuter pressure almost always catches up with supply. Transportation economists sometimes describe this equilibrium as the fundamental law of road congestion: highway capacity tends to fill in proportion to how much space cities construct. Critics therefore argue that expanding asphalt alone rarely solves gridlock; lasting relief depends on giving commuters dependable transit alternatives and realistic road pricing.',
        },
        {
          id: 'B2_e04_p2',
          title: 'Rewetting Peatlands to Store Carbon',
          topic: 'Climate',
          text: 'Although rainforests dominate public conversations about climate storage, soggy peatlands quietly lock away roughly twice as much carbon worldwide across a fraction of the land area. Formed over millennia by partially decayed plants submerged in oxygen-poor water, peat behaves like a vast biological vault. Across northern latitudes, mountain plateaus, and humid tropical lowlands alike, these waterlogged ecosystems accumulate organic layers centimeters at a time for thousands of years.\n\nProblems begin when governments drain these marshes for agriculture or forestry. Once exposed to air, microbes break down the ancient organic matter rapidly, releasing stored greenhouse gases while leaving fragile soils prone to sinking and summer fires. In heavily farmed regions, ground levels have dropped noticeably over decades, forcing landowners to pump water ever harder just to keep surrounding pastures usable and multiplying the cost of seasonal flood control. Nearby timber plantations also dry out surrounding soil further by drawing upward vast quantities of moisture during hot summers, leaving entire drainage basins vulnerable to deep underground peat fires that can smolder for weeks. Consequently, restoration teams now block old drainage ditches to raise water tables again. While rewetted bogs briefly emit small amounts of methane, researchers observe that halting long-term carbon leakage still delivers substantial net benefits.',
        },
        {
          id: 'B2_e04_p3',
          title: 'Why Written Tone Feels Harsher Than Speech',
          topic: 'Linguistics',
          text: 'In face-to-face conversation, attentive listeners constantly gather subtle interpersonal cues beyond literal wording: a reassuring eyebrow raise, a hesitant pause, or a lighthearted shift in vocal pitch. Short emails and instant messages strip away those acoustic and visual cushions. Without reassuring vocal warmth and facial rhythm, even brisk, neutral replies such as "Fine" or "Noted" are frequently decoded by anxious recipients as icy irritation. Psychologists call this gap egocentric bias: writers hear the friendly intention echoing in their own heads and mistakenly assume readers hear it too.\n\nRemote and cross-cultural workplaces sharpen that misunderstanding further. When colleagues collaborate across time zones without shared conversational habits, even punctuation choices carry unexpected weight; a blunt closing period in a short chat thread can feel abruptly stern compared with a relaxed greeting or brief explanation. Because busy senders rarely re-read routine updates from a stranger\'s perspective, minor phrasing mismatches can quietly escalate into strained team trust or unnecessary defensiveness. Managers who send rapid single-word confirmations between meetings often discover days later that junior teammates spent an entire afternoon worrying about imaginary mistakes. Adding brief context—or softening curt directives with a clarifying phrase—does not signify weakness or excessive formality. Rather, it compensates deliberately for the thin bandwidth of digital text.',
        },
        {
          id: 'B2_e04_p4',
          title: 'Algorithmic Feeds and Accidental Echo Chambers',
          topic: 'Media',
          text: 'Critics often portray social-media recommendation algorithms as deliberate engines of intense political division, yet platform engineers typically optimize them for a far more mundane commercial metric: keeping users scrolling. Because content triggering moral outrage, surprise, or strong partisan confirmation tends to hold human attention longer than cautious, balanced analysis, engagement-driven feeds naturally elevate polarizing posts. Viewers rarely choose an extreme diet all at once; instead, subtle nudges gradually crowd out moderate voices and competing interpretations.\n\nOver weeks of casual browsing, autoplay queues and related-post carousels learn which emotional notes reliably earn another click or angry comment. Calm explanations acknowledging uncertainty seldom compete well against punchy clips built to spark instant reaction, so sensational framing quietly becomes a viewer\'s baseline sense of public debate. Users rarely receive explicit reminders that their feed represents only a narrow, commercially selected slice of opinion rather than a fair cross-section of society. Nonetheless, blaming technology alone oversimplifies human behavior. Audience research indicates that readers actively skip nuances even on unranked news sites when headlines contradict their identity. When people feel comfortable clicking only familiar claims, ranking software simply harvests that underlying habit at extraordinary scale. Thus, digital platforms amplify pre-existing preferences rather than inventing confirmation bias from scratch.',
        },
      ],
      questions: [
        {
          id: 'B2_e04_q01',
          paragraphId: 'B2_e04_p1',
          questionType: 'main_idea',
          prompt: 'Which statement best expresses the central argument of the paragraph?',
          options: [
            'Adding highway lanes permanently resolves commuter congestion in growing cities.',
            'Urban audits prove that fuel efficiency rises automatically on wider roads.',
            'Commuters abandon public rail lines primarily because trains travel too fast.',
            'Widening roads tends to draw extra traffic that erodes initial travel-time gains.',
            'Road pricing works only after every highway has been expanded twice.',
          ],
          answer:
            'Widening roads tends to draw extra traffic that erodes initial travel-time gains.',
          hint: 'Synthesize the definition of induced demand with the outcome "within a few years".',
          evidence:
            'Within a few years, average rush-hour delays frequently creep back near their original levels—albeit with far more vehicles burning fuel along the corridor.',
          explanation:
            'The paragraph explains how extra capacity invites latent trips back onto the highway, undoing most congestion relief over time.',
        },
        {
          id: 'B2_e04_q02',
          paragraphId: 'B2_e04_p1',
          questionType: 'inference',
          prompt: 'Based on the text, which group is part of the "induced demand" appearing on a widened road?',
          options: [
            'Engineers hired strictly to repaint faded lane markings.',
            'Travelers who had previously avoided peak highway driving due to delays.',
            'Tourists who never owned a vehicle or used public transit.',
            'Airline passengers flying between distant international hubs.',
            'Delivery firms prohibited from entering city corridors.',
          ],
          answer:
            'Travelers who had previously avoided peak highway driving due to delays.',
          hint: 'Check who "quickly return to the highway" once speed improves.',
          evidence:
            'drivers who previously took trains, shifted their schedules, or skipped optional trips quickly return to the highway.',
          explanation:
            'Induced demand comes from pent-up travelers shifting back from trains, off-peak hours, or foregone trips once driving temporarily feels faster.',
        },
        {
          id: 'B2_e04_q03',
          paragraphId: 'B2_e04_p1',
          questionType: 'vocabulary',
          prompt: 'In the final sentence, "gridlock" refers to:',
          options: [
            'Electronic toll scanners installed at highway exits.',
            'Seasonal pavement repairs scheduled after winter storms.',
            'Legal disputes between neighboring construction firms.',
            'A scheduling chart used by regional railway staff.',
            'Severe traffic congestion where vehicles barely move.',
          ],
          answer: 'Severe traffic congestion where vehicles barely move.',
          hint: 'Look at how "gridlock" echoes "congested highway" and "rush-hour delays".',
          evidence:
            'Critics therefore argue that expanding asphalt alone rarely solves gridlock',
          explanation:
            '"Gridlock" describes extreme traffic standstill or chronic urban congestion.',
        },
        {
          id: 'B2_e04_q04',
          paragraphId: 'B2_e04_p2',
          questionType: 'detail',
          prompt: 'Why do intact peatlands retain carbon for thousands of years?',
          options: [
            'Oxygen-poor water slows the breakdown of submerged plant matter.',
            'Dense tree canopies bounce all heat back into space.',
            'Subterranean rock layers freeze permanently even in July.',
            'Heavy agricultural fertilizer hardens the topsoil into stone.',
            'Regular summer wildfires seal ash tightly beneath the marsh.',
          ],
          answer:
            'Oxygen-poor water slows the breakdown of submerged plant matter.',
          hint: 'Read sentence 2 describing how peat acts as a "biological vault".',
          evidence:
            'Formed over millennia by partially decayed plants submerged in oxygen-poor water, peat behaves like a vast biological vault.',
          explanation:
            'Waterlogged, low-oxygen conditions prevent microbes from rapidly decomposing dead vegetation, locking carbon underground.',
        },
        {
          id: 'B2_e04_q05',
          paragraphId: 'B2_e04_p2',
          questionType: 'purpose',
          prompt: 'Why does the author acknowledge that "rewetted bogs briefly emit small amounts of methane"?',
          options: [
            'To argue that draining peatlands is safer for the global climate.',
            'To prove that climate scientists disagree about basic chemistry.',
            'To introduce a temporary drawback before concluding that restoration remains worthwhile.',
            'To warn farmers against flooding nearby urban highways.',
            'To demonstrate that rainforests release more methane than oceans.',
          ],
          answer:
            'To introduce a temporary drawback before concluding that restoration remains worthwhile.',
          hint: 'Track the concession structure: "While rewetted bogs..., researchers observe that...".',
          evidence:
            'While rewetted bogs briefly emit small amounts of methane, researchers observe that halting long-term carbon leakage still delivers substantial net benefits.',
          explanation:
            'Mentioning short-term methane emissions strengthens credibility by presenting a balanced trade-off while reaffirming the net positive impact.',
        },
        {
          id: 'B2_e04_q06',
          paragraphId: 'B2_e04_p2',
          questionType: 'true_false',
          prompt: 'Which statement is NOT supported by the paragraph?',
          options: [
            'Peatlands store substantial carbon despite occupying less land than rainforests.',
            'Draining peatlands exposes buried organic material to microbial decay.',
            'Dried peat soils face heightened risks of sinking and summer fires.',
            'Blocking drainage ditches helps raise local water levels again.',
            'Restoration teams drain remaining marshes to stop methane emissions permanently.',
          ],
          answer:
            'Restoration teams drain remaining marshes to stop methane emissions permanently.',
          hint: 'Check what restoration teams actually do to the old ditches.',
          evidence:
            'Consequently, restoration teams now block old drainage ditches to raise water tables again.',
          explanation:
            'Restoration reverses drainage by blocking ditches and rewetting bogs—the exact opposite of draining marshes further.',
        },
        {
          id: 'B2_e04_q07',
          paragraphId: 'B2_e04_p3',
          questionType: 'vocabulary',
          prompt: 'What does the phrase "thin bandwidth" metaphorically convey in the final sentence?',
          options: [
            'Slow wireless download speeds in rural offices.',
            'High subscription fees charged by email providers.',
            'The limited range of emotional and vocal cues carried by plain text.',
            'Excessive word counts used in academic dissertations.',
            'Strict security firewalls blocking external attachments.',
          ],
          answer:
            'The limited range of emotional and vocal cues carried by plain text.',
          hint: 'Connect "thin bandwidth" back to sentence 2 about stripped-away "acoustic and visual cushions".',
          evidence:
            'Short emails and instant messages strip away those acoustic and visual cushions.',
          explanation:
            'Borrowing a computing metaphor, "thin bandwidth" means plain text carries far less tonal and nonverbal information than speech.',
        },
        {
          id: 'B2_e04_q08',
          paragraphId: 'B2_e04_p3',
          questionType: 'inference',
          prompt: 'What mistake does "egocentric bias" lead email writers to make?',
          options: [
            'Assuming readers automatically perceive the writer\'s intended warmth.',
            'Sending confidential files intentionally to unknown recipients.',
            'Overusing exclamation marks in every formal legal contract.',
            'Forgetting to read incoming emails from close supervisors.',
            'Speaking louder during face-to-face meetings than on phone calls.',
          ],
          answer:
            'Assuming readers automatically perceive the writer\'s intended warmth.',
          hint: 'Look at sentence 4 explaining what writers "hear" in their own heads.',
          evidence:
            'writers hear the friendly intention echoing in their own heads and mistakenly assume readers hear it too.',
          explanation:
            'Writers project their private tone onto sparse words, overlooking that recipients lack access to the unspoken mood behind the message.',
        },
        {
          id: 'B2_e04_q09',
          paragraphId: 'B2_e04_p4',
          questionType: 'tone',
          prompt: 'How would you characterize the author\'s stance on recommendation algorithms?',
          options: [
            'Unreservedly admiring of engagement metrics.',
            'Outraged and demanding an immediate ban on social media.',
            'Playfully mocking toward software developers.',
            'Analytically critical without ignoring human psychology.',
            'Completely uncertain whether algorithms affect viewing habits.',
          ],
          answer:
            'Analytically critical without ignoring human psychology.',
          hint: 'Balance the critique of engagement optimization against "blaming technology alone oversimplifies".',
          evidence:
            'Thus, digital platforms amplify pre-existing preferences rather than inventing confirmation bias from scratch.',
          explanation:
            'The writer clearly identifies how platforms intensify polarization while refusing to scapegoat code alone for human confirmation bias.',
        },
        {
          id: 'B2_e04_q10',
          paragraphId: 'B2_e04_p4',
          questionType: 'logical_next',
          prompt: 'Which topic would most logically appear in the following paragraph?',
          options: [
            'Technical instructions for repairing scratched smartphone camera lenses.',
            'How redesigning engagement goals and promoting media literacy might jointly curb polarization.',
            'A biography of nineteenth-century printing press inventors in Europe.',
            'Reasons why print encyclopedias cost less to ship than magazines.',
            'A ranking of the most downloaded mobile puzzle games last decade.',
          ],
          answer:
            'How redesigning engagement goals and promoting media literacy might jointly curb polarization.',
          hint: 'Notice that both platform incentives and audience habits are named as causes.',
          evidence:
            'digital platforms amplify pre-existing preferences rather than inventing confirmation bias from scratch.',
          explanation:
            'Because the closing claim implicates both platforms and readers, the most logical next step explores paired platform and audience remedies.',
        },
      ],
    },
    {
      id: 'B2_exam_05',
      examNumber: 5,
      level: 'B2',
      title: 'Exam 5: Design, Mind & Institutions',
      subtitle:
        'Evaluate inclusive public seating, sleep and memory, shrinkflation, medieval guilds, and transit AI.',
      difficulty: 'medium',
      optionCount: 5,
      paragraphs: [
        {
          id: 'B2_e05_p1',
          title: 'Hostile Architecture vs Inclusive Seating',
          topic: 'Design',
          text: 'Walk through many modern train stations or commercial plazas and you may notice subtle deterrents built directly into street furniture: metal dividers welded across the middle of benches, sloped ledges that make resting awkward, or decorative spikes tucked beneath sheltered awnings. Defenders of this approach—often labeled defensive design—claim it discourages loitering, protects storefronts, and keeps transit corridors moving smoothly during rush hours. Store owners facing maintenance expenses and security worries sometimes view uncomfortable fixtures as a quieter alternative to constant patrols or repeated confrontations.\n\nCritics argue, conversely, that discomfort rarely stays selectively targeted. Older residents who need a frequent pause, pregnant commuters, and caregivers juggling strollers end up losing accessible resting places right alongside the populations officials intended to move along. Even small adjustments—such as replacing flat timber benches with narrow leaning bars—signal subtly who feels welcome to linger in civic spaces without purchasing a ticket or coffee. As a result, urban life grows more hurried and less hospitable for anyone managing fatigue or reduced mobility, while underlying shelter shortages remain unresolved out of sight. Inclusive planners therefore advocate sturdy seating paired with social support services rather than quietly engineering public space to repel human presence.',
        },
        {
          id: 'B2_e05_p2',
          title: 'Memory Consolidation During Deep Sleep',
          topic: 'Neuroscience',
          text: 'Ambitious students frequently treat nighttime sleep as wasted time to be traded away before major academic examinations, yet modern neuroscience portrays the sleeping brain as remarkably industrious and organized. During slow-wave deep sleep, specialized neural circuits replay fragile daytime impressions acquired inside the hippocampus and gradually transfer durable structural patterns into long-term cortical storage. Simultaneously, weaker irrelevant connections are pruned back, sharpening recall without cluttering memory capacity.\n\nThis nightly sorting explains why learners who sleep after reading complex material often grasp underlying relationships more clearly the next morning than they did late at night. Laboratory trials comparing well-rested volunteers with sleep-deprived peers consistently show that staying awake overnight impairs flexible problem-solving even when simple memorization appears temporarily intact. Tasks demanding pattern recognition, creative combination of separate rules, or spotting hidden exceptions suffer first when rest is cut short. Even brief evening review followed by solid rest outperforms hours of tired rereading, because consolidation reshapes raw facts into connected mental models. Skipping sleep also dulls the emotional composure needed during demanding exams, making minor wording surprises trigger far sharper anxiety than they would after a normal night. Consequently, cramming until dawn may leave a learner feeling familiar with highlighted notes while quietly undermining the deeper integration required to apply concepts under pressure.',
        },
        {
          id: 'B2_e05_p3',
          title: 'Shrinkflation and Consumer Trust',
          topic: 'Economics',
          text: 'When raw ingredient or packaging costs surge, food manufacturers face an awkward pricing dilemma: raise the sticker price directly and risk driving shoppers toward cheaper rivals, or preserve the familiar price tag while trimming the weight inside the box. Economists refer to the latter tactic as shrinkflation. Because shoppers track headline prices far more attentively than tiny net-weight labels printed near the bottom corner, slightly smaller cereal boxes or narrower chocolate bars often pass unnoticed for months.\n\nSupermarket aisles make that blindness even easier to exploit. Standardized outer cartons frequently retain the same height and bright shelf frontage while concealing deeper indented bases or wider internal air pockets. Although unit-price stickers display cost per kilogram on many shelves, hurried families comparing dinner staples rarely pause to calculate subtle decimal shifts across familiar brands. Manufacturers argue that shrinking portions simply responds to shoppers who resist abrupt price jumps during inflationary periods. Consumer watchdogs point out that clearer front-of-pack downsizing labels would let buyers compare competing items swiftly without carrying calculators down every aisle. Nonetheless, transparency advocates warn that stealth downsizing carries delayed reputational risk. Once consumers discover the adjustment through social media comparisons, resentment tends to run deeper than anger over a candid, openly announced price increase.',
        },
        {
          id: 'B2_e05_p4',
          title: 'The Guild System and Quality Control',
          topic: 'History',
          text: 'Many modern observers often dismiss medieval European craft guilds as rigid economic monopolies designed strictly to shield established local masters from outside competition. While entry restrictions undeniably concentrated economic privilege, historical ledgers reveal a more layered institutional role. Guild wardens systematically enforced standardized measurements, inspected raw materials for adulteration, and funded structured apprenticeships lasting several demanding years before trainees could legally open independent workshops.\n\nInside busy market towns where goods changed hands without branded packaging, such oversight solved practical everyday risks. Cloth inspectors checked weave density, metalworkers tested alloy purity, and bakers faced fines when loaves fell short of civic weight rules. For buyers lacking reliable advertising or consumer-protection courts, a guild stamp functioned as a recognizable guarantee of workmanship. Moreover, collective funds occasionally supported injured artisans or widowed families during crises, softening the insecurity of pre-modern livelihoods while preserving technical skills across generations. Without those institutional networks, apprentices would have struggled to afford raw materials or find reputable masters willing to teach specialized trade secrets thoroughly. Yet those same protective rules could slow adoption of faster looms or unfamiliar methods introduced by outsiders. Thus, guilds simultaneously stifled rapid commercial innovation and supplied the mutual trust and training infrastructure that pre-industrial urban markets depended upon.',
        },
        {
          id: 'B2_e05_p5',
          title: 'Predictive Maintenance in Public Transit',
          topic: 'AI',
          text: 'Traditional rail maintenance operates on rigid calendars: technicians inspect brakes, bearings, and overhead cables after fixed intervals regardless of whether components show real wear. That cautious routine prevents many accidents, albeit at the expense of unnecessary downtime and wasted spare parts replaced prematurely. Even lightly used branch-line cars are pulled from active rosters alongside heavily loaded commuter trains experiencing far harsher daily strain.\n\nBy contrast, modern transit operators increasingly mount acoustic and vibration sensors along rolling stock to feed machine-learning diagnostic platforms. Each axle, motor housing, and sliding door produces a subtle operating signature that drifts gradually whenever lubrication thins or tiny fractures form. By detecting faint shifts in heat or rhythmic hum weeks before an audible fault emerges, predictive algorithms allow crews to intervene during overnight windows rather than halting peak commuter lines. Avoiding sudden midday breakdowns spares passengers cascading delays and trims emergency repair bills dramatically. Depot managers also gain steadier inventory forecasts, ordering bearings, sensors, and cable assemblies as real wear patterns emerge instead of locking scarce public funds inside oversized emergency warehouses. Still, engineers emphasize that software models require clean historical records; when operators ignore data collection or defer flagged repairs, smart alerts deliver negligible reliability gains.',
        },
      ],
      questions: [
        {
          id: 'B2_e05_q01',
          paragraphId: 'B2_e05_p1',
          questionType: 'main_idea',
          prompt: 'Which objection forms the core of critics\' complaint against defensive design?',
          options: [
            'Welded metal dividers cost far more than hiring full-time security staff.',
            'Sloped ledges encourage rush-hour passengers to linger longer on platforms.',
            'Measures meant to deter specific groups simultaneously harm ordinary vulnerable visitors.',
            'Commercial plazas become visually unreadable without decorative spikes.',
            'Older commuters prefer standing rather than sitting beside transit corridors.',
          ],
          answer:
            'Measures meant to deter specific groups simultaneously harm ordinary vulnerable visitors.',
          hint: 'Read the sentence starting "Critics argue, conversely, that discomfort rarely stays selectively targeted."',
          evidence:
            'Older residents who need a frequent pause, pregnant commuters, and caregivers juggling strollers end up losing accessible resting places',
          explanation:
            'Critics emphasize collateral exclusion: hostile seating inconveniences anyone needing rest, including seniors, pregnant riders, and parents.',
        },
        {
          id: 'B2_e05_q02',
          paragraphId: 'B2_e05_p1',
          questionType: 'purpose',
          prompt: 'Why does the author mention "older residents", "pregnant commuters", and "caregivers juggling strollers"?',
          options: [
            'To list groups who are legally exempt from transit fare rules.',
            'To suggest who should design decorative station awnings in future.',
            'To prove that rush-hour crowds move faster without benches.',
            'To argue that commercial plazas should eliminate all public benches completely.',
            'To illustrate that uncomfortable public seating affects far broader groups than intended.',
          ],
          answer:
            'To illustrate that uncomfortable public seating affects far broader groups than intended.',
          hint: 'Tie those three groups back to the claim about discomfort not staying "selectively targeted".',
          evidence:
            'Critics argue, conversely, that discomfort rarely stays selectively targeted.',
          explanation:
            'These everyday examples show concretely how exclusionary fixtures degrade usability for law-abiding residents with legitimate mobility needs.',
        },
        {
          id: 'B2_e05_q03',
          paragraphId: 'B2_e05_p2',
          questionType: 'vocabulary',
          prompt: 'In this context, "pruned back" most nearly means:',
          options: [
            'Violently doubled in electrical strength.',
            'Selectively trimmed away or reduced.',
            'Transferred permanently into muscle tissue.',
            'Recorded verbatim on paper notebooks.',
            'Delayed until the following academic term.',
          ],
          answer: 'Selectively trimmed away or reduced.',
          hint: 'Notice how pruning removes "weaker irrelevant connections" so recall stays sharp.',
          evidence:
            'Simultaneously, weaker irrelevant connections are pruned back, sharpening recall without cluttering memory capacity.',
          explanation:
            'Borrowed from gardening, "pruned back" means trimming away unneeded neural links to preserve efficiency and clarity.',
        },
        {
          id: 'B2_e05_q04',
          paragraphId: 'B2_e05_p2',
          questionType: 'inference',
          prompt: 'What does the paragraph imply about a student who pulls an all-nighter before an analytical exam?',
          options: [
            'Simple memorization becomes permanently impossible for several months.',
            'The student will completely forget how to read printed exam instructions.',
            'Slow-wave sleep begins automatically while typing notes at a desk.',
            'The student may recognize facts briefly yet struggle to apply ideas flexibly.',
            'Hippocampal storage transfers twice as fast without nighttime rest.',
          ],
          answer:
            'The student may recognize facts briefly yet struggle to apply ideas flexibly.',
          hint: 'Synthesize the comparison of sleep-deprived volunteers and the final sentence about cramming.',
          evidence:
            'staying awake overnight impairs flexible problem-solving even when simple memorization appears temporarily intact.',
          explanation:
            'Cramming can create shallow familiarity while sacrificing the deep memory consolidation necessary for flexible application under pressure.',
        },
        {
          id: 'B2_e05_q05',
          paragraphId: 'B2_e05_p3',
          questionType: 'reference',
          prompt: 'In sentence 2, what does "the latter tactic" refer to?',
          options: [
            'Keeping the price constant while reducing the product\'s weight or size.',
            'Switching abruptly to cheaper ingredients sold by rival suppliers.',
            'Raising the sticker price openly to cover higher ingredient costs.',
            'Removing net-weight information completely from retail cardboard boxes.',
            'Promoting smaller boxes through candid social media announcements.',
          ],
          answer:
            'Keeping the price constant while reducing the product\'s weight or size.',
          hint: 'Re-read the two options presented after the colon in sentence 1.',
          evidence:
            'preserve the familiar price tag while trimming the weight inside the box. Economists refer to the latter tactic as shrinkflation.',
          explanation:
            '"The latter" always refers to the second of two alternatives—here keeping the familiar price while shrinking the contents.',
        },
        {
          id: 'B2_e05_q06',
          paragraphId: 'B2_e05_p3',
          questionType: 'inference',
          prompt: 'Why might an openly announced price increase sometimes damage brand trust less than shrinkflation?',
          options: [
            'Shoppers never check sticker prices when buying packaged groceries.',
            'Stealth reductions can make customers feel misled once comparisons spread publicly.',
            'Government regulators refund consumers whenever companies announce higher prices.',
            'Social media platforms routinely hide photographs of smaller cereal boxes.',
            'Transparency advocates forbid manufacturers from lowering packaging weight ever.',
          ],
          answer:
            'Stealth reductions can make customers feel misled once comparisons spread publicly.',
          hint: 'Compare "resentment" after discovery with "anger over a candid, openly announced price increase".',
          evidence:
            'Once consumers discover the adjustment through social media comparisons, resentment tends to run deeper than anger over a candid, openly announced price increase.',
          explanation:
            'Customers dislike feeling deceived; hidden downsizing erodes perceived honesty more deeply than straightforward pricing.',
        },
        {
          id: 'B2_e05_q07',
          paragraphId: 'B2_e05_p4',
          questionType: 'tone',
          prompt: 'How does the author portray medieval craft guilds overall?',
          options: [
            'As purely destructive cartels with zero social benefit.',
            'As flawless charities that actively encouraged rapid innovation.',
            'As chaotic informal clubs lacking any written standards.',
            'As complex institutions combining self-interest with vital market functions.',
            'As temporary war alliances unrelated to everyday commerce.',
          ],
          answer:
            'As complex institutions combining self-interest with vital market functions.',
          hint: 'Read the final sentence balancing "stifled rapid commercial innovation" with "mutual trust and training".',
          evidence:
            'Thus, guilds simultaneously stifled rapid commercial innovation and supplied the mutual trust and training infrastructure that pre-industrial urban markets depended upon.',
          explanation:
            'Rather than adopting a simplistic good-or-bad judgment, the author acknowledges monopolistic barriers alongside quality assurance, training, and worker support.',
        },
        {
          id: 'B2_e05_q08',
          paragraphId: 'B2_e05_p4',
          questionType: 'true_false',
          prompt: 'Which statement about medieval craft guilds is NOT supported by the paragraph?',
          options: [
            'Guild wardens checked raw materials to prevent adulteration.',
            'A guild stamp helped buyers judge product quality without modern courts.',
            'Guilds eliminated entry restrictions to accelerate outside competition.',
            'Collective guild funds sometimes assisted injured members or widows.',
            'Apprentices received structured training before opening solo workshops.',
          ],
          answer:
            'Guilds eliminated entry restrictions to accelerate outside competition.',
          hint: 'Check sentence 2 regarding how guilds treated competition.',
          evidence:
            'While entry restrictions undeniably concentrated economic privilege, historical ledgers reveal a more layered institutional role.',
          explanation:
            'Guilds kept entry restrictions to protect established masters—they did not eliminate them to boost outside competition.',
        },
        {
          id: 'B2_e05_q09',
          paragraphId: 'B2_e05_p5',
          questionType: 'detail',
          prompt: 'How does sensor-based predictive maintenance differ from calendar-based maintenance?',
          options: [
            'It works exclusively on diesel buses rather than electrified rail lines.',
            'It eliminates overnight inspections by closing subway lines every midday.',
            'It requires no historical maintenance logs to produce accurate alerts.',
            'It replaces every mechanical brake pad regardless of actual condition.',
            'It intervenes based on early signs of wear rather than fixed time intervals.',
          ],
          answer:
            'It intervenes based on early signs of wear rather than fixed time intervals.',
          hint: 'Contrast "rigid calendars" with "detecting faint shifts in heat or rhythmic hum".',
          evidence:
            'By detecting faint shifts in heat or rhythmic hum weeks before an audible fault emerges, predictive algorithms allow crews to intervene during overnight windows',
          explanation:
            'Instead of replacing parts purely by schedule, predictive platforms monitor physical indicators to target repairs right before failure.',
        },
        {
          id: 'B2_e05_q10',
          paragraphId: 'B2_e05_p5',
          questionType: 'logical_next',
          prompt: 'Which point would most logically follow the closing sentence?',
          options: [
            'A discussion of staff training and record-keeping habits transit agencies need before deploying predictive sensors.',
            'A nostalgic essay mourning the retirement of steam locomotives in rural towns.',
            'A comparison of ticket-booth architecture across three European capitals.',
            'Tips for commuters who prefer reading paper novels on crowded trains.',
            'Evidence showing that acoustic sensors eliminate the need for human technicians completely.',
          ],
          answer:
            'A discussion of staff training and record-keeping habits transit agencies need before deploying predictive sensors.',
          hint: 'Notice the warning at the end about clean historical records and acting on flagged repairs.',
          evidence:
            'when operators ignore data collection or defer flagged repairs, smart alerts deliver negligible reliability gains.',
          explanation:
            'Because the ending pins success on organizational discipline and clean records, the natural continuation details how agencies build those operational habits.',
        },
      ],
    },
    {
      id: 'B2_exam_06',
      examNumber: 6,
      level: 'B2',
      title: 'Exam 6: Ethics, Trade & Perception',
      subtitle:
        'Navigate digital consent, desalination brine, visual journalism, city planning, railway time, and color language.',
      difficulty: 'medium',
      optionCount: 5,
      paragraphs: [
        {
          id: 'B2_e06_p1',
          title: 'Informed Consent in Everyday Apps',
          topic: 'Ethics',
          text: 'Every week, millions of people scroll rapidly past dense privacy agreements and click "Agree" without reading a single clause. Legally, that click often establishes consent, yet ethicists question whether consent remains meaningful when reading every contract an ordinary user encounters would take dozens of hours each month. Worse still, many interfaces rely on asymmetric design—presenting "Accept All" as a bright, effortless button while burying refusal toggles behind several vague menus. Even conscientious readers who want to protect location history or browsing habits often abandon the maze midway simply to finish ordering groceries or checking a timetable.\n\nSuch design friction operates quietly by leaning on human fatigue rather than open coercion. Regulators have begun addressing this imbalance by mandating clearer plain-language summaries and equally prominent opt-out choices. Early inspections suggest that when refusal becomes a single visible tap alongside acceptance, substantially larger shares of users decline unnecessary advertising trackers. Even then, legal documents rarely explain every downstream broker who might later combine anonymized records into detailed behavioral profiles. Nonetheless, scholars observe that individual notices cannot carry the entire burden of digital fairness; baseline rules limiting exploitative data collection must operate regardless of whether rushed users pause to click carefully.',
        },
        {
          id: 'B2_e06_p2',
          title: 'Desalination\'s Promise and Brine Dilemma',
          topic: 'Climate',
          text: 'For arid coastal nations facing shrinking aquifers and unpredictable rainfall, turning seawater into fresh drinking water looks like an indispensable lifeline. Modern reverse-osmosis desalination plants now supply reliable municipal tap water to cities that would otherwise rely on costly tanker shipments. However, freshwater extraction comes with two stubborn side effects: substantial electricity demand and concentrated salty runoff known as brine. When dumped straight back into shallow bays, dense brine sinks toward the seabed, depleting local oxygen and stressing seagrass meadows and juvenile fish.\n\nManaging those outputs adds considerable engineering complexity to facilities that must run continuously through summer heatwaves. Because pushing pressurized saltwater across microscopic membranes requires heavy pumping, powering plants solely with fossil fuels can ironically worsen the very warming trends intensifying regional drought. Engineers are experimenting with diffuser jets that blend discharges across wider currents, alongside recovering minerals like lithium from waste fluid. Several newer coastal projects also pair desalination directly with solar arrays built on nearby desert flats, softening electricity emissions while lowering long-term operating volatility. Even better, pairing waste-brine research with strict coastal monitoring protects surrounding fisheries while allowing planners to evaluate whether distant pipeline routes outperform nearshore outfalls over decades. Even with cleaner designs, desalination tends to complement—rather than replace—leak repair and agricultural conservation.',
        },
        {
          id: 'B2_e06_p3',
          title: 'Data Journalism and Visual Honesty',
          topic: 'Media',
          text: 'Well-crafted charts allow journalists to compress thousands of economic or public-health observations into a single glanceable frame. Yet visual clarity cuts both ways: the same design choices that illuminate a pattern can subtly exaggerate it. Truncating a vertical bar-chart axis so it begins at 90 instead of zero, for instance, transforms a modest two-percent rise into a towering cliff. Similarly, selecting an unusually calm starting year makes routine fluctuations look like unprecedented crises.\n\nColor palettes, line thickness, and persuasive titles reinforce those impressions before a viewer consciously reads the numbers beneath them. A jagged crimson curve beneath an alarming headline invites urgent concern, even when the exact same statistics displayed across a ten-year window appear remarkably steady. Experienced visual editors prevent such distortion by annotating baselines plainly, keeping scales consistent across comparisons, and acknowledging missing data rather than smoothing gaps invisibly. Newsrooms that publish downloadable source tables alongside interactive graphics further invite outside verification, strengthening credibility when topics spark heated disagreement. Independent fact-checkers similarly rely on transparent sourcing to spot whether an eye-catching graphic exaggerates a minor trend or genuinely reveals a major shift in public welfare. Readers, too, benefit from inspecting axis labels before accepting the dramatic impression a graphic immediately evokes.',
        },
        {
          id: 'B2_e06_p4',
          title: 'Fifteen-Minute Cities: Ideal vs Reality',
          topic: 'Urban Planning',
          text: 'The fifteen-minute city concept proposes a straightforward urban ideal: residents should reach groceries, schools, parks, and primary clinics within a brief walk or cycle from home. Proponents emphasize cleaner air, livelier high streets, and reduced isolation among older neighbors who no longer drive. Historic European quarters built before widespread car ownership often illustrate how corner bakeries, shaded squares, and compact apartments naturally sustain everyday foot traffic without costly highway interchanges.\n\nYet urban economists caution that translating the slogan evenly across sprawling metropolitan regions proves far harder than marketing brochures suggest. Many post-war suburbs separated homes rigidly from workplaces and retail plazas, leaving wide gaps that bicycle lanes alone cannot bridge quickly. Moreover, if inner districts attract affluent newcomers while retaining scarce housing stock, proximity quickly drives rents upward—pushing lower-income service workers into distant suburbs where commutes actually lengthen. Without steady local businesses and reliable bus links connecting outer neighborhoods as well, proximity risks becoming a luxury amenity enjoyed by a fortunate minority. Municipal councils face the practical challenge of funding libraries, clinics, and shaded parks in older outlying districts simultaneously so residents do not have to relocate simply to enjoy walkable daily routines. Achieving the vision equitably therefore requires pairing mixed-use zoning and safer bike lanes with affordable housing commitments near existing neighborhood centers.',
        },
        {
          id: 'B2_e06_p5',
          title: 'Standardizing Time Zones for the Railways',
          topic: 'History',
          text: 'Until the mid-nineteenth century, almost every town set its clocks locally according to solar noon, when the sun stood highest overhead. That patchwork worked effortlessly for stagecoaches and weekly market wagons, which moved slowly enough that a twelve-minute shift between neighboring towns rarely mattered. Rapid steam railways shattered that calm rhythm. Running single-track lines safely required exact timetables, yet stations separated by modest distances kept conflicting local times, triggering confusion among travelers and dangerous scheduling miscalculations.\n\nStationmasters initially hung two or three separate clocks on platform walls—one for municipal town time, another for company railway time—leaving hurried passengers peering anxiously at mismatched dials. Telegraph wires helped unify daily signals across expanding trunk lines, allowing depots hundreds of miles apart to strike the hour together for the first time in human history. Railway companies eventually coordinated regional time zones well before national parliaments formally ratified them. Merchants, factories, and postal carriers gradually followed the depots\' lead, synchronizing shifts and delivery promises to a shared grid. Within a single generation, public skepticism faded as citizens recognized that uniform regional hours simplified business travel, postal schedules, and newspaper distribution across sprawling industrial territories. Standardized time thus emerged less from abstract scientific neatness than from the urgent commercial necessity of moving trains safely on synchronized schedules.',
        },
        {
          id: 'B2_e06_p6',
          title: 'Color Terms and Visual Categorization',
          topic: 'Linguistics',
          text: 'Cross-cultural studies reveal that languages slice the visible color spectrum differently: some distinguish light blue and dark blue as separate basic words, whereas others group green and blue under a single umbrella term. Does vocabulary therefore force speakers to see completely different rainbows? Cognitive researchers suggest a more subtle answer. Eye physiology remains fundamentally shared across humanity, yet familiar verbal labels speed up discrimination along linguistic boundaries.\n\nIn laboratory experiments, researchers flash arrays of subtle shade variations and ask participants to identify the odd square out as quickly as possible. Speakers whose language assigns two distinct terms to turquoise and navy identify borders between those shades fractions of a second faster in timed tests than speakers sharing one word for both. Intriguingly, when scientists briefly occupy the participants\' verbal memory—for example, by asking them to repeat unrelated digits quietly—that speed advantage shrinks sharply, indicating that active labeling rather than altered retinas drives the effect. Outside split-second tasks, every observer can still appreciate fine color gradients when given a moment to compare them directly. Language rarely blinds us to unseen colors; rather, it gently tilts which contrasts our brains flag most effortlessly.',
        },
      ],
      questions: [
        {
          id: 'B2_e06_q01',
          paragraphId: 'B2_e06_p1',
          questionType: 'vocabulary',
          prompt: 'What does "asymmetric design" describe in this paragraph?',
          options: [
            'Legal agreements translated identically into twelve foreign languages.',
            'Artistic home screens painted with mismatched geometric triangles.',
            'Software updates delivered exclusively on odd-numbered days.',
            'Layouts whose visual balance intentionally makes agreeing easier than refusing.',
            'Mobile screens designed for left-handed users rather than right-handed ones.',
          ],
          answer:
            'Layouts whose visual balance intentionally makes agreeing easier than refusing.',
          hint: 'Read the example immediately following the dash.',
          evidence:
            'presenting "Accept All" as a bright, effortless button while burying refusal toggles behind several vague menus.',
          explanation:
            'The phrase refers to unbalanced interface choices nudging users toward acceptance while obstructing opt-out decisions.',
        },
        {
          id: 'B2_e06_q02',
          paragraphId: 'B2_e06_p1',
          questionType: 'inference',
          prompt: 'What do scholars imply about relying strictly on better privacy notices?',
          options: [
            'Plain-language pop-ups fully remove every ethical risk online.',
            'Structural legal protections are also needed because notices alone cannot ensure fairness.',
            'Users actually enjoy spending dozens of hours reading contracts monthly.',
            'Opt-out buttons should be removed so interfaces load more rapidly.',
            'Regulators have banned all smartphone applications from using notices.',
          ],
          answer:
            'Structural legal protections are also needed because notices alone cannot ensure fairness.',
          hint: 'Look at the closing sentence starting "Nonetheless, scholars observe".',
          evidence:
            'individual notices cannot carry the entire burden of digital fairness; baseline rules limiting exploitative data collection must operate regardless',
          explanation:
            'Even clearer pop-ups cannot protect rushed users completely, so substantive legal limits on data collection must accompany transparency.',
        },
        {
          id: 'B2_e06_q03',
          paragraphId: 'B2_e06_p2',
          questionType: 'detail',
          prompt: 'What environmental risk occurs when untreated brine enters shallow bays?',
          options: [
            'Seawater evaporates rapidly, leaving inland aquifers flooded.',
            'Lithium crystals block surface currents needed for fishing boats.',
            'Coastal tanker ships collide more often because visibility drops.',
            'Freshwater pipes freeze suddenly during peak summer heatwaves.',
            'Dense salty discharge sinks, lowering oxygen and harming seabed habitats.',
          ],
          answer:
            'Dense salty discharge sinks, lowering oxygen and harming seabed habitats.',
          hint: 'Read sentence 4 about what happens when brine is "dumped straight back into shallow bays".',
          evidence:
            'When dumped straight back into shallow bays, dense brine sinks toward the seabed, depleting local oxygen and stressing seagrass meadows and juvenile fish.',
          explanation:
            'Because brine is heavier than normal seawater, it settles along the seafloor where it reduces oxygen and harms marine life.',
        },
        {
          id: 'B2_e06_q04',
          paragraphId: 'B2_e06_p2',
          questionType: 'tone',
          prompt: 'How does the author view desalination\'s future role in arid nations?',
          options: [
            'As an indispensable tool that still requires conservation alongside it.',
            'As a reckless mistake that should be shut down immediately.',
            'As a miracle cure making leak repair completely obsolete.',
            'As an outdated method abandoned by modern coastal cities.',
            'As a purely theoretical idea never tested at city scale.',
          ],
          answer:
            'As an indispensable tool that still requires conservation alongside it.',
          hint: 'Combine "indispensable lifeline" with the closing line about complementing conservation.',
          evidence:
            'Even with cleaner designs, desalination tends to complement—rather than replace—leak repair and agricultural conservation.',
          explanation:
            'The writer endorses desalination\'s value for dry regions while pragmatically framing it as one piece of a broader water-management strategy.',
        },
        {
          id: 'B2_e06_q05',
          paragraphId: 'B2_e06_p3',
          questionType: 'purpose',
          prompt: 'Why does the author mention starting a bar-chart axis at 90 instead of zero?',
          options: [
            'To show how editors save ink when printing daily newspapers.',
            'To demonstrate that public-health numbers never exceed one hundred.',
            'To illustrate how a formatting choice can visually magnify a minor change.',
            'To teach readers how to calculate averages using spreadsheet formulas.',
            'To prove that economic growth always accelerates after sudden drops.',
          ],
          answer:
            'To illustrate how a formatting choice can visually magnify a minor change.',
          hint: 'Check what happens to a "modest two-percent rise" on a truncated axis.',
          evidence:
            'Truncating a vertical bar-chart axis so it begins at 90 instead of zero, for instance, transforms a modest two-percent rise into a towering cliff.',
          explanation:
            'The example concretely reveals how chart design can distort reader perception even without inventing false numbers.',
        },
        {
          id: 'B2_e06_q06',
          paragraphId: 'B2_e06_p3',
          questionType: 'true_false',
          prompt: 'Which action would experienced visual editors AVOID?',
          options: [
            'Labeling chart baselines clearly for readers.',
            'Maintaining identical scales across compared graphics.',
            'Acknowledging gaps where data points are missing.',
            'Encouraging audiences to verify axis labels before drawing conclusions.',
            'Silently smoothing over missing observations to create an unbroken line.',
          ],
          answer:
            'Silently smoothing over missing observations to create an unbroken line.',
          hint: 'Spot the phrase after "rather than" in the sentence describing experienced visual editors.',
          evidence:
            'acknowledging missing data rather than smoothing gaps invisibly.',
          explanation:
            'Ethical editors flag missing data explicitly rather than hiding gaps beneath artificially smooth visual curves.',
        },
        {
          id: 'B2_e06_q07',
          paragraphId: 'B2_e06_p4',
          questionType: 'inference',
          prompt: 'What unintended consequence can occur if a city creates walkable hubs without adding affordable housing?',
          options: [
            'Local groceries lose business because affluent buyers refuse to walk.',
            'Bike lanes automatically turn into high-speed freight railways.',
            'Lower-income workers may be displaced farther away, lengthening their commutes.',
            'Older residents permanently abandon clinics located inside city centers.',
            'Metropolitan rents drop sharply below historical maintenance costs.',
          ],
          answer:
            'Lower-income workers may be displaced farther away, lengthening their commutes.',
          hint: 'Read the sentence describing rising rents and distant suburbs.',
          evidence:
            'proximity quickly drives rents upward—pushing lower-income service workers into distant suburbs where commutes actually lengthen.',
          explanation:
            'Without affordable housing policies, desirable walkable neighborhoods risk pricing out the very workers who sustain them.',
        },
        {
          id: 'B2_e06_q08',
          paragraphId: 'B2_e06_p4',
          questionType: 'main_idea',
          prompt: 'What is the paragraph\'s primary message about the fifteen-minute city?',
          options: [
            'Its benefits are attractive, yet achieving them fairly requires addressing housing affordability too.',
            'Marketing brochures accurately describe how suburbs transformed into car-free villages.',
            'Walking to school damages neighborhood air quality in dense districts.',
            'Economists reject mixed-use zoning everywhere in favor of highway expansion.',
            'Only rural farming towns can realistically adopt cycle lanes.',
          ],
          answer:
            'Its benefits are attractive, yet achieving them fairly requires addressing housing affordability too.',
          hint: 'Connect the opening ideal with the concluding requirement starting "Achieving the vision equitably".',
          evidence:
            'Achieving the vision equitably therefore requires pairing mixed-use zoning and safer bike lanes with affordable housing commitments near existing neighborhood centers.',
          explanation:
            'The writer values the concept\'s social and environmental aims while warning that equity depends on coupling urban design with affordable housing.',
        },
        {
          id: 'B2_e06_q09',
          paragraphId: 'B2_e06_p5',
          questionType: 'detail',
          prompt: 'Why did local solar noon become impractical after steam railways spread?',
          options: [
            'Coal smoke hid the sun so completely that clocks stopped running.',
            'Wooden railway tracks expanded irregularly whenever noon temperatures rose.',
            'Stagecoach operators demanded parliaments ban overnight steam trains.',
            'Competing local times confused travelers and risked dangerous timetable errors.',
            'Rural towns preferred measuring time by monthly harvest calendars instead.',
          ],
          answer:
            'Competing local times confused travelers and risked dangerous timetable errors.',
          hint: 'Check sentence 4 for the operational crisis on single-track lines.',
          evidence:
            'stations separated by modest distances kept conflicting local times, triggering confusion among travelers and dangerous scheduling miscalculations.',
          explanation:
            'Fast trains crossing multiple local-noon zones created scheduling hazards that made synchronized time zones essential.',
        },
        {
          id: 'B2_e06_q10',
          paragraphId: 'B2_e06_p6',
          questionType: 'inference',
          prompt: 'Which conclusion best aligns with the cognitive research on color labels?',
          options: [
            'People lacking a word for light blue cannot physically detect bright skies.',
            'Linguistic labels subtly accelerate recognition without altering basic vision.',
            'Eye anatomy varies dramatically depending on a speaker\'s native alphabet.',
            'Timed laboratory tests prove every language owns identical color vocabularies.',
            'Grouping green and blue slows human walking speed outdoors.',
          ],
          answer:
            'Linguistic labels subtly accelerate recognition without altering basic vision.',
          hint: 'Look at the final two sentences comparing eye physiology with verbal labels.',
          evidence:
            'Language rarely blinds us to unseen colors; rather, it gently tilts which contrasts our brains flag most effortlessly.',
          explanation:
            'Researchers reject extreme determinism: shared eyes see the same colors, while distinct words simply speed up sorting near named boundaries.',
        },
      ],
    },
    {
      id: 'B2_exam_07',
      examNumber: 7,
      level: 'B2',
      title: 'Exam 7: Innovation & Human Trade-Offs',
      subtitle:
        'Examine synthetic voices, dynamic pricing, universal signage, decision fatigue, and sustainable tourism.',
      difficulty: 'medium',
      optionCount: 5,
      paragraphs: [
        {
          id: 'B2_e07_p1',
          title: 'Synthetic Voices and Archival Preservation',
          topic: 'AI',
          text: 'Museums and oral-history archives hold thousands of fragile recordings documenting endangered dialects and vanishing trades. Increasingly, archivists experiment with synthetic voice models capable of generating spoken narration or restoring damaged syllables in faded cassette tapes. Supporters argue that lifelike audio draws younger audiences far more vividly than walls of silent transcript text. Yet preservation ethicists raise a sharp cautionary distinction between restoration and invention.\n\nReconstructing a missing word from verified linguistic notes differs fundamentally from synthesizing speeches a historical figure never delivered. Curators who invite listeners to hear a recreated nineteenth-century letter read aloud in a cloned voice may boost gallery engagement briefly, yet visitors easily forget where documented phrasing stops and algorithmic guesswork begins. That confusion matters especially for family descendants and community elders who entrust irreplaceable personal recordings to public institutions in good faith. Responsible audio teams therefore maintain untouched master files separately, document every processing step in public catalogs, and flag synthetic narration unambiguously before playback starts. Without transparent labeling marking which syllables are archival and which are computer-generated, institutions risk blurring authentic testimony into polished entertainment—gradually eroding public confidence in historical records that depend precisely on verifiable provenance.',
        },
        {
          id: 'B2_e07_p2',
          title: 'Dynamic Pricing Beyond Airline Tickets',
          topic: 'Economics',
          text: 'Travelers have long accepted that an airline seat costs more on a holiday Friday than on a quiet Tuesday morning. Today, software-driven dynamic pricing is spreading rapidly into concert venues, theme parks, parking garages, and even fast-food menus. In theory, fluctuating prices smooth out demand by nudging flexible buyers toward off-peak windows while keeping peak facilities financially viable. Managers point out that steady revenue during high-traffic weekends can occasionally subsidize discounted Tuesday openings or lower baseline entry fees for budget-conscious visitors.\n\nEconomists note, however, that fairness perceptions depend heavily on predictability. Airlines publish clear fare calendars shoppers can compare weeks in advance, whereas sudden surge charges triggered during a rainstorm or crowded lunch rush often provoke resentment. When a family steps into a familiar cafe only to discover sandwiches cost noticeably more because two tour buses parked outside, the adjustment feels opportunistic rather than rational. Digital menu boards capable of updating prices silently every hour heighten that suspicion further, especially for customers on tight weekly budgets who plan errands carefully. When consumers feel punished for urgent, inflexible needs, short-term margin gains may come at the expense of lasting customer goodwill.',
        },
        {
          id: 'B2_e07_p3',
          title: 'Universal Symbols and Multilingual Signage',
          topic: 'Design',
          text: 'Airports, Olympic stadiums, and international hospitals rely heavily on minimalist pictograms—simplified arrows, silhouettes, and medical icons meant to guide strangers without requiring a shared language. Good pictograms compress vital warnings into instant visual recognition, cutting hesitation during crowded emergencies. Nevertheless, designers caution that "universal" icons are rarely as self-evident as they look inside a studio meeting. Symbols anchored in regional gestures, outdated objects like floppy disks, or cultural assumptions about left-to-right reading can baffle travelers raised in different traditions.\n\nEven seemingly straightforward graphics—such as a stylized outline of a pharmacy pill bottle or a curved staircase arrow—occasionally draw wildly different guesses when shown outside their familiar context. Inside busy terminals where passengers juggle baggage, fatigue, and tight connections, a tiny ambiguous detail can trigger wrong turns or clog narrow exits. Pairing spare icons with concise multilingual labels often improves speed without sacrificing visual neatness, especially for high-stakes medical or fire alerts. Designers who ignore that step risk creating sleek architectural hallways that look impressive in photography magazines while leaving first-time visitors hesitating helplessly at crowded junctions. Leading wayfinding teams therefore test draft icons with diverse age groups and language backgrounds before installing them permanently. Clarity emerges less from artistic minimalism alone than from observing real people navigate under mild time pressure.',
        },
        {
          id: 'B2_e07_p4',
          title: 'Decision Fatigue in High-Stakes Professions',
          topic: 'Neuroscience',
          text: 'Popular articles often claim that willpower works exactly like a muscle that empties completely by late afternoon. Modern psychology treats that strict depletion model skeptically, yet fieldwork still documents a subtler pattern labeled decision fatigue. Across long shifts filled with repetitive judgment calls, clinicians, editors, and safety inspectors gradually drift toward mentally effortless defaults: postponing complex evaluations, sticking rigidly to familiar prescriptions, or saying no to borderline requests.\n\nAnalyzing dozens of nuanced cases back-to-back demands continuous comparison of competing risks, exceptions, and uncertain evidence. Rather than total exhaustion, the shift reflects rising mental cost and subtle risk aversion. When the brain senses mounting friction after hours of uninterrupted choices, preserving the status quo feels safer than authorizing an unusual exception that might invite later blame. Importantly, professionals rarely notice the gradual tilt inside themselves while working at high speed; retrospective audits of charts and inspection logs are usually what expose the pattern clearly. In courtrooms and regulatory committees alike, reviewing approval rates chronologically often uncovers steep late-afternoon dips that surprise even seasoned experts who genuinely believed their judgment stayed consistent all day. Forward-looking hospitals counter this drift not by lecturing staff to try harder, but by simplifying routine interfaces, staggering high-risk reviews earlier in shifts, and scheduling genuine restorative breaks away from screens.',
        },
        {
          id: 'B2_e07_p5',
          title: 'Ethical Tourism and Carrying Capacity',
          topic: 'Ethics',
          text: 'Tourism frequently injects vital income into coastal villages and historic mountain towns whose traditional industries have declined. At the same time, unchecked visitor volume triggers familiar pressures: strained water networks, inflated housing prices that push locals outward, and delicate trails worn bare by daily foot traffic. Ecologists borrow the term carrying capacity to ask how many guests a destination can absorb before degrading the very culture or landscape visitors travel to experience.\n\nDetermining that threshold involves far more than counting empty beds or parking stalls. A compact harbor town hosting thousands of daytime cruise passengers for four intense hours may endure severe crowding, noise, and waste without earning sustained support for local bakeries or family guesthouses. Conversely, modest numbers of overnight guests who stay longer often spread spending more evenly across neighborhood businesses while placing gentler strain on narrow streets. Seasonal infrastructure budgets add another subtle wrinkle: towns must fund drinking-water pipes, sewage treatment, and emergency clinics oversized enough for peak August crowds even when those expensive facilities sit half-empty throughout quiet winter months. Capping daily tickets or introducing seasonal entry permits initially sparks protests from short-term lodging owners worried about lost revenue. Over longer horizons, however, communities that curb overcrowding often retain higher visitor satisfaction and preserve the fragile livelihoods dependent on long-term ecological health.',
        },
      ],
      questions: [
        {
          id: 'B2_e07_q01',
          paragraphId: 'B2_e07_p1',
          questionType: 'main_idea',
          prompt: 'What is the central concern raised by preservation ethicists in this paragraph?',
          options: [
            'Digital voice tools erase fragile cassette tapes the moment museums scan them.',
            'Younger museum visitors refuse to listen to any narrated exhibits.',
            'Unlabeled AI-generated audio threatens to confuse authentic historical records with invented content.',
            'Endangered dialects contain too few syllables for software to study accurately.',
            'Museums should replace all transcripts permanently with fictional celebrity voices.',
          ],
          answer:
            'Unlabeled AI-generated audio threatens to confuse authentic historical records with invented content.',
          hint: 'Look closely at the distinction between "restoration and invention" and the risk to "verifiable provenance".',
          evidence:
            'Without transparent labeling marking which syllables are archival and which are computer-generated, institutions risk blurring authentic testimony into polished entertainment',
          explanation:
            'Ethicists do not ban restoration outright; their core warning is that failing to label synthetic audio undermines historical trustworthiness.',
        },
        {
          id: 'B2_e07_q02',
          paragraphId: 'B2_e07_p1',
          questionType: 'vocabulary',
          prompt: 'The word "provenance" in the final sentence is closest in meaning to:',
          options: [
            'Translation accuracy across three dialects.',
            'Volume level measured in decibels.',
            'Financial profit from ticket sales.',
            'Popularity among younger listeners.',
            'Documented origin and authenticity.',
          ],
          answer: 'Documented origin and authenticity.',
          hint: 'Consider what makes a historical record trustworthy when synthetic audio enters the archive.',
          evidence:
            'gradually eroding public confidence in historical records that depend precisely on verifiable provenance.',
          explanation:
            'In archival contexts, "provenance" refers to a record\'s documented source and chain of authenticity.',
        },
        {
          id: 'B2_e07_q03',
          paragraphId: 'B2_e07_p1',
          questionType: 'purpose',
          prompt: 'Why does the author contrast "reconstructing a missing word" with "synthesizing speeches"?',
          options: [
            'To show that both methods rely on identical cassette repair machines.',
            'To draw an ethical line between careful repair and fabricated testimony.',
            'To prove that faded recordings have zero educational value today.',
            'To encourage historians to write dramatic dialogues for missing eras.',
            'To criticize younger generations for avoiding silent library books.',
          ],
          answer:
            'To draw an ethical line between careful repair and fabricated testimony.',
          hint: 'Check sentence 4 introducing "a sharp cautionary distinction".',
          evidence:
            'Reconstructing a missing word from verified linguistic notes differs fundamentally from synthesizing speeches a historical figure never delivered.',
          explanation:
            'The contrast clarifies where acceptable archival restoration ends and ethically dubious fabrication begins.',
        },
        {
          id: 'B2_e07_q04',
          paragraphId: 'B2_e07_p2',
          questionType: 'inference',
          prompt: 'When are customers most likely to view dynamic pricing as unfair?',
          options: [
            'When airlines publish seasonal fare calendars months ahead.',
            'When flexible buyers intentionally book tickets during quiet mornings.',
            'When parking garages display hourly rates outside the entrance.',
            'When prices spike unexpectedly during immediate, unavoidable needs.',
            'When concert venues offer discounted seats for weekday matinees.',
          ],
          answer:
            'When prices spike unexpectedly during immediate, unavoidable needs.',
          hint: 'Contrast predictable airline calendars with "sudden surge charges" and "urgent, inflexible needs".',
          evidence:
            'When consumers feel punished for urgent, inflexible needs, short-term margin gains may come at the expense of lasting customer goodwill.',
          explanation:
            'Predictable calendars feel manageable, whereas abrupt surges targeting buyers with little flexibility trigger perceptions of exploitation.',
        },
        {
          id: 'B2_e07_q05',
          paragraphId: 'B2_e07_p2',
          questionType: 'tone',
          prompt: 'Which best describes the author\'s attitude toward spreading dynamic pricing?',
          options: [
            'Cautious and attentive to consumer fairness.',
            'Indifferent to how shoppers react to sudden fees.',
            'Vehemently opposed to all airline ticket pricing.',
            'Eager for restaurants to change prices every five minutes.',
            'Mocking toward travelers who fly on holiday weekends.',
          ],
          answer: 'Cautious and attentive to consumer fairness.',
          hint: 'Notice how the passage recognizes the economic theory yet flags reputational risks.',
          evidence:
            'Economists note, however, that fairness perceptions depend heavily on predictability.',
          explanation:
            'The author acknowledges dynamic pricing\'s theoretical utility while warning businesses not to sacrifice long-term trust for sudden surges.',
        },
        {
          id: 'B2_e07_q06',
          paragraphId: 'B2_e07_p3',
          questionType: 'detail',
          prompt: 'Why can supposedly "universal" pictograms confuse international travelers?',
          options: [
            'Hospitals print them exclusively in microscopic black fonts.',
            'They sometimes depend on culturally specific gestures, outdated objects, or reading habits.',
            'Olympic stadiums forbid placing directional arrows near exit doors.',
            'Diverse age groups always interpret bright red triangles as restaurants.',
            'Modern studios refuse to draw human silhouettes on metal signs.',
          ],
          answer:
            'They sometimes depend on culturally specific gestures, outdated objects, or reading habits.',
          hint: 'Read sentence 4 listing examples such as floppy disks.',
          evidence:
            'Symbols anchored in regional gestures, outdated objects like floppy disks, or cultural assumptions about left-to-right reading can baffle travelers',
          explanation:
            'Pictograms reflect designers\' cultural and generational reference points, so icons that look obvious locally may mislead outsiders.',
        },
        {
          id: 'B2_e07_q07',
          paragraphId: 'B2_e07_p3',
          questionType: 'true_false',
          prompt: 'Which statement is supported by the paragraph?',
          options: [
            'Artistic minimalism alone guarantees every traveler understands a sign instantly.',
            'Older and younger travelers invariably interpret abstract symbols identically.',
            'Pictograms slow emergency evacuations compared with five-paragraph notices.',
            'Testing icons with varied groups helps confirm clarity under realistic pressure.',
            'Floppy disk icons remain universally familiar to first-time teenage flyers.',
          ],
          answer:
            'Testing icons with varied groups helps confirm clarity under realistic pressure.',
          hint: 'Check the last two sentences on wayfinding teams.',
          evidence:
            'Leading wayfinding teams therefore test draft icons with diverse age groups and language backgrounds before installing them permanently.',
          explanation:
            'Empirical testing with diverse users under realistic conditions—not studio intuition—is what makes signage genuinely clear.',
        },
        {
          id: 'B2_e07_q08',
          paragraphId: 'B2_e07_p4',
          questionType: 'reference',
          prompt: 'What does "this drift" in the final sentence refer to?',
          options: [
            'The decline in newspaper subscriptions among safety inspectors.',
            'The movement of hospital patients between rural and urban clinics.',
            'The gradual shift toward mentally easier default choices over long shifts.',
            'The technical failure of aging desktop monitor screens.',
            'The seasonal rotation of popular psychology magazine topics.',
          ],
          answer:
            'The gradual shift toward mentally easier default choices over long shifts.',
          hint: 'Look back at sentence 3 describing what professionals "gradually drift toward".',
          evidence:
            'clinicians, editors, and safety inspectors gradually drift toward mentally effortless defaults',
          explanation:
            '"This drift" condenses the earlier description of professionals favoring safe, low-effort defaults during prolonged decision-heavy shifts.',
        },
        {
          id: 'B2_e07_q09',
          paragraphId: 'B2_e07_p4',
          questionType: 'inference',
          prompt: 'Why do forward-looking hospitals redesign interfaces and schedules instead of lecturing staff?',
          options: [
            'Because lecturing reduces medical licensing costs across regional clinics.',
            'Because hospital staff refuse to attend any training sessions on patient safety.',
            'Because screens automatically heal patient symptoms during overnight breaks.',
            'Because psychologists confirmed willpower literally disappears at precisely 4 p.m.',
            'Because decision fatigue stems from cumulative task load rather than mere lack of effort.',
          ],
          answer:
            'Because decision fatigue stems from cumulative task load rather than mere lack of effort.',
          hint: 'Tie "rising mental cost" together with structural fixes like staggering reviews and breaks.',
          evidence:
            'Forward-looking hospitals counter this drift not by lecturing staff to try harder, but by simplifying routine interfaces, staggering high-risk reviews earlier in shifts, and scheduling genuine restorative breaks away from screens.',
          explanation:
            'Treating fatigue as a system-design issue recognizes that sheer motivation cannot indefinitely override mounting cognitive load.',
        },
        {
          id: 'B2_e07_q10',
          paragraphId: 'B2_e07_p5',
          questionType: 'logical_next',
          prompt: 'Which topic would most logically follow this paragraph on ethical tourism?',
          options: [
            'Case studies of destinations that successfully managed seasonal permits while supporting local livelihoods.',
            'A technical manual explaining how hotel laundries fold linen sheets rapidly.',
            'A historical timeline of nineteenth-century alpine railway tunnels.',
            'Arguments favoring unlimited cruise-ship docking in every coastal village.',
            'A ranking of airline loyalty credit cards for budget travelers.',
          ],
          answer:
            'Case studies of destinations that successfully managed seasonal permits while supporting local livelihoods.',
          hint: 'Look at the closing claim about communities curbing overcrowding while preserving livelihoods.',
          evidence:
            'communities that curb overcrowding often retain higher visitor satisfaction and preserve the fragile livelihoods dependent on long-term ecological health.',
          explanation:
            'Real-world examples of permit systems balancing revenue and ecology naturally follow this concluding claim.',
        },
      ],
    },
    {
      id: 'B2_exam_08',
      examNumber: 8,
      level: 'B2',
      title: 'Exam 8: Competing Claims & Nuance',
      subtitle:
        'Dissect carbon offsets, Goodhart\'s Law, narrative journalism, early censorship, AI bias, and tactical urbanism.',
      difficulty: 'hard',
      optionCount: 5,
      paragraphs: [
        {
          id: 'B2_e08_p1',
          title: 'Carbon Offsets and the Additionality Problem',
          topic: 'Climate',
          text: 'Voluntary carbon offsets allow corporations to compensate for unavoidable emissions by funding projects such as forest protection or renewable installations elsewhere. On paper, the accounting looks reassuringly neat: one ton released here cancels against one ton prevented abroad. Yet climate auditors increasingly question a decisive criterion known as additionality—whether a funded project would truly have failed to happen without offset revenue. When brokers award credits to forests that were already legally safeguarded, or to solar farms already profitable on their own, buyers purchase a comforting certificate while global atmospheric carbon continues rising undisturbed.\n\nAdditionality is only the first hurdle in a notoriously fragile verification chain. Auditors must also test permanence—whether stored carbon will remain locked inside trees for decades rather than escaping during drought, disease, or severe wildfire—and guard against leakage, where protecting one patch of woodland simply pushes logging crews into a neighboring valley. Because landowners possess far more local knowledge than distant certification firms, baseline estimates of what would have been cut without intervention often skew generously upward. Even well-intentioned registries face structural conflicts of interest when project developers themselves pay the inspecting bodies tasked with approving credit volumes. Without independent registries backed by satellite monitoring and transparent public audits, corporate claims of "net-zero" progress risk resting on optimistic paperwork rather than verifiable atmospheric reductions.\n\nDefenders reply that imperfect markets still channel private capital toward conservation that strapped governments underfund. In ecologically vital regions lacking enforcement budgets, modest revenue sharing can finance local rangers, firebreaks, and alternative livelihoods for rural households. Nonetheless, investors and sustainability teams increasingly distinguish high-integrity carbon removal from cheap avoidance credits sold in bulk. Critics counter that lenient verification risks delaying genuine operational cuts, turning offsets into an administrative detour rather than a credible bridge toward decarbonization.',
        },
        {
          id: 'B2_e08_p2',
          title: 'Goodhart\'s Law in Public Incentives',
          topic: 'Economics',
          text: 'Economist Charles Goodhart famously observed that once a statistical measure becomes an explicit target, it stops functioning as a trustworthy measure. Public services supply vivid reminders of this paradox. When hospitals are penalized strictly if emergency-room wait times exceed four hours, administrators may hastily admit patients into hallway beds merely to stop the official clock—technically hitting the threshold without accelerating actual treatment. Similarly, grading schools solely on standardized pass rates can tempt educators to concentrate intensely on borderline students while sidelining both struggling learners and curious high achievers.\n\nThe distortion rarely stems from malice or cynicism among frontline staff. Rather, employees facing rigid bonuses, funding cuts, or public league tables respond rationally to the incentives written on paper. Call centers rewarded strictly for short average handling times encourage agents to rush complicated inquiries, forcing callers to dial back twice and silently raising total workload. In academic research, evaluating scholars largely by raw publication counts encourages slicing one modest finding into several thin papers instead of pursuing risky, long-horizon investigations that might take years to mature. Once every actor learns which proxy matters most, optimizing the number quietly diverges from serving the underlying mission. Employees soon grow cynical about slogans praising quality when promotions and bonuses visibly reward whichever department games the official scorecard most aggressively.\n\nGoodhart\'s Law does not imply that institutions should abandon measurement altogether; rather, it underscores why single metrics distort incentives. Properly interpreted, dashboards remain invaluable early-warning signals capable of revealing bottlenecks before crises deepen. Trouble erupts only when executives confuse the simplified indicator with reality itself and punish teams mechanically for missing narrow quotas. Resilient governance pairs quantitative indicators with independent qualitative review so that numbers inform judgment instead of silently replacing it.',
        },
        {
          id: 'B2_e08_p3',
          title: 'Investigative Podcasts and Narrative Bias',
          topic: 'Media',
          text: 'Serialized investigative podcasts have revived long-form journalism for millions of listeners who seldom read multi-page newspaper exposés. Weaving archival audio, field recordings, and intimate interviews into weekly cliffhangers makes complex legal or financial disputes extraordinarily compelling. Nonetheless, media scholars warn that narrative momentum quietly reshapes editorial priorities. Classic storytelling favors tidy arcs featuring unmistakable villains, sympathetic victims, and dramatic turning points.\n\nReal institutional failures, by contrast, frequently unfold through diffuse committee compromises, boring procurement spreadsheets, and shared oversight gaps that resist suspenseful pacing. Audio craft amplifies this pull even further: sparse piano chords, hushed narration, and lingering silence around a reluctant interviewee invite listeners to interpret ordinary caution as guilty evasion. Meanwhile, charismatic eyewitnesses naturally dominate episode airtime over cautious regulators or records clerks whose nuanced explanations flatten theatrical tension. Over six or eight bingeable episodes, selective editing can make a provisional hypothesis feel like an airtight courtroom verdict long before corroborating documents settle the dispute. Even diligent reporters admit that crafting weekly hooks creates constant pressure to trim boring technical caveats, though those very caveats often clarify who held real decision-making authority inside sprawling bureaucracies.\n\nWhen producers trim ambiguous context to preserve listener tension, audiences may leave emotionally convinced of a single culprit even when documented responsibility remains tangled. Unlike a written investigative report where footnotes, hyperlinks, and competing timelines sit plainly beside each claim, spoken stories rush forward at a fixed pace that discourages pausing to cross-check details. Responsible shows already counter this imbalance by publishing companion transcripts, inviting rebuttal interviews, and explaining openly why certain leads reached dead ends. Compelling audio thus demands heightened transparency about what evidence was condensed—and which unanswered uncertainties resist neat dramatic closure.',
        },
        {
          id: 'B2_e08_p4',
          title: 'The Printing Press and Early Censorship',
          topic: 'History',
          text: 'Popular histories often celebrate fifteenth-century movable-type printing as an instant, effortless triumph for open intellectual inquiry across early modern Europe. In everyday practice, secular rulers and church authorities recognized the press\'s destabilizing reach almost immediately, responding with strict licensing registries, mandatory pre-publication reviews, and indexed lists of prohibited titles. Far from eradicating dissent, however, censorship inadvertently stimulated an agile underground book trade. Printers operated near jurisdictional borders, slipped controversial pamphlets inside shipping crates marked as religious primers, and reissued banned essays under harmless pseudonyms. Paradoxically, official bans occasionally multiplied a text\'s notoriety, drawing curious readers who might otherwise have ignored dense theological disputes.\n\nLogistical realities favored mobility over rigid enforcement. Unlike towering wooden presses carved from scarce timber, smaller bundles of metal type and folded sheets traveled easily on river barges or merchant packhorses. Whenever one city tightened inspections or raided workshops, resourceful publishers relocated a few days\' journey away into a rival principality eager for tax revenue from prosperous book fairs. Booksellers themselves developed coded catalogs, quiet back-room stock, and false imprint dates that blurred responsibility when magistrates arrived unannounced. Smugglers learned which frontier crossings changed guards at dusk and relied on traveling peddlers to disperse single unbound signatures across rural inns and market fairs far beyond urban inspectors\' reach.\n\nOver subsequent centuries, censors repeatedly adapted by targeting distribution networks, postal coaches, and paper monopolies rather than individual authors alone. Yet each round of restriction prompted corresponding evasions—from circulating handwritten newsletters to shortening tracts so readers could memorize or copy key passages swiftly. Rather than settling cleanly in favor of liberty or authority, every leap in copying speed merely altered the terrain of negotiation. Thus, early printing ushered in neither effortless freedom nor airtight control, but an enduring cat-and-mouse contest between information technologies and institutional gatekeepers.',
        },
        {
          id: 'B2_e08_p5',
          title: 'Automation Bias in Medical Diagnostics',
          topic: 'AI',
          text: 'Diagnostic software trained on tens of thousands of radiology scans can now flag subtle tumors or retinal lesions with accuracy rivaling experienced specialists. Naturally, hospital leaders hope that pairing human physicians with algorithmic second opinions will capture the strengths of both. Yet clinical simulations reveal a subtle psychological hazard known as automation bias: once clinicians trust a tool\'s general competence, they gradually scrutinize its individual recommendations less rigorously. When a model flags a suspicious shadow accurately nine times in ten, tired doctors may overlook a glaring error on the tenth case—or dismiss an unusual symptom the algorithm never highlighted.\n\nThat pattern intensifies during crowded night shifts when cognitive bandwidth runs thin and time pressures reward swift confirmation. Equally concerning, diagnostic systems trained primarily on common conditions from major urban hospitals can stumble quietly when encountering rare variants or underrepresented patient demographics. Yet if an interface displays crisp percentages and authoritative visual outlines without explaining its blind spots, clinicians often absorb the machine\'s verdict prematurely before assembling an independent hypothesis. Subtle fatigue only compounds that shortcut: after reviewing eighty routine scans since dawn, agreeing with a sleek software flag feels far less taxing than drafting a dissenting justification. Ironically, overly confident interface cues such as bold red alerts amplify that deference.\n\nIn response, safety researchers test workflow designs that reorder the human-machine encounter. Asking a physician to record a brief provisional assessment before revealing the algorithm\'s overlay reduces anchoring dramatically while preserving the tool\'s value as a genuine second check. Presenting plain confidence intervals alongside examples of cases where the model historically erred encourages healthy skepticism rather than blind acceptance. Effective integration therefore trains clinicians to challenge software outputs routinely and surfaces calibrated uncertainty rather than illusory perfection.',
        },
        {
          id: 'B2_e08_p6',
          title: 'Tactical Urbanism and Civic Legitimacy',
          topic: 'Urban Planning',
          text: 'Frustrated by years of stalled municipal reviews, neighborhood coalitions increasingly practice tactical urbanism: painting provisional crosswalks overnight, arranging planters to narrow speeding lanes, or turning neglected parking bays into weekend seating areas. Advocates praise these low-cost experiments because they let residents feel safer streets immediately rather than debating abstract engineering blueprints for decades. Temporary chalk lines and movable wooden benches also generate real-world observations—showing where delivery vans actually pause or how pedestrians truly cross intersections—at a fraction of the expense required for permanent concrete reconstruction.\n\nYet municipal critics question whether informal interventions erode democratic legitimacy. Streets serve far more stakeholders than the residents living beside a single corner: regional bus passengers, freight drivers, visually impaired pedestrians, and emergency crews all depend on predictable geometry. Loud, well-connected blocks may reshape shared roads swiftly to suit local preferences, while lower-income corridors lacking spare money or flexible leisure hours remain neglected—or find unvetted street changes disrupting delivery vans and emergency vehicles. Even well-meaning volunteers occasionally misplace heavy planters inside wheelchair turning zones or obscure sightlines near schools, shifting liability back onto city departments that never approved the layout. Residents who work rotating evening shifts or manage mobility challenges also report missing informal weekend consultations announced only through neighborhood social feeds rather than official public mailings.\n\nDebate therefore turns less on whether experimentation has merit than on who holds the authority to initiate it and bear its consequences. Many residents acknowledge that slow bureaucratic channels fuel legitimate impatience, particularly on corridors marked by repeated collisions. At the same time, fairness demands predictable standards that protect underrepresented districts and mobility-impaired travelers from improvised alterations. Planners increasingly seek a middle path: officially sanctioned pilot zones that preserve rapid, reversible testing while ensuring transparent public input and equal safety reviews across every neighborhood.',
        },
      ],
      questions: [
        {
          id: 'B2_e08_q01',
          paragraphId: 'B2_e08_p1',
          questionType: 'inference',
          prompt: 'Which offset project would clearly FAIL the test of "additionality"?',
          options: [
            'A solar installation built strictly because offset revenue covered its otherwise unpayable deficit.',
            'An expensive methane-capture system installed at a factory that had zero legal obligation to fund it.',
            'A wetland restoration site that would otherwise remain drained for commercial pastureland.',
            'A legally protected national forest that faces no realistic threat of logging even without offset sales.',
            'A reforestation corridor funded exclusively by voluntary buyer credits in a degraded watershed.',
          ],
          answer:
            'A legally protected national forest that faces no realistic threat of logging even without offset sales.',
          hint: 'Apply the definition: would the project fail to happen without offset revenue?',
          evidence:
            'When brokers award credits to forests that were already legally safeguarded, or to solar farms already profitable on their own, buyers purchase a comforting certificate while global atmospheric carbon continues rising undisturbed.',
          explanation:
            'Because a forest already shielded by law would stay standing anyway, crediting it produces no additional emissions savings.',
        },
        {
          id: 'B2_e08_q02',
          paragraphId: 'B2_e08_p1',
          questionType: 'purpose',
          prompt: 'Why does the author call leniently verified offsets "an administrative detour"?',
          options: [
            'To emphasize that brokers must ship paper certificates along rural highways.',
            'To convey critics\' view that weak offsets divert firms from making real emissions reductions.',
            'To praise international conservation groups for streamlining paperwork.',
            'To show that governments prefer taxing airlines instead of funding forests.',
            'To illustrate why renewable solar panels lose efficiency during cloudy months.',
          ],
          answer:
            'To convey critics\' view that weak offsets divert firms from making real emissions reductions.',
          hint: 'Read the contrast in the closing sentence: "detour rather than a credible bridge".',
          evidence:
            'Critics counter that lenient verification risks delaying genuine operational cuts, turning offsets into an administrative detour rather than a credible bridge toward decarbonization.',
          explanation:
            'The metaphor argues that weak credits let organizations appear compliant while postponing real structural emission cuts.',
        },
        {
          id: 'B2_e08_q03',
          paragraphId: 'B2_e08_p2',
          questionType: 'main_idea',
          prompt: 'Which conclusion best aligns with the author\'s interpretation of Goodhart\'s Law?',
          options: [
            'Public agencies should stop publishing any statistical data permanently.',
            'Hospitals should eliminate emergency rooms wherever waiting times exceed four hours.',
            'Private businesses remain completely immune to distorted performance incentives.',
            'Standardized tests automatically improve curiosity among both struggling and advanced students.',
            'Performance metrics stay useful only when balanced by qualitative oversight rather than treated as sole targets.',
          ],
          answer:
            'Performance metrics stay useful only when balanced by qualitative oversight rather than treated as sole targets.',
          hint: 'Check the last two sentences distinguishing total abandonment from balanced governance.',
          evidence:
            'Resilient governance pairs quantitative indicators with independent qualitative review so that numbers inform judgment instead of silently replacing it.',
          explanation:
            'The paragraph rejects discarding numbers entirely, advocating instead a mix of quantitative indicators and human judgment to prevent gaming.',
        },
        {
          id: 'B2_e08_q04',
          paragraphId: 'B2_e08_p2',
          questionType: 'vocabulary',
          prompt: 'In the context of hospital wait times, "stopping the official clock" means:',
          options: [
            'Technically closing the measured interval on paper without speeding genuine care.',
            'Physically breaking hallway wall clocks before inspectors arrive.',
            'Canceling every scheduled afternoon surgery across the city.',
            'Extending doctors\' mandatory overnight shifts by four hours.',
            'Replacing digital intake records with handwritten parchment logs.',
          ],
          answer:
            'Technically closing the measured interval on paper without speeding genuine care.',
          hint: 'Notice how admitting patients into "hallway beds" satisfies the rule superficially.',
          evidence:
            'administrators may hastily admit patients into hallway beds merely to stop the official clock—technically hitting the threshold without accelerating actual treatment.',
          explanation:
            'The idiom highlights compliance with the metric\'s letter while bypassing its underlying healthcare purpose.',
        },
        {
          id: 'B2_e08_q05',
          paragraphId: 'B2_e08_p3',
          questionType: 'inference',
          prompt: 'What tension lies at the heart of investigative podcasting?',
          options: [
            'Listeners dislike audio recordings featuring real field interviews.',
            'Traditional newspapers publish exclusively fictional crime dramas.',
            'The demands of suspenseful storytelling can oversimplify messy institutional accountability.',
            'Weekly release schedules force producers to invent entirely imaginary historical archives.',
            'Procurement spreadsheets attract wider audiences than dramatic cliffhangers.',
          ],
          answer:
            'The demands of suspenseful storytelling can oversimplify messy institutional accountability.',
          hint: 'Contrast "tidy arcs featuring unmistakable villains" with "diffuse committee compromises".',
          evidence:
            'When producers trim ambiguous context to preserve listener tension, audiences may leave emotionally convinced of a single culprit even when documented responsibility remains tangled.',
          explanation:
            'Engaging audio thrives on crisp conflict and clear villains, yet real systemic failures are often fragmented and unglamorous.',
        },
        {
          id: 'B2_e08_q06',
          paragraphId: 'B2_e08_p3',
          questionType: 'tone',
          prompt: 'Which phrase best captures the writer\'s attitude toward serialized investigative podcasts?',
          options: [
            'Indifferent to whether audiences understand complex disputes.',
            'Bitterly dismissive of long-form audio journalism as pure gossip.',
            'Uncritically enthusiastic that podcasts have perfected objectivity.',
            'Amused by listeners who still subscribe to print newspapers.',
            'Appreciative of their reach yet watchful about narrative distortion.',
          ],
          answer:
            'Appreciative of their reach yet watchful about narrative distortion.',
          hint: 'Balance "extraordinarily compelling" with "demands heightened transparency".',
          evidence:
            'Compelling audio thus demands heightened transparency about what evidence was condensed—and which unanswered uncertainties resist neat dramatic closure.',
          explanation:
            'The author admires how podcasts revitalize deep reporting while urging transparent handling of complexity and uncertainty.',
        },
        {
          id: 'B2_e08_q07',
          paragraphId: 'B2_e08_p4',
          questionType: 'true_false',
          prompt: 'Which claim about early printing and censorship is NOT supported by the paragraph?',
          options: [
            'Authorities responded promptly to printing with licensing and review rules.',
            'Smugglers sometimes hid controversial texts among shipments of religious books.',
            'Censorship successfully stamped out underground pamphleteering across Europe.',
            'Official bans occasionally raised public curiosity about restricted works.',
            'Some printers worked near borders to complicate jurisdictional enforcement.',
          ],
          answer:
            'Censorship successfully stamped out underground pamphleteering across Europe.',
          hint: 'Look at sentence 3 beginning "Far from eradicating dissent".',
          evidence:
            'Far from eradicating dissent, however, censorship inadvertently stimulated an agile underground book trade.',
          explanation:
            'The passage explicitly says censorship failed to erase dissent and instead fueled an agile clandestine trade.',
        },
        {
          id: 'B2_e08_q08',
          paragraphId: 'B2_e08_p4',
          questionType: 'vocabulary',
          prompt: 'What does "notoriety" most closely mean in sentence 5?',
          options: [
            'Widespread, often controversial public attention.',
            'Official endorsement from royal library boards.',
            'Technical perfection in metal type alignment.',
            'Permanent obscurity inside locked archives.',
            'Financial ruin caused by high ink taxes.',
          ],
          answer: 'Widespread, often controversial public attention.',
          hint: 'Link "notoriety" with "drawing curious readers who might otherwise have ignored" the texts.',
          evidence:
            'official bans occasionally multiplied a text\'s notoriety, drawing curious readers who might otherwise have ignored dense theological disputes.',
          explanation:
            '"Notoriety" refers to being widely known specifically because of controversy, scandal, or prohibition.',
        },
        {
          id: 'B2_e08_q09',
          paragraphId: 'B2_e08_p5',
          questionType: 'inference',
          prompt: 'Why can bold red alert icons actually worsen diagnostic errors when paired with strong AI?',
          options: [
            'Red lights blind clinicians physically when inspecting digital monitors.',
            'Trained specialists trust handwritten notes far more than accurate algorithms.',
            'Radiology software deliberately hides lesions whenever hospitals run simulations.',
            'Overconfident visual cues encourage physicians to defer passively instead of questioning the model.',
            'Alerts automatically erase patient histories from hospital storage drives.',
          ],
          answer:
            'Overconfident visual cues encourage physicians to defer passively instead of questioning the model.',
          hint: 'Connect "overly confident interface cues" with "amplify that deference".',
          evidence:
            'Ironically, overly confident interface cues such as bold red alerts amplify that deference.',
          explanation:
            'Strong visual authority exaggerates automation bias, lowering clinicians\' vigilance when the algorithm errs or misses an edge case.',
        },
        {
          id: 'B2_e08_q10',
          paragraphId: 'B2_e08_p6',
          questionType: 'logical_next',
          prompt: 'What would the paragraph most logically discuss next?',
          options: [
            'Why ancient Roman stone roads required fewer painted lines than modern avenues.',
            'How a city implemented sanctioned pilot plazas with structured reviews across both wealthy and under-resourced districts.',
            'Instructions for growing decorative rooftop herbs without watering cans.',
            'A financial audit of private weekend parking garages in suburban malls.',
            'Evidence proving residents never notice speeding traffic outside schools.',
          ],
          answer:
            'How a city implemented sanctioned pilot plazas with structured reviews across both wealthy and under-resourced districts.',
          hint: 'Anchor your answer to the "middle path" described in the closing sentence.',
          evidence:
            'officially sanctioned pilot zones that preserve rapid, reversible testing while ensuring transparent public input and equal safety reviews across every neighborhood.',
          explanation:
            'The closing recommendation for equitable, city-sanctioned pilot zones sets up an illustrative real-world model or implementation guide.',
        },
      ],
    },
    {
      id: 'B2_exam_09',
      examNumber: 9,
      level: 'B2',
      title: 'Exam 9: Policy, Cognition & Craft',
      subtitle:
        'Explore adult neuroplasticity, language change, frictionless design, auditing ethics, thrift paradoxes, geoengineering, and bubbles.',
      difficulty: 'hard',
      optionCount: 5,
      paragraphs: [
        {
          id: 'B2_e09_p1',
          title: 'Neuroplasticity Beyond the Critical Period',
          topic: 'Neuroscience',
          text: 'For much of the twentieth century, neuroscience textbooks portrayed the adult brain as largely fixed—capable of storing new facts yet stubbornly resistant to structural rewiring once childhood critical periods closed. Modern imaging technologies overturned that rigid caricature, demonstrating that synaptic pathways continue remodeling throughout adulthood in response to sustained training, injury rehabilitation, or sensory loss. Still, popular self-help claims frequently swing too far in the opposite direction, promising effortless mastery of any skill at any age through ten-minute mobile apps. Researchers emphasize that adult plasticity operates under stricter biological conditions than early childhood learning: it typically requires intense deliberate practice, immediate feedback, and emotional salience to trigger measurable adaptation.\n\nBrain scans of professional musicians, taxi navigators, and stroke survivors illustrate both the promise and the boundaries of lifelong remodeling. When learners wrestle actively with challenging tasks—correcting subtle errors rather than repeating comfortable routines passively—chemical signals alert mature circuits that existing wiring no longer suffices. Conversely, repetitive drills performed on autopilot rarely stimulate durable reorganization, even when practiced for weeks. Unlike young children whose developing cortex absorbs broad ambient exposure spontaneously, adults rely heavily on focused attention and clearly defined goals to unlock lasting structural change. Neuroscientists further observe that consolidated sleep and progressive difficulty adjustments sustain motivation, preventing learners from stalling inside tedious drills that stop stretching existing neural pathways after the opening week.\n\nRecovery studies carry the same sobering nuance: patients regaining movement after localized injury often invest months of guided physical therapy paired with targeted rest before daily tasks feel fluid again. Commercial programs that market quick cognitive rewiring routinely gloss over that disciplined investment, turning encouraging laboratory evidence into misleading consumer promises. Recognizing both enduring adaptability and realistic effort costs paints a far more accurate picture than either fatalism or commercial hype.',
        },
        {
          id: 'B2_e09_p2',
          title: 'Language Revitalization vs Living Change',
          topic: 'Linguistics',
          text: 'When communities launch campaigns to revive endangered languages, a quiet tension often surfaces between older fluent speakers and younger learners. Elders frequently prize traditional idioms, intricate grammatical inflections, and conservative pronunciations tied closely to ancestral memory. Young activists, raised in bilingual cities filled with digital media, naturally blend borrowed expressions and simplified syntax as they bring the language into podcasts, gaming chats, and classrooms. Some preservationists worry that rapid modernization dilutes what originally made the heritage tongue distinctive. Conversely, sociolinguists observe that every surviving language persists precisely by absorbing innovation; insulating vocabulary inside ceremonial museums freezes it rather than sustaining everyday vitality.\n\nThis divide reflects contrasting visions of what success actually looks like. For older custodians who witnessed harsh decades of linguistic suppression, strict fidelity honors relatives whose speech was once punished or marginalized. For younger learners navigating contemporary jobs, smartphones, and pop music, insisting on faultless classical forms can breed quiet embarrassment that discourages casual conversation altogether. When novices fear constant correction over imperfect endings, they frequently revert to the dominant majority language—accelerating the exact decline both groups hope to halt. Linguistic vitality depends on ordinary speakers feeling confident enough to joke, argue, and improvise inside the language without waiting for a scholarly committee to approve every casual sentence.\n\nPractical compromises already bridge that generational friction across several vibrant revitalization efforts. Community dictionaries document elders\' rare proverbs and oral histories alongside newly coined terms for software, transit, and climate science, letting each register serve its proper social setting. Mentorship circles pair fluent grandparents with teenage podcasters who swap storytelling heritage for everyday fluency in modern topics. Successful revitalization programs therefore balance respect for historical roots with tolerance for the imperfect, living speech emerging among new generations.',
        },
        {
          id: 'B2_e09_p3',
          title: 'Frictionless Interfaces and Mindless Consumption',
          topic: 'Design',
          text: 'Classic usability doctrine treats friction—extra confirmation clicks, waiting screens, or manual form entries—as an unforgivable flaw to be smoothed away mercilessly. In contexts like emergency healthcare portals or accessible tax filing, removing unnecessary obstacles undeniably saves time and frustration. Yet when commercial platforms eliminate every pause from one-click ordering, autoplay video queues, or infinite news feeds, effortless design quietly migrates from convenience to behavioral manipulation. Small moments of deliberate pause once acted as informal cognitive checkpoints, allowing shoppers or viewers to notice fatigue, reconsider impulsive spending, or choose to step away.\n\nNotice how selectively modern software deploys smoothness. Signing up for a recurring streaming plan or adding an upgrade to a basket typically requires one frictionless tap, whereas canceling that same commitment frequently routes users through hidden menus, retention quizzes, and multi-step confirmations. The inconsistency exposes a clear commercial logic: speed is maximized whenever impulse benefits revenue, while resistance reappears selectively to discourage exit. Over time, seamless consumption loops erode users\' sense of passing minutes, blurring an intentional five-minute break into an exhausted late-night scroll. Psychologists warn that habitual micro-rewards also flatten memory for passive browsing, leaving users struggling to recall which videos or purchases genuinely brought satisfaction an hour afterward.\n\nThoughtful practitioners increasingly reject the dogma that fewer clicks always equal superior design. Adding a brief order-summary screen before high-value purchases, requiring explicit taps to launch the next video episode, or offering scheduled downtime nudges gently interrupts automatic habit loops without removing genuine freedom. Ethically minded designers now explore intentional "positive friction"—brief reflective prompts, spending caps, or opt-in playback—not to obstruct genuine goals, but to restore conscious agency inside digital environments engineered for relentless velocity.',
        },
        {
          id: 'B2_e09_p4',
          title: 'Algorithmic Auditing and Trade Secrecy',
          topic: 'Ethics',
          text: 'As automated scoring tools increasingly influence commercial loan approvals, residential tenant screening, and competitive job interviews, civil-rights advocates demand rigorous independent audits to verify whether these systems discriminate against marginalized applicants. Technology vendors frequently resist full technical inspection, arguing that exposing proprietary weights or training pipelines would betray hard-earned trade secrets and invite aggressive competitors to copy years of research. Critics counter that opaque accountability shields flawed models from public scrutiny while leaving rejected applicants unable to contest erroneous inputs.\n\nEven when a vendor insists that sensitive attributes such as race, gender, or neighborhood history were deliberately deleted from input forms, bias can persist through subtle proxy variables. Postal codes, commute distances, educational gaps, or purchasing patterns routinely mirror long-standing social inequalities inside historical datasets. Without rigorous external testing, an automated system may reproduce past exclusions with mathematical consistency while presenting its verdicts as neutral, objective efficiency. For consumers turned down for housing or credit, simply hearing that "the model decided" strips away the practical possibility of spotting outdated records or appealing unfair treatment. Civil-society groups also point out that opaque automated verdicts undermine collective oversight, because journalists and researchers cannot easily spot systemic errors affecting entire neighborhoods when scores remain locked inside private platforms.\n\nBetween total secrecy and forced open-sourcing, legal scholars increasingly champion structured third-party audits conducted under confidentiality agreements. Modeled partly on financial inspections or pharmaceutical safety reviews, such arrangements separate public accountability from commercial theft while raising industry standards across competing firms. Equally vital, ethicists note that independent inspectors must retain authority to examine representative real-world outcomes periodically, since machine-learning tools shift behavior as fresh data arrives. Under such frameworks, vetted auditors test models for disparate impact using realistic benchmark cases and publish clear compliance summaries without leaking commercially sensitive source code to rival firms.',
        },
        {
          id: 'B2_e09_p5',
          title: 'The Paradox of Thrift in Downturns',
          topic: 'Economics',
          text: 'From an individual household\'s perspective, trimming nonessential spending during an uncertain economy looks undeniably prudent: setting aside extra cash builds a protective cushion against layoffs or surprise medical bills. Yet economist John Maynard Keynes highlighted a troubling collective twist known as the paradox of thrift. If millions of families cut restaurant visits, clothing purchases, and home repairs simultaneously, total demand across the economy contracts sharply. Businesses responding to thinner sales freeze hiring or reduce staff hours, shrinking household incomes even further—making the very savings people sought harder to accumulate.\n\nThe puzzle arises because what one family does in isolation barely affects nationwide sales, whereas synchronized caution reshapes the entire circular flow of income. One household\'s postponed car repair or canceled holiday represents another worker\'s lost wages, which in turn prompts that second household to delay groceries, tutoring, or furniture upgrades. Across an interconnected service economy, fear becomes partly self-fulfilling: retailers hold back inventory orders, manufacturers postpone new equipment, and banks grow hesitant to extend credit even to fundamentally healthy small businesses. Rising job insecurity then feeds directly back into household budgets, prompting even securely employed families to trim discretionary outings and prolonging the slump well past the original economic shock.\n\nEconomists are careful to note that the paradox applies primarily when economies operate below full capacity during downturns rather than during booming years. When factories run flat out and inflation threatens, higher household saving frees resources productively for long-term investment and stabilizes prices. Individual virtue and macroeconomic stability thus diverge during severe recessions, which explains why governments often boost public spending temporarily to offset private caution rather than mirroring household austerity during a sharp downturn.',
        },
        {
          id: 'B2_e09_p6',
          title: 'Solar Geoengineering and Moral Hazard',
          topic: 'Climate',
          text: 'Some climate researchers tentatively study solar geoengineering—techniques such as dispersing reflective aerosols high in the stratosphere to bounce a tiny fraction of sunlight back toward space, temporarily lowering global temperatures. Even its cautious proponents concede the approach cannot neutralize ocean acidification or alter the underlying accumulation of greenhouse gases. Scientists who investigate stratospheric dimming generally frame it as an emergency research topic aimed at reducing extreme heat risk while decarbonization accelerates, rather than an attractive long-term policy destination.\n\nBeyond technical uncertainty lies a troubling reliance trap often compared to an artificial pause button. If spraying stopped abruptly after decades of continued fossil-fuel emissions, trapped carbon would unleash rapid "termination shock", warming ecosystems far faster than gradual modern change already does and leaving crops and coastal habitats little margin to adapt. Maintaining reflective aerosol layers would therefore commit future generations to uninterrupted atmospheric upkeep for as long as carbon levels remain elevated—an engineering obligation carrying steep geopolitical risks during wars, fiscal crises, or severe diplomatic breakdowns. Its sharpest political objection, however, involves moral hazard: the risk that promising an emergency cooling shortcut could reduce public and corporate pressure to phase out fossil fuels promptly. Moreover, regional rainfall shifts could harm agriculture in vulnerable nations far from whoever deploys the particles, raising acute questions about international consent.\n\nBecause injecting aerosols into shared upper skies is comparatively inexpensive compared with rebuilding global energy grids, even a single wealthy nation or coalition could theoretically act alone. Disagreements over acceptable temperature targets—what eases deadly heat in one hemisphere might disrupt vital monsoon cycles in another—resist easy diplomatic compromise. Critics therefore contend that before contemplating deployment, global governance frameworks must address unilateral action—lest a fragile technical bandage mask deeper systemic failure.',
        },
        {
          id: 'B2_e09_p7',
          title: 'Canal Mania and Speculative Bubbles',
          topic: 'History',
          text: 'Long before speculative dot-com startups or volatile digital tokens captured financial headlines, eighteenth-century Britain experienced "Canal Mania"—a feverish nationwide investment wave driven by genuine industrial excitement. Early navigable canals linking inland coal mines to booming manufacturing towns dramatically slashed heavy freight costs and generated eye-catching dividends for pioneering backers. Compared with slow horse-drawn wagons jolting across muddy seasonal roads, a single barge glided smoothly carrying dozens of tons of coal, pottery, or grain at a fraction of the previous expense.\n\nWitnessing those fortunes, investors piled into dozens of newly chartered canal schemes, often buying shares solely because neighboring prices kept climbing rather than scrutinizing local terrain or realistic cargo volume. Promotional prospectuses sketched glowing forecasts of future trade linking sparsely populated valleys, while parliamentary committees rushed through competing route approvals amid noisy lobbying. In reality, carving deep locks, stone aqueducts, and hillside tunnels with hand tools proved vastly more expensive than early surveys promised, particularly across steep rural ridges lacking steady industrial traffic. Ordinary savers borrowed heavily to subscribe to successive installment calls, assuming early gains could repeat indefinitely. Coffeehouse rumors inflated share valuations even faster than surveyors could measure rock strata, turning practical civil engineering projects into abstract betting tokens exchanged rapidly among buyers who never planned to ship a single ton of freight.\n\nWhen construction overruns coincided with rising wartime interest rates, numerous thinly planned routes collapsed financially, wiping out careless speculators. Latecomers absorbed painful losses as abandoned ditches sat half-finished across the countryside for years before investors recovered confidence in transport shares. Ironically, the crisis did not negate the technology\'s genuine worth: many surviving waterways powered regional commerce for decades, illustrating how transformative innovations frequently travel alongside reckless financial euphoria.',
        },
      ],
      questions: [
        {
          id: 'B2_e09_q01',
          paragraphId: 'B2_e09_p1',
          questionType: 'main_idea',
          prompt: 'Which statement best captures the author\'s balanced position on adult neuroplasticity?',
          options: [
            'Ten-minute mobile apps guarantee rapid mastery of complex skills regardless of practice intensity.',
            'Modern imaging confirmed old textbooks claiming adult neural pathways cannot remodel after childhood.',
            'Adult brains remain adaptable, yet meaningful rewiring requires sustained, demanding effort rather than casual shortcuts.',
            'Neuroscience suggests injury rehabilitation works only for patients who avoid emotional engagement.',
            'Fatalistic attitudes toward aging produce faster cognitive recovery than deliberate feedback.',
          ],
          answer:
            'Adult brains remain adaptable, yet meaningful rewiring requires sustained, demanding effort rather than casual shortcuts.',
          hint: 'Synthesize the contrast between "rigid caricature" and "commercial hype" in the closing sentence.',
          evidence:
            'Recognizing both enduring adaptability and realistic effort costs paints a far more accurate picture than either fatalism or commercial hype.',
          explanation:
            'The author rejects both myths—that adult brains are frozen and that effortless apps rewire them—stressing effort, feedback, and salience.',
        },
        {
          id: 'B2_e09_q02',
          paragraphId: 'B2_e09_p1',
          questionType: 'vocabulary',
          prompt: 'What does "salience" most closely mean in sentence 4?',
          options: [
            'Genetic similarity between younger and older siblings.',
            'Financial expense charged by clinical laboratories.',
            'Physical symmetry across both cerebral hemispheres.',
            'Complete silence inside an experimental chamber.',
            'Meaningful relevance or prominence that captures attention.',
          ],
          answer: 'Meaningful relevance or prominence that captures attention.',
          hint: 'Think about what emotional quality helps trigger real learning during intense practice.',
          evidence:
            'it typically requires intense deliberate practice, immediate feedback, and emotional salience to trigger measurable adaptation.',
          explanation:
            '"Salience" refers to standing out as meaningful, important, or emotionally engaging enough to prompt neural change.',
        },
        {
          id: 'B2_e09_q03',
          paragraphId: 'B2_e09_p2',
          questionType: 'inference',
          prompt: 'What do sociolinguists imply happens when revival programs reject all modern speech habits?',
          options: [
            'Younger learners rapidly master classical poetry without classroom guidance.',
            'The language risks remaining symbolic and static instead of thriving in everyday life.',
            'Ancestral idioms automatically spread into mainstream gaming broadcasts.',
            'Digital media platforms delete archival recordings created by older elders.',
            'Bilingual cities abandon heritage classrooms within a single academic year.',
          ],
          answer:
            'The language risks remaining symbolic and static instead of thriving in everyday life.',
          hint: 'Read the metaphor about "ceremonial museums" in sentence 5.',
          evidence:
            'insulating vocabulary inside ceremonial museums freezes it rather than sustaining everyday vitality.',
          explanation:
            'Forcing absolute purity treats a language like a museum artifact rather than an adaptable tool spoken naturally across modern contexts.',
        },
        {
          id: 'B2_e09_q04',
          paragraphId: 'B2_e09_p2',
          questionType: 'tone',
          prompt: 'How does the author view younger speakers blending borrowed terms into an endangered language?',
          options: [
            'As a reckless betrayal warranting expulsion from community programs.',
            'As irrelevant because heritage languages cannot be used in classrooms.',
            'As proof that elders have forgotten traditional grammar entirely.',
            'As an unavoidable natural sign of a language adjusting to stay alive.',
            'As superior in every respect to preserving historical idioms.',
          ],
          answer:
            'As an unavoidable natural sign of a language adjusting to stay alive.',
          hint: 'Balance the observation about "imperfect, living speech" with "respect for historical roots".',
          evidence:
            'Successful revitalization programs therefore balance respect for historical roots with tolerance for the imperfect, living speech emerging among new generations.',
          explanation:
            'The writer takes a pragmatic, sympathetic stance—valuing roots while embracing imperfect adaptation as essential to vitality.',
        },
        {
          id: 'B2_e09_q05',
          paragraphId: 'B2_e09_p3',
          questionType: 'purpose',
          prompt: 'Why does the author mention "emergency healthcare portals or accessible tax filing"?',
          options: [
            'To concede that eliminating unnecessary friction truly helps in certain functional contexts.',
            'To criticize public agencies for hiring inexperienced interface designers.',
            'To argue that autoplay video queues mimic government tax instructions.',
            'To demonstrate why shoppers prefer spending extra hours filling out online forms.',
            'To prove that commercial platforms never borrow ideas from medical software.',
          ],
          answer:
            'To concede that eliminating unnecessary friction truly helps in certain functional contexts.',
          hint: 'Notice the concession in sentence 2 before "Yet when commercial platforms...".',
          evidence:
            'In contexts like emergency healthcare portals or accessible tax filing, removing unnecessary obstacles undeniably saves time and frustration.',
          explanation:
            'These positive cases prevent an exaggerated attack on usability, clarifying where friction removal is beneficial before contrasting commercial manipulation.',
        },
        {
          id: 'B2_e09_q06',
          paragraphId: 'B2_e09_p3',
          questionType: 'vocabulary',
          prompt: 'In the final sentence, "agency" most closely means:',
          options: [
            'A government bureau enforcing digital advertising fines.',
            'Users\' conscious control and capacity to make deliberate choices.',
            'Automatic billing triggered by saved credit cards.',
            'Rapid loading speed measured on mobile networks.',
            'A private consultancy hired to remove checkout buttons.',
          ],
          answer:
            'Users\' conscious control and capacity to make deliberate choices.',
          hint: 'Contrast "mindless consumption" and "relentless velocity" with "restore conscious agency".',
          evidence:
            'not to obstruct genuine goals, but to restore conscious agency inside digital environments engineered for relentless velocity.',
          explanation:
            'In ethics and psychology, "agency" refers to a person\'s ability to pause, reflect, and act intentionally rather than automatically.',
        },
        {
          id: 'B2_e09_q07',
          paragraphId: 'B2_e09_p4',
          questionType: 'detail',
          prompt: 'How do structured third-party audits attempt to reconcile accountability with vendor concerns?',
          options: [
            'By forcing every vendor to publish proprietary source code publicly online.',
            'By letting vendors grade their own algorithms anonymously every five years.',
            'By banning automated tools permanently from loan approvals and hiring.',
            'By allowing vetted auditors under confidentiality rules to test fairness and report summaries.',
            'By requiring rejected applicants to purchase rival software licenses.',
          ],
          answer:
            'By allowing vetted auditors under confidentiality rules to test fairness and report summaries.',
          hint: 'Read the final sentence carefully for what auditors publish and what stays protected.',
          evidence:
            'vetted auditors test models for disparate impact using realistic benchmark cases and publish clear compliance summaries without leaking commercially sensitive source code to rival firms.',
          explanation:
            'Confidential third-party testing lets oversight occur without exposing vendors\' competitive code publicly.',
        },
        {
          id: 'B2_e09_q08',
          paragraphId: 'B2_e09_p5',
          questionType: 'reference',
          prompt: 'What does "the very savings people sought" refer to in sentence 4?',
          options: [
            'Government emergency funds spent repairing public highways.',
            'Discounted inventory cleared out by struggling retail chains.',
            'Extra cash reserves households tried to build by cutting consumption.',
            'Corporate tax rebates granted strictly to manufacturing firms.',
            'Foreign currency loans repaid during stable economic booms.',
          ],
          answer:
            'Extra cash reserves households tried to build by cutting consumption.',
          hint: 'Connect sentence 4 back to sentence 1\'s "setting aside extra cash" and collective belt-tightening.',
          evidence:
            'shrinking household incomes even further—making the very savings people sought harder to accumulate.',
          explanation:
            'When collective spending cuts shrink jobs and wages, families ironically struggle to build the protective savings cushion they aimed for.',
        },
        {
          id: 'B2_e09_q09',
          paragraphId: 'B2_e09_p6',
          questionType: 'true_false',
          prompt: 'Which claim is NOT supported by the paragraph on solar geoengineering?',
          options: [
            'Reflecting sunlight cannot stop ocean acidification directly.',
            'Hopes for a cooling shortcut might weaken motivation to cut fossil fuels.',
            'Deploying reflective particles could unpredictably shift regional rainfall.',
            'Unilateral deployment raises serious international governance concerns.',
            'Cautious researchers view geoengineering as a permanent substitute for emissions cuts.',
          ],
          answer:
            'Cautious researchers view geoengineering as a permanent substitute for emissions cuts.',
          hint: 'Compare the claim about a permanent substitute with sentence 2 ("Even its cautious proponents concede...").',
          evidence:
            'Even its cautious proponents concede the approach cannot neutralize ocean acidification or alter the underlying accumulation of greenhouse gases.',
          explanation:
            'Even supportive researchers emphasize geoengineering\'s limits; none treat it as a permanent replacement for cutting greenhouse gases.',
        },
        {
          id: 'B2_e09_q10',
          paragraphId: 'B2_e09_p7',
          questionType: 'inference',
          prompt: 'What broader lesson does "Canal Mania" illustrate about technological revolutions?',
          options: [
            'Speculative investor frenzies often inflate around genuinely useful breakthroughs without erasing their long-term worth.',
            'Every transport innovation fails financially before generating real economic value.',
            'Eighteenth-century British canals never succeeded in lowering coal freight costs.',
            'Rising wartime interest rates affect only digital startups rather than physical infrastructure.',
            'Investors historically examine terrain and demand more carefully during boom periods.',
          ],
          answer:
            'Speculative investor frenzies often inflate around genuinely useful breakthroughs without erasing their long-term worth.',
          hint: 'Read the concluding sentence starting "Ironically, the crisis did not negate...".',
          evidence:
            'many surviving waterways powered regional commerce for decades, illustrating how transformative innovations frequently travel alongside reckless financial euphoria.',
          explanation:
            'Financial bubbles destroy overextended schemes yet frequently leave behind durable, transformative infrastructure once speculation subsides.',
        },
      ],
    },
    {
      id: 'B2_exam_10',
      examNumber: 10,
      level: 'B2',
      title: 'Exam 10: Synthesis & Critical Evaluation',
      subtitle:
        'Master complex B2 essays on AI explainability, adaptive reuse, pre-bunking, policy metaphors, focus, equity, and coffeehouses.',
      difficulty: 'hard',
      optionCount: 5,
      paragraphs: [
        {
          id: 'B2_e10_p1',
          title: 'Interpretability vs Performance in Neural Networks',
          topic: 'AI',
          text: 'Complex neural networks routinely outperform simpler statistical formulas on tasks such as translating idiomatic prose, forecasting electricity grids, or flagging microscopic defects on factory lines. That predictive leap, however, comes with an awkward epistemic cost: engineers can often measure how accurate a deep model is without fully explaining why it reached a particular conclusion. Across millions of layered mathematical weights, subtle correlations blend in ways that even the system\'s creators struggle to summarize inside one clear rule.\n\nIn low-stakes settings such as movie recommendations, opacity rarely troubles consumers. If a streaming feed misjudges a viewer\'s weekend mood, the worst harm is two minutes spent scrolling past an uninteresting trailer. By contrast, when opaque systems assist bail recommendations, insurance denials, or clinical triage, accuracy alone stops being a sufficient standard of trust. Affected citizens expect contestable reasons rather than inscrutable probabilities. Without traceable justifications, lawyers cannot challenge biased inputs, physicians cannot tell whether a diagnosis reflects genuine biology or an accidental scanner artifact, and regulators struggle to verify whether errors cluster unfairly across specific regions or age groups. Public trust erodes quickly once affected communities discover that an automated refusal cannot be explained plainly in court or revised cleanly when an underlying record turns out to be outdated.\n\nSecondary explanation tools—software designed to approximate why a complex model weighted certain pixels or words—help partially, yet researchers warn that simplified summaries can occasionally sound more coherent than the underlying computation truly is. Teams building regulated software therefore document training limits, failure cases, and appeal procedures alongside accuracy tables before requesting public approval. Consequently, computer scientists increasingly weigh performance against interpretability—sometimes deliberately favoring slightly less accurate yet transparent models whenever accountability, error auditing, and legal defensibility outweigh marginal gains in raw benchmark speed.',
        },
        {
          id: 'B2_e10_p2',
          title: 'Adaptive Reuse of Post-Industrial Districts',
          topic: 'Urban Planning',
          text: 'Decaying warehouses, abandoned rail depots, and shuttered textile mills once struck city officials strictly as costly eyesores begging for swift demolition. In recent decades, urban planners have increasingly embraced adaptive reuse—repurposing sturdy industrial shells into libraries, studios, maker workshops, or mixed-income apartments. Beyond preserving neighborhood character, retaining steel frames and brick walls avoids the enormous "embodied carbon" already spent manufacturing original materials, often making renovation greener than erecting glass replacements from scratch. High ceilings, generous north-facing factory windows, and durable masonry frequently lend historic structures architectural identity that standardized modern towers struggle to imitate.\n\nNevertheless, adaptive reuse is seldom a romantic bargain. Remediating chemical soil contamination, retrofitting seismic braces, and meeting modern thermal insulation standards can push project budgets past new-build estimates. Industrial floor plates originally laid out for heavy looms or locomotive bays also complicate plumbing routes, natural ventilation, and daylight distribution inside future apartments. Even when local heritage boards admire a building\'s silhouette, rigid preservation codes may prohibit altering facades or enlarging cramped stairwells, extending permitting schedules by months while financing costs accumulate quietly. Contractors experienced in modern drywall construction often struggle with uneven masonry tolerances and custom steel joinery, inflating labor bids well beyond initial architectural sketches. Even securing long-term commercial insurance can prove surprisingly costly when insurers lack modern safety benchmarks for centuries-old timber beams.\n\nSuccessful projects therefore depend on candid engineering audits conducted long before public announcements raise unrealistic expectations. Where sturdy structures sit near dependable transit corridors and flexible interior grids, targeted investment unlocks distinctive cultural anchors while avoiding landfill waste. Conversely, severely damaged shells lacking safe foundations or realistic community demand can drain scarce municipal budgets better directed elsewhere. Planners therefore reserve preservation for structures offering lasting civic utility rather than salvaging every relic unconditionally out of nostalgia alone.',
        },
        {
          id: 'B2_e10_p3',
          title: 'Pre-Bunking Misinformation at Scale',
          topic: 'Media',
          text: 'Traditional fact-checking operates reactively: journalists wait until a misleading rumor goes viral, verify primary records, and publish a detailed correction. Unfortunately, cognitive studies show that corrections seldom travel as rapidly as sensational claims—and initial impressions often linger even after readers accept a retraction. Reporters frequently find themselves chasing mutated versions of the exact same distortion across dozens of platforms, spending days refuting an exaggerated claim crafted in minutes.\n\nSeeking a preventive alternative, behavioral psychologists test "pre-bunking", sometimes likened to a cognitive vaccine. Rather than debunking one false headline after another, brief interactive videos expose audiences in advance to common manipulative techniques: fake experts, emotional scapegoating, or fabricated urgency. Because these underlying rhetorical tricks recur across unrelated topics—from health scams to financial rumors and civic hoaxes—learning the pattern itself transfers more broadly than memorizing isolated refutations. Lab and field trials suggest viewers who recognize rhetorical tactics spot unfamiliar misleading posts more reliably weeks later, even when presented in slick new formats they have never encountered previously. Researchers emphasize that teaching the mechanics of manipulation respects audience autonomy far more than issuing rigid lists of approved opinions, because viewers gain transferable critical habits they can apply independently when confronting novel claims online. Educators testing short classroom modules similarly report lively peer discussion when students dissect playful fictional scams before evaluating real-world media excerpts.\n\nStill, preventive messaging carries practical boundaries that researchers emphasize candidly. Short inoculation clips sharpen immediate vigilance yet gradually fade without occasional refresher cues, and hurried readers scrolling during stressful breaking events remain vulnerable to emotionally charged headlines. Moreover, platform algorithms that reward anger and instant sharing routinely overpower gentle educational prompts unless distribution incentives evolve alongside media literacy. Critics caution, however, that pre-bunking must stay scrupulously nonpartisan; if audiences suspect educational nudges favor one political camp, inoculation quickly backfires into heightened cynicism.',
        },
        {
          id: 'B2_e10_p4',
          title: 'Metaphor as a Frame for Policy Debates',
          topic: 'Linguistics',
          text: 'Policymakers often assume everyday metaphors serve merely as decorative paint added afterward to clarify dry, technical policy briefings. Cognitive linguists argue far more boldly that subtle framing metaphors actively steer which public solutions appear sensible before formal legislative debate even begins. Once a vivid comparison settles into headlines and parliamentary speeches, it supplies an unspoken logic specifying what counts as a problem, who appears responsible, and which remedies feel natural or drastic.\n\nDescribing rising urban traffic as a "clogged artery", for example, invites surgical cures such as carving extra road lanes, whereas calling it an "overcrowded garden" nudges listeners toward pruning volume and nurturing calmer space. Similarly, portraying digital privacy leaks as a "minor nuisance" discourages strict regulation far more subtly than comparing them to "unsafe drinking water". Notice how identical underlying events—delayed buses or exposed user records—trigger sharply different emotional urgency depending purely on which familiar mental template guides the listener\'s imagination. When competing advocates fight over the right label, they are often contesting the entire direction of future policy. A metaphor comparing housing shortages to a "natural disaster" frames soaring rents as an unavoidable force outside human control, whereas describing them as a "supply bottleneck" redirects scrutiny toward zoning statutes and permitting delays that voters can actually revise.\n\nTesting an argument\'s framing works surprisingly well as a practical habit: swap the author\'s headline metaphor for a plausible alternative and ask whether the proposed conclusion still feels equally obvious. In many cases, assumptions that sounded indisputable moments earlier suddenly reveal themselves as contested value choices. Journalists and policy analysts alike become far harder to persuade passively once they cultivate that habit of translation between figurative slogans and literal trade-offs. Because metaphors foreground certain resemblances while quietly hiding others, sharp critical readers inspect the imagery embedded in arguments just as skeptically as the statistics cited alongside it.',
        },
        {
          id: 'B2_e10_p5',
          title: 'Attention Residue After Context Switching',
          topic: 'Neuroscience',
          text: 'Modern knowledge workers often pride themselves on nimble digital multitasking—drafting a complex budget memo while glancing at incoming chat pings and triaging brief emails between paragraphs. Yet organizational psychologists increasingly document a stubborn, hidden cognitive tax widely labeled attention residue. When someone shifts abruptly from Task A to Task B before finishing A, part of the brain remains involuntarily entangled in the unfinished problem, degrading analytical sharpness on the new assignment even after the screen changes. Worse still, brief "just checking" interruptions inflict disproportionate disruption whenever they trigger open loops requiring mental tracking later.\n\nLaboratory experiments reveal why even a thirty-second glance at an unanswered question leaves measurable drag minutes afterward. Reading a vague message from a supervisor—such as "Do you have a moment to revisit Thursday\'s figures?"—activates silent background speculation about possible flaws, deadlines, or extra revisions. Although the employee clicks swiftly back to the memo, working memory stays partially occupied rehearsing replies to that unfinished thread. Across a fragmented morning dotted with notifications, workers frequently feel busy and drained by noon while struggling to point toward a single completed piece of deep analysis. Worse yet, constant rapid switching trains staff to prefer shallow administrative checkboxes—such as replying instantaneously to minor threads—because those quick gestures deliver tangible relief compared with sustained strategic planning.\n\nParadoxically, brief closure rituals soften the transition whenever shifting priorities truly cannot wait: jotting down one sentence describing where to resume, or setting explicit expectations on response windows, signals the mind that nothing has been dropped. Teams that establish shared norms around quiet drafting blocks report fewer frantic follow-ups and higher-quality written proposals across demanding quarterly cycles. Grouping messages into scheduled checking windows does not make an employee less responsive to genuine emergencies; rather, it protects uninterrupted stretches long enough for demanding thought to reach genuine depth.',
        },
        {
          id: 'B2_e10_p6',
          title: 'Intergenerational Justice in Infrastructure Spending',
          topic: 'Ethics',
          text: 'Debates over major public investments—flood barriers, electrified rail corridors, or modern water mains—rarely unfold cleanly between competing present-day interest groups. Because long-lived infrastructure yields benefits across seventy or a hundred years while borrowing costs appear on immediate balance sheets, fiscal analysts face thorny questions of intergenerational justice. Economists apply a "discount rate" to translate future gains into today\'s monetary terms, yet even modest shifts in that seemingly technical number dramatically tilt policy outcomes. Choosing a high discount rate privileges short-term tax savings and can justify deferring costly climate defenses whose worst losses fall on citizens not yet born.\n\nDefenders of discounting point out that societies face genuine opportunity costs: funds locked inside oversized concrete seawalls today cannot simultaneously finance schools, medical clinics, or debt relief for living taxpayers. Moreover, if future generations grow wealthier through technological innovation, spending scarce capital prematurely could theoretically shift burdens onto comparatively poorer present-day workers. Yet environmental economists reply that wealth growth assumes stable underlying ecosystems; irreversible losses such as flooded coastal districts, depleted aquifers, or ruined soils cannot always be bought back cleanly later regardless of how large future incomes appear on spreadsheets. Once a low-lying wetland vanishes or salt water infiltrates coastal farmland, monetary compensation alone seldom restores the protective services those ecosystems delivered reliably for centuries.\n\nDemocratic calendars sharpen this asymmetry even further, because voters naturally notice visible potholes or higher monthly taxes immediately while quiet preventive engineering rarely wins dramatic headlines until a storm strikes. Translating long-term duty into fair budgets therefore demands transparent assumptions—often published alongside sensitivity tests showing how projects fare under contrasting rates—rather than burying moral choices inside technical formulas. Critics argue that ethical stewardship requires treating future residents\' baseline safety as a shared moral constraint rather than an optional arithmetic preference adjusted to suit electoral cycles.',
        },
        {
          id: 'B2_e10_p7',
          title: 'Coffeehouses as Informal Information Networks',
          topic: 'History',
          text: 'In seventeenth- and eighteenth-century London, humble coffeehouses earned the nickname "penny universities" because a single coin bought admission, warm drink, and access to newspapers alongside spirited debate. Unlike exclusive aristocratic salons or taverns centered on heavy drinking, coffeehouses mixed merchants, ship insurers, pamphleteers, and natural philosophers around long communal tables. Regulars traded shipping manifests, debated parliamentary rumors, and passed fresh pamphlets down benches before rushing back toward docks, courts, or printing shops across narrow cobblestone lanes.\n\nHistorians credit these sober gathering hubs with accelerating commercial networks, maritime insurance practices, and early scientific correspondence long before formal stock exchanges or digital newsfeeds existed. Several famous financial and publishing institutions literally began as chalkboards and logbooks kept beside specific cafe counters where captains posted storm sightings and commodity prices. Replacing mid-afternoon ale with caffeine altered conversational norms too: sharp argument and note-taking replaced rowdy brawls, encouraging strangers from different trades to compare claims openly while listening closely to skeptical counter-questions. Postal clerks even used well-known coffeehouses as unofficial drop-off points, transforming commercial lounges into dense relays linking domestic gossip to international trade news. Even foreign visitors expressed astonishment at how candidly clerks debated taxation or foreign treaties beside titled scholars, a freedom that occasionally rattled royal officials wary of outspoken pamphleteers gathering under one roof.\n\nFurthermore, lively argument did not automatically guarantee truth; rumors of naval losses or miracle tonics rippled across wooden tables just as rapidly as verified dispatches, occasionally sparking panic or unfair ruin. Still, romantic accounts occasionally exaggerate their egalitarian reach: women were largely absent as regular patrons, and working-class laborers lacked the spare coin or midday leisure required to linger. Recognizing both their intellectual ferment and their social exclusions reveals a truer portrait of how modern public spheres emerged.',
        },
      ],
      questions: [
        {
          id: 'B2_e10_q01',
          paragraphId: 'B2_e10_p1',
          questionType: 'main_idea',
          prompt: 'Which principle explains why engineers sometimes choose a simpler, slightly less accurate AI model?',
          options: [
            'Legal systems forbid computers from displaying numerical probabilities anywhere.',
            'Factory defects cannot be detected reliably without movie-recommendation algorithms.',
            'Simpler formulas always translate idiomatic literature faster than neural networks.',
            'High-stakes public decisions require explainable reasoning and accountability beyond raw accuracy.',
            'Consumers prefer opaque software even when reviewing clinical triage choices.',
          ],
          answer:
            'High-stakes public decisions require explainable reasoning and accountability beyond raw accuracy.',
          hint: 'Trace the shift from "low-stakes settings" to "bail recommendations, insurance denials, or clinical triage".',
          evidence:
            'sometimes deliberately favoring slightly less accurate yet transparent models whenever accountability, error auditing, and legal defensibility outweigh marginal gains in raw benchmark speed.',
          explanation:
            'When decisions directly affect rights or health, contestable explanations outweigh tiny benchmark accuracy edges.',
        },
        {
          id: 'B2_e10_q02',
          paragraphId: 'B2_e10_p1',
          questionType: 'vocabulary',
          prompt: 'In the context of high-stakes systems, "inscrutable" most closely means:',
          options: [
            'Unusually inexpensive to license annually.',
            'Impossible to inspect, understand, or interpret clearly.',
            'Publicly verified by independent legal boards.',
            'Excessively slow during peak electricity usage.',
            'Carefully translated for non-technical citizens.',
          ],
          answer: 'Impossible to inspect, understand, or interpret clearly.',
          hint: 'Contrast "contestable reasons" with "inscrutable probabilities".',
          evidence:
            'Affected citizens expect contestable reasons rather than inscrutable probabilities.',
          explanation:
            '"Inscrutable" describes something opaque or mysterious that defies clear human interpretation.',
        },
        {
          id: 'B2_e10_q03',
          paragraphId: 'B2_e10_p2',
          questionType: 'inference',
          prompt: 'Why is adaptive reuse described as "seldom a romantic bargain"?',
          options: [
            'Historic brick factories cannot legally house studios or public libraries.',
            'Embodied carbon rises automatically whenever original brick walls remain standing.',
            'Demolishing old warehouses generates zero waste compared with preserving steel frames.',
            'Urban planners refuse to renovate any building constructed after 1990.',
            'Cleanup, structural reinforcement, and insulation upgrades can make renovation costlier than building anew.',
          ],
          answer:
            'Cleanup, structural reinforcement, and insulation upgrades can make renovation costlier than building anew.',
          hint: 'Read the sentence immediately following "seldom a romantic bargain".',
          evidence:
            'Remediating chemical soil contamination, retrofitting seismic braces, and meeting modern thermal insulation standards can push project budgets past new-build estimates.',
          explanation:
            'While environmentally appealing, repurposing contaminated or outdated shells involves steep remediation and compliance costs.',
        },
        {
          id: 'B2_e10_q04',
          paragraphId: 'B2_e10_p2',
          questionType: 'tone',
          prompt: 'What is the author\'s attitude toward preserving post-industrial buildings?',
          options: [
            'Pragmatic and selective, weighing environmental value against real costs and utility.',
            'Disdainful, calling all historic depots unlivable eyesores.',
            'Sentimental, urging cities to save every abandoned mill at any expense.',
            'Indifferent to whether renovation lowers embodied carbon emissions.',
            'Sarcastic about neighborhood character and mixed-income housing.',
          ],
          answer:
            'Pragmatic and selective, weighing environmental value against real costs and utility.',
          hint: 'Check the closing sentence starting "Planners therefore reserve preservation...".',
          evidence:
            'Planners therefore reserve preservation for structures offering lasting civic utility rather than salvaging every relic unconditionally out of nostalgia alone.',
          explanation:
            'The author values adaptive reuse\'s carbon and civic gains while rejecting unconditional preservation driven purely by nostalgia.',
        },
        {
          id: 'B2_e10_q05',
          paragraphId: 'B2_e10_p3',
          questionType: 'purpose',
          prompt: 'Why does the author compare pre-bunking to "a cognitive vaccine"?',
          options: [
            'To suggest that watching videos cures physical viral infections directly.',
            'To prove that traditional journalists no longer verify primary historical records.',
            'To illustrate that preemptive exposure to manipulation tactics builds resistance before encountering falsehoods.',
            'To emphasize that misinformation spreads only inside hospital waiting rooms.',
            'To argue that political debates should be banned from social video platforms.',
          ],
          answer:
            'To illustrate that preemptive exposure to manipulation tactics builds resistance before encountering falsehoods.',
          hint: 'Connect "preventive alternative" with exposing audiences "in advance to common manipulative techniques".',
          evidence:
            'Rather than debunking one false headline after another, brief interactive videos expose audiences in advance to common manipulative techniques',
          explanation:
            'Like a vaccine introducing harmless cues beforehand, pre-bunking trains viewers to recognize deceptive framing before viral rumors strike.',
        },
        {
          id: 'B2_e10_q06',
          paragraphId: 'B2_e10_p3',
          questionType: 'true_false',
          prompt: 'Which risk do critics specifically warn could undermine pre-bunking?',
          options: [
            'Interactive videos take several hours to load on standard smartphones.',
            'Audiences prefer emotional scapegoating over calm explanations in lab studies.',
            'Fact-checkers already stop every viral rumor before anyone sees it.',
            'Rhetorical tactics change too rapidly to ever name fake experts.',
            'Perceived political bias could erode trust and increase audience cynicism.',
          ],
          answer:
            'Perceived political bias could erode trust and increase audience cynicism.',
          hint: 'Read the final sentence warning about staying "scrupulously nonpartisan".',
          evidence:
            'if audiences suspect educational nudges favor one political camp, inoculation quickly backfires into heightened cynicism.',
          explanation:
            'Pre-bunking relies on perceived neutrality; suspicion of partisan steering turns the intervention counterproductive.',
        },
        {
          id: 'B2_e10_q07',
          paragraphId: 'B2_e10_p4',
          questionType: 'inference',
          prompt: 'What would cognitive linguists advise readers to do when evaluating a persuasive policy essay?',
          options: [
            'Skip every statistical chart and judge arguments purely by literary rhythm.',
            'Assume metaphors are harmless decorations unrelated to proposed remedies.',
            'Examine what aspects of the issue the writer\'s chosen imagery highlights or conceals.',
            'Replace every policy debate with medical comparisons to clogged arteries.',
            'Trust slogans comparing digital privacy leaks to minor household nuisances.',
          ],
          answer:
            'Examine what aspects of the issue the writer\'s chosen imagery highlights or conceals.',
          hint: 'Look at the closing recommendation for "sharp critical readers".',
          evidence:
            'Because metaphors foreground certain resemblances while quietly hiding others, sharp critical readers inspect the imagery embedded in arguments just as skeptically as the statistics cited alongside it.',
          explanation:
            'Framing metaphors steer policy options subtly, so critical readers scrutinize them just as closely as quantitative evidence.',
        },
        {
          id: 'B2_e10_q08',
          paragraphId: 'B2_e10_p5',
          questionType: 'detail',
          prompt: 'What actually causes "attention residue" during workday multitasking?',
          options: [
            'Leaving an earlier task unfinished so part of the mind keeps engaging with it after switching.',
            'Blue screen glare permanently blurring peripheral eye focus.',
            'Answering genuine emergencies during scheduled afternoon meetings.',
            'Closing chat software completely before drafting lengthy memos.',
            'Reading printed budget reports slower than electronic spreadsheets.',
          ],
          answer:
            'Leaving an earlier task unfinished so part of the mind keeps engaging with it after switching.',
          hint: 'Check sentence 3 describing the jump from Task A to Task B.',
          evidence:
            'When someone shifts abruptly from Task A to Task B before finishing A, part of the brain remains involuntarily entangled in the unfinished problem',
          explanation:
            'Unresolved "open loops" linger mentally after a context switch, draining cognitive sharpness on the new task.',
        },
        {
          id: 'B2_e10_q09',
          paragraphId: 'B2_e10_p6',
          questionType: 'inference',
          prompt: 'Why is selecting a discount rate considered ethically consequential rather than purely technical?',
          options: [
            'Because electoral cycles require citizens to vote directly on every mathematical formula.',
            'Because electrified rail corridors stop working whenever interest rates drop below zero.',
            'Because balance sheets ignore borrowing expenses whenever infrastructure lasts fifty years.',
            'Because minor changes heavily influence whether future generations\' safety justifies spending today.',
            'Because water mains require zero maintenance once funded by private banks.',
          ],
          answer:
            'Because minor changes heavily influence whether future generations\' safety justifies spending today.',
          hint: 'Read sentences 3–4 connecting a "high discount rate" to "citizens not yet born".',
          evidence:
            'Choosing a high discount rate privileges short-term tax savings and can justify deferring costly climate defenses whose worst losses fall on citizens not yet born.',
          explanation:
            'A seemingly dry numeric choice encodes value judgments about how heavily today\'s budgets should weigh unborn generations\' well-being.',
        },
        {
          id: 'B2_e10_q10',
          paragraphId: 'B2_e10_p7',
          questionType: 'logical_next',
          prompt: 'Which topic would most logically follow the closing sentence of this passage?',
          options: [
            'A modern barista guide comparing roast temperatures across Italian espresso beans.',
            'An analysis of how women and working-class residents later built their own parallel spaces for public debate.',
            'An engineering blueprint for wooden sailing ships built in seventeenth-century Bristol.',
            'A summary of why exclusive aristocratic salons never served warm beverages.',
            'Evidence proving digital newsfeeds copied the exact pricing of penny coins.',
          ],
          answer:
            'An analysis of how women and working-class residents later built their own parallel spaces for public debate.',
          hint: 'Follow directly from the closing caveat about social exclusions inside coffeehouses.',
          evidence:
            'women were largely absent as regular patrons, and working-class laborers lacked the spare coin or midday leisure required to linger. Recognizing both their intellectual ferment and their social exclusions reveals a truer portrait of how modern public spheres emerged.',
          explanation:
            'Ending on who was excluded naturally opens a next paragraph tracing alternative forums created by those excluded groups.',
        },
      ],
    },
  ],
};

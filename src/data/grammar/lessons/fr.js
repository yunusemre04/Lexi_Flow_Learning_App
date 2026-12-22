export const GRAMMAR_LESSONS_FR = {
  'present-simple-continuous': {
    title: 'Présent simple et continu (Present Simple & Continuous)',
    shortDesc:
      'Distinguez les habitudes quotidiennes, faits et routines des actions en cours ou temporaires.',
    lesson: {
      overview:
        'L’anglais utilise deux temps du présent essentiels pour parler du moment présent. Le Present Simple décrit les habitudes, les routines, les faits permanents et les horaires qui restent vrais dans la durée. Le Present Continuous décrit les actions qui se déroulent en ce moment précis, les situations temporaires et les tendances en train d’évoluer. Savoir quand utiliser chaque temps — et reconnaître les verbes d’état qui refusent la forme en -ing — rend votre expression orale immédiatement plus claire.',
      whenToUse: [
        {
          title: 'Habitudes, routines et faits permanents (Present Simple)',
          explanation:
            'Utilisez le Present Simple pour les actions répétées, les routines quotidiennes, les vérités générales et les situations permanentes. Pensez à ajouter -s ou -es au verbe avec he, she et it dans les phrases affirmatives.',
          signalWords: [
            'always',
            'usually',
            'often',
            'sometimes',
            'never',
            'every day',
            'on Mondays',
          ],
          examples: [
            {
              en: 'My sister drinks green tea every morning before work.',
              tr: 'Ma sœur boit du thé vert chaque matin avant le travail.',
            },
            {
              en: 'Water boils at 100 degrees Celsius.',
              tr: 'L’eau bout à 100 degrés Celsius.',
            },
            {
              en: 'We live in Izmir and work near the coast.',
              tr: 'Nous habitons à Izmir et travaillons près de la côte.',
            },
          ],
        },
        {
          title: 'Actions qui se déroulent en ce moment (Present Continuous)',
          explanation:
            'Utilisez le Present Continuous (am/is/are + verbe-ing) pour les activités en cours au moment exact où vous parlez. Il présente l’action comme inachevée et en train de se faire.',
          signalWords: [
            'now',
            'right now',
            'at the moment',
            'Look!',
            'Listen!',
            'Shh!',
          ],
          examples: [
            {
              en: 'Listen! Someone is playing the violin upstairs.',
              tr: 'Écoute ! Quelqu’un joue du violon à l’étage.',
            },
            {
              en: 'I cannot talk right now because I am driving to the airport.',
              tr: 'Je ne peux pas parler pour le moment parce que je conduis vers l’aéroport.',
            },
            {
              en: 'The kids are doing their homework at the kitchen table.',
              tr: 'Les enfants font leurs devoirs à la table de la cuisine.',
            },
          ],
        },
        {
          title: 'Situations temporaires et tendances en évolution (Present Continuous)',
          explanation:
            'Même si une action ne se produit pas à cette seconde précise, utilisez le Present Continuous pour les situations de courte durée autour du présent ou les changements progressifs toujours en cours.',
          signalWords: [
            'this week',
            'these days',
            'currently',
            'today',
            'for now',
            'getting',
          ],
          examples: [
            {
              en: 'She is staying with her aunt this month while her flat is painted.',
              tr: 'Elle loge chez sa tante ce mois-ci pendant qu’on repeint son appartement.',
            },
            {
              en: 'Electric cars are becoming more affordable every year.',
              tr: 'Les voitures électriques deviennent plus abordables chaque année.',
            },
            {
              en: 'I am reading a fascinating history book these days.',
              tr: 'Je lis un livre d’histoire passionnant ces jours-ci.',
            },
          ],
        },
        {
          title: 'Verbes d’état (éviter -ing pour les états)',
          explanation:
            'Les verbes qui expriment des pensées, des sentiments, la possession ou les sens (know, like, love, hate, want, need, believe, understand, belong, own, seem) décrivent normalement des états plutôt que des actions : ils restent donc au Present Simple, même maintenant.',
          signalWords: [
            'know',
            'believe',
            'understand',
            'want',
            'need',
            'belong',
            'prefer',
          ],
          examples: [
            {
              en: 'I understand the instructions clearly now.',
              tr: 'Je comprends clairement les instructions maintenant.',
            },
            {
              en: 'This backpack belongs to my older brother.',
              tr: 'Ce sac à dos appartient à mon grand frère.',
            },
            {
              en: 'Do you know where the nearest pharmacy is?',
              tr: 'Sais-tu où se trouve la pharmacie la plus proche ?',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Present Simple (verbes d’action)',
          affirmative: 'I/You/We/They + V1  |  He/She/It + V1-s/-es',
          negative: "I/You/We/They + don't + V1  |  He/She/It + doesn't + V1",
          question: 'Do + I/you/we/they + V1?  |  Does + he/she/it + V1?',
          example: 'Does Deniz cycle to school? — No, he walks.',
        },
        {
          label: 'Present Simple avec « be »',
          affirmative: 'I am  |  He/She/It is  |  You/We/They are + complément',
          negative: "I'm not  |  isn't  |  aren't + complément",
          question: 'Am I...?  |  Is he/she/it...?  |  Are you/we/they...?',
          example: 'Are they ready for the quiz? — Yes, they are.',
        },
        {
          label: 'Present Continuous',
          affirmative: 'am / is / are + V-ing',
          negative: "am not / isn't / aren't + V-ing",
          question: 'Am / Is / Are + sujet + V-ing ?',
          example: 'Why is she wearing a heavy coat today?',
        },
      ],
      quickTable: {
        title: 'Present Simple vs Present Continuous en un coup d’œil',
        headers: ['Emploi', 'Temps', 'Mots-clés', 'Exemple'],
        rows: [
          ['Routine quotidienne', 'Present Simple', 'every day, usually', 'She wakes up at 7 a.m.'],
          ['Fait général', 'Present Simple', 'always, never', 'The Earth orbits the Sun.'],
          ['Action en cours', 'Present Continuous', 'now, Look!, Listen!', 'He is cooking dinner now.'],
          ['Situation temporaire', 'Present Continuous', 'this week, these days', "I'm living in Ankara for a month."],
          ['Tendance en évolution', 'Present Continuous', 'more and more, nowadays', 'Prices are rising quickly.'],
          ['État mental / sentiment', 'Present Simple', 'know, love, need, want', 'I need your help right now.'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'She work in a hospital downtown.',
          right: 'She works in a hospital downtown.',
          why: 'À la troisième personne du singulier (he, she, it), le verbe principal prend -s/-es au Present Simple affirmatif.',
        },
        {
          wrong: "He doesn't likes spicy food.",
          right: "He doesn't like spicy food.",
          why: "Après does / doesn't, le verbe principal revient toujours à sa base verbale (like, et non likes).",
        },
        {
          wrong: 'I am knowing the answer to this question.',
          right: 'I know the answer to this question.',
          why: 'Know est un verbe d’état décrivant une réalité mentale : il ne s’utilise normalement pas aux temps continus.',
        },
        {
          wrong: 'Look! The bus coming around the corner.',
          right: 'Look! The bus is coming around the corner.',
          why: 'Le Present Continuous nécessite toujours l’auxiliaire am, is ou are devant la forme en -ing.',
        },
        {
          wrong: 'Are you usually drinking coffee in the morning?',
          right: 'Do you usually drink coffee in the morning?',
          why: 'Utilisez Do/Does avec le Present Simple pour les habitudes et les adverbes de fréquence comme usually.',
        },
      ],
      proTips: [
        'Orthographe avec he/she/it : les verbes se terminant par -ch, -sh, -s, -x ou -o prennent -es (watches, goes) ; consonne + -y devient -ies (studies, flies).',
        'Utilisez « live » pour votre domicile permanent (« I live in Bursa »), et « am living » pour un arrangement temporaire (« I am living in a dorm this semester »).',
        'Certains verbes ont DEUX sens ! « I have a dog » (possession = état) vs « I am having lunch » (action = continu). De même, « I think it is great » (opinion) vs « I am thinking about the exam » (réflexion en cours).',
        'Placez les adverbes de fréquence (always, usually, often, never) AVANT les verbes principaux (« She often reads »), mais APRÈS le verbe be (« She is often late »).',
      ],
    },
  },

  'past-simple-continuous': {
    title: 'Prétérit simple et continu (Past Simple & Continuous)',
    shortDesc:
      'Racontez clairement des histoires au passé en associant événements achevés et actions de fond avec when et while.',
    lesson: {
      overview:
        'Le Past Simple et le Past Continuous fonctionnent ensemble comme une caméra de cinéma pour raconter une histoire. Le Past Simple fait avancer le récit grâce aux actions achevées et aux suites d’événements. Le Past Continuous pose le décor avec des actions déjà en cours à un moment précis du passé — souvent interrompues par un événement plus court au Past Simple.',
      whenToUse: [
        {
          title: 'Actions passées achevées et séquences (Past Simple)',
          explanation:
            'Utilisez le Past Simple pour les actions qui ont commencé et pris fin à un moment connu du passé, ou pour une série d’événements qui se sont enchaînés.',
          signalWords: [
            'yesterday',
            'last night',
            'two days ago',
            'in 2021',
            'then',
            'finally',
          ],
          examples: [
            {
              en: 'I finished my report, closed my laptop, and went for a walk.',
              tr: 'J’ai terminé mon rapport, fermé mon ordinateur portable et je suis allé me promener.',
            },
            {
              en: 'We visited Cappadocia last autumn and took hundreds of photos.',
              tr: 'Nous avons visité la Cappadoce l’automne dernier et pris des centaines de photos.',
            },
            {
              en: 'Did you hear the thunder around midnight?',
              tr: 'As-tu entendu le tonnerre vers minuit ?',
            },
          ],
        },
        {
          title: 'Actions en cours à un moment précis du passé (Past Continuous)',
          explanation:
            'Utilisez le Past Continuous (was/were + verbe-ing) pour montrer qu’une action était en train de se dérouler à un instant précis du passé — elle avait commencé avant ce moment et n’était pas encore terminée.',
          signalWords: [
            'at 8 p.m. last night',
            'at that moment',
            'this time yesterday',
            'all evening',
          ],
          examples: [
            {
              en: 'At 9 p.m. yesterday, we were having dinner with our neighbors.',
              tr: 'Hier à 21 h, nous dînions avec nos voisins.',
            },
            {
              en: 'What were you doing at this time last Sunday?',
              tr: 'Que faisais-tu dimanche dernier à cette heure-ci ?',
            },
            {
              en: 'It was raining softly outside all afternoon.',
              tr: 'Il a plu doucement dehors tout l’après-midi.',
            },
          ],
        },
        {
          title: 'Actions interrompues avec « when » et « while »',
          explanation:
            'Associez une action de fond plus longue (Past Continuous) à un événement plus court qui l’interrompt (Past Simple). En général, « while » introduit l’action longue en -ing, et « when » introduit l’action brève qui interrompt.',
          signalWords: ['while', 'when', 'as', 'suddenly'],
          examples: [
            {
              en: 'While I was walking to the bus stop, I found a silver key.',
              tr: 'Pendant que je marchais vers l’arrêt de bus, j’ai trouvé une clé en argent.',
            },
            {
              en: 'They were watching a movie when the electricity went out.',
              tr: 'Ils regardaient un film quand l’électricité s’est coupée.',
            },
            {
              en: 'He dropped his phone while he was running up the stairs.',
              tr: 'Il a laissé tomber son téléphone en montant les escaliers en courant.',
            },
          ],
        },
        {
          title: 'Deux actions parallèles dans le passé',
          explanation:
            'Lorsque deux actions longues se déroulaient en même temps dans le passé sans s’interrompre, utilisez le Past Continuous dans les deux propositions reliées par « while ».',
          signalWords: ['while', 'at the same time', 'meanwhile'],
          examples: [
            {
              en: 'While my mom was baking bread, my dad was fixing the bicycle.',
              tr: 'Pendant que ma mère faisait du pain, mon père réparait le vélo.',
            },
            {
              en: 'The teacher was explaining the chart while students were taking notes.',
              tr: 'Le professeur expliquait le graphique pendant que les élèves prenaient des notes.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Past Simple (verbes réguliers et irréguliers)',
          affirmative: 'Sujet + V2 (-ed ou prétérit irrégulier)',
          negative: "Sujet + didn't + V1",
          question: 'Did + sujet + V1 ?',
          example: "Did she buy the tickets? — No, she didn't have time.",
        },
        {
          label: 'Past Simple avec « be »',
          affirmative: 'I/He/She/It was  |  You/We/They were',
          negative: "wasn't  |  weren't",
          question: 'Was I/he/she/it...?  |  Were you/we/they...?',
          example: 'Were the shops open late yesterday? — Yes, they were.',
        },
        {
          label: 'Past Continuous',
          affirmative: 'I/He/She/It was + V-ing  |  You/We/They were + V-ing',
          negative: "wasn't / weren't + V-ing",
          question: 'Was / Were + sujet + V-ing ?',
          example: 'I was not listening when he asked the question.',
        },
      ],
      quickTable: {
        title: 'Modèles Past Simple vs Past Continuous',
        headers: ['Situation', 'Structure verbale', 'Connecteur', 'Exemple'],
        rows: [
          ['Événement terminé', 'Past Simple (V2)', 'yesterday, ago', 'She called me an hour ago.'],
          ['Série d’événements', 'Past Simple → Past Simple', 'then, and', 'He stood up and left the room.'],
          ['Action à une heure précise', 'Past Continuous', 'at 7 p.m., this time yesterday', 'At 7 p.m. I was jogging.'],
          ['Action interrompue', 'Past Cont. + Past Simple', 'when', 'I was cooking when you knocked.'],
          ['Action pendant une autre', 'Past Simple + Past Cont.', 'while / as', 'My pen broke while I was writing.'],
          ['Deux actions simultanées', 'Past Cont. + Past Cont.', 'while', 'She was singing while he was playing guitar.'],
        ],
      },
      commonMistakes: [
        {
          wrong: "I didn't went to the cinema last night.",
          right: "I didn't go to the cinema last night.",
          why: "Après did ou didn't, utilisez toujours la base verbale (go), jamais la forme au passé (went).",
        },
        {
          wrong: 'Did you saw the football match yesterday?',
          right: 'Did you see the football match yesterday?',
          why: 'Les questions avec Did portent déjà la marque du passé ; le verbe principal reste donc à la base verbale (see).',
        },
        {
          wrong: 'We was waiting for the ferry at noon.',
          right: 'We were waiting for the ferry at noon.',
          why: 'Utilisez « were » avec les sujets pluriels (we, you, they) ; « was » est réservé à I, he, she et it.',
        },
        {
          wrong: 'While I walked home, it started to hail.',
          right: 'While I was walking home, it started to hail.',
          why: '« While » introduit une action de fond en cours au Past Continuous (was walking), interrompue par un événement bref (started).',
        },
        {
          wrong: 'I was knowing the road, so we arrived fast.',
          right: 'I knew the road, so we arrived fast.',
          why: 'Les verbes d’état comme know, believe et want restent normalement au Past Simple plutôt qu’au Past Continuous.',
        },
      ],
      proTips: [
        'La terminaison régulière -ed a trois prononciations : /t/ après les sons sourds (worked, washed), /d/ après les sons sonores (played, lived), et /ɪd/ UNIQUEMENT après t ou d (wanted, decided).',
        'Astuce rapide pour when vs while : placez « while » devant l’action PLUS LONGUE en -ing (« while I was showering ») et « when » devant l’interruption BRÈVE (« when the bell rang »).',
        'Si une phrase commence par la proposition en when/while, ajoutez une virgule entre les deux propositions (« When he arrived, we left. »). Si elle est au milieu, omettez la virgule (« We left when he arrived. »).',
        'N’utilisez jamais « did » avec « was/were » (« Were you tired? », et NON « Did you be tired? »).',
      ],
    },
  },

  'present-perfect-vs-past': {
    title: 'Présent parfait vs prétérit (Present Perfect vs Past Simple)',
    shortDesc:
      'Sachez quand relier un événement passé au présent ou le situer dans un temps passé révolu.',
    lesson: {
      overview:
        'Choisir entre le Present Perfect et le Past Simple revient à poser une question clé : la période est-elle terminée ou encore reliée au présent ? Utilisez le Past Simple lorsque l’action appartient à un moment clos du passé (yesterday, last week, in 2019). Utilisez le Present Perfect lorsque le moment exact n’importe pas, que la période est encore ouverte (today, this year, so far) ou que l’événement passé a un résultat clair maintenant.',
      whenToUse: [
        {
          title: 'Expériences de vie et moment indéterminé (Present Perfect)',
          explanation:
            'Utilisez le Present Perfect (have/has + V3) pour poser des questions ou parler d’expériences jusqu’à aujourd’hui, sans préciser quand elles ont eu lieu.',
          signalWords: [
            'ever',
            'never',
            'before',
            'once',
            'twice',
            'so far',
          ],
          examples: [
            {
              en: 'Have you ever tried Japanese ramen?',
              tr: 'As-tu déjà goûté au ramen japonais ?',
            },
            {
              en: 'She has visited twelve countries so far.',
              tr: 'Elle a visité douze pays jusqu’à présent.',
            },
            {
              en: 'I have never seen such a bright rainbow.',
              tr: 'Je n’ai jamais vu un arc-en-ciel aussi lumineux.',
            },
          ],
        },
        {
          title: 'Expressions de temps passé révolu (Past Simple)',
          explanation:
            'Dès que vous mentionnez un moment terminé — même il y a une seconde ou l’année dernière — passez au Past Simple. Le Present Perfect ne s’associe jamais à des repères de temps passés clos.',
          signalWords: [
            'yesterday',
            'last week',
            'two years ago',
            'in 2020',
            'when I was a child',
          ],
          examples: [
            {
              en: 'I met Dr. Kaya at a conference in 2022.',
              tr: 'J’ai rencontré le Dr Kaya lors d’une conférence en 2022.',
            },
            {
              en: 'They bought their first apartment three months ago.',
              tr: 'Ils ont acheté leur premier appartement il y a trois mois.',
            },
            {
              en: 'We watched that documentary last Friday night.',
              tr: 'Nous avons regardé ce documentaire vendredi soir dernier.',
            },
          ],
        },
        {
          title: 'Résultats présents et durée inachevée (for, since, yet, already, just)',
          explanation:
            'Utilisez le Present Perfect pour les actions commencées dans le passé qui continuent aujourd’hui (for + durée, since + point de départ), ainsi que pour les actions récentes qui ont un impact sur le présent (just, already, yet).',
          signalWords: [
            'for',
            'since',
            'just',
            'already',
            'yet',
            'this month',
          ],
          examples: [
            {
              en: 'He has lived in Berlin since 2019.',
              tr: 'Il vit à Berlin depuis 2019.',
            },
            {
              en: 'We have already finished the group presentation.',
              tr: 'Nous avons déjà terminé la présentation de groupe.',
            },
            {
              en: 'Have you replied to the invitation email yet?',
              tr: 'As-tu déjà répondu à l’e-mail d’invitation ?',
            },
          ],
        },
        {
          title: 'Introduire au Present Perfect, préciser au Past Simple',
          explanation:
            'Dans une conversation naturelle, on annonce souvent une nouvelle ou une expérience au Present Perfect, puis on passe au Past Simple dès qu’on donne des détails précis (quand, où, qui, comment).',
          signalWords: [
            'when',
            'where',
            'how',
            'actually',
            'in fact',
          ],
          examples: [
            {
              en: "I've lost my sunglasses! I left them on the cafe table.",
              tr: 'J’ai perdu mes lunettes de soleil ! Je les ai laissées sur la table du café.',
            },
            {
              en: 'She has been to Rome twice. She went there in 2018 and 2023.',
              tr: 'Elle est allée à Rome deux fois. Elle y est allée en 2018 et en 2023.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Present Perfect',
          affirmative: 'I/You/We/They have + V3  |  He/She/It has + V3',
          negative: "haven't + V3  |  hasn't + V3",
          question: 'Have / Has + sujet + V3 ?',
          example: "Has Ozan sent the draft yet? — No, he hasn't finished it.",
        },
        {
          label: 'Present Perfect : for / since / just / already / yet',
          affirmative: 'have/has + just / already + V3  |  ... for 5 years / since 2021',
          negative: "haven't / hasn't + V3 + ... + yet",
          question: 'How long have/has + sujet + V3 ?  |  Have/Has ... yet?',
          example: 'How long have you known each other? — Since high school.',
        },
        {
          label: 'Past Simple (contraste)',
          affirmative: 'Sujet + V2 (temps révolu)',
          negative: "Sujet + didn't + V1",
          question: 'When did + sujet + V1 ?',
          example: 'When did you move here? — I moved here five years ago.',
        },
      ],
      quickTable: {
        title: 'Indices clés : Present Perfect vs Past Simple',
        headers: ['Indice temporel', 'Temps', 'Pourquoi ?', 'Exemple'],
        rows: [
          ['ever / never / before', 'Present Perfect', 'Expérience de vie (sans date exacte)', 'Have you ever climbed a mountain?'],
          ['for + durée', 'Present Perfect', 'Toujours en cours maintenant', "We've worked here for six years."],
          ['since + point de départ', 'Present Perfect', 'Commencé alors, encore vrai aujourd’hui', "She's taught math since 2018."],
          ['yet / already / just', 'Present Perfect', 'Résultat pertinent maintenant', "I've just made fresh tea."],
          ['yesterday / last night', 'Past Simple', 'Moment passé clos', 'He left early yesterday.'],
          ['... ago / in 2015', 'Past Simple', 'Date révolue précise', 'They opened the shop in 2015.'],
          ['When did ... ?', 'Past Simple', 'Demande de date passée exacte', 'When did you finish college?'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'I have seen that film yesterday.',
          right: 'I saw that film yesterday.',
          why: '« Yesterday » est une expression de temps passé révolu : elle exige toujours le Past Simple, jamais le Present Perfect.',
        },
        {
          wrong: 'She has worked at this bank since three years.',
          right: 'She has worked at this bank for three years.',
          why: 'Utilisez « for » avec une durée (three years, two hours) et « since » avec un point de départ (2022, Monday).',
        },
        {
          wrong: 'He has gone to London twice in his life.',
          right: 'He has been to London twice in his life.',
          why: '« Has been to » signifie que quelqu’un a visité un lieu et en est revenu ; « has gone to » indique qu’il y est encore maintenant.',
        },
        {
          wrong: 'I live in this neighborhood since 2020.',
          right: 'I have lived in this neighborhood since 2020.',
          why: 'Les actions commencées dans le passé qui continuent dans le présent nécessitent le Present Perfect, et non le Present Simple.',
        },
        {
          wrong: 'Have you wrote the conclusion yet?',
          right: 'Have you written the conclusion yet?',
          why: 'Le Present Perfect utilise toujours le participe passé (V3 : written), jamais la forme du Past Simple (V2 : wrote).',
        },
      ],
      proTips: [
        'Utilisez « been to » pour des voyages terminés (« She has been to Tokyo — she loved it ») et « gone to » lorsque la personne est actuellement absente (« She has gone to Tokyo — she returns on Sunday »).',
        'Posez la question « How long have you...? » au Present Perfect pour les situations toujours en cours, et « When did you...? » au Past Simple pour un moment initial révolu.',
        'Astuce pour « for » vs « since » : si vous pouvez compter le temps (« for 2 hours / 3 days / a long time »), choisissez « for ». S’il désigne un point sur un calendrier ou une horloge (« since 9 a.m. / since June / since I was ten »), choisissez « since ».',
        'Remarque : en anglais américain familier, on emploie parfois le Past Simple avec « just/already/yet » (« Did you eat yet? »), mais la grammaire internationale standard privilégie le Present Perfect (« Have you eaten yet? »).',
      ],
    },
  },

  'future-forms': {
    title: 'Les formes du futur (Future Forms)',
    shortDesc:
      'Choisissez avec assurance entre will, be going to, le Present Continuous et le Present Simple pour parler de l’avenir.',
    lesson: {
      overview:
        'L’anglais ne possède pas un seul temps du futur : il choisit la forme selon la FAÇON dont vous envisagez l’événement. Utilisez « will » pour les décisions spontanées, promesses, offres et prédictions fondées sur une opinion. Utilisez « be going to » pour les projets déjà décidés et les prédictions appuyées par une preuve visible. Utilisez le Present Continuous pour les rendez-vous personnels confirmés, et le Present Simple pour les horaires officiels et les subordonnées temporelles au futur.',
      whenToUse: [
        {
          title: 'Décisions instantanées, offres, promesses et opinions (will)',
          explanation:
            'Utilisez will + base verbale lorsque vous décidez d’agir au moment exact où vous parlez, faites une promesse ou une offre, ou partagez une prédiction personnelle avec des mots comme think, hope, probably ou I am sure.',
          signalWords: [
            'I think',
            'probably',
            'I promise',
            'maybe',
            "I'm sure",
            'hope',
          ],
          examples: [
            {
              en: "That suitcase looks heavy — I'll carry it for you.",
              tr: 'Cette valise a l’air lourde — je vais la porter pour toi.',
            },
            {
              en: "I promise I won't tell anyone your secret.",
              tr: 'Je te promets de ne révéler ton secret à personne.',
            },
            {
              en: 'I think our team will win the final match.',
              tr: 'Je pense que notre équipe remportera la finale.',
            },
          ],
        },
        {
          title: 'Projets antérieurs et preuves visibles (be going to)',
          explanation:
            'Utilisez am/is/are going to + base verbale lorsque vous aviez déjà pris votre décision AVANT de parler, ou lorsque vous voyez en ce moment même un signe évident que quelque chose va arriver.',
          signalWords: [
            'already decided',
            'plan to',
            'Look at those clouds!',
            'Watch out!',
            'next summer',
          ],
          examples: [
            {
              en: 'We are going to repaint the living room next weekend.',
              tr: 'Nous allons repeindre le salon le week-end prochain.',
            },
            {
              en: 'Look at those dark clouds — it is going to rain soon.',
              tr: 'Regarde ces nuages noirs — il va bientôt pleuvoir.',
            },
            {
              en: 'She is going to study architecture after high school.',
              tr: 'Elle va étudier l’architecture après le lycée.',
            },
          ],
        },
        {
          title: 'Arrangements personnels confirmés (Present Continuous)',
          explanation:
            'Lorsqu’un projet futur est déjà organisé avec une autre personne, réservé ou inscrit dans votre agenda (souvent avec une heure et un lieu précis), utilisez le Present Continuous.',
          signalWords: [
            'tonight',
            'tomorrow at 3 p.m.',
            'on Friday evening',
            'booked',
            'appointment',
          ],
          examples: [
            {
              en: "I'm meeting Dr. Yilmaz at 2:30 tomorrow afternoon.",
              tr: 'Je retrouve le Dr Yılmaz demain après-midi à 14 h 30.',
            },
            {
              en: 'They are flying to Lisbon on Monday morning — the tickets are booked.',
              tr: 'Ils s’envolent pour Lisbonne lundi matin — les billets sont réservés.',
            },
            {
              en: 'We are having dinner with my aunt this Saturday.',
              tr: 'Nous dînons chez ma tante ce samedi.',
            },
          ],
        },
        {
          title: 'Horaires officiels et subordonnées de temps (Present Simple)',
          explanation:
            'Utilisez le Present Simple pour les horaires officiels (trains, vols, cours, séances de cinéma) ET dans les propositions temporelles introduites par when, as soon as, before, after et until — ne mettez jamais « will » dans ces propositions.',
          signalWords: [
            'leaves at',
            'starts at',
            'when',
            'as soon as',
            'before',
            'until',
          ],
          examples: [
            {
              en: 'The high-speed train to Eskisehir leaves at 8:15 a.m.',
              tr: 'Le train à grande vitesse pour Eskişehir part à 8 h 15.',
            },
            {
              en: 'I will call you as soon as I arrive at the hotel.',
              tr: 'Je t’appellerai dès que j’arriverai à l’hôtel.',
            },
            {
              en: 'The concert starts at nine, so let us leave early.',
              tr: 'Le concert commence à neuf heures, alors partons tôt.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Will (futur simple)',
          affirmative: "Sujet + will ('ll) + V1",
          negative: "Sujet + won't (will not) + V1",
          question: 'Will + sujet + V1 ?',
          example: "Will you help me move this desk? — Sure, I'll grab that end.",
        },
        {
          label: 'Be Going To',
          affirmative: 'am / is / are + going to + V1',
          negative: "am not / isn't / aren't + going to + V1",
          question: 'Am / Is / Are + sujet + going to + V1 ?',
          example: 'Is he going to buy a hybrid car next year?',
        },
        {
          label: 'Present Continuous et Present Simple pour le futur',
          affirmative: 'Arrangement : am/is/are + V-ing  |  Horaire : V1 / V1-s',
          negative: "isn't / aren't + V-ing  |  doesn't / don't + V1",
          question: 'Are you flying tomorrow?  |  When does the ferry leave?',
          example: "We're leaving once the movie ends at ten.",
        },
      ],
      quickTable: {
        title: 'Quelle forme du futur choisir ?',
        headers: ['Situation', 'Forme du futur', 'Indice clé', 'Exemple'],
        rows: [
          ['Décision instantanée / offre', 'will + V1', 'Décidé à l’instant', "I'll answer the door!"],
          ['Promesse / prédiction personnelle', 'will + V1', 'promise, think, probably', "I think she'll love the gift."],
          ['Intention / projet antérieur', 'be going to + V1', 'Déjà prévu', "I'm going to learn Spanish."],
          ['Prédiction fondée sur une preuve', 'be going to + V1', 'Look! Watch out!', "Watch out! You're going to slip."],
          ['Rendez-vous confirmé', 'Present Continuous', 'Agenda / horaire réservé', "We're meeting at 6 tonight."],
          ['Horaire / subordonnée de temps', 'Present Simple', 'at 9:00, when, as soon as', 'Text me when you land.'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'I will text you when I will get home.',
          right: 'I will text you when I get home.',
          why: 'Ne mettez jamais « will » dans une subordonnée de temps au futur après when, as soon as, before, after ou until — utilisez le Present Simple à la place.',
        },
        {
          wrong: 'Look! That stack of books going to fall.',
          right: 'Look! That stack of books is going to fall.',
          why: 'Incluez toujours la forme correcte de « be » (am, is ou are) devant « going to ».',
        },
        {
          wrong: 'I think she will to pass the driving test easily.',
          right: 'I think she will pass the driving test easily.',
          why: 'Le modal « will » est suivi directement de l’infinitif nu (pass), jamais de « to pass ».',
        },
        {
          wrong: 'The train to Izmir will probably leaves at 7:30 every day.',
          right: 'The train to Izmir leaves at 7:30 every day.',
          why: 'Les horaires officiels réguliers utilisent le Present Simple (« leaves »). De plus, même après « will », le verbe reste à la base verbale sans -s.',
        },
        {
          wrong: 'Look at those black clouds — it is raining in five minutes.',
          right: 'Look at those black clouds — it is going to rain in five minutes.',
          why: 'Utilisez « be going to » pour les prédictions appuyées sur une preuve visible, et NON le Present Continuous (réservé aux projets humains organisés).',
        },
      ],
      proTips: [
        'Test du « moment de décision » : avez-vous décidé à l’instant en parlant ? Choisissez « will ». Aviez-vous déjà décidé avant cette conversation ? Choisissez « be going to ».',
        'Test de l’« agenda » : si cela implique une autre personne, une réservation ou une heure fixée (« meeting Sarah at 5 », « flying on Tuesday »), le Present Continuous est la forme la plus naturelle.',
        'Après « when », « before », « after », « until » et « as soon as », utilisez toujours le Present Simple pour évoquer des événements futurs (« as soon as the class finishes »).',
        '« Gonna » est courant à l’oral rapide, surtout dans les films et les chansons, mais écrivez toujours « going to » dans les examens, rédactions et e-mails.',
      ],
    },
  },

  'modal-verbs': {
    title: 'Les verbes modaux (Modal Verbs)',
    shortDesc:
      'Maîtrisez can, could, must, have to, should, may et might pour exprimer capacité, obligation, interdiction, conseil et possibilité.',
    lesson: {
      overview:
        'Les verbes modaux sont des auxiliaires particuliers qui apportent une nuance de sens — capacité, permission, conseil, obligation ou possibilité — à un verbe principal. Les modaux purs (can, could, must, should, may, might) ne prennent jamais -s à la troisième personne, n’utilisent jamais do/does aux formes interrogative ou négative, et sont toujours suivis directement de la base verbale sans « to ». Le semi-modal « have to » exprime les règles externes et s’accorde selon le temps et le sujet (has to, had to, don\'t have to).',
      whenToUse: [
        {
          title: 'Capacité et demandes polies (can, could)',
          explanation:
            'Utilisez « can » pour une capacité présente ainsi que pour des demandes ou permissions informelles. Utilisez « could » pour une capacité générale au passé et pour des demandes ou propositions plus polies.',
          signalWords: ['now', 'when I was young', 'please', 'Excuse me'],
          examples: [
            {
              en: 'She can speak three languages fluently.',
              tr: 'Elle parle couramment trois langues.',
            },
            {
              en: 'Could you open the window, please?',
              tr: 'Pourriez-vous ouvrir la fenêtre, s’il vous plaît ?',
            },
            {
              en: 'When he was ten, he could swim across the pool.',
              tr: 'À dix ans, il savait traverser la piscine à la nage.',
            },
          ],
        },
        {
          title: "Obligation vs absence d’obligation (must, have to, don't have to)",
          explanation:
            "Utilisez « must » pour une forte obligation interne ou des règles écrites officielles, et « have to » pour les obligations externes, les lois et les devoirs au passé ou au futur (had to / will have to). Utilisez « mustn't » pour dire que quelque chose est strictement interdit, alors que « don't have to » signifie que ce n’est pas nécessaire (facultatif).",
          signalWords: ['mandatory', 'by law', 'forbidden', 'optional', 'rule'],
          examples: [
            {
              en: 'You must wear a seatbelt in the car.',
              tr: 'Vous devez attacher votre ceinture de sécurité en voiture.',
            },
            {
              en: "Visitors mustn't take photos inside the museum.",
              tr: 'Les visiteurs ne doivent pas prendre de photos à l’intérieur du musée.',
            },
            {
              en: "Tomorrow is Sunday, so I don't have to wake up early.",
              tr: 'Demain c’est dimanche, je n’ai donc pas besoin de me lever tôt.',
            },
          ],
        },
        {
          title: "Conseils et recommandations (should, shouldn't)",
          explanation:
            "Utilisez « should » ou « shouldn't » pour donner un conseil amical, partager un avis sur la bonne chose à faire ou formuler une suggestion pratique.",
          signalWords: ['I think', 'if you ask me', 'really', 'probably'],
          examples: [
            {
              en: 'You should see a doctor about that cough.',
              tr: 'Tu devrais consulter un médecin pour cette toux.',
            },
            {
              en: "We shouldn't leave our bags unattended.",
              tr: 'Nous ne devrions pas laisser nos sacs sans surveillance.',
            },
            {
              en: 'Should I bring anything to the dinner party?',
              tr: 'Dois-je apporter quelque chose au dîner ?',
            },
          ],
        },
        {
          title: 'Possibilité et permission formelle (may, might)',
          explanation:
            'Utilisez « may » et « might » pour évoquer des possibilités incertaines au présent ou au futur. « Might » paraît souvent légèrement moins certain que « may », et « may » s’emploie aussi pour demander une permission formelle.',
          signalWords: ['perhaps', 'maybe', 'not sure', 'possibly', 'it looks like'],
          examples: [
            {
              en: 'Take an umbrella; it might rain later.',
              tr: 'Prends un parapluie ; il se pourrait qu’il pleuve plus tard.',
            },
            {
              en: 'She may arrive a few minutes late because of traffic.',
              tr: 'Elle risque d’arriver quelques minutes en retard à cause de la circulation.',
            },
            {
              en: 'May I sit here?',
              tr: 'Puis-je m’asseoir ici ?',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Modaux purs (can / could / must / should / may / might)',
          affirmative: 'Sujet + modal + base verbale (V1)',
          negative: 'Sujet + modal + not + base verbale (V1)',
          question: 'Modal + sujet + base verbale (V1) ?',
          example: "You should rest today. / You shouldn't work late. / Should I call him?",
        },
        {
          label: 'Semi-modal : Have to (présent)',
          affirmative: 'Sujet + have/has to + base verbale (V1)',
          negative: "Sujet + don't/doesn't have to + base verbale (V1)",
          question: 'Do/Does + sujet + have to + base verbale (V1) ?',
          example: "He has to wear a badge. / He doesn't have to stay late. / Does he have to sign?",
        },
        {
          label: 'Obligation passée (had to)',
          affirmative: 'Sujet + had to + base verbale (V1)',
          negative: "Sujet + didn't have to + base verbale (V1)",
          question: 'Did + sujet + have to + base verbale (V1) ?',
          example: "We had to wait outside. / We didn't have to pay. / Did you have to leave early?",
        },
      ],
      quickTable: {
        title: 'Guide rapide des sens des modaux',
        headers: ['Modal', 'Fonction principale', 'Sens à la forme négative', 'Exemple'],
        rows: [
          ['can', 'Capacité / demande informelle', "cannot / can't (incapacité / interdiction)", 'I can drive a manual car.'],
          ['could', 'Capacité passée / demande polie', "couldn't (incapacité passée)", 'Could you repeat that, please?'],
          ['must', 'Obligation forte / règle', "mustn't (strictement interdit)", "You mustn't park near the exit."],
          ['have to', 'Règle externe / nécessité', "don't have to (pas nécessaire)", 'She has to finish by Friday.'],
          ['should', 'Conseil / meilleur choix', "shouldn't (mauvaise idée)", 'You should drink more water.'],
          ['may', 'Possibilité / permission formelle', 'may not (possiblement non / non autorisé)', 'May I ask a quick question?'],
          ['might', 'Possibilité moins certaine', 'might not (possiblement non)', 'He might join us tonight.'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'She must to leave early today.',
          right: 'She must leave early today.',
          why: 'Les modaux purs (can, could, must, should, may, might) ne sont jamais suivis de « to ». Seul le semi-modal « have to » utilise « to ».',
        },
        {
          wrong: 'He cans play the guitar very well.',
          right: 'He can play the guitar very well.',
          why: 'Les modaux purs ne prennent jamais -s à la troisième personne du singulier (he/she/it).',
        },
        {
          wrong: "It's free, so you mustn't buy a ticket.",
          right: "It's free, so you don't have to buy a ticket.",
          why: "« Mustn't » signifie que c’est interdit. Utilisez « don't have to » pour indiquer que quelque chose n’est pas nécessaire ou est facultatif.",
        },
        {
          wrong: 'Yesterday I must finish the report before noon.',
          right: 'Yesterday I had to finish the report before noon.',
          why: '« Must » n’a pas de forme passée pour exprimer l’obligation. Utilisez « had to » pour parler d’une nécessité passée.',
        },
        {
          wrong: 'Do you can help me with this box?',
          right: 'Can you help me with this box?',
          why: 'Les modaux purs forment les questions par inversion du modal et du sujet — n’ajoutez jamais « do/does/did ».',
        },
      ],
      proTips: [
        "Pour choisir entre « mustn't » et « don't have to », demandez-vous : « Vais-je avoir des ennuis si je le fais ? » Si oui, utilisez « mustn't ». Si non, utilisez « don't have to ».",
        'Évitez d’associer « maybe » et « might » dans la même proposition (dites « It might snow », et non « Maybe it might snow ») pour un anglais plus précis.',
        'Pour les questions avec « may », « May I...? » est poli et formel ; « Can I...? » est naturel entre amis, et « Could I...? » convient presque dans toutes les situations.',
        'Rappelez-vous qu’il n’existe pas de forme future de « can » ou « must » : utilisez « will be able to » et « will have to » pour la capacité ou l’obligation future.',
      ],
    },
  },

  'articles-quantifiers': {
    title: 'Articles et quantifieurs (Articles & Quantifiers)',
    shortDesc:
      'Sachez quand employer a, an, the ou aucun article, et choisissez correctement entre some, any, much, many, a few et a little.',
    lesson: {
      overview:
        'Les articles (a, an, the et l’article zéro) indiquent à l’interlocuteur si un nom est général, mentionné pour la première fois ou précis et déjà connu. Les quantifieurs (some, any, much, many, a few, a little) expriment des quantités et dépendent du caractère dénombrable ou indénombrable du nom. Maîtriser les règles phonétiques (« an hour », « a university ») et la notion de dénombrabilité (« much advice », « many books ») permet d’éviter certaines des fautes les plus fréquentes en anglais.',
      whenToUse: [
        {
          title: 'Articles indéfinis (a / an) — le son, pas l’orthographe',
          explanation:
            'Utilisez « a » ou « an » uniquement devant un nom dénombrable singulier pour parler d’un élément non spécifique ou mentionné pour la première fois. Choisissez « a » devant un SON consonne et « an » devant un SON voyelle.',
          signalWords: ['first mention', 'one of many', 'jobs', 'per/every'],
          examples: [
            {
              en: 'She bought a university sweatshirt and an umbrella.',
              tr: 'Elle a acheté un sweat-shirt d’université et un parapluie.',
            },
            {
              en: 'He waited for an hour outside the clinic.',
              tr: 'Il a attendu une heure devant la clinique.',
            },
            {
              en: 'My cousin is an engineer in Berlin.',
              tr: 'Mon cousin est ingénieur à Berlin.',
            },
          ],
        },
        {
          title: 'Article défini (the) vs article zéro (Ø)',
          explanation:
            'Utilisez « the » lorsque le locuteur et l’interlocuteur savent exactement de quoi il s’agit, pour une seconde mention, les objets uniques (the sun), les superlatifs et les instruments de musique. N’utilisez AUCUN article (article zéro) pour les noms pluriels ou indénombrables pris dans un sens général, ainsi que pour les sports, les langues et la plupart des pays.',
          signalWords: ['second mention', 'only one', 'superlatives (the best)', 'general plurals'],
          examples: [
            {
              en: 'I saw a cat in the garden. The cat looked very sleepy.',
              tr: 'J’ai vu un chat dans le jardin. Le chat avait l’air très endormi.',
            },
            {
              en: 'Music helps me focus while I study.',
              tr: 'La musique m’aide à me concentrer quand j’étudie.',
            },
            {
              en: 'They traveled to Japan after visiting the United Kingdom.',
              tr: 'Ils ont voyagé au Japon après avoir visité le Royaume-Uni.',
            },
          ],
        },
        {
          title: 'Some vs Any et Much vs Many',
          explanation:
            'Utilisez « some » dans les phrases affirmatives et les offres ou demandes polies ; utilisez « any » dans les négations et les questions générales. Utilisez « many » avec les noms dénombrables pluriels et « much » avec les noms indénombrables (surtout dans les négations et les questions), tandis que « a lot of » s’emploie aisément avec les deux.',
          signalWords: ['Would you like...?', 'Do you have...?', 'not much', 'how many'],
          examples: [
            {
              en: 'Would you like some coffee?',
              tr: 'Voulez-vous un peu de café ?',
            },
            {
              en: "We don't have any milk left in the fridge.",
              tr: 'Nous n’avons plus de lait dans le réfrigérateur.',
            },
            {
              en: 'How many emails do you receive every day?',
              tr: 'Combien d’e-mails reçois-tu chaque jour ?',
            },
          ],
        },
        {
          title: 'A Few / Few vs A Little / Little',
          explanation:
            'Utilisez « a few » / « few » avec les noms dénombrables pluriels et « a little » / « little » avec les noms indénombrables. Ajouter « a » donne un sens positif (« une petite quantité, suffisante »), tandis que le supprimer donne un sens négatif (« presque aucun, pas assez »).',
          signalWords: ['a small number', 'some enough', 'almost none', 'hardly any'],
          examples: [
            {
              en: 'I have a few close friends who live nearby.',
              tr: 'J’ai quelques amis proches qui habitent tout près.',
            },
            {
              en: 'We still have a little time before the bus arrives.',
              tr: 'Nous avons encore un peu de temps avant l’arrivée du bus.',
            },
            {
              en: 'Very few people attended the early lecture.',
              tr: 'Très peu de personnes ont assisté au cours du matin.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Noms dénombrables pluriels (books, ideas, emails)',
          affirmative: 'some / a lot of / many / a few + nom pluriel',
          negative: 'not any / not many / few + nom pluriel',
          question: 'Are there any / How many + nom pluriel ?',
          example: "She has a few questions. / We don't have many chairs. / How many chairs are there?",
        },
        {
          label: 'Noms indénombrables (water, advice, traffic, money)',
          affirmative: 'some / a lot of / a little + nom indénombrable',
          negative: 'not any / not much / little + nom indénombrable',
          question: 'Is there any / How much + nom indénombrable ?',
          example: "He gave me some useful advice. / There isn't much sugar left. / How much time do we have?",
        },
        {
          label: 'Choix de l’article (nom dénombrable singulier)',
          affirmative: 'a / an + nom (général, première mention) | the + nom (spécifique)',
          negative: 'not a / an + nom | not the + nom',
          question: 'Do you have a / an + nom ? | Where is the + nom ?',
          example: 'I need a pen. / Pass me the blue pen on the desk.',
        },
      ],
      quickTable: {
        title: 'Articles et quantifieurs en un coup d’œil',
        headers: ['Mot', 'Type de nom', 'Sens principal / nuance', 'Exemple'],
        rows: [
          ['a / an', 'Dénombrable singulier', 'Non spécifique (règle du son)', 'a uniform, an honest man'],
          ['the', 'Tout nom spécifique', 'Connu, unique ou seconde mention', 'the moon, the tallest building'],
          ['Ø (aucun)', 'Pluriel / indénombrable', 'Idées générales, sports, langues', 'Coffee keeps me awake.'],
          ['some', 'Pluriel / indénombrable', 'Phrases positives, offres/demandes', 'Can I have some water?'],
          ['any', 'Pluriel / indénombrable', 'Négations et questions générales', 'Is there any bread left?'],
          ['many', 'Dénombrable pluriel', 'Grand nombre (surtout Q / nég.)', "There aren't many seats."],
          ['much', 'Indénombrable', 'Grande quantité (surtout Q / nég.)', 'How much luggage do you have?'],
          ['a few / a little', 'Dénombrable / indénombrable', 'Peu mais positif / suffisant', 'a few minutes, a little salt'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'He is studying at an university in London.',
          right: 'He is studying at a university in London.',
          why: '« University » commence par un son consonne /j/ (« you ») : il prend donc « a », et non « an ». Choisissez en fonction du son, pas de l’orthographe.',
        },
        {
          wrong: 'Thank you for giving me an useful advice.',
          right: 'Thank you for giving me some useful advice.',
          why: '« Advice » est indénombrable en anglais — n’utilisez jamais « a/an » et n’ajoutez jamais « -s » (« advices »).',
        },
        {
          wrong: 'How many money do you need for the trip?',
          right: 'How much money do you need for the trip?',
          why: '« Money » est indénombrable. Utilisez « much » pour l’argent en général, et « many » pour les unités dénombrables comme dollars ou coins.',
        },
        {
          wrong: 'I love the dogs because they are loyal animals.',
          right: 'I love dogs because they are loyal animals.',
          why: 'Lorsque vous parlez de noms pluriels dans un sens général, n’utilisez pas « the ».',
        },
        {
          wrong: 'There are a little students waiting outside.',
          right: 'There are a few students waiting outside.',
          why: '« Students » est un nom dénombrable pluriel : utilisez donc « a few » plutôt que « a little ».',
        },
      ],
      proTips: [
        'Méfiez-vous des grands indénombrables qui paraissent dénombrables dans d’autres langues : information, advice, furniture, luggage, news, homework, traffic et equipment.',
        'Testez « a » vs « an » à voix haute : si votre bouche produit un son « y » ou « w » (a European city, a one-way ticket), mettez « a » ; si la première lettre est muette devant un son voyelle (an hour, an honest answer), mettez « an ».',
        'Même si « some » s’emploie surtout à la forme affirmative, c’est le choix poli et naturel dans les offres et demandes : « Would you like some tea? » sonne plus chaleureux que « any tea ».',
        'Utilisez « a lot of » dès que vous cherchez un quantifieur sûr et naturel dans les phrases affirmatives — il fonctionne aussi bien avec les noms dénombrables pluriels qu’avec les indénombrables.',
      ],
    },
  },

  prepositions: {
    title: 'Prépositions : temps, lieu et mouvement (Prepositions)',
    shortDesc:
      'Gagnez en précision avec in, on et at pour le temps et le lieu, ainsi qu’avec les prépositions de mouvement essentielles comme into, across, through et towards.',
    lesson: {
      overview:
        'Les prépositions relient les noms à des informations de temps, de lieu et de direction. Pour le temps comme pour le lieu, l’anglais suit une pyramide pratique allant du plus large (« in ») à l’intermédiaire (« on »), puis au plus précis (« at »). Les prépositions de mouvement montrent comment une personne ou un objet change de position — entrer (« into »), traverser une surface plane (« across »), passer à l’intérieur d’un tunnel ou d’une forêt (« through »), ou se déplacer sans préposition devant « home ».',
      whenToUse: [
        {
          title: 'Prépositions de temps : IN, ON, AT (et préposition zéro)',
          explanation:
            'Utilisez « in » pour les longues périodes et moments de la journée (mois, années, saisons, in the morning). Utilisez « on » pour les jours et les dates (on Monday, on June 5th, on Friday night). Utilisez « at » pour les heures exactes et points précis (at 7:30, at midnight, at night). N’utilisez PAS de préposition devant this, next, last, every, yesterday ou tomorrow.',
          signalWords: ['in 2026', 'on Tuesday', 'at noon', 'next week (no prep)'],
          examples: [
            {
              en: 'The conference starts at 9:00 a.m. on Thursday.',
              tr: 'La conférence commence jeudi à 9 h 00.',
            },
            {
              en: 'We usually travel to the coast in July.',
              tr: 'Nous allons généralement sur la côte en juillet.',
            },
            {
              en: "Let's meet again next Friday.",
              tr: 'Retrouvons-nous vendredi prochain.',
            },
          ],
        },
        {
          title: 'Prépositions de lieu : IN, ON, AT',
          explanation:
            'Utilisez « in » pour les espaces fermés, pièces, villes, pays, voitures et taxis. Utilisez « on » pour les surfaces, étages, rues, écrans et transports en commun (on the bus, on the train). Utilisez « at » pour les points précis, événements, adresses complètes avec numéro de rue, et expressions figées comme « at home », « at work » et « at the bus stop ».',
          signalWords: ['in Istanbul', 'on the table', 'at the station', 'in a taxi'],
          examples: [
            {
              en: 'Your keys are on the kitchen counter.',
              tr: 'Tes clés sont sur le plan de travail de la cuisine.',
            },
            {
              en: 'I left my jacket in the car.',
              tr: 'J’ai laissé ma veste dans la voiture.',
            },
            {
              en: 'She is waiting for us at the main entrance.',
              tr: 'Elle nous attend à l’entrée principale.',
            },
          ],
        },
        {
          title: 'Prépositions de mouvement',
          explanation:
            'Utilisez « to » pour les destinations (sauf « go home »), « into » pour entrer dans un espace fermé, « out of » pour en sortir, « across » pour passer d’un côté à l’autre d’une surface plane, « through » pour traverser un espace en 3D (un tunnel, une foule ou une forêt), et « along » pour longer une ligne comme une route ou une rivière.',
          signalWords: ['walk into', 'swim across', 'drive through', 'walk along'],
          examples: [
            {
              en: 'The cat jumped into the cardboard box.',
              tr: 'Le chat a sauté dans la boîte en carton.',
            },
            {
              en: 'They walked across the bridge to reach the old town.',
              tr: 'Ils ont traversé le pont à pied pour rejoindre la vieille ville.',
            },
            {
              en: 'The train passed through a long mountain tunnel.',
              tr: 'Le train a traversé un long tunnel de montagne.',
            },
          ],
        },
        {
          title: 'Durée et échéances (for, since, during, by, until)',
          explanation:
            'Utilisez « for » avec une durée (for two weeks), « since » avec un point de départ (since 2021), et « during » avec un événement ou une période nommée (during the meeting). Utilisez « by » pour une date limite (au plus tard à) et « until » pour une action qui se poursuit jusqu’à un point d’arrêt.',
          signalWords: ['for 3 hours', 'since Monday', 'during class', 'by Friday', 'until 6 p.m.'],
          examples: [
            {
              en: 'Please submit the form by Friday afternoon.',
              tr: 'Veuillez soumettre le formulaire d’ici vendredi après-midi.',
            },
            {
              en: "The library stays open until nine o'clock.",
              tr: 'La bibliothèque reste ouverte jusqu’à neuf heures.',
            },
            {
              en: 'She fell asleep during the movie.',
              tr: 'Elle s’est endormie pendant le film.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'La pyramide temporelle IN → ON → AT',
          affirmative: 'IN (mois/années/saisons/matin) | ON (jours/dates) | AT (heures exactes/nuit)',
          negative: 'AUCUNE préposition avec : this / next / last / every / tomorrow / yesterday',
          question: 'When / What time does the event start?',
          example: 'in winter / in the evening | on Monday morning / on April 2nd | at 6:30 / at midnight',
        },
        {
          label: 'Lieu : espace fermé vs surface vs point précis',
          affirmative: 'IN (boîte, pièce, ville, voiture) | ON (mur, étage, bus, train) | AT (coin, porte, événement)',
          negative: 'Dites « arrive at » (lieu/bâtiment) ou « arrive in » (ville/pays), PAS « arrive to ».',
          question: 'Where are you? / Where did you leave it?',
          example: 'in Izmir / on the second floor / at the airport',
        },
        {
          label: 'Verbes de mouvement + préposition',
          affirmative: 'Sujet + verbe de mouvement + into / out of / across / through / along / towards + nom',
          negative: 'N’utilisez PAS « to » devant « home » : go home, drive home, arrive home.',
          question: 'Where did they run / walk / drive?',
          example: 'She walked along the river and went straight home.',
        },
      ],
      quickTable: {
        title: 'Mémo pratique des prépositions',
        headers: ['Catégorie', 'Préposition', 'Idée centrale', 'Exemples'],
        rows: [
          ['Temps', 'in', 'Longues périodes et moments de la journée', 'in May, in 2025, in the afternoon'],
          ['Temps', 'on', 'Jours et dates précis', 'on Sunday, on July 4th, on my birthday'],
          ['Temps', 'at', 'Heures et instants exacts', 'at 8:15, at noon, at night, at midnight'],
          ['Lieu', 'in', 'Intérieur / zone délimitée / voiture', 'in the bag, in Rome, in a taxi'],
          ['Lieu', 'on', 'Surface / étage / transport en commun', 'on the desk, on the bus, on the wall'],
          ['Lieu', 'at', 'Point / gare / adresse / événement', 'at the door, at work, at the concert'],
          ['Mouvement', 'across', 'Surface plane d’un bord à l’autre', 'walk across the street / bridge'],
          ['Mouvement', 'through', 'Espace en 3D (dedans puis dehors)', 'drive through the tunnel / park'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'Our flight leaves in Monday morning.',
          right: 'Our flight leaves on Monday morning.',
          why: 'Lorsqu’un moment de la journée est associé à un nom de jour précis (« Monday morning »), utilisez « on », et non « in ».',
        },
        {
          wrong: 'After the exam, I am going to go to home.',
          right: 'After the exam, I am going to go home.',
          why: '« Home » fonctionne comme un adverbe de direction après les verbes de mouvement : ne mettez jamais « to » devant.',
        },
        {
          wrong: 'We finally arrived to the hotel at midnight.',
          right: 'We finally arrived at the hotel at midnight.',
          why: 'Utilisez « arrive at » pour les bâtiments/lieux et « arrive in » pour les villes/pays — jamais « arrive to ».',
        },
        {
          wrong: "Let's meet in the next Tuesday.",
          right: "Let's meet next Tuesday.",
          why: 'N’utilisez jamais « in », « on » ou « at » devant « next », « last », « this » ou « every ».',
        },
        {
          wrong: 'She dropped her phone on the taxi.',
          right: 'She dropped her phone in the taxi.',
          why: 'Utilisez « in » pour les petits véhicules fermés où l’on reste assis (car, taxi, van), et « on » pour les grands transports en commun où l’on peut marcher (bus, train, plane).',
        },
      ],
      proTips: [
        'Astuce « se lever et marcher » pour les transports : si vous pouvez marcher dans une allée (bus, train, plane, ship), utilisez « on » ; si vous vous glissez directement dans un siège (car, taxi), utilisez « in ».',
        'Imaginez « across » comme une crêpe plate (une rue, une rivière, un champ) et « through » comme une paille ou un tunnel (un tuyau, des arbres, un passage de porte, une foule).',
        'Dites « at night » (et non « in the night » pour les habitudes générales), même si morning, afternoon et evening utilisent tous « in the... ».',
        'Pour « by » vs « until » : « by 5 p.m. » signifie terminer à 17 h ou avant (une date limite) ; « until 5 p.m. » signifie poursuivre l’action sans interruption jusqu’à 17 h.',
      ],
    },
  },

  conditionals: {
    title: 'Les conditionnels (Conditionals : Zero, 1st, 2nd & 3rd)',
    shortDesc:
      'Exprimez des faits, des possibilités réelles au futur, des situations présentes imaginaires et des regrets passés avec les quatre propositions en if.',
    lesson: {
      overview:
        'Les phrases conditionnelles relient une condition (proposition en « if ») à un résultat (proposition principale). L’anglais les organise en quatre schémas classiques selon le degré de réalité et le moment concerné : Zero (toujours vrai), First (futur réel), Second (présent/futur imaginaire) et Third (passé impossible / regret). Une règle d’or s’applique aux quatre types : ne mettez jamais « will » ni « would » à l’intérieur de la proposition en « if ».',
      whenToUse: [
        {
          title: 'Zero Conditional — Faits, règles et habitudes',
          explanation:
            'Utilisez le Zero Conditional pour les vérités scientifiques, les résultats automatiques et les routines qui sont toujours vraies chaque fois que la condition est remplie. Vous pouvez souvent remplacer « if » par « when ».',
          signalWords: ['always', 'whenever', 'every time', 'if/when'],
          examples: [
            {
              en: 'If you heat ice, it melts.',
              tr: 'Si on chauffe de la glace, elle fond.',
            },
            {
              en: "If I drink coffee after 6 p.m., I can't sleep.",
              tr: 'Si je bois du café après 18 h, je n’arrive pas à dormir.',
            },
            {
              en: "Plants die if they don't get enough sunlight.",
              tr: 'Les plantes meurent si elles ne reçoivent pas assez de soleil.',
            },
          ],
        },
        {
          title: 'First Conditional — Possibilités réelles dans le futur',
          explanation:
            'Utilisez le First Conditional pour des situations réalistes dans le futur et leurs résultats probables. Mettez le Present Simple dans la proposition en « if » et « will / won\'t / can / may » (ou un impératif) dans la proposition de résultat. « Unless » signifie « if ... not ».',
          signalWords: ['tomorrow', 'later', 'next week', 'unless', 'as soon as'],
          examples: [
            {
              en: 'If it rains tomorrow, we will cancel the picnic.',
              tr: 'S’il pleut demain, nous annulerons le pique-nique.',
            },
            {
              en: "She won't catch the train unless she leaves now.",
              tr: 'Elle n’aura pas le train à moins qu’elle ne parte maintenant.',
            },
            {
              en: 'Call me if you need any help with the luggage.',
              tr: 'Appelle-moi si tu as besoin d’aide avec les bagages.',
            },
          ],
        },
        {
          title: 'Second Conditional — Présent / futur irréel ou imaginaire',
          explanation:
            'Utilisez le Second Conditional pour des situations hypothétiques, improbables ou impossibles au présent ou au futur, ainsi que pour donner des conseils (« If I were you... »). Utilisez le Past Simple dans la proposition en « if » et « would / could / might + V1 » dans la proposition de résultat.',
          signalWords: ['If I were you', 'imagine', 'right now (unreal)', 'dream'],
          examples: [
            {
              en: 'If I had more free time, I would learn Japanese.',
              tr: 'Si j’avais plus de temps libre, j’apprendrais le japonais.',
            },
            {
              en: 'If I were you, I would accept that job offer.',
              tr: 'À ta place, j’accepterais cette offre d’emploi.',
            },
            {
              en: 'What would you do if you found a wallet on the bus?',
              tr: 'Que ferais-tu si tu trouvais un portefeuille dans le bus ?',
            },
          ],
        },
        {
          title: 'Third Conditional — Passé imaginaire et regrets',
          explanation:
            'Utilisez le Third Conditional pour imaginer un dénouement passé différent — quelque chose d’impossible à changer maintenant, comme un regret ou un soulagement. Utilisez le Past Perfect (« had + V3 ») dans la proposition en « if » et « would/could/might have + V3 » dans la proposition de résultat.',
          signalWords: ['yesterday', 'last year', 'regret', 'if only', 'back then'],
          examples: [
            {
              en: "If we had left earlier, we wouldn't have missed the flight.",
              tr: 'Si nous étions partis plus tôt, nous n’aurions pas raté le vol.',
            },
            {
              en: 'She would have passed the exam if she had studied harder.',
              tr: 'Elle aurait réussi l’examen si elle avait étudié davantage.',
            },
            {
              en: "If they hadn't warned us, we might have taken the wrong road.",
              tr: 'S’ils ne nous avaient pas prévenus, nous aurions pu prendre la mauvaise route.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Zero et First Conditional (réel)',
          affirmative: 'Zero : If + V1, V1  |  First : If + V1, will + V1',
          negative: "If + don't/doesn't + V1, won't + V1",
          question: 'Will + sujet + V1 + if + sujet + V1 ?',
          example: 'If you press this button, the screen turns on. / If she studies, she will pass.',
        },
        {
          label: 'Second Conditional (présent/futur imaginaire)',
          affirmative: 'If + V2 (ou were), would/could/might + V1',
          negative: "If + didn't + V1 (ou weren't), wouldn't + V1",
          question: 'Would + sujet + V1 + if + sujet + V2 ?',
          example: 'If I lived by the sea, I would swim every morning.',
        },
        {
          label: 'Third Conditional (passé imaginaire)',
          affirmative: 'If + had + V3, would/could/might + have + V3',
          negative: "If + hadn't + V3, wouldn't + have + V3",
          question: 'Would + sujet + have + V3 + if + sujet + had + V3 ?',
          example: "If he had saved the file, he wouldn't have lost his work.",
        },
      ],
      quickTable: {
        title: 'Les quatre conditionnels côte à côte',
        headers: ['Type', 'Temps après if', 'Proposition de résultat', 'Réalité / moment'],
        rows: [
          ['Zero', 'Present Simple (V1)', 'Present Simple (V1)', 'Toujours vrai (faits, règles)'],
          ['First (1st)', 'Present Simple (V1)', 'will / can / may + V1', 'Futur réel et probable'],
          ['Second (2nd)', 'Past Simple (V2 / were)', 'would / could / might + V1', 'Présent ou futur imaginaire'],
          ['Third (3rd)', 'Past Perfect (had + V3)', 'would / could / might + have + V3', 'Passé imaginaire / regret'],
          ['Unless (= if not)', 'Verbe affirmatif après unless', 'will / would + V1', 'Condition négative sans « not »'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'If it will snow tomorrow, the schools will close.',
          right: 'If it snows tomorrow, the schools will close.',
          why: 'Au First Conditional, ne mettez JAMAIS « will » dans la proposition en « if ». Utilisez le Present Simple après « if ».',
        },
        {
          wrong: 'If I would have a car, I would drive to work.',
          right: 'If I had a car, I would drive to work.',
          why: 'Au Second Conditional, utilisez le Past Simple (« had ») dans la proposition en « if », jamais « would + verbe ».',
        },
        {
          wrong: 'If you had told me, I would help you yesterday.',
          right: 'If you had told me, I would have helped you yesterday.',
          why: 'Au Third Conditional, la proposition de résultat concernant le passé doit employer « would have + V3 », et non « would + V1 ».',
        },
        {
          wrong: "You won't succeed unless you don't try harder.",
          right: "You won't succeed unless you try harder.",
          why: '« Unless » signifie déjà « if ... not ». Ajouter « don\'t » crée une double négation qui inverse le sens.',
        },
        {
          wrong: 'If I was you, I would apologize right away.',
          right: 'If I were you, I would apologize right away.',
          why: 'En anglais écrit standard et dans les examens, utilisez toujours le subjonctif « were » dans l’expression de conseil « If I were you ».',
        },
      ],
      proTips: [
        "Mettez une virgule UNIQUEMENT lorsque la proposition en « if » est placée en premier (« If it rains, we'll stay home. »). Supprimez-la quand la proposition principale arrive en tête (« We'll stay home if it rains. »).",
        "Repérez la différence entre « would » et « had » dans les contractions : « 'd + V1 » signifie « would » (I'd go), tandis que « 'd + V3 » signifie « had » (If I'd gone).",
        'Pour distinguer rapidement le 2nd et le 3rd, observez le marqueur temporel : « now / tomorrow » imaginaire → 2nd Conditional ; « yesterday / last year » imaginaire → 3rd Conditional.',
        'Vous pouvez remplacer « would » par « could » (capacité/possibilité) ou « might » (incertitude) dans le 2nd comme dans le 3rd Conditional pour apporter davantage de nuance.',
      ],
    },
  },

  'passive-voice': {
    title: 'La voix passive (Passive Voice)',
    shortDesc:
      'Mettez l’accent sur l’action et son destinataire grâce à be + participe passé à tous les temps et avec les modaux.',
    lesson: {
      overview:
        'Utilisez la voix passive lorsque l’action ou la personne/chose qui la subit importe plus que son auteur. Formez le passif avec le temps approprié du verbe « be » suivi du participe passé (V3). Lorsque l’agent (celui qui fait l’action) est important ou surprenant, introduisez-le avec « by » en fin de proposition.',
      whenToUse: [
        {
          title: 'Agent inconnu ou sans importance',
          explanation:
            'Choisissez le passif lorsque vous ne savez pas qui a accompli l’action, lorsque c’est évident d’après le contexte ou lorsque l’auteur n’a tout simplement pas d’importance.',
          signalWords: ['someone', 'people', 'police', 'in general', 'usually', 'every year'],
          examples: [
            {
              en: 'My bicycle was stolen outside the train station last night.',
              tr: 'Mon vélo a été volé devant la gare hier soir.',
            },
            {
              en: 'Spanish is spoken in more than twenty countries.',
              tr: 'L’espagnol est parlé dans plus de vingt pays.',
            },
            {
              en: 'All parcels are delivered before 5 p.m. on weekdays.',
              tr: 'Tous les colis sont livrés avant 17 h en semaine.',
            },
          ],
        },
        {
          title: 'Registre formel, scientifique et journalistique',
          explanation:
            'Les rapports universitaires, les titres de presse, les avis officiels et les instructions techniques privilégient le passif, car il sonne objectif et maintient l’attention sur les faits et les processus.',
          signalWords: ['according to', 'research', 'official notice', 'required', 'prohibited', 'discovered'],
          examples: [
            {
              en: 'The samples were heated to 80 degrees Celsius for ten minutes.',
              tr: 'Les échantillons ont été chauffés à 80 degrés Celsius pendant dix minutes.',
            },
            {
              en: 'Smoking is not permitted inside the terminal building.',
              tr: 'Il est interdit de fumer à l’intérieur du terminal.',
            },
            {
              en: 'Three new species have been discovered in the rain forest.',
              tr: 'Trois nouvelles espèces ont été découvertes dans la forêt tropicale.',
            },
          ],
        },
        {
          title: 'Mettre en valeur le destinataire (avec « by »)',
          explanation:
            'Commencez par la personne, l’objet ou l’œuvre que vous souhaitez souligner, puis ajoutez « by + agent » lorsque nommer le créateur ou la cause apporte une information essentielle.',
          signalWords: ['by', 'designed by', 'written by', 'built by', 'invented by'],
          examples: [
            {
              en: 'This historic bridge was designed by a local architect in 1924.',
              tr: 'Ce pont historique a été conçu par un architecte local en 1924.',
            },
            {
              en: 'The novel was translated into Turkish by an award-winning poet.',
              tr: 'Le roman a été traduit en turc par un poète primé.',
            },
            {
              en: 'The power outage was caused by a severe winter storm.',
              tr: 'La coupure de courant a été causée par une violente tempête hivernale.',
            },
          ],
        },
        {
          title: 'Passifs continu, parfait et avec modaux',
          explanation:
            'Combinez la voix passive avec le continu (« being + V3 »), le parfait (« been + V3 ») ou les verbes modaux (« modal + be + V3 ») pour exprimer des actions en cours, des résultats récents, des règles ou des possibilités.',
          signalWords: ['right now', 'currently', 'already', 'yet', 'must', 'should', 'can'],
          examples: [
            {
              en: 'The main road is being resurfaced this week, so expect delays.',
              tr: 'La route principale est en train d’être refaite cette semaine, attendez-vous donc à des retards.',
            },
            {
              en: 'The safety form must be signed before you enter the lab.',
              tr: 'Le formulaire de sécurité doit être signé avant d’entrer dans le laboratoire.',
            },
            {
              en: 'The flight had already been delayed twice before we arrived.',
              tr: 'Le vol avait déjà été retardé deux fois avant notre arrivée.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Passif simple (présent / passé)',
          affirmative: 'Sujet + am/is/are (was/were) + V3',
          negative: 'Sujet + am/is/are (was/were) + not + V3',
          question: 'Am/Is/Are (Was/Were) + Sujet + V3 ?',
          example: 'The orders are packed carefully. / Were the tickets sent yesterday?',
        },
        {
          label: 'Passif continu et parfait',
          affirmative: 'Sujet + is/was being + V3  |  has/have/had been + V3',
          negative: 'Sujet + is/was not being + V3  |  has/have/had not been + V3',
          question: 'Is/Was + Sujet + being + V3 ?  |  Has/Have/Had + Sujet + been + V3 ?',
          example: 'The roof is being fixed. / Has the contract been signed yet?',
        },
        {
          label: 'Passif avec modal',
          affirmative: 'Sujet + modal + be + V3',
          negative: 'Sujet + modal + not + be + V3',
          question: 'Modal + Sujet + be + V3 ?',
          example: 'This medicine should be kept in a cool place.',
        },
      ],
      quickTable: {
        title: 'Conversion actif → passif selon les temps',
        headers: ['Temps / forme', 'Forme active', 'Forme passive', 'Exemple passif'],
        rows: [
          ['Present Simple', 'writes / write', 'am/is/are + written', 'Emails are checked daily.'],
          ['Past Simple', 'wrote', 'was/were + written', 'The letter was mailed on Monday.'],
          ['Present Continuous', 'is/are writing', 'am/is/are being + written', 'A new song is being recorded.'],
          ['Past Continuous', 'was/were writing', 'was/were being + written', 'The hall was being cleaned.'],
          ['Present Perfect', 'has/have written', 'has/have been + written', 'The report has been approved.'],
          ['Futur (will)', 'will write', 'will be + written', 'Winners will be announced soon.'],
          ['Modal (must / can)', 'must/can write', 'must/can be + written', 'All devices must be turned off.'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'The window broken during the storm.',
          right: 'The window was broken during the storm.',
          why: 'Tout groupe verbal passif doit comporter une forme de « be » (ou « get » à l’oral familier) devant le participe passé.',
        },
        {
          wrong: 'The article was wrote by a science journalist.',
          right: 'The article was written by a science journalist.',
          why: 'La voix passive utilise toujours le participe passé (V3), jamais la forme du Past Simple (V2) des verbes irréguliers.',
        },
        {
          wrong: 'The accident was happened near the highway exit.',
          right: 'The accident happened near the highway exit.',
          why: 'Les verbes intransitifs comme « happen », « occur », « arrive », « die » et « sleep » n’ont pas de complément d’objet et ne peuvent pas être mis au passif.',
        },
        {
          wrong: 'My laptop is repairing at the service center right now.',
          right: 'My laptop is being repaired at the service center right now.',
          why: 'Un ordinateur portable ne peut pas se réparer lui-même ; le passif au Present Continuous exige « is/are being + V3 ».',
        },
        {
          wrong: 'The new museum has opened to the public last week.',
          right: 'The new museum was opened to the public last week.',
          why: 'Un repère temporel révolu comme « last week » exige le passif au Past Simple (« was opened »), et non le Present Perfect.',
        },
      ],
      proTips: [
        'Utilisez « by » pour la personne ou la force qui accomplit l’action, et « with » pour l’outil, le matériau ou l’ingrédient utilisé (ex. : « cut with a sharp knife », « made with olive oil »).',
        'Vérifiez toujours si le verbe accepte un complément d’objet direct avant de former un passif : vous pouvez dire « The law was changed », mais jamais « He was arrived late. »',
        'Dans la conversation courante, « get + V3 » remplace souvent « be + V3 » pour les événements soudains ou inattendus (ex. : « She got promoted », « My phone got soaked »).',
        'N’abusez pas du passif lorsqu’une phrase active courte est plus claire et plus naturelle (préférez « We postponed the meeting » à « The meeting was postponed by us »).',
      ],
    },
  },

  'reported-speech': {
    title: 'Le discours indirect (Reported Speech)',
    shortDesc:
      'Rapportez avec exactitude des déclarations, des questions et des ordres en appliquant les changements de temps, de pronoms et de repères temporels.',
    lesson: {
      overview:
        'Le discours rapporté (indirect) permet de transmettre ce que quelqu’un a dit sans citer ses mots exacts entre guillemets. Lorsque le verbe introducteur est au passé (« said », « told », « asked »), les temps reculent généralement d’un cran dans le passé, et les pronoms ou expressions temporelles s’adaptent au nouveau locuteur et au nouveau moment. Les questions indirectes adoptent toujours l’ordre normal d’une phrase déclarative, sans « do/does/did ».',
      whenToUse: [
        {
          title: 'Rapporter des affirmations avec concordance des temps',
          explanation:
            'Après des verbes introducteurs au passé comme « said (that) » ou « told me (that) », passez les temps du présent au passé, le Past Simple et le Present Perfect au Past Perfect, et « will/can » à « would/could ».',
          signalWords: ['said that', 'told me that', 'explained that', 'mentioned that', 'the next day', 'the day before'],
          examples: [
            {
              en: '"I am tired." → She said (that) she was tired.',
              tr: '« Je suis fatiguée. » → Elle a dit qu’elle était fatiguée.',
            },
            {
              en: '"We finished early." → They told us they had finished early.',
              tr: '« Nous avons fini tôt. » → Ils nous ont dit qu’ils avaient fini tôt.',
            },
            {
              en: '"I will call you tomorrow." → He promised he would call me the next day.',
              tr: '« Je t’appellerai demain. » → Il a promis qu’il m’appellerait le lendemain.',
            },
          ],
        },
        {
          title: 'Rapporter des questions fermées et en wh-',
          explanation:
            'Introduisez les questions fermées (oui/non) avec « if » ou « whether », et conservez le mot interrogatif pour les questions en wh-. Adoptez toujours l’ordre d’une affirmation (Sujet + Verbe) et terminez par un point, jamais par un point d’interrogation.',
          signalWords: ['asked if', 'asked whether', 'wanted to know', 'wondered where', 'inquired when'],
          examples: [
            {
              en: '"Are you free tonight?" → She asked if I was free that night.',
              tr: '« Es-tu libre ce soir ? » → Elle a demandé si j’étais libre ce soir-là.',
            },
            {
              en: '"Where do you live?" → He asked me where I lived.',
              tr: '« Où habites-tu ? » → Il m’a demandé où j’habitais.',
            },
            {
              en: '"When did the train leave?" → A passenger asked when the train had left.',
              tr: '« Quand le train est-il parti ? » → Un passager a demandé quand le train était parti.',
            },
          ],
        },
        {
          title: 'Rapporter des ordres, demandes et conseils',
          explanation:
            'Ne reculez pas le temps des verbes dans les ordres. Utilisez plutôt un verbe introducteur tel que « tell », « ask », « advise » ou « warn » suivi d’un objet et de « (not) to + base verbale ».',
          signalWords: ['told us to', 'asked me not to', 'warned them to', 'advised her to', 'reminded him to'],
          examples: [
            {
              en: '"Close the window, please." → He asked me to close the window.',
              tr: '« Ferme la fenêtre, s’il te plaît. » → Il m’a demandé de fermer la fenêtre.',
            },
            {
              en: '"Don\'t touch that wire!" → She warned us not to touch that wire.',
              tr: '« Ne touchez pas à ce fil ! » → Elle nous a avertis de ne pas toucher à ce fil.',
            },
            {
              en: '"Take your passport." → Mum reminded me to take my passport.',
              tr: '« Prends ton passeport. » → Maman m’a rappelé de prendre mon passeport.',
            },
          ],
        },
        {
          title: 'Quand NE PAS reculer les temps',
          explanation:
            'Conservez le temps d’origine lorsque le verbe introducteur est au présent (« says », « has told »), ou lorsque vous rapportez une vérité générale ou une situation encore vraie au moment où vous parlez.',
          signalWords: ['says that', 'tells me', 'has said', 'always true', 'still'],
          examples: [
            {
              en: 'Lena says she loves working from home.',
              tr: 'Lena dit qu’elle adore travailler depuis chez elle.',
            },
            {
              en: 'Our teacher explained that water boils at 100 degrees Celsius.',
              tr: 'Notre professeur a expliqué que l’eau bout à 100 degrés Celsius.',
            },
            {
              en: 'He told me his sister still lives in Izmir.',
              tr: 'Il m’a dit que sa sœur vit toujours à Izmir.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Affirmations rapportées (say vs tell)',
          affirmative: 'Sujet + said (that) + proposition  |  Sujet + told + objet + (that) + proposition',
          negative: 'Sujet + said (that) + proposition avec verbe négatif',
          question: 'Did + Sujet + say/tell + objet + (that) + proposition ?',
          example: "She told me (that) she wasn't coming. / He said (that) he needed help.",
        },
        {
          label: 'Questions rapportées',
          affirmative: 'Sujet + asked (+ objet) + if/whether/mot en wh- + sujet + verbe',
          negative: 'Sujet + asked (+ objet) + if/mot en wh- + sujet + verbe négatif',
          question: 'Do you know + if/mot en wh- + sujet + verbe ?',
          example: 'They asked whether the store opened on Sundays.',
        },
        {
          label: 'Ordres et demandes rapportés',
          affirmative: 'Sujet + told/asked + objet + to + V1',
          negative: 'Sujet + told/asked + objet + not to + V1',
          question: 'Did + Sujet + ask + objet + to + V1 ?',
          example: 'The guard told visitors not to take photos.',
        },
      ],
      quickTable: {
        title: 'Référence de concordance des temps (verbe introducteur au passé)',
        headers: ['Discours direct', 'Discours indirect', 'Exemple rapide'],
        rows: [
          ['Present Simple (go)', 'Past Simple (went)', '"I work here." → he worked there'],
          ['Present Continuous (am going)', 'Past Continuous (was going)', '"I\'m studying." → she was studying'],
          ['Past Simple (went)', 'Past Perfect (had gone)', '"I saw him." → she had seen him'],
          ['Present Perfect (have gone)', 'Past Perfect (had gone)', '"I\'ve lost it." → he had lost it'],
          ['Futur (will go)', 'Conditionnel (would go)', '"I\'ll help." → she would help'],
          ['Modal (can go)', 'Modal passé (could go)', '"I can swim." → he could swim'],
          ['Modal (must go)', 'had to go', '"I must leave." → she had to leave'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'She said me that the train was delayed.',
          right: 'She told me that the train was delayed.',
          why: '« Tell » exige un complément de personne direct (« told me »), alors que « say » ne peut pas être suivi directement d’une personne sans « to » (« said to me »).',
        },
        {
          wrong: 'He asked me where did I buy my jacket.',
          right: 'He asked me where I had bought my jacket.',
          why: 'Les questions indirectes suivent l’ordre d’une phrase affirmative (sujet avant verbe) et ne conservent jamais l’auxiliaire « do/does/did ».',
        },
        {
          wrong: 'The clerk asked me was I paying by card.',
          right: 'The clerk asked me if I was paying by card.',
          why: 'Les questions fermées (oui/non) rapportées doivent obligatoirement être introduites par « if » ou « whether ».',
        },
        {
          wrong: "The doctor told me don't drink coffee at night.",
          right: 'The doctor told me not to drink coffee at night.',
          why: "Les ordres négatifs rapportés utilisent « not to + base verbale », jamais « don't ».",
        },
        {
          wrong: 'Yesterday she said she would submit the essay tomorrow.',
          right: 'Yesterday she said she would submit the essay the next day.',
          why: 'Les expressions temporelles comme « tomorrow », « yesterday » et « now » deviennent « the next day », « the day before » et « then » lorsque le jour a changé.',
        },
      ],
      proTips: [
        'Règle mnémotechnique : « say something (to someone) » vs « tell someone something ».',
        'Changements de temps et de lieu : today → that day, yesterday → the day before, tomorrow → the next day / the following day, here → there, now → then, this → that.',
        'Enrichissez le simple « said » avec des verbes introducteurs précis : « suggest + -ing », « admit + -ing », « promise + to V1 », « refuse + to V1 », « warn + objet + not to V1 ».',
        'Les modaux « would », « could », « might », « should » et « ought to » ne changent pas davantage au discours indirect.',
      ],
    },
  },

  'relative-clauses': {
    title: 'Les propositions relatives (Relative Clauses)',
    shortDesc:
      'Reliez vos idées avec fluidité grâce à who, which, that, whose, where et à la ponctuation des relatives déterminatives et explicatives.',
    lesson: {
      overview:
        'Les propositions relatives décrivent ou identifient un nom dans une phrase, vous permettant de combiner deux phrases courtes en un seul énoncé clair et naturel. Elles commencent par un pronom relatif (« who », « which », « that », « whose », « whom ») ou un adverbe relatif (« where », « when », « why »). Savoir distinguer les relatives déterminatives (sans virgules, information essentielle) des relatives explicatives (entre virgules, information complémentaire) est une compétence clé de niveau B1–B2.',
      whenToUse: [
        {
          title: 'Personnes, choses et possession',
          explanation:
            'Utilisez « who » (ou « that » dans les relatives déterminatives) pour les personnes, « which » (ou « that » dans les déterminatives) pour les choses et animaux, et « whose » pour exprimer la possession aussi bien pour les personnes que pour les choses.',
          signalWords: ['who', 'which', 'that', 'whose', 'whom'],
          examples: [
            {
              en: 'The engineer who designed this bridge won an international award.',
              tr: 'L’ingénieur qui a conçu ce pont a remporté un prix international.',
            },
            {
              en: 'I still have the notebook that you lent me last autumn.',
              tr: 'J’ai toujours le carnet que tu m’as prêté l’automne dernier.',
            },
            {
              en: 'We spoke to a novelist whose latest book became a bestseller.',
              tr: 'Nous avons parlé à un romancier dont le dernier livre est devenu un best-seller.',
            },
          ],
        },
        {
          title: 'Lieux et moments (where / when)',
          explanation:
            'Utilisez « where » lorsque le nom désigne le lieu où se déroule une action (« in/at which »), et « when » pour une période. Si le lieu lui-même est le sujet ou le complément d’objet direct du verbe (ex. : « opened », « we visited »), utilisez « which » ou « that » plutôt que « where ».',
          signalWords: ['where', 'when', 'the place where', 'the day when'],
          examples: [
            {
              en: 'That is the cafe where we first met three years ago.',
              tr: 'C’est le café où nous nous sommes rencontrés pour la première fois il y a trois ans.',
            },
            {
              en: 'The cafe that opened across the street serves amazing espresso.',
              tr: 'Le café qui a ouvert en face sert un espresso incroyable.',
            },
            {
              en: 'I will never forget the summer when I learned to sail.',
              tr: 'Je n’oublierai jamais l’été où j’ai appris à faire de la voile.',
            },
          ],
        },
        {
          title: 'Relatives déterminatives (information essentielle)',
          explanation:
            'Une relative déterminative identifie exactement de QUELLE personne ou chose vous parlez : on ne met donc PAS de virgules. Vous pouvez utiliser « that » pour les personnes ou les choses, et omettre « who/which/that » lorsqu’il est complément d’objet de la proposition.',
          signalWords: ['no commas', 'identifies which one', 'that allowed', 'object pronoun optional'],
          examples: [
            {
              en: 'Students who hand in their essays late lose five points.',
              tr: 'Les étudiants qui rendent leurs rédactions en retard perdent cinq points.',
            },
            {
              en: 'The movie (that) we watched yesterday was surprisingly funny.',
              tr: 'Le film que nous avons regardé hier était étonnamment drôle.',
            },
            {
              en: 'Do you know the woman wearing the green coat who called earlier?',
              tr: 'Connais-tu la femme au manteau vert qui a appelé tout à l’heure ?',
            },
          ],
        },
        {
          title: 'Relatives explicatives (information complémentaire)',
          explanation:
            'Une relative explicative ajoute un détail supplémentaire à propos d’un nom déjà clairement identifié (comme un nom propre ou un lieu unique). Entourez-la toujours de virgules, n’utilisez JAMAIS « that » et n’omettez JAMAIS le pronom relatif.',
          signalWords: ['comma pair', 'never "that"', 'extra detail', 'proper nouns'],
          examples: [
            {
              en: 'My older brother, who lives in Canada, is visiting us next week.',
              tr: 'Mon grand frère, qui vit au Canada, vient nous rendre visite la semaine prochaine.',
            },
            {
              en: 'Istanbul, which connects Europe and Asia, has a rich history.',
              tr: 'Istanbul, qui relie l’Europe et l’Asie, possède une histoire riche.',
            },
            {
              en: 'He arrived twenty minutes late, which annoyed the interviewer.',
              tr: 'Il est arrivé avec vingt minutes de retard, ce qui a agacé le recruteur.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Relative déterminative sujet',
          affirmative: 'Nom + who/which/that + Verbe + ... (sans virgules)',
          negative: 'Nom + who/which/that + Verbe négatif + ...',
          question: 'Who is the person + who/that + Verbe + ... ?',
          example: 'The bike that stands near the gate belongs to Sam.',
        },
        {
          label: 'Relative déterminative objet (pronom facultatif)',
          affirmative: 'Nom + (who/which/that) + Sujet + Verbe + ...',
          negative: 'Nom + (who/which/that) + Sujet + Verbe négatif + ...',
          question: 'Is this the book + (which/that) + you wanted?',
          example: 'The restaurant (which) we chose had live jazz.',
        },
        {
          label: 'Relative explicative (toujours entre virgules)',
          affirmative: 'Nom, who/which/whose/where + proposition, proposition principale',
          negative: 'Nom, who/which + proposition négative, proposition principale',
          question: 'Did you visit Kyoto, which is famous for its temples?',
          example: 'Mount Ararat, which is the highest peak in Turkey, attracts climbers.',
        },
      ],
      quickTable: {
        title: 'Pronoms et adverbes relatifs en un coup d’œil',
        headers: ['Mot', 'Désigne', 'Permis après une virgule ?', 'Exemple'],
        rows: [
          ['who', 'Personnes (sujet/objet)', 'Oui', 'Dr. Kaya, who teaches biology, retired.'],
          ['which', 'Choses / animaux / toute la proposition', 'Oui', 'The laptop, which cost $900, crashed.'],
          ['that', 'Personnes ou choses (déterminative seul.)', 'Non', 'The bus that stops here runs late.'],
          ['whose', 'Possession (personnes ou choses)', 'Oui', 'A friend whose sister is a pilot called.'],
          ['where', 'Lieux (« in/at which »)', 'Oui', 'Lisbon, where I studied, is sunny.'],
          ['when', 'Moments (« in/on which »)', 'Oui', '2020 was the year when we moved.'],
          ['why', 'Raisons (« for which »)', 'Non (déterminative seul.)', 'That is the reason why I left early.'],
          ['whom', 'Personnes (objet formel / après prép.)', 'Oui', 'The candidate to whom I spoke left.'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'London, that is the capital of the UK, gets a lot of rain.',
          right: 'London, which is the capital of the UK, gets a lot of rain.',
          why: 'N’utilisez jamais « that » dans une relative explicative après une virgule ; employez « which » pour les choses et les lieux.',
        },
        {
          wrong: 'The book that I bought it yesterday is amazing.',
          right: 'The book that I bought yesterday is amazing.',
          why: 'Ne répétez pas le pronom objet (« it », « him », « them »), car le pronom relatif le représente déjà.',
        },
        {
          wrong: "She is a designer who's work appears in major magazines.",
          right: 'She is a designer whose work appears in major magazines.',
          why: "« Who's » signifie « who is » ou « who has » ; utilisez le possessif « whose » devant un nom.",
        },
        {
          wrong: 'The museum where we visited last Sunday was free.',
          right: 'The museum that we visited last Sunday was free.',
          why: '« Visit » prend un complément d’objet direct (« visit a museum »), pas un complément de lieu : utilisez donc « which » ou « that » à la place de « where ».',
        },
        {
          wrong: 'The students who lives nearby walk to school.',
          right: 'The students who live nearby walk to school.',
          why: 'Le verbe à l’intérieur d’une relative sujet doit s’accorder avec le nom qu’elle décrit (« students » → « live »).',
        },
      ],
      proTips: [
        'Test des virgules : supprimez mentalement la proposition relative. Si la phrase identifie encore clairement le nom, elle est explicative et demande des virgules.',
        'Rappel : « which » après une virgule peut commenter TOUTE la proposition qui précède (ex. : « She passed with honors, which surprised nobody. »).',
        'Dans un registre formel, la préposition se place avant « which » ou « whom » (« the company for which I work », « the colleague with whom she traveled »).',
        'N’utilisez « where » que lorsque vous pourriez le remplacer par « there » dans une phrase séparée (« We met there » → « where we met »).',
      ],
    },
  },

  'gerunds-infinitives': {
    title: 'Gérondif vs infinitif (Gerunds vs Infinitives)',
    shortDesc:
      'Maîtrisez le verbe en -ing, l’infinitif complet (to + V1), l’infinitif nu, les prépositions et les changements de sens avancés.',
    lesson: {
      overview:
        'Lorsque deux verbes se suivent en anglais, le second prend soit un gérondif (« verbe + -ing »), soit un infinitif complet (« to + base verbale »), soit un infinitif nu (« base verbale »). Certains verbes n’admettent strictement qu’une seule construction, tandis que des verbes avancés comme « stop », « remember », « forget », « regret » et « try » changent de sens selon la forme qui les suit. Maîtriser les règles des prépositions et les formes passives (« being told », « to be invited ») vous amène à une précision de niveau C1.',
      whenToUse: [
        {
          title: 'Gérondifs (-ing) : prépositions, sujets et verbes suivis de -ing',
          explanation:
            'Utilisez un gérondif après toutes les prépositions (y compris « to » dans « look forward to », « be used to » et « object to »), en tant que sujet d’une phrase, et après des verbes comme « enjoy », « avoid », « mind », « suggest », « admit », « deny », « finish », « keep » et « risk ».',
          signalWords: ['enjoy', 'avoid', 'suggest', 'admit', 'mind', 'look forward to', 'instead of', 'good at'],
          examples: [
            {
              en: 'Swimming early in the morning boosts my energy all day.',
              tr: 'Nager tôt le matin stimule mon énergie toute la journée.',
            },
            {
              en: 'She denied breaking the vase, despite the evidence.',
              tr: 'Elle a nié avoir cassé le vase, malgré les preuves.',
            },
            {
              en: 'I really look forward to meeting your family next month.',
              tr: 'J’ai vraiment hâte de rencontrer ta famille le mois prochain.',
            },
          ],
        },
        {
          title: 'Infinitifs complets (to + V1) : but, adjectifs et verbes suivis de to',
          explanation:
            'Utilisez « to + base verbale » pour indiquer le but d’une action, après les adjectifs (« easy to read », « glad to help »), et après des verbes comme « decide », « agree », « refuse », « promise », « afford », « manage », « plan », « hope », « seem » et « pretend ».',
          signalWords: ['decide', 'agree', 'refuse', 'manage', 'afford', 'hope', 'easy to', 'in order to'],
          examples: [
            {
              en: 'They managed to catch the very last ferry across the bay.',
              tr: 'Ils ont réussi à attraper le tout dernier ferry traversant la baie.',
            },
            {
              en: 'I went to the bookstore to buy a dictionary for class.',
              tr: 'Je suis allé à la librairie pour acheter un dictionnaire pour le cours.',
            },
            {
              en: 'It is important not to interrupt speakers during a panel.',
              tr: 'Il est important de ne pas interrompre les intervenants pendant une table ronde.',
            },
          ],
        },
        {
          title: 'Changements de sens : stop, remember, forget, regret, try',
          explanation:
            'Ces verbes très fréquents renvoient à une expérience antérieure ou réelle avec « -ing », et à une tâche future, un but ou un effort avec « to + V1 ». Prêter attention à ce contraste évite de sérieux malentendus.',
          signalWords: ['stop', 'remember', 'forget', 'regret', 'try', 'go on', 'mean'],
          examples: [
            {
              en: 'He stopped smoking last year. / He stopped to buy coffee.',
              tr: 'Il a arrêté de fumer l’année dernière. / Il s’est arrêté pour acheter du café.',
            },
            {
              en: 'I remember locking the door. / Please remember to lock the door.',
              tr: 'Je me souviens d’avoir fermé la porte à clé. / Pense s’il te plaît à fermer la porte à clé.',
            },
            {
              en: 'We regret to inform you that the flight is canceled.',
              tr: 'Nous avons le regret de vous informer que le vol est annulé.',
            },
          ],
        },
        {
          title: 'Infinitifs nus, « used to » et formes passives (C1)',
          explanation:
            'Utilisez l’infinitif nu après « make », « let » (à l’actif) et « had better ». Distinguez l’habitude passée « used to + V1 » de « be/get used to + -ing » (être habitué à). Lorsque le sujet subit la seconde action, utilisez « being + V3 » ou « to be + V3 ».',
          signalWords: ['make', 'let', 'would rather', 'be used to', 'being + V3', 'to be + V3'],
          examples: [
            {
              en: 'Our trainer made us repeat the sprint three times.',
              tr: 'Notre entraîneur nous a fait répéter le sprint trois fois.',
            },
            {
              en: 'She is finally used to driving on the left side of the road.',
              tr: 'Elle est enfin habituée à conduire à gauche.',
            },
            {
              en: 'Nobody enjoys being ignored during an important meeting.',
              tr: 'Personne n’aime être ignoré pendant une réunion importante.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Schéma du gérondif (verbe / préposition + -ing)',
          affirmative: 'Verbe/Prép. + verb-ing  |  Passif : Verbe/Prép. + being + V3',
          negative: 'Verbe/Prép. + not + verb-ing',
          question: 'Do you mind + (my) + verb-ing?',
          example: 'He avoided answering. / She hates not being consulted.',
        },
        {
          label: 'Schéma de l’infinitif complet (to + V1)',
          affirmative: 'Verbe/Adj. + to + V1  |  Passif : Verbe + to be + V3',
          negative: 'Verbe/Adj. + not to + V1',
          question: 'Did they agree + to + V1?',
          example: 'She hopes to be invited. / He promised not to reveal the secret.',
        },
        {
          label: 'Infinitif nu vs « make » au passif',
          affirmative: 'Actif : make/let + objet + V1  |  Passif : be made + to + V1',
          negative: "don't let + objet + V1",
          question: 'Did they make you + V1?',
          example: 'They let us leave early. / We were made to wait outside.',
        },
      ],
      quickTable: {
        title: 'Verbes qui changent de sens (-ing vs to + V1)',
        headers: ['Verbe', 'Sens avec -ing (gérondif)', 'Sens avec to + V1 (infinitif)'],
        rows: [
          ['stop', 'Arrêter une habitude ou action en cours', 'Faire une pause afin d’effectuer une autre action'],
          ['remember', 'Se souvenir d’une expérience passée', 'Ne pas oublier d’accomplir une tâche'],
          ['forget', 'Oublier un souvenir passé (rare / nég.)', 'Oublier de faire ce qui était prévu'],
          ['regret', 'Regretter une action passée', 'Annoncer avec regret une mauvaise nouvelle (formel)'],
          ['try', 'Tester une solution possible', 'Faire un effort difficile pour réussir quelque chose'],
          ['go on', 'Continuer la même activité', 'Passer à une nouvelle étape ou un autre sujet'],
          ['mean', 'Impliquer comme conséquence', 'Avoir l’intention ou le projet de faire quelque chose'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'I am looking forward to see you this weekend.',
          right: 'I am looking forward to seeing you this weekend.',
          why: 'Dans « look forward to », « to » est une préposition : il doit donc toujours être suivi d’un gérondif (-ing).',
        },
        {
          wrong: 'She suggested to take the coastal road instead.',
          right: 'She suggested taking the coastal road instead.',
          why: '« Suggest » est suivi d’un gérondif (-ing) ou d’une proposition en « that », jamais d’un infinitif avec « to ».',
        },
        {
          wrong: "My boss made me to stay until eight o'clock.",
          right: "My boss made me stay until eight o'clock.",
          why: 'À la voix active, « make » et « let » prennent un infinitif nu (sans « to »). Seule la forme passive « be made » ajoute « to ».',
        },
        {
          wrong: 'He is not used to live in such a cold climate.',
          right: 'He is not used to living in such a cold climate.',
          why: '« Be used to » signifie « être habitué à », où « to » est une préposition suivie de « -ing ».',
        },
        {
          wrong: 'If the screen freezes, try to restart your computer.',
          right: 'If the screen freezes, try restarting your computer.',
          why: 'Utilisez « try + -ing » pour suggérer un simple test ou une solution possible ; « try + to V1 » implique un effort difficile.',
        },
      ],
      proTips: [
        'Attention à la préposition « to » : « look forward to », « be/get used to », « object to », « be committed to », « confess to » et « adapt to » prennent TOUS « -ing ».',
        'Mettez n’importe quel gérondif ou infinitif à la forme négative en plaçant « not » juste devant (« regret not calling », « decide not to go »).',
        'Des verbes comme « advise », « allow », « encourage » et « recommend » prennent « -ing » sans complément d’objet (« advise leaving early »), mais « to + V1 » AVEC un objet (« advise them to leave early »).',
        'Au passif, « make » retrouve « to » : à l’actif « They made him apologize » devient au passif « He was made to apologize. »',
      ],
    },
  },
};

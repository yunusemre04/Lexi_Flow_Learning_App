export const READING_LESSONS_FR = {
  A1: {
    title: 'A1 — Lecture Débutant',
    shortDesc:
      'Des paragraphes courts du quotidien couvrant les idées principales, les faits essentiels et le vocabulaire familier.',
    lesson: {
      overview:
        'Au niveau A1, les textes de lecture sont courts et utilisent des mots du quotidien sur la maison, la nourriture, l\'école, le travail et les loisirs. Il n\'est pas nécessaire de comprendre chaque mot pour répondre correctement aux questions. Cherchez d\'abord le sujet général, repérez les mots clés comme les noms, les chiffres et les heures, puis reliez chaque question à la phrase exacte du paragraphe.',
      strategies: [
        {
          title: 'Trouver d\'abord le sujet général',
          explanation:
            'Avant de lire chaque détail, lisez le titre et la première phrase. Ils vous indiquent généralement de qui parle le texte et ce qui se passe.',
          steps: [
            'Lisez d\'abord le titre du paragraphe.',
            'Lisez lentement la première phrase.',
            'Demandez-vous : « De qui ou de quoi parle ce paragraphe ? »',
          ],
          examples: [
            {
              en: 'Milo is a small orange cat. He sleeps on the warm chair every afternoon.',
              tr: 'Milo est un petit chat orange. Il dort sur la chaise chaude tous les après-midi.',
            },
            {
              en: 'Anna wakes up at seven o\'clock. She makes hot tea and eats toast.',
              tr: 'Anna se réveille à sept heures. Elle prépare du thé chaud et mange du pain grillé.',
            },
          ],
        },
        {
          title: 'Repérer les noms, les chiffres et les heures',
          explanation:
            'De nombreuses questions de niveau débutant demandent « Quand ? », « Où ? », « Combien ? » ou « Quel prix ? ». Parcourez rapidement le texte du regard pour trouver les chiffres, les jours, les lieux et les majuscules.',
          steps: [
            'Lisez le mot interrogatif (who, where, when, how much).',
            'Cherchez les chiffres, les heures ou les majuscules dans le paragraphe.',
            'Lisez toute la phrase autour de ce mot pour en être sûr.',
          ],
          examples: [
            {
              en: 'The train leaves from platform three at 9:15 in the morning.',
              tr: 'Le train part du quai trois à 9 h 15 du matin.',
            },
            {
              en: 'The blue backpack costs twenty-five dollars at the corner shop.',
              tr: 'Le sac à dos bleu coûte vingt-cinq dollars dans le magasin du coin.',
            },
          ],
        },
        {
          title: 'Deviner les mots nouveaux grâce au contexte',
          explanation:
            'Si vous voyez un mot que vous ne connaissez pas, n\'arrêtez pas de lire. Regardez les mots simples avant et après lui pour deviner son sens.',
          steps: [
            'Soulignez ou repérez le mot inconnu.',
            'Regardez les mots juste à côté (verbes, lieux ou sentiments).',
            'Testez un sens simple dans la phrase pour vérifier qu\'il convient.',
          ],
          examples: [
            {
              en: 'The soup is delicious, so everyone asks for a second bowl.',
              tr: 'La soupe est délicieuse, donc tout le monde demande un deuxième bol.',
            },
            {
              en: 'It is chilly today, so Maya puts on her thick coat and scarf.',
              tr: 'Il fait frisquet aujourd\'hui, alors Maya met son manteau épais et son écharpe.',
            },
          ],
        },
        {
          title: 'Remonter jusqu\'au nom derrière les pronoms',
          explanation:
            'Des mots comme « he », « she », « it » et « they » remplacent un nom mentionné dans une phrase précédente. Regardez toujours une phrase en arrière pour vérifier qui ou quoi ils désignent.',
          steps: [
            'Entourez le pronom (he, she, it, they, we) dans la phrase.',
            'Regardez la phrase juste avant.',
            'Vérifiez le singulier/pluriel et personne/objet pour trouver le bon nom.',
          ],
          examples: [
            {
              en: 'Leo has a new bike. He rides it to school every sunny day.',
              tr: 'Leo a un nouveau vélo. Il le prend pour aller à l\'école chaque jour ensoleillé.',
            },
            {
              en: 'Sara buys fresh apples at the market. They are sweet and cheap.',
              tr: 'Sara achète des pommes fraîches au marché. Elles sont sucrées et bon marché.',
            },
          ],
        },
      ],
      questionTypeGuide: [
        {
          type: 'main_idea',
          title: 'Idée principale',
          howToSpot:
            'Repérez des formulations comme « What is this paragraph mostly about? » ou « What is the main idea? »',
          howToSolve:
            'Vérifiez le titre, la première phrase et la dernière phrase. Choisissez l\'option qui couvre tout le paragraphe, pas seulement un petit détail.',
        },
        {
          type: 'detail',
          title: 'Détail (faits précis)',
          howToSpot:
            'Repérez les questions avec « What », « Where », « When », « Who », « How many » ou « How much ».',
          howToSolve:
            'Trouvez le mot clé ou le chiffre correspondant dans le texte. Lisez attentivement toute la phrase, car les mauvaises options changent souvent un petit mot.',
        },
        {
          type: 'vocabulary',
          title: 'Vocabulaire en contexte',
          howToSpot:
            'Repérez « What does the word \'...\' mean in the text? » ou « Which word is closest in meaning to \'...\'? »',
          howToSolve:
            'Remplacez le mot cible par chaque option dans la phrase. Choisissez celle qui conserve le même sens et paraît logique.',
        },
        {
          type: 'reference',
          title: 'Référence (pronoms)',
          howToSpot:
            'Repérez « What does \'it\' / \'they\' / \'he\' / \'she\' refer to? »',
          howToSolve:
            'Lisez la phrase qui précède le pronom. Vérifiez s\'il s\'agit d\'une personne, d\'un objet ou de plusieurs personnes/objets.',
        },
        {
          type: 'true_false',
          title: 'Affirmations vrai / faux',
          howToSpot:
            'Repérez « Which sentence is TRUE? » ou « Which statement is FALSE according to the text? »',
          howToSolve:
            'Vérifiez chaque option une par une par rapport au paragraphe. Faites attention aux mots comme « never », « always », « only », ainsi qu\'aux chiffres ou noms inversés.',
        },
      ],
      workedExample: {
        title: 'Le marché du samedi de Sam',
        text: 'Every Saturday morning, Sam walks to the small market near his house. He always buys red apples, fresh bread, and yellow cheese. The market is busy at ten o\'clock, so Sam arrives early at eight. He brings a big cloth bag because he does not like plastic bags.',
        textTr:
          'Chaque samedi matin, Sam va à pied au petit marché près de chez lui. Il achète toujours des pommes rouges, du pain frais et du fromage jaune. Le marché est bondé à dix heures, alors Sam arrive tôt, à huit heures. Il apporte un grand sac en tissu parce qu\'il n\'aime pas les sacs en plastique.',
        question: 'Why does Sam go to the market at eight o\'clock?',
        options: [
          'Because he buys plastic bags there.',
          'Because the market is busy at ten o\'clock.',
          'Because the market closes at nine o\'clock.',
          'Because he lives far from the market.',
        ],
        answer: 'Because the market is busy at ten o\'clock.',
        walkthrough:
          'Cherchez les mots « eight » et « because/so » dans le texte. La phrase 3 dit : « The market is busy at ten o\'clock, so Sam arrives early at eight. » Le mot « so » indique le résultat (arriver à huit heures) après la raison (bondé à dix heures). Les autres choix sont faux ou absents du texte.',
      },
      keyLinkers: [
        {
          word: 'and',
          role: 'Ajoute une autre idée ou un autre élément similaire.',
          example: 'She drinks coffee and eats an egg every morning.',
          tr: 'Elle boit du café et mange un œuf chaque matin.',
        },
        {
          word: 'but',
          role: 'Indique un contraste ou une idée opposée.',
          example: 'The room is small, but it is very sunny.',
          tr: 'La pièce est petite, mais elle est très ensoleillée.',
        },
        {
          word: 'because',
          role: 'Donne la raison pour laquelle quelque chose se produit.',
          example: 'He wears a jacket because the wind is cold.',
          tr: 'Il porte une veste parce que le vent est froid.',
        },
        {
          word: 'so',
          role: 'Indique la conséquence ou le résultat de quelque chose.',
          example: 'The bus is late, so Nina walks to work.',
          tr: 'Le bus est en retard, donc Nina va au travail à pied.',
        },
        {
          word: 'first / then',
          role: 'Indique l\'ordre des étapes ou des événements.',
          example: 'First, I wash the fruit. Then, I put it in a bowl.',
          tr: 'D\'abord, je lave les fruits. Ensuite, je les mets dans un bol.',
        },
      ],
      commonTraps: [
        {
          trap: 'Choisir une option uniquement parce qu\'elle répète un mot du texte',
          wrongApproach:
            'Choisir immédiatement la réponse dès que l\'on retrouve le même mot que dans le paragraphe.',
          rightApproach:
            'Lisez la phrase entière dans le texte et dans l\'option pour vérifier si le sens correspond vraiment.',
        },
        {
          trap: 'Rater « NOT » ou « FALSE » dans la question',
          wrongApproach:
            'Lire trop vite et choisir la première phrase vraie que l\'on voit.',
          rightApproach:
            'Soulignez les mots comme NOT, FALSE ou EXCEPT dans la question avant d\'examiner les options.',
        },
        {
          trap: 'S\'arrêter au premier mot inconnu',
          wrongApproach:
            'Rester bloqué sur un mot difficile et oublier le reste du paragraphe.',
          rightApproach:
            'Continuez à lire jusqu\'à la fin de la phrase ; les mots simples à proximité expliquent généralement l\'idée.',
        },
        {
          trap: 'Choisir un petit détail pour une question d\'idée principale',
          wrongApproach:
            'Choisir une option qui n\'est vraie que pour une seule phrase du texte.',
          rightApproach:
            'Choisissez l\'option qui décrit l\'ensemble du paragraphe du début à la fin.',
        },
      ],
      proTips: [
        'Lisez la question avant de lire le paragraphe pour que vos yeux sachent exactement quoi chercher.',
        'Vérifiez deux fois les chiffres, les heures, les jours de la semaine et les noms : les distracteurs n\'en changent souvent qu\'un seul.',
        'Éliminez d\'abord les options clairement fausses ; même au niveau A1, barrer deux choix rend la bonne réponse évidente.',
      ],
    },
  },
  A2: {
    title: 'A2 — Lecture Élémentaire',
    shortDesc:
      'Histoires du quotidien, e-mails et courts articles clairs pour développer les compétences d\'inférence et de repérage des détails.',
    lesson: {
      overview:
        'Au niveau A2, les textes de lecture dépassent les phrases isolées pour prendre la forme de courtes histoires, d\'e-mails, d\'avis et d\'articles du quotidien. Vous apprendrez à suivre l\'ordre des événements, à repérer les connecteurs d\'opposition et de cause à effet, et à comprendre des idées suggérées plutôt qu\'énoncées directement. Prendre un instant pour vérifier ce que désignent les pronoms vous aidera à éviter des erreurs d\'inattention dans les paragraphes plus longs.',
      strategies: [
        {
          title: 'Survoler et trouver l\'idée principale',
          explanation:
            'Avant de lire lentement chaque mot, jetez un œil au titre, à la première phrase et à la dernière phrase. Ensemble, ils montrent généralement le sujet et le point essentiel de tout le paragraphe.',
          steps: [
            'Lisez le titre et demandez-vous de quel type de texte il s\'agit (un e-mail, une histoire ou un court article).',
            'Lisez la première phrase pour identifier la personne, le lieu ou le problème principal.',
            'Lisez la dernière phrase pour voir le résultat, le conseil ou le sentiment final.',
            'Résumez le paragraphe en cinq à huit mots simples dans votre tête.',
          ],
          examples: [
            {
              en: 'Although the rain started early, our street market stayed open and raised enough money for the local library.',
              tr: 'Bien que la pluie ait commencé tôt, notre marché de rue est resté ouvert et a récolté suffisamment d\'argent pour la bibliothèque locale.',
            },
            {
              en: 'I joined the weekend walking group to stay active, and I quickly made three good friends.',
              tr: 'J\'ai rejoint le groupe de marche du week-end pour rester actif, et je me suis rapidement fait trois bons amis.',
            },
          ],
        },
        {
          title: 'Suivre les connecteurs et l\'ordre chronologique',
          explanation:
            'Les petits mots de liaison agissent comme des panneaux de signalisation. Les mots d\'opposition annoncent une surprise ou un changement, tandis que les marqueurs de temps et de conséquence montrent comment les événements s\'enchaînent.',
          steps: [
            'Soulignez les mots d\'opposition comme « however », « but » et « although », car les réponses se trouvent souvent juste après eux.',
            'Repérez les marqueurs temporels comme « before », « after », « then » et « while » pour garder clairement l\'ordre des actions.',
            'Vérifiez les mots de conséquence comme « so » et « therefore » pour relier une cause à son effet.',
            'Demandez-vous si la seconde moitié de la phrase va dans le même sens que la première ou la nuance.',
          ],
          examples: [
            {
              en: 'The cafe was small and noisy; however, its warm soup brought customers back every week.',
              tr: 'Le café était petit et bruyant ; cependant, sa soupe chaude faisait revenir les clients chaque semaine.',
            },
            {
              en: 'Before leaving the house, Omar downloaded the city map so he could find the museum without mobile data.',
              tr: 'Avant de quitter la maison, Omar a téléchargé le plan de la ville afin de pouvoir trouver le musée sans données mobiles.',
            },
          ],
        },
        {
          title: 'Lire entre les lignes (inférence simple)',
          explanation:
            'Les auteurs ne disent pas toujours chaque fait directement. En combinant deux indices clairs du texte, vous pouvez comprendre de manière fiable un sentiment, une raison ou une action probable.',
          steps: [
            'Repérez les indices clés qui décrivent des actions, des prix, la météo ou des réactions.',
            'Demandez-vous « Pourquoi la personne a-t-elle fait cela ? » ou « Qu\'a-t-elle probablement ressenti ? »',
            'Vérifiez que votre déduction est solidement appuyée par le texte, et pas uniquement par votre imagination.',
            'Rejetez toute réponse qui ajoute des termes absolus comme « always », « never » ou « everyone » sans preuve.',
          ],
          examples: [
            {
              en: 'Lina checked her watch twice and hurried to the platform, even though the bakery smelled wonderful.',
              tr: 'Lina a regardé sa montre deux fois et s\'est dépêchée vers le quai, même si la boulangerie sentait merveilleusement bon.',
            },
            {
              en: 'By the end of the lesson, not a single student had left their phone on the desk.',
              tr: 'À la fin du cours, pas un seul élève n\'avait laissé son téléphone sur le bureau.',
            },
          ],
        },
        {
          title: 'Suivre les pronoms et les reformulations',
          explanation:
            'Les questions utilisent souvent des mots différents de ceux du passage, et les paragraphes emploient des pronoms comme « it », « they », « this » ou « one » au lieu de répéter les noms. Bien les associer évite les erreurs.',
          steps: [
            'Lorsque vous voyez un pronom, lisez la phrase juste avant pour trouver le nom correspondant au singulier ou au pluriel.',
            'Testez votre choix en replaçant directement le nom dans la phrase pour voir si le sens reste logique.',
            'Cherchez des synonymes ou des expressions plus simples dans les options au lieu d\'attendre des mots identiques.',
            'Lisez toute la phrase autour d\'un mot inconnu pour deviner son sens d\'après le contexte.',
          ],
          examples: [
            {
              en: 'Maya borrowed two cookbooks from her aunt, and she returned them clean after a week.',
              tr: 'Maya a emprunté deux livres de cuisine à sa tante et elle les a rendus propres au bout d\'une semaine.',
            },
            {
              en: 'The hotel was cozy, with soft lamps, thick blankets, and a small fireplace in the corner.',
              tr: 'L\'hôtel était chaleureux, avec des lampes douces, des couvertures épaisses et une petite cheminée dans le coin.',
            },
          ],
        },
      ],
      questionTypeGuide: [
        {
          type: 'main_idea',
          title: 'Idée principale',
          howToSpot:
            'Les questions demandent de quoi parle principalement le passage, quel est le meilleur titre ou quel est le message central.',
          howToSolve:
            'Vérifiez la première et la dernière phrase et choisissez l\'option qui couvre l\'ensemble du paragraphe, pas seulement un petit fait.',
        },
        {
          type: 'detail',
          title: 'Détail précis',
          howToSpot:
            'Les questions utilisent who, what, when, where, why ou how pour demander un fait explicitement énoncé.',
          howToSolve:
            'Repérez les noms, les chiffres ou les noms communs clés, lisez toute la phrase correspondante et méfiez-vous des reformulations.',
        },
        {
          type: 'inference',
          title: 'Inférence simple',
          howToSpot:
            'Les questions incluent des mots comme « probably », « suggests », « implies » ou « can be understood ».',
          howToSolve:
            'Rassemblez deux indices du passage et choisissez la conclusion la plus raisonnable appuyée par des preuves.',
        },
        {
          type: 'vocabulary',
          title: 'Vocabulaire en contexte',
          howToSpot:
            'Les questions citent un mot ou une courte expression et demandent quelle option a le sens le plus proche.',
          howToSolve:
            'Remplacez le mot d\'origine par chaque option dans la phrase et choisissez celle qui garde le contexte naturel.',
        },
        {
          type: 'reference',
          title: 'Référence pronominale',
          howToSpot:
            'Les questions demandent à quoi renvoie un mot comme « it », « they », « this », « them » ou « their ».',
          howToSolve:
            'Remontez d\'une phrase en arrière, vérifiez le singulier/pluriel et personne/objet, et assurez-vous que le sens convient.',
        },
        {
          type: 'purpose',
          title: 'Intention de l\'auteur',
          howToSpot:
            'Les questions demandent pourquoi l\'auteur a écrit l\'e-mail, l\'histoire ou la phrase.',
          howToSolve:
            'Identifiez le but de l\'auteur : inviter, avertir, expliquer, comparer, remercier, recommander ou se plaindre.',
        },
      ],
      workedExample: {
        title: 'Un e-mail d\'une voisine',
        text: 'Hi Sam, I am writing to let you know about the street repair next Tuesday. Workers will close Oak Street from 8 a.m. to 3 p.m., so please move your car before breakfast. Although the noise may be annoying for a few hours, the new road will finally fix those deep holes near the school crossing. If you need help moving anything heavy, just knock on my door on Monday evening. Best, Nora.',
        textTr:
          'Salut Sam, je t\'écris pour te prévenir des travaux de voirie mardi prochain. Les ouvriers fermeront Oak Street de 8 h à 15 h, donc merci de déplacer ta voiture avant le petit-déjeuner. Même si le bruit risque d\'être gênant pendant quelques heures, la nouvelle route permettra enfin de réparer ces trous profonds près du passage piéton de l\'école. Si tu as besoin d\'aide pour déplacer quelque chose de lourd, frappe simplement à ma porte lundi soir. Amitiés, Nora.',
        question: 'Why did Nora write this email to Sam?',
        options: [
          'To complain about the noise from the workers',
          'To warn him about the road closure and offer help',
          'To invite him to have breakfast on Tuesday morning',
          'To ask him to repair the holes near the school',
        ],
        answer: 'To warn him about the road closure and offer help',
        walkthrough:
          'Nora commence par dire « I am writing to let you know about the street repair next Tuesday » et demande à Sam de déplacer sa voiture avant le petit-déjeuner. Vers la fin, elle ajoute : « If you need help moving anything heavy, just knock on my door. » Même si elle mentionne le bruit, se plaindre n\'est pas son objectif principal. Elle ne l\'invite pas à prendre le petit-déjeuner et ne lui demande pas de réparer la route : la deuxième option résume donc les deux volets de son message.',
      },
      keyLinkers: [
        {
          word: 'however',
          role: 'Contraste — introduit une idée surprenante ou opposée après un point ou un point-virgule',
          example: 'The bus arrived ten minutes late; however, we still reached the theater on time.',
          tr: 'Le bus est arrivé avec dix minutes de retard ; cependant, nous sommes tout de même arrivés au théâtre à l\'heure.',
        },
        {
          word: 'although',
          role: 'Contraste — relie deux idées opposées dans une même phrase',
          example: 'Although the jacket was expensive, David bought it because it lasted for years.',
          tr: 'Bien que la veste fût chère, David l\'a achetée parce qu\'elle durait des années.',
        },
        {
          word: 'before / after',
          role: 'Ordre chronologique — indique quelle action arrive en premier et laquelle arrive ensuite',
          example: 'After finishing her shift at the hospital, Elena walked through the quiet park.',
          tr: 'Après avoir fini sa garde à l\'hôpital, Elena s\'est promenée dans le parc tranquille.',
        },
        {
          word: 'therefore / so',
          role: 'Conséquence — relie directement une raison à son résultat logique',
          example: 'The library heater broke on Friday; therefore, the weekend club moved to Room B.',
          tr: 'Le chauffage de la bibliothèque est tombé en panne vendredi ; par conséquent, le club du week-end a déménagé en salle B.',
        },
        {
          word: 'for example',
          role: 'Illustration — introduit un cas précis pour expliquer une idée générale',
          example: 'Many small steps save energy; for example, turning off lights in empty rooms helps a lot.',
          tr: 'De nombreux petits gestes permettent d\'économiser de l\'énergie ; par exemple, éteindre la lumière dans les pièces vides aide beaucoup.',
        },
        {
          word: 'while',
          role: 'Simultanéité ou contraste — montre deux actions simultanées ou compare deux éléments',
          example: 'While Tom washed the vegetables, his sister prepared the table for dinner.',
          tr: 'Pendant que Tom lavait les légumes, sa sœur mettait la table pour le dîner.',
        },
      ],
      commonTraps: [
        {
          trap: 'Correspondance exacte d\'un mot sans vérifier le sens',
          wrongApproach:
            'Choisir une option simplement parce qu\'elle répète le même nom ou chiffre que le paragraphe.',
          rightApproach:
            'Lisez attentivement toute l\'option ; les distracteurs réutilisent souvent un mot du texte dans une relation fausse.',
        },
        {
          trap: 'Confondre un détail avec l\'idée principale',
          wrongApproach:
            'Choisir une phrase vraie tirée du milieu du paragraphe pour répondre à une question d\'idée principale.',
          rightApproach:
            'Demandez-vous si l\'option décrit l\'ensemble du passage ou seulement un petit exemple à l\'intérieur.',
        },
        {
          trap: 'Aller trop loin dans l\'inférence',
          wrongApproach:
            'Choisir une réponse qui semble plausible dans la vraie vie alors que le passage n\'en donne aucun indice.',
          rightApproach:
            'Repérez la phrase exacte qui justifie votre déduction avant de valider la réponse.',
        },
        {
          trap: 'Rater les négations et les petits mots',
          wrongApproach:
            'Lire vite et négliger « not », « except », « only », « before » ou « after ».',
          rightApproach:
            'Faites une pause sur les petits mots restrictifs et vérifiez une seconde fois l\'ordre chronologique dans le texte.',
        },
      ],
      proTips: [
        'Repérez un court élément de preuve dans le paragraphe pour chacune des questions auxquelles vous répondez.',
        'Pour les e-mails et les avis, vérifiez toujours l\'expéditeur, le destinataire, la date et l\'action demandée.',
        'Si deux options se ressemblent, comparez uniquement les mots qui les différencient avec le passage.',
      ],
    },
  },
  B1: {
    title: 'B1 — Lecture Intermédiaire',
    shortDesc:
      'Des articles structurés et des récits permettant de développer l\'inférence, l\'analyse de l\'intention, du ton et du vocabulaire en contexte.',
    lesson: {
      overview:
        'Au niveau B1, lire ne consiste plus seulement à repérer des faits isolés, mais à suivre la manière dont les idées s\'enchaînent dans l\'ensemble d\'un paragraphe. Vous rencontrerez de courts articles, des explications et des textes d\'opinion où l\'auteur suggère des raisons, change d\'orientation grâce aux connecteurs ou révèle une attitude par son choix de mots. Maîtriser la lecture B1 suppose d\'allier un repérage structurel rapide à une vérification rigoureuse des preuves avant de choisir une réponse.',
      strategies: [
        {
          title: 'Cartographier le déroulement du paragraphe avant de répondre',
          explanation:
            'La plupart des paragraphes B1 suivent un schéma prévisible : une phrase thématique introduit l\'idée, les phrases de développement l\'expliquent ou la nuancent, et la conclusion apporte un résultat ou une évaluation. Visualiser ce plan vous aide à situer rapidement la zone visée par chaque question.',
          steps: [
            'Lisez attentivement la première phrase pour saisir le sujet principal.',
            'Entourez ou repérez les connecteurs d\'opposition et de conséquence comme « nevertheless », « whereas » et « as a result ».',
            'Soulignez le tournant ou la conclusion clé dans la phrase finale.',
          ],
          examples: [
            {
              en: 'Many commuters disliked the bike lane at first; nevertheless, traffic delays dropped within three months.',
              tr: 'De nombreux usagers n\'aimaient pas la piste cyclable au début ; néanmoins, les retards dus à la circulation ont diminué en trois mois.',
            },
            {
              en: 'Because the study followed only fifty students, the researchers advised against drawing broad conclusions.',
              tr: 'Comme l\'étude n\'a suivi que cinquante étudiants, les chercheurs ont déconseillé de tirer des conclusions générales.',
            },
          ],
        },
        {
          title: 'Distinguer les faits des inférences raisonnables',
          explanation:
            'Les questions d\'inférence demandent ce qui est fortement suggéré sans être énoncé mot pour mot. Une inférence valide reste étroitement liée à un indice du texte, au lieu de sauter vers une opinion personnelle ou des affirmations extrêmes.',
          steps: [
            'Trouvez la phrase directement liée à l\'énoncé de la question.',
            'Demandez-vous ce qui doit logiquement être vrai si cette phrase est vraie.',
            'Rejetez les options qui ajoutent des faits nouveaux ou emploient des mots comme « always », « never » ou « completely » sans appui dans le texte.',
          ],
          examples: [
            {
              en: 'The museum extended its Friday hours after queues stretched around the block for four straight weeks.',
              tr: 'Le musée a prolongé ses horaires du vendredi après que les files d\'attente ont fait le tour du pâté de maisons pendant quatre semaines consécutives.',
            },
            {
              en: 'In fact, several local cafés reported higher evening sales once the new timetable began.',
              tr: 'En fait, plusieurs cafés locaux ont constaté une hausse de leurs ventes en soirée dès l\'entrée en vigueur des nouveaux horaires.',
            },
          ],
        },
        {
          title: 'Utiliser les indices du contexte pour déchiffrer les mots inconnus',
          explanation:
            'Vous n\'avez pas besoin de connaître chaque mot d\'un article B1 pour en comprendre le sens. Les auteurs expliquent souvent les termes nouveaux par des définitions, des exemples, des oppositions ou des relations de cause à effet juste à côté.',
          steps: [
            'Lisez en entier la phrase contenant le mot cible ainsi que la phrase qui la précède ou la suit.',
            'Vérifiez si un connecteur annonce une similitude (in addition, in fact) ou un contraste (whereas, despite).',
            'Replacez chaque option dans la phrase d\'origine pour voir laquelle préserve à la fois le sens et le ton.',
          ],
          examples: [
            {
              en: 'Unlike fragile glass bottles, the new steel containers remain intact after repeated drops.',
              tr: 'Contrairement aux bouteilles en verre fragiles, les nouveaux récipients en acier restent intacts après des chutes répétées.',
            },
            {
              en: 'As a result of the sudden drought, farmers switched to hardy crops that need minimal irrigation.',
              tr: 'À la suite de la sécheresse soudaine, les agriculteurs se sont tournés vers des cultures résistantes nécessitant un minimum d\'irrigation.',
            },
          ],
        },
        {
          title: 'Lire pour identifier l\'intention et le ton de l\'auteur',
          explanation:
            'Au niveau B1, les auteurs ne se contentent pas de rapporter des données neutres : ils encouragent, avertissent, comparent ou s\'interrogent. Observez les adjectifs, les modaux et les adverbes évaluatifs pour juger pourquoi le paragraphe a été écrit et ce que ressent l\'auteur.',
          steps: [
            'Repérez les mots évaluatifs comme « promising », « risky », « surprising », « practical » ou « disappointing ».',
            'Demandez-vous ce que l\'auteur veut que le lecteur pense, ressente ou fasse après sa lecture.',
            'Ajustez votre réponse à l\'intensité du vocabulaire de l\'auteur : un éloge prudent n\'est pas un enthousiasme aveugle.',
          ],
          examples: [
            {
              en: 'Although the app saves time, learners should still practice speaking with real people.',
              tr: 'Bien que l\'application fasse gagner du temps, les apprenants devraient tout de même s\'exercer à parler avec de vraies personnes.',
            },
            {
              en: 'Despite early doubts, the neighborhood tool library quickly became a model for nearby towns.',
              tr: 'Malgré les doutes initiaux, la bibliothèque d\'outils du quartier est rapidement devenue un modèle pour les villes voisines.',
            },
          ],
        },
      ],
      questionTypeGuide: [
        {
          type: 'main_idea',
          title: 'Idée principale',
          howToSpot:
            'Les questions demandent de quoi traite principalement le paragraphe, quel est son message central ou quel est le meilleur titre.',
          howToSolve:
            'Associez le sujet de la phrase d\'ouverture au point clé développé dans le reste du texte. Éliminez les options trop étroites (un seul exemple) ou trop larges.',
        },
        {
          type: 'detail',
          title: 'Détail précis',
          howToSpot:
            'Les questions demandent « according to the paragraph », pourquoi quelque chose s\'est produit ou quel fait est mentionné.',
          howToSolve:
            'Repérez les mots clés ou synonymes de la question, lisez attentivement toute la phrase correspondante et vérifiez les noms, chiffres, causes et conditions.',
        },
        {
          type: 'inference',
          title: 'Inférence',
          howToSpot:
            'Les questions utilisent des verbes comme « infer », « suggest », « imply » ou « most likely conclude ».',
          howToSolve:
            'Localisez la phrase indice et choisissez l\'étape logique la plus prudente qui en découle, sans ajouter d\'hypothèses non formulées ni d\'absolus extrêmes.',
        },
        {
          type: 'vocabulary',
          title: 'Vocabulaire en contexte',
          howToSpot:
            'Les questions citent un mot ou une courte expression et demandent quel terme a le sens le plus proche.',
          howToSolve:
            'Ignorez le sens courant du dictionnaire s\'il entre en conflit avec la phrase. Testez chaque option dans l\'espace d\'origine pour confirmer le sens, la grammaire et le ton.',
        },
        {
          type: 'purpose',
          title: 'Intention de l\'auteur',
          howToSpot:
            'Les questions demandent pourquoi l\'auteur mentionne un détail, inclut un exemple ou a écrit le paragraphe.',
          howToSolve:
            'Prenez du recul par rapport au contenu littéral de la phrase et demandez-vous quel rôle elle joue : introduire un problème, fournir une preuve, opposer deux points de vue ou avertir le lecteur ?',
        },
        {
          type: 'tone',
          title: 'Ton et attitude de l\'auteur',
          howToSpot:
            'Les questions portent sur le ton, l\'attitude ou le sentiment de l\'auteur envers le sujet.',
          howToSolve:
            'Relevez les mots positifs, négatifs et nuancés (comme « perhaps », « partly », « encouraging » ou « worrying »). Choisissez l\'adjectif qui reflète l\'équilibre global.',
        },
      ],
      workedExample: {
        title: 'Les parcs de poche urbains',
        text: 'Over the past decade, several crowded cities have transformed unused parking spaces and narrow alleys into pocket parks. Although these green corners are rarely larger than a tennis court, planners report that residents pause there to read, eat lunch, and chat with neighbors. In addition, the trees and shrubs cool surrounding pavements during hot summers and absorb heavy rainwater after storms. Critics sometimes argue that such tiny sites cannot solve major environmental problems; nevertheless, most city councils continue funding them because they visibly improve daily life at a modest cost.',
        textTr:
          'Au cours de la dernière décennie, plusieurs villes densément peuplées ont transformé des places de stationnement inutilisées et des ruelles étroites en parcs de poche. Bien que ces coins de verdure dépassent rarement la taille d\'un court de tennis, les urbanistes rapportent que les habitants s\'y arrêtent pour lire, déjeuner et discuter avec leurs voisins. En outre, les arbres et les arbustes rafraîchissent les trottoirs environnants pendant les étés chauds et absorbent les fortes eaux de pluie après les orages. Les détracteurs soutiennent parfois que des sites aussi exigus ne peuvent pas résoudre les grands problèmes environnementaux ; néanmoins, la plupart des conseils municipaux continuent de les financer parce qu\'ils améliorent visiblement la vie quotidienne à un coût modeste.',
        question: 'Why does the author mention critics in the final sentence?',
        options: [
          'To prove that pocket parks waste too much public money',
          'To acknowledge a limitation before explaining why cities still support pocket parks',
          'To show that most residents refuse to visit narrow urban spaces',
          'To suggest that tennis courts should be replaced with parking lots',
          'To argue that environmental problems can only be solved by large forests',
        ],
        answer:
          'To acknowledge a limitation before explaining why cities still support pocket parks',
        walkthrough:
          'Commencez par repérer le mot « Critics » dans la dernière phrase. La proposition énonce leur objection (« cannot solve major environmental problems »), suivie immédiatement du connecteur d\'opposition « nevertheless » et de la principale raison pour laquelle les municipalités maintiennent le financement (« they visibly improve daily life at a modest cost »). L\'auteur ne se range pas du côté des critiques pour rejeter les parcs de poche ; il reconnaît plutôt une limite raisonnable afin d\'offrir une vision équilibrée avant de présenter un bénéfice concret plus fort. Les options évoquant un gaspillage d\'argent, un refus des habitants ou le remplacement des courts de tennis contredisent le texte, et la dernière option exagère ce qu\'ont dit les critiques.',
      },
      keyLinkers: [
        {
          word: 'nevertheless',
          role: 'Opposition / concession',
          example: 'The climb was exhausting; nevertheless, every hiker smiled at the summit view.',
          tr: 'L\'ascension était épuisante ; néanmoins, chaque randonneur a souri devant la vue au sommet.',
        },
        {
          word: 'in addition',
          role: 'Ajout',
          example: 'The library lends books for free. In addition, it hosts weekly coding workshops.',
          tr: 'La bibliothèque prête des livres gratuitement. En outre, elle organise des ateliers hebdomadaires de programmation.',
        },
        {
          word: 'as a result',
          role: 'Cause et conséquence',
          example: 'Bus fares were reduced by half; as a result, passenger numbers grew sharply.',
          tr: 'Les tarifs de bus ont été réduits de moitié ; par conséquent, le nombre de passagers a fortement augmenté.',
        },
        {
          word: 'whereas',
          role: 'Comparaison directe / contraste',
          example: 'Northern districts receive heavy snow, whereas coastal towns stay mild all winter.',
          tr: 'Les régions du nord reçoivent d\'abondantes chutes de neige, tandis que les villes côtières restent douces tout l\'hiver.',
        },
        {
          word: 'despite',
          role: 'Opposition devant un groupe nominal',
          example: 'Despite the light rain, the outdoor concert attracted hundreds of listeners.',
          tr: 'Malgré la pluie légère, le concert en plein air a attiré des centaines de spectateurs.',
        },
        {
          word: 'in fact',
          role: 'Insistance / précision',
          example: 'She was not nervous before the talk; in fact, she looked forward to the questions.',
          tr: 'Elle n\'était pas nerveuse avant l\'exposé ; en fait, elle avait hâte d\'entendre les questions.',
        },
      ],
      commonTraps: [
        {
          trap: 'Associer un mot sans vérifier le sens',
          wrongApproach:
            'Choisir une option simplement parce qu\'elle reprend mot pour mot des termes du paragraphe.',
          rightApproach:
            'Vérifiez si l\'option conserve le même sujet, la même relation et la même condition : les mauvaises réponses déforment souvent des mots répétés pour créer une affirmation fausse.',
        },
        {
          trap: 'Langage extrême',
          wrongApproach:
            'Choisir des options contenant « always », « never », « only », « completely » ou « impossible » alors que le texte reste prudent.',
          rightApproach:
            'Comparez l\'intensité de l\'affirmation : les auteurs de niveau B1 nuancent généralement leurs propos avec « often », « some », « may », « tend to » ou « partly ».',
        },
        {
          trap: 'Options à moitié vraies',
          wrongApproach:
            'S\'arrêter dès que la première moitié d\'une option semble exacte.',
          rightApproach:
            'Lisez chaque mot de l\'option jusqu\'à la fin. Un seul détail ajouté et incorrect suffit à rendre toute la proposition fausse.',
        },
        {
          trap: 'Faire appel à des connaissances extérieures',
          wrongApproach:
            'Répondre en fonction de ce qui semble vrai dans la réalité plutôt que de ce que dit le passage.',
          rightApproach:
            'Vérifiez chaque réponse à l\'aide d\'un indice précis et explicite présent dans le paragraphe lui-même.',
        },
      ],
      proTips: [
        'Lisez la question avant de relire le paragraphe afin que votre regard repère immédiatement la phrase pertinente.',
        'Pour les questions de vocabulaire, regardez toujours les mots placés juste avant et juste après le terme cible pour repérer des indices d\'opposition ou d\'exemple.',
        'Lorsque vous hésitez entre deux options, demandez-vous laquelle exige le moins de suppositions supplémentaires au-delà des preuves écrites.',
        'Prêtez une attention particulière aux pronoms comme « it », « this », « these » et aux expressions telles que « such ideas » : ils cachent souvent le lien exact testé par les questions de référence et d\'inférence.',
      ],
    },
  },
  B2: {
    title: 'B2 — Lecture Intermédiaire Avancée',
    shortDesc:
      'Essais analytiques et rapports axés sur l\'attitude de l\'auteur, les affirmations implicites et les formulations nuancées.',
    lesson: {
      overview:
        'Au niveau B2, la lecture ne se limite plus à repérer des faits explicites : elle exige d\'évaluer la façon dont un auteur argumente, nuance ses affirmations et oriente les attentes du lecteur. Les passages présentent fréquemment une opinion courante avant de l\'affiner ou de la renverser grâce à des modalisateurs, des contrastes subtils et un vocabulaire académique précis. Les lecteurs B2 aguerris suivent à la fois le fil principal du raisonnement et les signaux révélant l\'attitude, la portée et la progression logique.',
      strategies: [
        {
          title: 'Distinguer thèse, preuve et concession',
          explanation:
            'Les essais de niveau intermédiaire avancé exposent rarement une opinion unique de bout en bout. Les auteurs concèdent souvent une part de vérité avant d\'avancer leur argument central : vous devez donc identifier quelle proposition porte la véritable position de l\'écrivain et laquelle ne fait que reconnaître un point de vue opposé.',
          steps: [
            'Entourez les marqueurs de concession tels que « albeit », « while », « admittedly » et « even though ».',
            'Étiquetez mentalement chaque phrase comme contexte, contre-argument, thèse principale ou preuve à l\'appui.',
            'Pour les questions d\'idée principale ou d\'attitude, donnez la priorité à la proposition principale introduite après un pivot d\'opposition.',
          ],
          examples: [
            {
              en: 'Although digital maps eliminate the need to fold bulky paper sheets, they can weaken our intuitive sense of neighborhood layout.',
              tr: 'Bien que les cartes numériques éliminent le besoin de plier des feuilles de papier encombrantes, elles peuvent affaiblir notre sens intuitif de l\'organisation d\'un quartier.',
            },
            {
              en: 'The reform reduced administrative delays; nonetheless, frontline staff reported heavier caseloads within six months.',
              tr: 'La réforme a réduit les délais administratifs ; néanmoins, le personnel de terrain a signalé une charge de travail plus lourde en l\'espace de six mois.',
            },
          ],
        },
        {
          title: 'Décoder les nuances prudentes et l\'attitude de l\'auteur',
          explanation:
            'Les auteurs analytiques évitent les affirmations péremptoires lorsqu\'ils ne disposent pas de preuves irréfutables. Les modaux, adverbes et verbes introducteurs comme « may », « tends to », « ostensibly », « argues » et « remains debatable » signalent avec quelle fermeté l\'auteur endosse un point de vue.',
          steps: [
            'Remarquez si l\'auteur attribue une affirmation à quelqu\'un d\'autre (« critics contend ») ou l\'énonce directement.',
            'Repérez les modérateurs comme « largely », « occasionally », « under certain conditions » ou « scarcely ».',
            'Éliminez les choix de réponse qui transforment un constat prudent en règle absolue (« always », « proves », « never »).',
          ],
          examples: [
            {
              en: 'Early trials suggest that flexible scheduling may curb burnout, though the evidence remains too narrow for sweeping mandates.',
              tr: 'Les premiers essais suggèrent que des horaires flexibles peuvent freiner l\'épuisement professionnel, bien que les preuves restent trop limitées pour imposer des obligations généralisées.',
            },
            {
              en: 'Rather than solving congestion, wider roads frequently postpone it by attracting additional drivers.',
              tr: 'Plutôt que de résoudre les embouteillages, l\'élargissement des routes ne fait souvent que les reporter en attirant davantage d\'automobilistes.',
            },
          ],
        },
        {
          title: 'Déduire le sens par les collocations et les contrastes',
          explanation:
            'Face à un mot ou une expression B2 inconnue, éviter de deviner au hasard compte plus que de mémoriser des définitions rares. Appuyez-vous sur le ton environnant, les structures parallèles et le contraste syntaxique pour cerner la fonction exacte du terme dans la phrase.',
          steps: [
            'Remplacez le mot cible par un blanc et lisez les phrases immédiatement avant et après.',
            'Vérifiez si un connecteur indique une similarité (même polarité positive/négative) ou une opposition (charge inverse).',
            'Testez chaque option dans la phrase d\'origine pour vérifier à la fois le sens et la correction grammaticale.',
          ],
          examples: [
            {
              en: 'Far from being a fleeting novelty, community tool libraries have become an enduring fixture of urban neighborhoods.',
              tr: 'Loin d\'être une nouveauté éphémère, les bibliothèques d\'outils communautaires sont devenues un élément durable des quartiers urbains.',
            },
            {
              en: 'Because the guidelines were phrased in ambiguous terms, regional offices interpreted them inconsistently.',
              tr: 'Comme les directives étaient formulées en termes ambigus, les bureaux régionaux les ont interprétées de manière incohérente.',
            },
          ],
        },
        {
          title: 'Suivre la cohérence et les chaînes de référence',
          explanation:
            'Les paragraphes denses condensent des idées complexes dans de courtes étiquettes comme « this shift », « such reluctance » ou « the latter ». Remonter ces liens anaphoriques évite de perdre le fil de la cause et de l\'effet et rend les questions de suite logique beaucoup plus simples.',
          steps: [
            'Chaque fois que vous voyez « this », « these », « such » ou « its », arrêtez-vous et nommez l\'expression exacte qu\'il résume.',
            'Observez la dernière phrase du paragraphe pour repérer si elle se termine par une limite, une recommandation ou une nouvelle question.',
            'Choisissez l\'option de continuation qui correspond à la fois au sujet et à l\'orientation logique fixée par cette phrase de clôture.',
          ],
          examples: [
            {
              en: 'Municipalities often celebrate pilot projects without funding their upkeep. This oversight explains why promising initiatives quietly stall.',
              tr: 'Les municipalités célèbrent souvent les projets pilotes sans financer leur entretien. Cet oubli explique pourquoi des initiatives prometteuses s\'enlisent discrètement.',
            },
            {
              en: 'Two factors shaped the downturn: tighter credit and falling household confidence. The latter proved far harder to reverse.',
              tr: 'Deux facteurs ont façonné le ralentissement : le resserrement du crédit et la baisse de confiance des ménages. Ce dernier s\'est révélé beaucoup plus difficile à inverser.',
            },
          ],
        },
      ],
      questionTypeGuide: [
        {
          type: 'main_idea',
          title: 'Idée principale et thèse centrale',
          howToSpot:
            'Les questions demandent le « central point », le « primary argument », le « best title » ou l\'« overall focus » du paragraphe.',
          howToSolve:
            'Synthétisez le cadre d\'ouverture et le pivot conclusif. Rejetez les options qui se limitent à un exemple ou élargissent l\'affirmation au-delà du texte.',
        },
        {
          type: 'inference',
          title: 'Sens implicite et inférence',
          howToSpot:
            'Repérez des verbes comme « suggests », « implies », « can be inferred » ou « most likely agrees ».',
          howToSolve:
            'Combinez deux faits énoncés sans ajouter d\'hypothèses extérieures. La bonne réponse doit être logiquement étayée tout en étant reformulée plutôt que copiée.',
        },
        {
          type: 'vocabulary',
          title: 'Vocabulaire et nuance en contexte',
          howToSpot:
            'Les questions citent un mot ou une courte expression et demandent ce qu\'il signifie ou évoque le plus précisément dans le passage.',
          howToSolve:
            'Replacez chaque option dans la phrase. Méfiez-vous des sens secondaires courants qui l\'emportent parfois sur la définition première du dictionnaire.',
        },
        {
          type: 'purpose',
          title: 'Intention rhétorique',
          howToSpot:
            'Les questions demandent « Why does the author mention...? » ou « What is the function of the sentence about...? »',
          howToSolve:
            'Lisez la phrase précédant immédiatement le détail ciblé. Concentrez-vous sur le verbe d\'action de chaque option (illustrer, remettre en cause, nuancer, concéder, opposer).',
        },
        {
          type: 'tone',
          title: 'Attitude et ton de l\'auteur',
          howToSpot:
            'Repérez « attitude toward », « tone of the passage » ou des adjectifs tels que « cautious », « skeptical », « pragmatic » ou « dismissive ».',
          howToSolve:
            'Relevez les adjectifs évaluatifs, les adverbes et les expressions nuancées. Distinguez le scepticisme mesuré de l\'hostilité franche, et l\'optimisme prudent de l\'éloge aveugle.',
        },
        {
          type: 'true_false',
          title: 'Vérification d\'affirmations (vrai / faux)',
          howToSpot:
            'Les questions demandent quelle affirmation est étayée (« is supported »), non étayée (« is NOT supported ») ou contredit le paragraphe.',
          howToSolve:
            'Vérifiez chaque détail indépendamment : sujet, quantité, période, sens de la relation cause-effet et degré de certitude. Un seul quantificateur inversé suffit à invalider un distracteur.',
        },
        {
          type: 'logical_next',
          title: 'Continuation logique',
          howToSpot:
            'Les questions demandent ce que le paragraphe aborderait le plus logiquement ensuite (« would most logically discuss next ») ou quelle phrase le prolonge le mieux.',
          howToSolve:
            'Ancrez votre choix dans la dernière phrase. Si elle introduit un problème, attendez des réponses ou des compromis ; si elle mentionne un second facteur, attendez qu\'il soit développé.',
        },
      ],
      workedExample: {
        title: 'Les limites des indicateurs au travail',
        text: 'Many organizations assume that replacing subjective performance reviews with quantitative dashboards automatically produces fairer evaluations. Clear numbers do curb personal favoritism, albeit only for tasks that can be counted reliably. When staff realize that promotion depends on easily tallied outputs, they predictably neglect quieter duties such as mentoring junior colleagues or flagging long-term risks. Consequently, a system designed to reward effectiveness may inadvertently distort the very cooperation it relies upon.',
        textTr:
          'De nombreuses organisations supposent que remplacer les évaluations subjectives de performance par des tableaux de bord quantitatifs produit automatiquement des appréciations plus équitables. Des chiffres clairs limitent effectivement le favoritisme personnel, quoique uniquement pour les tâches pouvant être comptabilisées de manière fiable. Lorsque les employés réalisent que leur promotion dépend de résultats faciles à chiffrer, ils négligent de manière prévisible les missions plus discrètes telles que l\'accompagnement de jeunes collègues ou le signalement de risques à long terme. Par conséquent, un système conçu pour récompenser l\'efficacité peut involontairement fausser la coopération même sur laquelle il repose.',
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
          'Repérez la concession dans la phrase 2 : « Clear numbers do curb personal favoritism, albeit only for tasks that can be counted reliably. » Cela écarte un rejet total (options C et E). La phrase 3 explique l\'effet comportemental indésirable (négliger le mentorat et le signalement des risques), et « Consequently » scelle cette critique équilibrée. L\'option A exagère le bénéfice en disant « every form of unfairness », et l\'option D invente une condition sans rapport. Seule l\'option B reflète à la fois l\'avantage reconnu et le coût inattendu.',
      },
      keyLinkers: [
        {
          word: 'nonetheless',
          role: 'Forte concession / contraste',
          example:
            'The bridge retrofit exceeded its original budget; nonetheless, engineers rated it vital for seismic safety.',
          tr: 'Le renforcement du pont a dépassé son budget initial ; néanmoins, les ingénieurs l\'ont jugé essentiel pour la sécurité sismique.',
        },
        {
          word: 'consequently',
          role: 'Conséquence logique / effet',
          example:
            'Ticket prices doubled overnight; consequently, off-peak ridership fell by nearly a third.',
          tr: 'Le prix des billets a doublé du jour au lendemain ; par conséquent, la fréquentation en heures creuses a chuté de près d\'un tiers.',
        },
        {
          word: 'conversely',
          role: 'Opposition symétrique',
          example:
            'Compact cities shorten average commutes; conversely, sprawling suburbs force residents to rely heavily on private cars.',
          tr: 'Les villes compactes raccourcissent les trajets moyens ; inversement, les banlieues étalées obligent les habitants à dépendre fortement de la voiture individuelle.',
        },
        {
          word: 'moreover',
          role: 'Argument supplémentaire de renforcement',
          example:
            'Street trees cool sidewalks during heatwaves; moreover, their roots help absorb sudden stormwater runoff.',
          tr: 'Les arbres de rue rafraîchissent les trottoirs pendant les canicules ; de plus, leurs racines aident à absorber le ruissellement soudain des eaux pluviales.',
        },
        {
          word: 'by contrast',
          role: 'Comparaison marquée entre deux groupes ou cas',
          example:
            'Print subscribers tend to read full investigations; by contrast, social-media visitors often stop at the headline.',
          tr: 'Les abonnés à la presse écrite ont tendance à lire les enquêtes en entier ; en revanche, les visiteurs venus des réseaux sociaux s\'arrêtent souvent au titre.',
        },
        {
          word: 'albeit',
          role: 'Concession restrictive (« bien que / quoique limité à »)',
          example:
            'The treaty lowered industrial emissions, albeit far more slowly than climate scientists had urged.',
          tr: 'Le traité a réduit les émissions industrielles, quoique beaucoup plus lentement que ne le demandaient les climatologues.',
        },
      ],
      commonTraps: [
        {
          trap: 'Déformation par langage extrême',
          wrongApproach:
            'Choisir une option contenant « always », « never », « solely » ou « completely » parce qu\'elle reprend les mots clés du sujet.',
          rightApproach:
            'Vérifiez la force de la formulation de l\'auteur. Les passages B2 nuancent généralement leurs idées avec « often », « tend to », « partially » ou « can ».',
        },
        {
          trap: 'Repérage de mots sans logique',
          wrongApproach:
            'Choisir une réponse simplement parce qu\'elle répète des expressions rares tirées directement du paragraphe.',
          rightApproach:
            'Attendez-vous à ce que les bonnes réponses B2 reformulent l\'idée, tandis que les distracteurs recyclent souvent le vocabulaire exact dans un sens inversé ou tordu.',
        },
        {
          trap: 'Confondre le contre-argument et l\'avis de l\'auteur',
          wrongApproach:
            'Traiter une opinion introduite par « critics argue » ou « many assume » comme la propre conclusion de l\'écrivain.',
          rightApproach:
            'Vérifiez toujours si la phrase suivante valide, affine ou démonte l\'idée citée.',
        },
        {
          trap: 'Sur-inférer à partir de connaissances extérieures',
          wrongApproach:
            'Choisir une affirmation plausible dans la réalité même si le passage ne la suggère jamais.',
          rightApproach:
            'Demandez-vous quelle phrase exacte du paragraphe impose cette conclusion ; s\'il n\'y en a aucune, éliminez l\'option.',
        },
      ],
      proTips: [
        'Lisez la première phrase, la dernière phrase et chaque connecteur d\'opposition avant d\'aborder les questions pour bâtir une carte mentale rapide.',
        'Dans les questions de ton, éliminez les adjectifs émotionnellement extrêmes comme « furious » ou « ecstatic », sauf si le passage affiche réellement une telle intensité.',
        'Vérifiez chaque question « NOT » ou « EXCEPT » en reliant littéralement chaque option fausse à son passage justificatif dans le texte.',
        'Prenez dix secondes de plus pour vérifier les référents des pronoms (« it », « they », « this tendency ») dès qu\'une phrase paraît dense ou abstraite.',
      ],
    },
  },
  C1: {
    title: 'C1 — Lecture Avancée',
    shortDesc:
      'Passages académiques et journalistiques exigeant une finesse rhétorique, l\'analyse de la modalisation et une inférence nuancée.',
    lesson: {
      overview:
        'Au niveau C1, la compréhension va bien au-delà du repérage de faits explicites : il faut suivre la façon dont un auteur nuance ses affirmations, arbitre entre des points de vue concurrents et signale son attitude par un lexique subtil. Les auteurs académiques et journalistiques s\'appuient couramment sur la modalisation, la concession et la nominalisation plutôt que sur des assertions tranchées. Maîtriser ces mécanismes rhétoriques permet de distinguer ce qu\'un texte suggère prudemment de ce que les distracteurs exagèrent.',
      strategies: [
        {
          title: 'Évaluer la modalisation et la force épistémique',
          explanation:
            'Les auteurs de haut niveau affirment rarement une certitude absolue, sauf pour citer un axiome établi. Les modaux, adverbes et verbes introducteurs calibrent le degré d\'adhésion de l\'auteur à une proposition ; faire correspondre le degré de certitude du passage à celui de la réponse élimine la majorité des pièges d\'exagération.',
          steps: [
            'Soulignez les marqueurs de prudence tels que « tends to », « arguably », « appears to », « remains provisional » et « largely ».',
            'Notez si une affirmation est assumée directement par l\'auteur ou attribuée à un tiers (« critics contend », « proponents insist »).',
            'Éliminez les options contenant des absolus comme « invariably », « proves beyond doubt » ou « solely » lorsque le texte reste mesuré.',
            'Vérifiez si un soutien apparent n\'est pas atténué par une proposition restrictive juste après.',
          ],
          examples: [
            {
              en: 'The intervention appears to dampen short-term volatility, though its distributional effects remain contested.',
              tr: 'L\'intervention semble atténuer la volatilité à court terme, bien que ses effets redistributifs demeurent contestés.',
            },
            {
              en: 'Proponents herald the statute as transformative; empirical audits, however, yield a decidedly more modest verdict.',
              tr: 'Les partisans saluent la loi comme transformatrice ; les audits empiriques aboutissent toutefois à un bilan nettement plus modeste.',
            },
          ],
        },
        {
          title: 'Cartographier l\'architecture concession-pivot',
          explanation:
            'Les paragraphes C1 concèdent fréquemment une partie d\'un argument adverse avant d\'exposer la véritable thèse de l\'auteur. Les lecteurs qui confondent la prémisse concédée avec l\'affirmation principale tombent souvent dans le piège de distracteurs vraisemblables qui ne reflètent que la thèse écartée.',
          steps: [
            'Repérez les tournures concessives telles que « notwithstanding », « albeit », « granted that », « while it is true that » et « ostensibly ».',
            'Classez la proposition concédée comme arrière-plan ou contrepoint, puis identifiez le mot pivot (« yet », « nonetheless », « however », « paradoxically »).',
            'Considérez la proposition qui suit le pivot comme l\'accent principal de l\'auteur et observez comment elle réoriente le paragraphe.',
            'Évaluez les questions d\'intention à l\'aune de la fonction de tout le basculement, et non du seul contenu de la phrase concédée.',
          ],
          examples: [
            {
              en: 'Notwithstanding its formidable computational cost, the model outperforms classical baselines insofar as it captures rare boundary events.',
              tr: 'En dépit de son coût de calcul considérable, le modèle surpasse les approches classiques de référence dans la mesure où il capte des événements limites rares.',
            },
            {
              en: 'Ostensibly a neutral efficiency audit, the report quietly reframes civic maintenance as a luxury expenditure.',
              tr: 'Se présentant ostensiblement comme un audit d\'efficacité neutre, le rapport requalifie discrètement l\'entretien des services publics en dépense somptuaire.',
            },
          ],
        },
        {
          title: 'Décomposer les nominalisations et les références encapsulantes',
          explanation:
            'La prose académique condense des propositions entières en groupes nominaux abstraits tels que « this asymmetry », « such an arrangement » ou « the resulting shortfall ». Déterminer ce que ces noms génériques encapsulent évite les confusions dans les questions de référence, de détail et d\'inférence.',
          steps: [
            'Arrêtez-vous sur les démonstratifs associés à un nom abstrait (« this tension », « that concession », « the phenomenon », « these caveats »).',
            'Remontez à la proposition complète, à la relation ou au processus résumé plutôt que de saisir le nom isolé le plus proche.',
            'Reformulez le groupe nominal encapsulé sous forme d\'une phrase simple Sujet + Verbe pour tester sa précision.',
            'Vérifiez si le nom comporte aussi une nuance évaluative (par ex., « this oversight » implique une critique ; « this refinement » implique une approbation).',
          ],
          examples: [
            {
              en: 'Municipalities deferred routine pipe replacement to balance annual budgets, and this myopia later quadrupled emergency repair bills.',
              tr: 'Les municipalités ont reporté le remplacement courant des canalisations pour équilibrer les budgets annuels, et cette myopie a par la suite quadruplé les factures de réparation d\'urgence.',
            },
            {
              en: 'The statute binds signatories without imposing verifiable penalties, an omission that weakens its deterrent force.',
              tr: 'Le texte lie les signataires sans prévoir de sanctions vérifiables, une omission qui affaiblit sa force dissuasive.',
            },
          ],
        },
        {
          title: 'Distinguer la posture de l\'auteur des points de vue rapportés',
          explanation:
            'Le journalisme analytique et la recherche mettent couramment en scène des débats entre historiens, économistes ou critiques avant de laisser entrevoir la position de l\'auteur. Observer les adjectifs évaluatifs subtils et les verbes introducteurs révèle le ton sans nécessiter d\'opinion à la première personne.',
          steps: [
            'Classez chaque verbe introducteur comme neutre (« notes », « observes »), approbateur (« demonstrates », « underscores ») ou sceptique (« alleges », « purports », « assumes »).',
            'Surveillez les guillemets ironiques ou les adverbes de distanciation comme « ostensibly », « purportedly » et « supposedly ».',
            'Examinez la dernière phrase du paragraphe : les auteurs réservent souvent leur synthèse discrète ou leur nuance pour la clôture.',
            'Décrivez le ton selon deux axes : la température émotionnelle (mesuré vs polémique) et la posture (sceptique, prudent, élogieux, ambivalent).',
          ],
          examples: [
            {
              en: 'The manifesto purports to democratize design, yet its steep subscription tier effectively excludes grassroots collectives.',
              tr: 'Le manifeste prétend démocratiser le design, mais son tarif d\'abonnement élevé exclut de fait les collectifs associatifs.',
            },
            {
              en: 'Correspondingly, scholars who once dismissed oral testimony now treat its inconsistencies as diagnostic evidence rather than error.',
              tr: 'Corrélativement, les chercheurs qui écartaient autrefois les témoignages oraux considèrent désormais leurs incohérences comme des indices révélateurs plutôt que comme des erreurs.',
            },
          ],
        },
      ],
      questionTypeGuide: [
        {
          type: 'inference',
          title: 'Inférence nuancée',
          howToSpot:
            'Les questions comprennent « can be inferred », « most strongly implies », « would most likely agree » ou « suggests about ».',
          howToSolve:
            'Combinez deux indices étroitement liés du passage pour former le plus petit saut logique défendable. Rejetez les options reposant sur des faits extérieurs, généralisant une affirmation locale ou transformant une hypothèse en fait établi.',
        },
        {
          type: 'purpose',
          title: 'Intention rhétorique',
          howToSpot:
            'Les questions demandent « why does the author mention », « serves primarily to » ou « what is the function of ».',
          howToSolve:
            'Lisez la phrase immédiatement avant et celle après le détail cité. Identifiez sa fonction structurelle — illustrer une réserve, réfuter un présupposé, restreindre une portée ou relier deux théories — plutôt que de reformuler littéralement ce qu\'il dit.',
        },
        {
          type: 'tone',
          title: 'Attitude et ton',
          howToSpot:
            'Les questions portent sur l\'attitude, la posture, le ton ou l\'évaluation principale d\'un concept ou d\'une proposition par l\'auteur.',
          howToSolve:
            'Pesez les modificateurs évaluatifs (« merely », « formidable », « fragile », « overdue ») face aux atténuateurs (« partially », « arguably », « though »). Au niveau C1, les bonnes réponses sont généralement calibrées — réceptivité prudente, scepticisme analytique ou critique nuancée — et rarement extrêmes.',
        },
        {
          type: 'vocabulary',
          title: 'Vocabulaire en contexte',
          howToSpot:
            'Les questions citent un mot ou une expression et demandent quelle option a le sens le plus proche ou rend le mieux la nuance du terme.',
          howToSolve:
            'Écartez d\'abord le sens le plus courant du dictionnaire. Observez les collocations, les indices d\'opposition et la polarité discursive environnante, puis substituez chaque candidat dans la phrase pour vérifier sens et registre.',
        },
        {
          type: 'reference',
          title: 'Référence encapsulante',
          howToSpot:
            'Les questions demandent à quoi renvoie un pronom, un démonstratif ou un groupe nominal abstrait (par ex. « this asymmetry », « such concessions », « it »).',
          howToSolve:
            'Vérifiez l\'accord grammatical et la cohérence logique sur la ou les deux phrases précédentes. Distinguez si l\'expression vise une entité précise, toute une proposition antérieure ou un contraste entre deux positions rivales.',
        },
        {
          type: 'true_false',
          title: 'Vérification et exception (vrai / faux / non étayé)',
          howToSpot:
            'Les questions demandent quelle affirmation est étayée, contredit le texte, le reflète fidèlement ou ne peut en être conclue.',
          howToSolve:
            'Vérifiez chaque clause d\'une option par rapport au texte, en prêtant attention aux quantificateurs (« most », « some », « only »), au sens causal (A cause B vs B est corrélé à A) et aux glissements temporels (historiquement vs actuellement).',
        },
        {
          type: 'logical_next',
          title: 'Continuation logique',
          howToSpot:
            'Les questions demandent ce que l\'auteur aborderait le plus logiquement ensuite, quelle phrase assure la meilleure suite ou découlerait le plus plausiblement du texte.',
          howToSolve:
            'Inspectez la phrase finale à la recherche de promesses en suspens, de réserves ouvertes, de contrastes nouvellement introduits ou de pivots thématiques. Privilégiez la suite qui résout précisément la tension laissée ouverte.',
        },
      ],
      workedExample: {
        title: 'Analyser une affirmation concessive sur les arbres urbains',
        text: 'Urban forestry initiatives are routinely justified through headline figures promising dramatic summertime cooling, and there is little doubt that mature canopies lower localized street temperatures by shading asphalt. Yet municipal planners increasingly caution that this metric obscures an equally consequential variable: irrigation demand during protracted droughts. Where drought-stressed cities plant moisture-hungry species solely to maximize near-term shade, the resulting water strain can ironically undermine the very resilience such programs purport to advance. A more defensible strategy, ecologists argue, pairs modest canopy targets with native, drought-tolerant flora, thereby trading spectacle for durability.',
        textTr:
          'Les initiatives de foresterie urbaine sont couramment justifiées par des chiffres phares promettant un rafraîchissement estival spectaculaire, et il ne fait guère de doute que les canopées matures abaissent localement la température des rues en ombrageant l\'asphalte. Pourtant, les urbanistes avertissent de plus en plus que cet indicateur occulte une variable tout aussi déterminante : les besoins d\'irrigation lors de sécheresses prolongées. Lorsque des villes déjà soumises au stress hydrique plantent des essences avides d\'eau uniquement pour maximiser l\'ombre à court terme, la tension hydrique qui en résulte peut ironiquement saper la résilience même que ces programmes prétendent renforcer. Une stratégie plus défendable, avancent les écologues, associe des objectifs de couverture arborée modestes à une flore indigène tolérante à la sécheresse, échangeant ainsi l\'effet spectaculaire contre la durabilité.',
        question:
          'Which statement best captures the author\'s primary stance toward urban forestry initiatives?',
        options: [
          'They should be halted in arid cities because mature trees fail to reduce localized temperatures during heatwaves.',
          'They rely on cooling figures that ecologists have shown to be statistically fabricated across major municipalities.',
          'They offer genuine microclimatic benefits, yet poorly chosen plantings can erode broader urban resilience under drought stress.',
          'They achieve maximum durability only when planners eliminate native flora in favor of fast-growing shade species.',
          'They are justified solely as aesthetic spectacles rather than as serious instruments of climate adaptation.',
        ],
        answer:
          'They offer genuine microclimatic benefits, yet poorly chosen plantings can erode broader urban resilience under drought stress.',
        walkthrough:
          'La phrase 1 concède un avantage réel (« little doubt that mature canopies lower localized street temperatures »), ce qui exclut l\'affirmation selon laquelle les arbres ne rafraîchissent pas (option 1) ou ne servent qu\'à l\'esthétique (option 5). Après le pivot « Yet », l\'auteur souligne les besoins d\'irrigation et le choix des espèces, montrant comment une optimisation trop étroite peut se retourner contre son objectif. L\'option 2 exagère « obscures an equally consequential variable » en « statistically fabricated ». L\'option 4 inverse la recommandation finale (« native, drought-tolerant flora »). L\'option 3 reflète les deux volets du pivot concessif et préserve la nuance modale (« can erode »).',
      },
      keyLinkers: [
        {
          word: 'notwithstanding',
          role: 'Concession formelle / malgré',
          example:
            'Notwithstanding minor archival gaps, the ledger establishes a remarkably coherent chronology of maritime taxation.',
          tr: 'En dépit de lacunes archivistiques mineures, le registre établit une chronologie remarquablement cohérente de la fiscalité maritime.',
        },
        {
          word: 'correspondingly',
          role: 'Proportionnalité parallèle / évolution corrélée',
          example:
            'As sampling resolution improves, the uncertainty envelope shrinks, and correspondingly, competing models face stricter tests.',
          tr: 'À mesure que la résolution d\'échantillonnage s\'améliore, la marge d\'incertitude se réduit et, corrélativement, les modèles concurrents sont soumis à des tests plus stricts.',
        },
        {
          word: 'paradoxically',
          role: 'Contradiction contre-intuitive',
          example:
            'Paradoxically, expanding highway capacity often intensifies peak-hour congestion by inducing latent commuter demand.',
          tr: 'Paradoxalement, augmenter la capacité autoroutière intensifie souvent les embouteillages aux heures de pointe en suscitant une demande latente de déplacements.',
        },
        {
          word: 'insofar as',
          role: 'Limitation conditionnelle de portée / dans la mesure où',
          example:
            'The precedent remains binding only insofar as the factual contours of subsequent disputes mirror the original ruling.',
          tr: 'Le précédent ne demeure contraignant que dans la mesure où les contours factuels des litiges ultérieurs reflètent la décision initiale.',
        },
        {
          word: 'ostensibly',
          role: 'Signale un scepticisme envers l\'apparence affichée',
          example:
            'Ostensibly drafted to simplify compliance, the revision introduced fourteen new reporting thresholds.',
          tr: 'Ostensiblement rédigée pour simplifier la mise en conformité, la révision a introduit quatorze nouveaux seuils de déclaration.',
        },
        {
          word: 'thereby',
          role: 'Relie directement une action à sa conséquence logique',
          example:
            'Translators preserved archaic syntax throughout the novel, thereby reminding readers of the text\'s historical distance.',
          tr: 'Les traducteurs ont préservé la syntaxe archaïque tout au long du roman, rappelant ainsi aux lecteurs la distance historique du texte.',
        },
      ],
      commonTraps: [
        {
          trap: 'Exagération d\'affirmations nuancées',
          wrongApproach:
            'Traiter « may exacerbate », « largely stems from » ou « appears compatible with » comme la preuve d\'une certitude universelle dans une réponse.',
          rightApproach:
            'Faites correspondre exactement la modalité et le quantificateur du passage ; rejetez les options qui substituent « always », « inevitably », « solely » ou « proves ».',
        },
        {
          trap: 'Glissement de portée',
          wrongApproach:
            'Choisir une affirmation vraie pour une période historique, un sous-groupe ou une étude de laboratoire comme si elle décrivait l\'ensemble du domaine ou de la population.',
          rightApproach:
            'Vérifiez attentivement les noms et les modificateurs : à propos de qui, de quand et sous quelles conditions le texte formule-t-il réellement cette affirmation ?',
        },
        {
          trap: 'Inversion de la cause et de l\'effet',
          wrongApproach:
            'Accepter une option familière qui inverse le facteur déclencheur et le résultat, ou convertit une simple corrélation en causalité directe.',
          rightApproach:
            'Tracez rapidement une flèche (A -> B) pour les relations causales du passage et vérifiez que l\'option préserve à la fois le sens et l\'intensité causale.',
        },
        {
          trap: 'Présupposé implicite / prémisse concédée',
          wrongApproach:
            'Choisir un distracteur moralement séduisant, intellectuellement élaboré ou résumant fidèlement une opinion que l\'auteur se contente de concéder avant de la réfuter.',
          rightApproach:
            'Exigez un ancrage textuel explicite pour chaque élément de la bonne réponse et distinguez la thèse de l\'auteur des contre-arguments cités.',
        },
      ],
      proTips: [
        'Lisez ensemble la première et la dernière phrase d\'un paragraphe avant d\'aborder les questions d\'idée principale ou de ton : les auteurs C1 exposent souvent un problème dès le début et révèlent leur résolution nuancée à la fin.',
        'Lorsque deux options paraissent aussi soignées l\'une que l\'autre, comparez d\'abord leurs verbes et leurs quantificateurs : les examens C1 distinguent les bonnes réponses des pièges par la précision de la nuance plutôt que par les mots thématiques.',
        'Traitez les termes techniques inconnus comme des énigmes solubles : déterminez si la syntaxe environnante les définit, les oppose ou les évalue avant de deviner.',
        'En lecture chronométrée, étiquetez mentalement chaque phrase selon sa fonction rhétorique (thèse, concession, preuve, réserve, synthèse) plutôt que de mémoriser des faits de surface.',
      ],
    },
  },
  C2: {
    title: 'C2 — Lecture Maîtrise',
    shortDesc:
      'Prose littéraire, académique et critique dense mettant à l\'épreuve l\'ironie subtile, la rhétorique et la logique implicite.',
    lesson: {
      overview:
        'Au niveau C2, la compréhension va bien au-delà de l\'extraction de propositions : il s\'agit de suivre comment la syntaxe, la concession, l\'ironie et le registre lexical calibrent la posture épistémique exacte d\'un auteur. Les écrivains exposent couramment des cadres adverses sans annoncer leur désaccord, glissent des réserves modalisées dans des subordonnées et emploient le langage figuré pour bâtir un argument plutôt que pour simplement l\'orner. Une lecture de niveau maîtrise exige de séparer ce qu\'un texte affirme, ce qu\'il ne fait que rapporter, ce qu\'il présuppose tacitement et ce qu\'il tourne en dérision par une litote maîtrisée.',
      strategies: [
        {
          title: 'Démêler la posture de l\'auteur des voix rapportées',
          explanation:
            'La prose savante et critique résume souvent une thèse rivale, une idée reçue ou une mentalité historique dans des termes fluides et faussement bienveillants avant de pivoter — parfois au moyen d\'un seul adverbe ou modal — pour la critiquer. N\'assimilez jamais l\'aisance ou la vivacité d\'une formulation à une adhésion.',
          steps: [
            'Repérez chaque indice d\'attribution (« ostensibly », « supposedly », « proponents contend », « it is tempting to assume », « one might imagine »).',
            'Suivez les changements de temps et de modaux (« would », « might », « is said to ») qui mettent l\'auteur à distance de l\'affirmation rapportée.',
            'Identifiez le mot pivot — souvent un discret « yet », « scarcely » ou « only » — par lequel l\'auteur reprend la parole argumentative.',
            'Demandez-vous si l\'expression évaluative finale entérine, nuance, reformule ou sape discrètement la prémisse d\'ouverture.',
          ],
          examples: [
            {
              en: 'Proponents herald the rubric as a triumph of impartiality; that it measures only what bureaucrats already value scarcely troubles its architects.',
              tr: 'Les partisans saluent cette grille comme un triomphe de l\'impartialité ; qu\'elle ne mesure que ce que les bureaucrates valorisent déjà ne trouble guère ses concepteurs.',
            },
            {
              en: 'To read the memoir as a straightforward confession is to flatter its narrator with a candor she systematically refuses to grant.',
              tr: 'Lire ces mémoires comme un aveu sans détour revient à prêter à la narratrice une franchise qu\'elle refuse systématiquement d\'accorder.',
            },
          ],
        },
        {
          title: 'Analyser l\'architecture concessive et les restrictions de portée',
          explanation:
            'Dans les phrases C2 denses, le noyau grammatical est souvent différé sous un empilement de concessions et de modificateurs restrictifs. Les distracteurs aplatissent fréquemment ces nuances calibrées en assertions absolues ou inversent la proposition qui porte le poids argumentatif principal.',
          steps: [
            'Mettez mentalement entre crochets les subordonnées concessives (« albeit », « even granting that », « however compelling ») pour isoler la thèse principale.',
            'Entourez les modificateurs de degré et de fréquence (« largely », « seldom », « by no means », « insofar as », « scarcely ») et protégez-les lors de l\'élimination des options.',
            'Testez chaque réponse pour détecter un glissement de portée silencieux : « rarely suffices » est-il discrètement devenu « never works » ?',
            'Reformulez la phrase squelette — sujet, verbe conjugué et adverbe de nuance — en dix mots simples avant d\'examiner les options.',
          ],
          examples: [
            {
              en: 'Albeit indispensable as a diagnostic heuristic, the model offers little warrant for predicting institutional collapse.',
              tr: 'Quoique indispensable comme heuristique de diagnostic, le modèle offre peu de fondement pour prédire un effondrement institutionnel.',
            },
            {
              en: 'The statute fails not because it neglects empirical nuance altogether, but because it codifies yesterday\'s anomalies as enduring norms.',
              tr: 'La loi échoue non pas parce qu\'elle néglige totalement la nuance empirique, mais parce qu\'elle codifie les anomalies d\'hier en normes durables.',
            },
          ],
        },
        {
          title: 'Décoder l\'ironie pragmatique, la litote et les ruptures de registre',
          explanation:
            'L\'ironie de registre soutenu s\'annonce rarement par des points d\'exclamation ou un sarcasme explicite. Les auteurs marquent plutôt la distance par la négation atténuée (litote), le décalage de registre (un nom bureaucratique appliqué au deuil) ou un éloge faussement généreux assorti d\'un détail accablant.',
          steps: [
            'Surveillez les doubles négations et les nuances retenues (« not wholly implausible », « less than reassuring », « scarcely accidental ») qui inversent l\'intensité émotionnelle.',
            'Remarquez les chocs brusques de lexique — par exemple, un vocabulaire économique clinique appliqué à l\'intimité ou une terminologie dévotionnelle appliquée au commerce.',
            'Lisez les métaphores comme des arguments structurels : demandez-vous ce que l\'image choisie met en relief et ce qu\'elle occulte malicieusement.',
            'Vérifiez si un éloge n\'est pas sapé par un modificateur incongru ou une apposition finale.',
          ],
          examples: [
            {
              en: 'The committee greeted the catastrophic audit with an admirably brisk commitment to forming a further subcommittee.',
              tr: 'Le comité a accueilli l\'audit catastrophique avec un empressement admirablement résolu à créer un nouveau sous-comité.',
            },
            {
              en: 'Her apology was not entirely unencumbered by a keen awareness of the cameras assembled outside.',
              tr: 'Ses excuses n\'étaient pas tout à fait exemptes d\'une conscience aiguë des caméras massées à l\'extérieur.',
            },
          ],
        },
        {
          title: 'Cartographier les ponts logiques implicites et les chaînes anaphoriques',
          explanation:
            'La prose de maîtrise réduit au minimum la signalisation explicite. Les auteurs recourent à des noms conceptuels (« this asymmetry », « such belated generosity », « the foregoing paradox ») pour condenser des propositions entières en un seul sujet grammatical, faisant progresser l\'argument par inférence implicite.',
          steps: [
            'Face à une expression démonstrative (« this concession », « that sleight of hand »), substituez-lui mentalement la proposition antérieure complète pour vérifier la cohérence.',
            'Notez la coloration évaluative logée dans le nom récapitulatif lui-même : qualifier une affirmation de « manœuvre » livre déjà un verdict.',
            'Anticipez la trajectoire de la phrase finale : ouvre-t-elle une tension non résolue, émet-elle un avertissement méthodologique ou prépare-t-elle une illustration concrète ?',
            'Rejetez les propositions de suite logique qui abandonnent brutalement le cadre analytique précis du paragraphe pour une morale générale.',
          ],
          examples: [
            {
              en: 'By renaming deregulation as friction removal, the memo smuggled a normative preference into the vocabulary of engineering; that lexical pivot proved decisive.',
              tr: 'En rebaptisant la déréglementation « suppression des frictions », la note a introduit subrepticement une préférence normative dans le vocabulaire de l\'ingénierie ; ce basculement lexical s\'est révélé décisif.',
            },
            {
              en: 'If archival completeness is unattainable in principle, the historian\'s candor must begin where the catalog falls silent.',
              tr: 'Si l\'exhaustivité archivistique est par principe inaccessible, la probité de l\'historien doit commencer là où le catalogue se tait.',
            },
          ],
        },
      ],
      questionTypeGuide: [
        {
          type: 'inference',
          title: 'Inférence implicite et prémisse tacite',
          howToSpot:
            'Les questions demandent ce que l\'on peut inférer, ce que l\'auteur présuppose tacitement ou quelle conclusion est strictement justifiée sans être énoncée mot pour mot.',
          howToSolve:
            'Synthétisez deux indices textuels concrets — souvent une concession associée à un nom évaluatif — et rejetez les options qui paraphrasent une seule proposition, exagèrent le degré ou importent un savoir extérieur absent du passage.',
        },
        {
          type: 'tone',
          title: 'Ton, attitude et ironie',
          howToSpot:
            'Les questions portent sur l\'attitude, la posture rhétorique ou le positionnement de l\'auteur vis-à-vis d\'un sujet, d\'une théorie ou d\'une figure citée.',
          howToSolve:
            'Inspectez les adjectifs, adverbes, choix de verbes (« claim » vs « demonstrate », « herald » vs « observe ») et ruptures de registre. Distinguez le scepticisme froid de l\'hostilité franche, et la sympathie prudente de l\'adhésion aveugle.',
        },
        {
          type: 'purpose',
          title: 'Intention rhétorique et fonction structurelle',
          howToSpot:
            'Les questions demandent pourquoi l\'auteur introduit une anecdote, une analogie, une incise, une concession ou un terme opposé.',
          howToSolve:
            'Dépassez le sujet apparent de l\'expression pour identifier le mouvement argumentatif qu\'elle accomplit face à la phrase voisine : prévenir une objection, dramatiser un paradoxe, restreindre une thèse ou dévoiler un présupposé caché.',
        },
        {
          type: 'vocabulary',
          title: 'Vocabulaire contextuel et nuance figurée',
          howToSpot:
            'Les questions citent un mot ou une expression en contexte et demandent ce qu\'il évoque le plus justement, ciblant souvent des emplois polysémiques ou métaphoriques.',
          howToSolve:
            'Méfiez-vous du sens premier du dictionnaire. Élargissez la lecture à deux phrases, repérez le rôle syntaxique et la charge tonale du terme, puis testez chaque option pour vérifier exactitude propositionnelle et justesse du registre.',
        },
        {
          type: 'reference',
          title: 'Référence anaphorique et discursive',
          howToSpot:
            'Les questions isolent des pronoms ou des noms encapsulants tels que « this asymmetry », « that conceit », « the latter » ou « such diligence ».',
          howToSolve:
            'Remontez à la proposition, à la clause ou à l\'attitude implicite exacte que condense le groupe nominal — et pas seulement au nom grammaticalement compatible le plus proche. Vérifiez nombre/syntaxe et connotation évaluative.',
        },
        {
          type: 'true_false',
          title: 'Vrai/Faux et vérification de précision',
          howToSpot:
            'Les questions demandent quelle affirmation reflète fidèlement — ou contredit / ne concorde pas avec — les assertions du passage.',
          howToSolve:
            'Contrôlez chaque modificateur (« only », « rarely », « invariably », « primarily », « merely ») et chaque lien causal (« because », « thereby », « in order to ») dans chaque option. Les bonnes réponses conservent exactement la nuance épistémique du texte.',
        },
        {
          type: 'logical_next',
          title: 'Continuation logique et trajectoire argumentative',
          howToSpot:
            'Les questions demandent ce qui suivrait le plus logiquement la phrase finale dans le paragraphe ou la proposition suivante.',
          howToSolve:
            'Diagnostiquez la dette précise laissée en suspens par la clôture — une illustration promise, un contre-exemple annoncé, une conséquence inexplorée ou une réserve méthodologique — et choisissez l\'enchaînement structurel le plus rigoureux.',
        },
      ],
      workedExample: {
        title: 'L\'indice bienveillant',
        text: 'Modern rankings of university prestige flatter themselves that they merely hold a mirror to merit, as though the act of measurement left the object measured serenely untouched. In practice, such indices operate less like mirrors than like gravitational fields: once institutional survival hinges on a handful of quantifiable proxies, scholarship bends discreetly toward whatever raises the score. Administrators seldom denounce curiosity outright; rather, they simply reward legible output, leaving the slower, unindexable forms of inquiry to wither without a formal decree.',
        textTr:
          'Les classements modernes du prestige universitaire se flattent de ne tendre qu\'un simple miroir au mérite, comme si l\'acte de mesurer laissait l\'objet mesuré sereinement intact. En pratique, de tels indices fonctionnent moins comme des miroirs que comme des champs gravitationnels : dès lors que la survie institutionnelle dépend d\'une poignée d\'indicateurs quantifiables, la recherche s\'infléchit discrètement vers tout ce qui fait grimper le score. Les administrateurs dénoncent rarement la curiosité de front ; ils se contentent plutôt de récompenser la production lisible, laissant les formes de recherche plus lentes et non indexables s\'étioler sans aucun décret officiel.',
        question:
          'Which statement best captures the rhetorical function of the final sentence?',
        options: [
          'It accuses university administrators of secretly issuing regulations that ban non-quantifiable research.',
          'It illustrates how incentive structures erode certain inquiries indirectly, without requiring overt prohibition.',
          'It concedes that administrators are powerless to alter the scholarly priorities dictated by external rankings.',
          'It contrasts modern quantitative indices with earlier eras in which academic curiosity faced no institutional pressure.',
          'It suggests that slower scholarly methods persist largely because administrators hesitate to evaluate them.',
        ],
        answer:
          'It illustrates how incentive structures erode certain inquiries indirectly, without requiring overt prohibition.',
        walkthrough:
          'L\'expression clé est « seldom denounce curiosity outright; rather, they simply reward legible output, leaving... to wither without a formal decree. » Cela explique directement un mécanisme d\'érosion indirecte, ce qui concorde parfaitement avec la deuxième option. L\'option 1 contredit « without a formal decree » ; l\'option 3 transforme une récompense active en impuissance ; l\'option 4 invente un âge d\'or antérieur jamais mentionné ; et l\'option 5 inverse « wither » en « persist ».',
      },
      keyLinkers: [
        {
          word: 'albeit',
          role: 'Introduit une concession compacte qui limite un nom, un adjectif ou un participe sans le nier.',
          example:
            'The translation preserves the cadence of the original, albeit at the cost of several lexical subtleties.',
          tr: 'La traduction préserve la cadence de l\'original, fût-ce au prix de plusieurs subtilités lexicales.',
        },
        {
          word: 'inasmuch as',
          role: 'Précise le rapport exact ou la cause dans les limites desquels une affirmation nuancée demeure vraie.',
          example:
            'The treaty remains persuasive only inasmuch as both signatories fear the cost of visible defection.',
          tr: 'Le traité ne demeure convaincant que dans la mesure où les deux signataires redoutent le coût d\'une défection visible.',
        },
        {
          word: 'hitherto',
          role: 'Marque la frontière entre une pratique ou un savoir antérieur et un nouvel état de fait.',
          example:
            'Digital collations exposed variants that had hitherto escaped three centuries of conscientious editors.',
          tr: 'Les collations numériques ont révélé des variantes qui avaient jusqu\'alors échappé à trois siècles d\'éditeurs consciencieux.',
        },
        {
          word: 'ipso facto / by the same token',
          role: '« Ipso facto » tire une conséquence directement du fait lui-même ; « by the same token » étend un raisonnement parallèle à un cas symétrique.',
          example:
            'A law is not just ipso facto because a majority enacted it; by the same token, minority dissent guarantees no moral superiority.',
          tr: 'Une loi n\'est pas juste ipso facto parce qu\'une majorité l\'a votée ; selon la même logique, la dissidence minoritaire ne garantit aucune supériorité morale.',
        },
        {
          word: 'paradoxically',
          role: 'Signale un résultat contraire à l\'attente intuitive mais découlant du mécanisme même qui vient d\'être décrit.',
          example:
            'Paradoxically, relentless transparency can deepen opacity by burying decisive facts beneath mountains of trivial filings.',
          tr: 'Paradoxalement, une transparence implacable peut accentuer l\'opacité en enfouissant les faits décisifs sous des montagnes de dossiers insignifiants.',
        },
        {
          word: 'even so',
          role: 'Réaffirme la thèse principale après avoir accordé tout son poids à une objection ou une concession immédiate.',
          example:
            'The archive is undeniably fragmentary and partisan; even so, it supplies our sole contemporaneous window onto the dispute.',
          tr: 'Les archives sont indéniablement fragmentaires et partisanes ; malgré tout, elles constituent notre seule fenêtre contemporaine sur le différend.',
        },
      ],
      commonTraps: [
        {
          trap: 'Confondre un consensus rapporté avec l\'adhésion de l\'auteur',
          wrongApproach:
            'Supposer qu\'une affirmation fluide en ouverture, rédigée dans une prose académique soignée, représente la thèse même de l\'écrivain.',
          rightApproach:
            'Vérifiez si la phrase présente l\'idée comme une vérité admise (« it is axiomatic », « commentators routinely ») avant qu\'un pivot subtil ne la démonte.',
        },
        {
          trap: 'Aplatir des nuances calibrées en absolus',
          wrongApproach:
            'Choisir une option comportant « entirely », « never » ou « solely » parce qu\'elle reprend les noms clés du paragraphe.',
          rightApproach:
            'Comparez mot à mot la force épistémique : les auteurs C2 privilégient « rarely », « chiefly », « scarcely » et « in part », et testent votre capacité à les remarquer.',
        },
        {
          trap: 'Prendre les métaphores structurelles au pied de la lettre',
          wrongApproach:
            'Interpréter une image évocatrice — comme « gravitational field » ou « palimpsest » — comme une affirmation littérale ou un simple ornement.',
          rightApproach:
            'Traduisez la métaphore dans la relation analytique qu\'elle modélise : force, stratification, dissimulation, distorsion ou réciprocité.',
        },
        {
          trap: 'Sur-inférer à partir de connaissances générales plausibles',
          wrongApproach:
            'Accepter une affirmation qui paraît vraie, progressiste ou intellectuellement raffinée dans le monde réel alors que le passage ne la justifie jamais.',
          rightApproach:
            'Ancrez chaque choix dans un segment explicite du paragraphe ; si l\'inférence réclame un jugement de valeur supplémentaire non énoncé, éliminez-la.',
        },
      ],
      proTips: [
        'Lisez lentement la première et la dernière phrase d\'un paragraphe dense avant de parcourir le milieu : les auteurs C2 posent fréquemment une tension initiale et réservent la nuance décisive pour la fin.',
        'Lorsque deux options semblent tout aussi sophistiquées, méfiez-vous de celle qui se borne à recycler le vocabulaire prestigieux du texte : les bonnes réponses reformulent souvent l\'idée de manière abstraite avec des verbes plus simples.',
        'Traitez les points-virgules, les deux-points et les tirets cadratins comme des opérateurs logiques : ils condensent presque toujours un contraste, une exemplification ou une redéfinition incisive sans écrire « however » ou « namely ».',
        'Sur les questions difficiles à cinq choix, rédigez mentalement une étiquette de rejet d\'une ligne pour les quatre options éliminées (trop forte, agent inversé, cause non dite, mauvais référent) avant de valider.',
      ],
    },
  },
};

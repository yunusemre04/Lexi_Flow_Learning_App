export const GRAMMAR_LESSONS_ES = {
  'present-simple-continuous': {
    title: 'Presente Simple y Continuo (Present Simple & Continuous)',
    shortDesc:
      'Contrasta hábitos diarios, hechos y rutinas con acciones que ocurren ahora mismo o de forma temporal.',
    lesson: {
      overview:
        'El inglés utiliza dos tiempos presentes principales para describir el presente. Present Simple habla de hábitos, rutinas, hechos permanentes y horarios que se mantienen ciertos a lo largo del tiempo. Present Continuous describe acciones que están ocurriendo en este preciso momento, situaciones temporales y tendencias que están cambiando actualmente. Saber cuándo usar cada tiempo —y reconocer los stative verbs (verbos de estado) que no suelen llevar -ing— hace que tu expresión oral sea mucho más clara al instante.',
      whenToUse: [
        {
          title: 'Hábitos, rutinas y hechos permanentes (Present Simple)',
          explanation:
            'Usa Present Simple para acciones repetidas, rutinas diarias, verdades generales y situaciones permanentes. Recuerda añadir -s o -es al verbo para he, she e it en oraciones afirmativas.',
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
              tr: 'Mi hermana toma té verde todas las mañanas antes del trabajo.',
            },
            {
              en: 'Water boils at 100 degrees Celsius.',
              tr: 'El agua hierve a 100 grados centígrados.',
            },
            {
              en: 'We live in Izmir and work near the coast.',
              tr: 'Vivimos en Esmirna y trabajamos cerca de la costa.',
            },
          ],
        },
        {
          title: 'Acciones que ocurren ahora mismo (Present Continuous)',
          explanation:
            'Usa Present Continuous (am/is/are + verbo-ing) para actividades que están en curso en el momento exacto en que se habla. Presenta la acción como inacabada y en desarrollo.',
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
              tr: '¡Escucha! Alguien está tocando el violín arriba.',
            },
            {
              en: 'I cannot talk right now because I am driving to the airport.',
              tr: 'No puedo hablar ahora mismo porque estoy conduciendo hacia el aeropuerto.',
            },
            {
              en: 'The kids are doing their homework at the kitchen table.',
              tr: 'Los niños están haciendo sus deberes en la mesa de la cocina.',
            },
          ],
        },
        {
          title: 'Situaciones temporales y tendencias en cambio (Present Continuous)',
          explanation:
            'Aunque la acción no ocurra en este segundo exacto, usa Present Continuous para situaciones de corta duración alrededor del presente o cambios graduales que siguen evolucionando.',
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
              tr: 'Se está quedando con su tía este mes mientras pintan su piso.',
            },
            {
              en: 'Electric cars are becoming more affordable every year.',
              tr: 'Los coches eléctricos se están volviendo más asequibles cada año.',
            },
            {
              en: 'I am reading a fascinating history book these days.',
              tr: 'Estos días estoy leyendo un libro de historia fascinante.',
            },
          ],
        },
        {
          title: 'Verbos de estado (evita -ing para estados)',
          explanation:
            'Los verbos que expresan pensamientos, sentimientos, posesión o sentidos (know, like, love, hate, want, need, believe, understand, belong, own, seem) suelen describir estados más que acciones, por lo que permanecen en Present Simple incluso ahora mismo.',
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
              tr: 'Ahora entiendo claramente las instrucciones.',
            },
            {
              en: 'This backpack belongs to my older brother.',
              tr: 'Esta mochila pertenece a mi hermano mayor.',
            },
            {
              en: 'Do you know where the nearest pharmacy is?',
              tr: '¿Sabes dónde está la farmacia más cercana?',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Present Simple (verbos de acción)',
          affirmative: 'I/You/We/They + V1  |  He/She/It + V1-s/-es',
          negative: "I/You/We/They + don't + V1  |  He/She/It + doesn't + V1",
          question: 'Do + I/you/we/they + V1?  |  Does + he/she/it + V1?',
          example: 'Does Deniz cycle to school? — No, he walks.',
        },
        {
          label: 'Present Simple con "be"',
          affirmative: 'I am  |  He/She/It is  |  You/We/They are + complemento',
          negative: "I'm not  |  isn't  |  aren't + complemento",
          question: 'Am I...?  |  Is he/she/it...?  |  Are you/we/they...?',
          example: 'Are they ready for the quiz? — Yes, they are.',
        },
        {
          label: 'Present Continuous',
          affirmative: 'am / is / are + V-ing',
          negative: "am not / isn't / aren't + V-ing",
          question: 'Am / Is / Are + sujeto + V-ing?',
          example: 'Why is she wearing a heavy coat today?',
        },
      ],
      quickTable: {
        title: 'Present Simple vs Present Continuous de un vistazo',
        headers: ['Uso', 'Tiempo', 'Palabras clave', 'Ejemplo'],
        rows: [
          ['Rutina diaria', 'Present Simple', 'every day, usually', 'She wakes up at 7 a.m.'],
          ['Hecho general', 'Present Simple', 'always, never', 'The Earth orbits the Sun.'],
          ['Acción ahora mismo', 'Present Continuous', 'now, Look!, Listen!', 'He is cooking dinner now.'],
          ['Situación temporal', 'Present Continuous', 'this week, these days', "I'm living in Ankara for a month."],
          ['Tendencia en cambio', 'Present Continuous', 'more and more, nowadays', 'Prices are rising quickly.'],
          ['Estado mental / sentimiento', 'Present Simple', 'know, love, need, want', 'I need your help right now.'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'She work in a hospital downtown.',
          right: 'She works in a hospital downtown.',
          why: 'Los sujetos en tercera persona del singular (he, she, it) requieren -s/-es en el verbo principal en oraciones afirmativas de Present Simple.',
        },
        {
          wrong: "He doesn't likes spicy food.",
          right: "He doesn't like spicy food.",
          why: "Después de does / doesn't, vuelve siempre a la forma base del verbo (like, no likes).",
        },
        {
          wrong: 'I am knowing the answer to this question.',
          right: 'I know the answer to this question.',
          why: 'Know es un verbo de estado que describe un estado mental, por lo que normalmente no se usa en tiempos continuos.',
        },
        {
          wrong: 'Look! The bus coming around the corner.',
          right: 'Look! The bus is coming around the corner.',
          why: 'Present Continuous siempre necesita el verbo auxiliar am, is o are antes de la forma -ing.',
        },
        {
          wrong: 'Are you usually drinking coffee in the morning?',
          right: 'Do you usually drink coffee in the morning?',
          why: 'Usa Do/Does con Present Simple para hábitos y adverbios de frecuencia como usually.',
        },
      ],
      proTips: [
        'Ortografía con he/she/it: los verbos terminados en -ch, -sh, -s, -x o -o añaden -es (watches, goes); consonante + -y cambia a -ies (studies, flies).',
        'Usa "live" para tu hogar permanente ("I live in Bursa") y "am living" para una situación temporal ("I am living in a dorm this semester").',
        '¡Algunos verbos tienen DOS significados! "I have a dog" (posesión = estado) frente a "I am having lunch" (acción = continuo). Del mismo modo, "I think it is great" (opinión) frente a "I am thinking about the exam" (proceso mental).',
        'Coloca los adverbios de frecuencia (always, usually, often, never) ANTES de los verbos principales ("She often reads"), pero DESPUÉS del verbo be ("She is often late").',
      ],
    },
  },

  'past-simple-continuous': {
    title: 'Pasado Simple y Continuo (Past Simple & Continuous)',
    shortDesc:
      'Relata historias pasadas con claridad combinando hechos terminados con acciones en curso de fondo mediante when y while.',
    lesson: {
      overview:
        'Past Simple y Past Continuous trabajan juntos como una cámara de cine al contar historias. Past Simple hace avanzar la narración con acciones terminadas y secuencias que ocurrieron una tras otra. Past Continuous prepara el escenario de fondo con acciones que ya estaban en progreso en un momento concreto del pasado, a menudo interrumpidas por un evento más breve en Past Simple.',
      whenToUse: [
        {
          title: 'Acciones pasadas terminadas y secuencias (Past Simple)',
          explanation:
            'Usa Past Simple para acciones que empezaron y terminaron en un momento conocido del pasado, o para una cadena de eventos que ocurrieron uno detrás de otro.',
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
              tr: 'Terminé mi informe, cerré mi portátil y salí a caminar.',
            },
            {
              en: 'We visited Cappadocia last autumn and took hundreds of photos.',
              tr: 'Visitamos Capadocia el otoño pasado y sacamos cientos de fotos.',
            },
            {
              en: 'Did you hear the thunder around midnight?',
              tr: '¿Oíste el trueno cerca de la medianoche?',
            },
          ],
        },
        {
          title: 'Acciones en curso en un momento concreto del pasado (Past Continuous)',
          explanation:
            'Usa Past Continuous (was/were + verbo-ing) para mostrar que una acción estaba ocurriendo en medio de un momento particular del pasado: había comenzado antes de ese instante y aún no había terminado.',
          signalWords: [
            'at 8 p.m. last night',
            'at that moment',
            'this time yesterday',
            'all evening',
          ],
          examples: [
            {
              en: 'At 9 p.m. yesterday, we were having dinner with our neighbors.',
              tr: 'Ayer a las 9 de la noche estábamos cenando con nuestros vecinos.',
            },
            {
              en: 'What were you doing at this time last Sunday?',
              tr: '¿Qué estabas haciendo a esta hora el domingo pasado?',
            },
            {
              en: 'It was raining softly outside all afternoon.',
              tr: 'Estuvo lloviendo suavemente afuera toda la tarde.',
            },
          ],
        },
        {
          title: 'Acciones interrumpidas con "when" y "while"',
          explanation:
            'Combina una acción de fondo más larga (Past Continuous) con un evento breve que la interrumpe (Past Simple). Por lo general, "while" introduce la acción más larga con -ing, y "when" introduce la acción corta que interrumpe.',
          signalWords: ['while', 'when', 'as', 'suddenly'],
          examples: [
            {
              en: 'While I was walking to the bus stop, I found a silver key.',
              tr: 'Mientras caminaba hacia la parada del autobús, encontré una llave plateada.',
            },
            {
              en: 'They were watching a movie when the electricity went out.',
              tr: 'Estaban viendo una película cuando se fue la luz.',
            },
            {
              en: 'He dropped his phone while he was running up the stairs.',
              tr: 'Se le cayó el teléfono mientras subía corriendo las escaleras.',
            },
          ],
        },
        {
          title: 'Dos acciones paralelas en el pasado',
          explanation:
            'Cuando dos acciones más largas estaban ocurriendo al mismo tiempo en el pasado sin interrumpirse mutuamente, usa Past Continuous en ambas cláusulas unidas por "while".',
          signalWords: ['while', 'at the same time', 'meanwhile'],
          examples: [
            {
              en: 'While my mom was baking bread, my dad was fixing the bicycle.',
              tr: 'Mientras mi mamá horneaba pan, mi papá arreglaba la bicicleta.',
            },
            {
              en: 'The teacher was explaining the chart while students were taking notes.',
              tr: 'El profesor explicaba el gráfico mientras los estudiantes tomaban apuntes.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Past Simple (verbos regulares e irregulares)',
          affirmative: 'Sujeto + V2 (-ed o pasado irregular)',
          negative: "Sujeto + didn't + V1",
          question: 'Did + sujeto + V1?',
          example: "Did she buy the tickets? — No, she didn't have time.",
        },
        {
          label: 'Past Simple con "be"',
          affirmative: 'I/He/She/It was  |  You/We/They were',
          negative: "wasn't  |  weren't",
          question: 'Was I/he/she/it...?  |  Were you/we/they...?',
          example: 'Were the shops open late yesterday? — Yes, they were.',
        },
        {
          label: 'Past Continuous',
          affirmative: 'I/He/She/It was + V-ing  |  You/We/They were + V-ing',
          negative: "wasn't / weren't + V-ing",
          question: 'Was / Were + sujeto + V-ing?',
          example: 'I was not listening when he asked the question.',
        },
      ],
      quickTable: {
        title: 'Patrones de Past Simple vs Past Continuous',
        headers: ['Situación', 'Estructura del tiempo', 'Conector', 'Ejemplo'],
        rows: [
          ['Evento terminado', 'Past Simple (V2)', 'yesterday, ago', 'She called me an hour ago.'],
          ['Serie de eventos', 'Past Simple → Past Simple', 'then, and', 'He stood up and left the room.'],
          ['Acción en hora exacta', 'Past Continuous', 'at 7 p.m., this time yesterday', 'At 7 p.m. I was jogging.'],
          ['Acción interrumpida', 'Past Cont. + Past Simple', 'when', 'I was cooking when you knocked.'],
          ['Acción durante otra', 'Past Simple + Past Cont.', 'while / as', 'My pen broke while I was writing.'],
          ['Dos acciones simultáneas', 'Past Cont. + Past Cont.', 'while', 'She was singing while he was playing guitar.'],
        ],
      },
      commonMistakes: [
        {
          wrong: "I didn't went to the cinema last night.",
          right: "I didn't go to the cinema last night.",
          why: "Después de did o didn't, usa siempre la forma base (go), nunca la forma pasada (went).",
        },
        {
          wrong: 'Did you saw the football match yesterday?',
          right: 'Did you see the football match yesterday?',
          why: 'Las preguntas con Did ya llevan el tiempo pasado, así que el verbo principal permanece en forma base (see).',
        },
        {
          wrong: 'We was waiting for the ferry at noon.',
          right: 'We were waiting for the ferry at noon.',
          why: 'Usa "were" con sujetos plurales (we, you, they); "was" es solo para I, he, she e it.',
        },
        {
          wrong: 'While I walked home, it started to hail.',
          right: 'While I was walking home, it started to hail.',
          why: '"While" introduce una acción de fondo en curso en Past Continuous (was walking), interrumpida por el evento breve (started).',
        },
        {
          wrong: 'I was knowing the road, so we arrived fast.',
          right: 'I knew the road, so we arrived fast.',
          why: 'Los verbos de estado como know, believe y want normalmente se quedan en Past Simple en lugar de Past Continuous.',
        },
      ],
      proTips: [
        'La terminación regular -ed tiene tres sonidos: /t/ tras sonidos sordos (worked, washed), /d/ tras sonidos sonoros (played, lived) e /ɪd/ SOLO tras t o d (wanted, decided).',
        'Prueba rápida para when vs while: pon "while" delante de la acción MÁS LARGA con -ing ("while I was showering") y "when" delante de la interrupción CORTA ("when the bell rang").',
        'Si la oración empieza con la cláusula de when/while, pon una coma entre las dos cláusulas ("When he arrived, we left."). Si va en medio, omite la coma ("We left when he arrived.").',
        'Nunca uses "did" con "was/were" ("Were you tired?", NO "Did you be tired?").',
      ],
    },
  },

  'present-perfect-vs-past': {
    title: 'Presente Perfecto vs Pasado Simple (Present Perfect vs Past Simple)',
    shortDesc:
      'Decide si conectar un evento pasado con el presente o situarlo en un momento pasado ya terminado.',
    lesson: {
      overview:
        'Elegir entre Present Perfect y Past Simple se reduce a una pregunta clave: ¿el periodo de tiempo ha terminado o sigue conectado con el ahora? Usa Past Simple cuando la acción pertenece a un momento pasado cerrado (yesterday, last week, in 2019). Usa Present Perfect cuando el momento exacto no importa, el periodo sigue abierto (today, this year, so far) o el suceso pasado tiene un resultado claro en el presente.',
      whenToUse: [
        {
          title: 'Experiencias de vida y tiempo sin especificar (Present Perfect)',
          explanation:
            'Usa Present Perfect (have/has + V3) para preguntar o hablar sobre experiencias hasta el momento actual sin especificar cuándo ocurrieron.',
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
              tr: '¿Alguna vez has probado el ramen japonés?',
            },
            {
              en: 'She has visited twelve countries so far.',
              tr: 'Ha visitado doce países hasta ahora.',
            },
            {
              en: 'I have never seen such a bright rainbow.',
              tr: 'Nunca he visto un arcoíris tan brillante.',
            },
          ],
        },
        {
          title: 'Expresiones de tiempo pasado terminado (Past Simple)',
          explanation:
            'En cuanto mencionas un momento terminado —incluso hace un segundo o el año pasado— cambia a Past Simple. Present Perfect no puede combinarse con referencias de tiempo pasadas cerradas.',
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
              tr: 'Conocí al Dr. Kaya en una conferencia en 2022.',
            },
            {
              en: 'They bought their first apartment three months ago.',
              tr: 'Compraron su primer piso hace tres meses.',
            },
            {
              en: 'We watched that documentary last Friday night.',
              tr: 'Vimos ese documental el viernes pasado por la noche.',
            },
          ],
        },
        {
          title: 'Resultados presentes y duración inacabada (for, since, yet, already, just)',
          explanation:
            'Usa Present Perfect para acciones que empezaron en el pasado y continúan hoy (for + duración, since + punto de inicio), y para acciones recientes que afectan al presente (just, already, yet).',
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
              tr: 'Vive en Berlín desde 2019.',
            },
            {
              en: 'We have already finished the group presentation.',
              tr: 'Ya hemos terminado la presentación en grupo.',
            },
            {
              en: 'Have you replied to the invitation email yet?',
              tr: '¿Has respondido ya al correo de invitación?',
            },
          ],
        },
        {
          title: 'Abre con Present Perfect, añade detalles con Past Simple',
          explanation:
            'En una conversación natural, los hablantes suelen presentar una noticia o experiencia con Present Perfect y luego cambian a Past Simple en cuanto dan detalles concretos (cuándo, dónde, quién, cómo).',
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
              tr: '¡He perdido mis gafas de sol! Las dejé sobre la mesa de la cafetería.',
            },
            {
              en: 'She has been to Rome twice. She went there in 2018 and 2023.',
              tr: 'Ha estado en Roma dos veces. Fue allí en 2018 y 2023.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Present Perfect',
          affirmative: 'I/You/We/They have + V3  |  He/She/It has + V3',
          negative: "haven't + V3  |  hasn't + V3",
          question: 'Have / Has + sujeto + V3?',
          example: "Has Ozan sent the draft yet? — No, he hasn't finished it.",
        },
        {
          label: 'Present Perfect: for / since / just / already / yet',
          affirmative: 'have/has + just / already + V3  |  ... for 5 years / since 2021',
          negative: "haven't / hasn't + V3 + ... + yet",
          question: 'How long have/has + sujeto + V3?  |  Have/Has ... yet?',
          example: 'How long have you known each other? — Since high school.',
        },
        {
          label: 'Past Simple (contraste)',
          affirmative: 'Sujeto + V2 (tiempo terminado)',
          negative: "Sujeto + didn't + V1",
          question: 'When did + sujeto + V1?',
          example: 'When did you move here? — I moved here five years ago.',
        },
      ],
      quickTable: {
        title: 'Pistas clave: Present Perfect vs Past Simple',
        headers: ['Pista temporal', 'Tiempo', '¿Por qué?', 'Ejemplo'],
        rows: [
          ['ever / never / before', 'Present Perfect', 'Experiencia de vida (sin hora exacta)', 'Have you ever climbed a mountain?'],
          ['for + duración', 'Present Perfect', 'Sigue continuando ahora', "We've worked here for six years."],
          ['since + punto de inicio', 'Present Perfect', 'Empezó entonces, sigue siendo cierto ahora', "She's taught math since 2018."],
          ['yet / already / just', 'Present Perfect', 'Resultado relevante ahora mismo', "I've just made fresh tea."],
          ['yesterday / last night', 'Past Simple', 'Tiempo pasado cerrado', 'He left early yesterday.'],
          ['... ago / in 2015', 'Past Simple', 'Fecha concreta ya terminada', 'They opened the shop in 2015.'],
          ['When did ... ?', 'Past Simple', 'Pregunta por fecha exacta del pasado', 'When did you finish college?'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'I have seen that film yesterday.',
          right: 'I saw that film yesterday.',
          why: '"Yesterday" es una expresión de tiempo pasado terminado, por lo que siempre exige Past Simple, nunca Present Perfect.',
        },
        {
          wrong: 'She has worked at this bank since three years.',
          right: 'She has worked at this bank for three years.',
          why: 'Usa "for" con una duración (three years, two hours) y "since" con un punto de inicio (2022, Monday).',
        },
        {
          wrong: 'He has gone to London twice in his life.',
          right: 'He has been to London twice in his life.',
          why: '"Has been to" significa que alguien visitó un lugar y regresó; "has gone to" significa que sigue allí ahora mismo.',
        },
        {
          wrong: 'I live in this neighborhood since 2020.',
          right: 'I have lived in this neighborhood since 2020.',
          why: 'Las acciones que comenzaron en el pasado y continúan en el presente requieren Present Perfect, no Present Simple.',
        },
        {
          wrong: 'Have you wrote the conclusion yet?',
          right: 'Have you written the conclusion yet?',
          why: 'Present Perfect siempre usa el participio pasado (V3: written), no la forma de Past Simple (V2: wrote).',
        },
      ],
      proTips: [
        'Usa "been to" para viajes completados ("She has been to Tokyo — she loved it") y "gone to" cuando la persona está fuera ahora mismo ("She has gone to Tokyo — she returns on Sunday").',
        'Pregunta "How long have you...?" con Present Perfect para situaciones en curso, y "When did you...?" con Past Simple para momentos iniciales ya terminados.',
        'Para "for" vs "since": si puedes contarlo ("for 2 hours / 3 days / a long time"), elige "for". Si señala un punto en el calendario o reloj ("since 9 a.m. / since June / since I was ten"), elige "since".',
        'Nota: en inglés estadounidense coloquial a veces se usa Past Simple con "just/already/yet" ("Did you eat yet?"), pero la gramática internacional estándar utiliza Present Perfect ("Have you eaten yet?").',
      ],
    },
  },

  'future-forms': {
    title: 'Formas de Futuro (Future Forms)',
    shortDesc:
      'Elige con seguridad entre will, be going to, Present Continuous y Present Simple al hablar del futuro.',
    lesson: {
      overview:
        'El inglés no tiene un único tiempo futuro: elige la forma según CÓMO percibes el evento futuro. Usa "will" para decisiones espontáneas, promesas, ofrecimientos y predicciones basadas en opiniones. Usa "be going to" para planes decididos antes y predicciones apoyadas en evidencia visible. Usa Present Continuous para planes personales confirmados y Present Simple para horarios oficiales y cláusulas temporales de futuro.',
      whenToUse: [
        {
          title: 'Decisiones instantáneas, ofrecimientos, promesas y opiniones (will)',
          explanation:
            'Usa will + verbo base cuando decides hacer algo en el momento exacto de hablar, haces una promesa o un ofrecimiento, o compartes una predicción personal con palabras como think, hope, probably o I am sure.',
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
              tr: 'Esa maleta parece pesada; te la llevo yo.',
            },
            {
              en: "I promise I won't tell anyone your secret.",
              tr: 'Te prometo que no le contaré tu secreto a nadie.',
            },
            {
              en: 'I think our team will win the final match.',
              tr: 'Creo que nuestro equipo ganará el partido final.',
            },
          ],
        },
        {
          title: 'Planes previos y evidencia visible (be going to)',
          explanation:
            'Usa am/is/are going to + verbo base cuando ya decidiste tu plan ANTES de hablar, o cuando puedes VER una prueba clara ahora mismo de que algo está a punto de suceder.',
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
              tr: 'Vamos a volver a pintar el salón el próximo fin de semana.',
            },
            {
              en: 'Look at those dark clouds — it is going to rain soon.',
              tr: 'Mira esas nubes oscuras: va a llover pronto.',
            },
            {
              en: 'She is going to study architecture after high school.',
              tr: 'Va a estudiar arquitectura después del instituto.',
            },
          ],
        },
        {
          title: 'Planes personales fijos (Present Continuous)',
          explanation:
            'Cuando un plan futuro ya está acordado con otra persona, reservado o anotado en tu agenda (a menudo con una hora y un lugar concretos), usa Present Continuous.',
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
              tr: 'Mañana por la tarde me reúno con el Dr. Yilmaz a las 2:30.',
            },
            {
              en: 'They are flying to Lisbon on Monday morning — the tickets are booked.',
              tr: 'Vuelan a Lisboa el lunes por la mañana; los billetes ya están reservados.',
            },
            {
              en: 'We are having dinner with my aunt this Saturday.',
              tr: 'Este sábado cenamos con mi tía.',
            },
          ],
        },
        {
          title: 'Horarios y cláusulas temporales de futuro (Present Simple)',
          explanation:
            'Usa Present Simple para horarios oficiales (trenes, vuelos, clases, películas) Y en cláusulas temporales introducidas por when, as soon as, before, after y until; nunca pongas "will" dentro de esas cláusulas.',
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
              tr: 'El tren de alta velocidad a Eskisehir sale a las 8:15 de la mañana.',
            },
            {
              en: 'I will call you as soon as I arrive at the hotel.',
              tr: 'Te llamaré en cuanto llegue al hotel.',
            },
            {
              en: 'The concert starts at nine, so let us leave early.',
              tr: 'El concierto empieza a las nueve, así que salgamos temprano.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Will (Future Simple)',
          affirmative: "Sujeto + will ('ll) + V1",
          negative: "Sujeto + won't (will not) + V1",
          question: 'Will + sujeto + V1?',
          example: "Will you help me move this desk? — Sure, I'll grab that end.",
        },
        {
          label: 'Be Going To',
          affirmative: 'am / is / are + going to + V1',
          negative: "am not / isn't / aren't + going to + V1",
          question: 'Am / Is / Are + sujeto + going to + V1?',
          example: 'Is he going to buy a hybrid car next year?',
        },
        {
          label: 'Present Continuous y Present Simple para futuro',
          affirmative: 'Plan confirmado: am/is/are + V-ing  |  Horario: V1 / V1-s',
          negative: "isn't / aren't + V-ing  |  doesn't / don't + V1",
          question: 'Are you flying tomorrow?  |  When does the ferry leave?',
          example: "We're leaving once the movie ends at ten.",
        },
      ],
      quickTable: {
        title: '¿Qué forma de futuro debo elegir?',
        headers: ['Situación', 'Forma de futuro', 'Pista clave', 'Ejemplo'],
        rows: [
          ['Decisión instantánea / ofrecimiento', 'will + V1', 'Decidido justo ahora', "I'll answer the door!"],
          ['Promesa / suposición personal', 'will + V1', 'promise, think, probably', "I think she'll love the gift."],
          ['Intención / plan previo', 'be going to + V1', 'Ya planeado antes', "I'm going to learn Spanish."],
          ['Predicción con evidencia', 'be going to + V1', 'Look! Watch out!', "Watch out! You're going to slip."],
          ['Plan confirmado', 'Present Continuous', 'Agenda / hora reservada', "We're meeting at 6 tonight."],
          ['Horario / cláusula temporal', 'Present Simple', 'at 9:00, when, as soon as', 'Text me when you land.'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'I will text you when I will get home.',
          right: 'I will text you when I get home.',
          why: 'Nunca uses "will" dentro de una cláusula temporal de futuro después de when, as soon as, before, after o until; usa Present Simple en su lugar.',
        },
        {
          wrong: 'Look! That stack of books going to fall.',
          right: 'Look! That stack of books is going to fall.',
          why: 'Incluye siempre la forma correcta de "be" (am, is o are) delante de "going to".',
        },
        {
          wrong: 'I think she will to pass the driving test easily.',
          right: 'I think she will pass the driving test easily.',
          why: 'El modal "will" va seguido directamente del infinitivo sin "to" (pass), nunca de "to pass".',
        },
        {
          wrong: 'The train to Izmir will probably leaves at 7:30 every day.',
          right: 'The train to Izmir leaves at 7:30 every day.',
          why: 'Los horarios oficiales recurrentes usan Present Simple ("leaves"). Además, tras "will" siempre va la forma base sin -s.',
        },
        {
          wrong: 'Look at those black clouds — it is raining in five minutes.',
          right: 'Look at those black clouds — it is going to rain in five minutes.',
          why: 'Usa "be going to" para predicciones basadas en evidencia visible, NO Present Continuous (que se usa para planes acordados por personas).',
        },
      ],
      proTips: [
        'Usa la prueba del "momento de decisión": ¿lo decidiste justo ahora mientras hablabas? Elige "will". ¿Ya lo habías decidido antes de esta conversación? Elige "be going to".',
        'Usa la "prueba del calendario": si involucra a otra persona, una reserva o una hora fijada ("meeting Sarah at 5", "flying on Tuesday"), Present Continuous suena más natural.',
        'Después de "when", "before", "after", "until" y "as soon as", usa siempre Present Simple para hablar de eventos futuros ("as soon as the class finishes").',
        '"Gonna" es habitual en el habla rápida informal, sobre todo en películas y canciones, pero escribe siempre "going to" en exámenes, redacciones y correos.',
      ],
    },
  },

  'modal-verbs': {
    title: 'Verbos Modales (Modal Verbs)',
    shortDesc:
      'Domina can, could, must, have to, should, may y might para expresar habilidad, obligación, prohibición, consejo y posibilidad.',
    lesson: {
      overview:
        'Los verbos modales son auxiliares especiales que añaden matices como habilidad, permiso, consejo, obligación o posibilidad a un verbo principal. Los modales puros (can, could, must, should, may, might) nunca añaden -s en tercera persona, nunca usan do/does en preguntas ni negaciones y siempre van seguidos directamente del verbo base sin "to". El semimodal "have to" expresa normas externas y cambia de forma según el tiempo y el sujeto (has to, had to, don\'t have to).',
      whenToUse: [
        {
          title: 'Habilidad y peticiones corteses (can, could)',
          explanation:
            'Usa "can" para la habilidad en el presente y peticiones o permisos informales. Usa "could" para la habilidad general en el pasado y peticiones u ofrecimientos más educados.',
          signalWords: ['now', 'when I was young', 'please', 'Excuse me'],
          examples: [
            { en: 'She can speak three languages fluently.', tr: 'Puede hablar tres idiomas con fluidez.' },
            { en: 'Could you open the window, please?', tr: '¿Podría abrir la ventana, por favor?' },
            { en: 'When he was ten, he could swim across the pool.', tr: 'Cuando tenía diez años, podía nadar de un lado a otro de la piscina.' },
          ],
        },
        {
          title: "Obligación vs ausencia de obligación (must, have to, don't have to)",
          explanation:
            'Usa "must" para una obligación interna fuerte o normas oficiales escritas, y "have to" para obligaciones externas, leyes y deberes pasados o futuros (had to / will have to). Usa "mustn\'t" para decir que algo está estrictamente prohibido, mientras que "don\'t have to" significa que es opcional (no necesario).',
          signalWords: ['mandatory', 'by law', 'forbidden', 'optional', 'rule'],
          examples: [
            { en: 'You must wear a seatbelt in the car.', tr: 'Debes llevar el cinturón de seguridad en el coche.' },
            { en: "Visitors mustn't take photos inside the museum.", tr: 'Los visitantes no deben tomar fotos dentro del museo.' },
            { en: "Tomorrow is Sunday, so I don't have to wake up early.", tr: 'Mañana es domingo, así que no tengo que despertarme temprano.' },
          ],
        },
        {
          title: "Consejos y recomendaciones (should, shouldn't)",
          explanation:
            'Usa "should" o "shouldn\'t" para dar consejos amistosos, compartir una opinión sobre lo correcto o hacer una sugerencia práctica.',
          signalWords: ['I think', 'if you ask me', 'really', 'probably'],
          examples: [
            { en: 'You should see a doctor about that cough.', tr: 'Deberías ir al médico por esa tos.' },
            { en: "We shouldn't leave our bags unattended.", tr: 'No deberíamos dejar nuestras bolsas sin vigilar.' },
            { en: 'Should I bring anything to the dinner party?', tr: '¿Debería llevar algo a la cena?' },
          ],
        },
        {
          title: 'Posibilidad y permiso formal (may, might)',
          explanation:
            'Usa "may" y "might" para hablar de posibilidades inciertas en el presente o futuro. "Might" suele transmitir un poco menos de certeza que "may", y "may" también se usa para pedir permiso de forma formal.',
          signalWords: ['perhaps', 'maybe', 'not sure', 'possibly', 'it looks like'],
          examples: [
            { en: 'Take an umbrella; it might rain later.', tr: 'Lleva paraguas; podría llover más tarde.' },
            { en: 'She may arrive a few minutes late because of traffic.', tr: 'Puede que llegue unos minutos tarde por el tráfico.' },
            { en: 'May I sit here?', tr: '¿Puedo sentarme aquí?' },
          ],
        },
      ],
      structures: [
        {
          label: 'Modales puros (can / could / must / should / may / might)',
          affirmative: 'Sujeto + modal + verbo base (V1)',
          negative: 'Sujeto + modal + not + verbo base (V1)',
          question: 'Modal + sujeto + verbo base (V1)?',
          example: "You should rest today. / You shouldn't work late. / Should I call him?",
        },
        {
          label: 'Semimodal: Have to (presente)',
          affirmative: 'Sujeto + have/has to + verbo base (V1)',
          negative: "Sujeto + don't/doesn't have to + verbo base (V1)",
          question: 'Do/Does + sujeto + have to + verbo base (V1)?',
          example: "He has to wear a badge. / He doesn't have to stay late. / Does he have to sign?",
        },
        {
          label: 'Obligación en el pasado (had to)',
          affirmative: 'Sujeto + had to + verbo base (V1)',
          negative: "Sujeto + didn't have to + verbo base (V1)",
          question: 'Did + sujeto + have to + verbo base (V1)?',
          example: "We had to wait outside. / We didn't have to pay. / Did you have to leave early?",
        },
      ],
      quickTable: {
        title: 'Guía rápida de significados modales',
        headers: ['Modal', 'Función principal', 'Significado en negativo', 'Ejemplo'],
        rows: [
          ['can', 'Habilidad / petición informal', "cannot / can't (no poder / no permitido)", 'I can drive a manual car.'],
          ['could', 'Habilidad pasada / petición cortés', "couldn't (incapacidad pasada)", 'Could you repeat that, please?'],
          ['must', 'Obligación fuerte / norma', "mustn't (estrictamente prohibido)", "You mustn't park near the exit."],
          ['have to', 'Norma externa / necesidad', "don't have to (no necesario)", 'She has to finish by Friday.'],
          ['should', 'Consejo / mejor opción', "shouldn't (mala idea)", 'You should drink more water.'],
          ['may', 'Posibilidad / permiso formal', 'may not (posible que no / no permitido)', 'May I ask a quick question?'],
          ['might', 'Posibilidad menos segura', 'might not (posible que no)', 'He might join us tonight.'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'She must to leave early today.',
          right: 'She must leave early today.',
          why: 'Los modales puros (can, could, must, should, may, might) nunca van seguidos de "to". Solo el semimodal "have to" utiliza "to".',
        },
        {
          wrong: 'He cans play the guitar very well.',
          right: 'He can play the guitar very well.',
          why: 'Los modales puros nunca añaden -s en la tercera persona del singular (he/she/it).',
        },
        {
          wrong: "It's free, so you mustn't buy a ticket.",
          right: "It's free, so you don't have to buy a ticket.",
          why: '"Mustn\'t" significa que algo está prohibido. Usa "don\'t have to" para indicar que algo no es necesario o es opcional.',
        },
        {
          wrong: 'Yesterday I must finish the report before noon.',
          right: 'Yesterday I had to finish the report before noon.',
          why: '"Must" no tiene forma de pasado para obligación. Usa "had to" al hablar de una necesidad pasada.',
        },
        {
          wrong: 'Do you can help me with this box?',
          right: 'Can you help me with this box?',
          why: 'Los modales puros forman preguntas invirtiendo el modal y el sujeto; nunca añadas "do/does/did".',
        },
      ],
      proTips: [
        'Para distinguir "mustn\'t" de "don\'t have to", pregúntate: "¿Me meteré en problemas si hago esto?" Si la respuesta es sí, usa "mustn\'t". Si es no, usa "don\'t have to".',
        'Evita usar "maybe" y "might" juntos en la misma cláusula (di "It might snow", no "Maybe it might snow") para que tu inglés suene más natural.',
        'En preguntas con "may", "May I...?" suena educado y formal; "Can I...?" es natural entre amigos, y "Could I...?" funciona bien en casi cualquier situación.',
        'Recuerda que no existe una forma futura directa de "can" o "must": usa "will be able to" y "will have to" para expresar habilidad u obligación futura.',
      ],
    },
  },

  'articles-quantifiers': {
    title: 'Artículos y Cuantificadores (Articles & Quantifiers)',
    shortDesc:
      'Aprende cuándo usar a, an, the o ningún artículo, y elige con precisión entre some, any, much, many, a few y a little.',
    lesson: {
      overview:
        'Los artículos (a, an, the y el artículo cero) indican al oyente si un sustantivo es general, se menciona por primera vez o es específico y ya conocido. Los cuantificadores (some, any, much, many, a few, a little) expresan cantidades y dependen de si el sustantivo es contable o incontable. Dominar las reglas de sonido ("an hour", "a university") y la contabilidad ("much advice", "many books") evita algunos de los errores más frecuentes en inglés.',
      whenToUse: [
        {
          title: 'Artículos indefinidos (a / an): sonido, no ortografía',
          explanation:
            'Usa "a" o "an" solo con sustantivos contables en singular al hablar de algo no específico o mencionado por primera vez. Elige "a" ante un SONIDO consonántico y "an" ante un SONIDO vocálico.',
          signalWords: ['first mention', 'one of many', 'jobs', 'per/every'],
          examples: [
            { en: 'She bought a university sweatshirt and an umbrella.', tr: 'Compró una sudadera de la universidad y un paraguas.' },
            { en: 'He waited for an hour outside the clinic.', tr: 'Esperó durante una hora fuera de la clínica.' },
            { en: 'My cousin is an engineer in Berlin.', tr: 'Mi primo es ingeniero en Berlín.' },
          ],
        },
        {
          title: 'Artículo definido (the) vs artículo cero (Ø)',
          explanation:
            'Usa "the" cuando tanto el hablante como el oyente saben de qué elemento exacto se habla, en la segunda mención, con objetos únicos (the sun), superlativos e instrumentos musicales. NO uses artículo (artículo cero) con sustantivos plurales o incontables en sentido general, ni con deportes, idiomas y la mayoría de los países.',
          signalWords: ['second mention', 'only one', 'superlatives (the best)', 'general plurals'],
          examples: [
            { en: 'I saw a cat in the garden. The cat looked very sleepy.', tr: 'Vi un gato en el jardín. El gato parecía muy somnoliento.' },
            { en: 'Music helps me focus while I study.', tr: 'La música me ayuda a concentrarme mientras estudio.' },
            { en: 'They traveled to Japan after visiting the United Kingdom.', tr: 'Viajaron a Japón después de visitar el Reino Unido.' },
          ],
        },
        {
          title: 'Some vs Any y Much vs Many',
          explanation:
            'Usa "some" en oraciones afirmativas y en ofrecimientos o peticiones corteses; usa "any" en negaciones y preguntas generales. Usa "many" con sustantivos contables en plural y "much" con sustantivos incontables (especialmente en negaciones y preguntas), mientras que "a lot of" funciona cómodamente con ambos.',
          signalWords: ['Would you like...?', 'Do you have...?', 'not much', 'how many'],
          examples: [
            { en: 'Would you like some coffee?', tr: '¿Le gustaría un poco de café?' },
            { en: "We don't have any milk left in the fridge.", tr: 'No nos queda nada de leche en la nevera.' },
            { en: 'How many emails do you receive every day?', tr: '¿Cuántos correos electrónicos recibes cada día?' },
          ],
        },
        {
          title: 'A Few / Few vs A Little / Little',
          explanation:
            'Usa "a few" / "few" con sustantivos contables en plural y "a little" / "little" con sustantivos incontables. Añadir "a" aporta un matiz positivo ("una pequeña cantidad, suficiente"), mientras que omitir "a" da un matiz negativo ("casi nada, insuficiente").',
          signalWords: ['a small number', 'some enough', 'almost none', 'hardly any'],
          examples: [
            { en: 'I have a few close friends who live nearby.', tr: 'Tengo unos pocos amigos cercanos que viven cerca.' },
            { en: 'We still have a little time before the bus arrives.', tr: 'Todavía tenemos un poco de tiempo antes de que llegue el autobús.' },
            { en: 'Very few people attended the early lecture.', tr: 'Muy poca gente asistió a la clase de primera hora.' },
          ],
        },
      ],
      structures: [
        {
          label: 'Sustantivos contables en plural (books, ideas, emails)',
          affirmative: 'some / a lot of / many / a few + sustantivo plural',
          negative: 'not any / not many / few + sustantivo plural',
          question: 'Are there any / How many + sustantivo plural?',
          example: "She has a few questions. / We don't have many chairs. / How many chairs are there?",
        },
        {
          label: 'Sustantivos incontables (water, advice, traffic, money)',
          affirmative: 'some / a lot of / a little + sustantivo incontable',
          negative: 'not any / not much / little + sustantivo incontable',
          question: 'Is there any / How much + sustantivo incontable?',
          example: "He gave me some useful advice. / There isn't much sugar left. / How much time do we have?",
        },
        {
          label: 'Elección de artículo (sustantivo contable singular)',
          affirmative: 'a / an + sustantivo (general, primera mención) | the + sustantivo (específico)',
          negative: 'not a / an + sustantivo | not the + sustantivo',
          question: 'Do you have a / an + sustantivo? | Where is the + sustantivo?',
          example: 'I need a pen. / Pass me the blue pen on the desk.',
        },
      ],
      quickTable: {
        title: 'Artículos y cuantificadores de un vistazo',
        headers: ['Palabra', 'Tipo de sustantivo', 'Significado / matiz principal', 'Ejemplo'],
        rows: [
          ['a / an', 'Contable singular', 'No específico (regla de sonido)', 'a uniform, an honest man'],
          ['the', 'Cualquier sustantivo específico', 'Conocido, único o segunda mención', 'the moon, the tallest building'],
          ['Ø (ninguno)', 'Plural / incontable', 'Ideas generales, deportes, idiomas', 'Coffee keeps me awake.'],
          ['some', 'Plural / incontable', 'Afirmativas, ofrecimientos/peticiones', 'Can I have some water?'],
          ['any', 'Plural / incontable', 'Negativas y preguntas generales', 'Is there any bread left?'],
          ['many', 'Contable plural', 'Gran número (sobre todo preg. / neg.)', "There aren't many seats."],
          ['much', 'Incontable', 'Gran cantidad (sobre todo preg. / neg.)', 'How much luggage do you have?'],
          ['a few / a little', 'Contable / incontable', 'Pequeña cantidad pero positiva / suficiente', 'a few minutes, a little salt'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'He is studying at an university in London.',
          right: 'He is studying at a university in London.',
          why: '"University" empieza con un sonido consonántico /j/ ("yoo"), así que lleva "a", no "an". Elige según el sonido, no la ortografía.',
        },
        {
          wrong: 'Thank you for giving me an useful advice.',
          right: 'Thank you for giving me some useful advice.',
          why: '"Advice" es incontable en inglés: nunca uses "a/an" ni añadas "-s" ("advices").',
        },
        {
          wrong: 'How many money do you need for the trip?',
          right: 'How much money do you need for the trip?',
          why: '"Money" es incontable. Usa "much" para dinero y "many" para unidades contables como dólares o monedas.',
        },
        {
          wrong: 'I love the dogs because they are loyal animals.',
          right: 'I love dogs because they are loyal animals.',
          why: 'Al hablar de sustantivos plurales en sentido general, no se usa "the".',
        },
        {
          wrong: 'There are a little students waiting outside.',
          right: 'There are a few students waiting outside.',
          why: '"Students" es un sustantivo contable plural, así que usa "a few" en lugar de "a little".',
        },
      ],
      proTips: [
        'Cuidado con los incontables clásicos que parecen contables en otros idiomas: information, advice, furniture, luggage, news, homework, traffic y equipment.',
        'Prueba "a" vs "an" en voz alta: si tu boca hace un sonido de "y" o "w" (a European city, a one-way ticket), usa "a"; si la letra es muda antes de un sonido vocálico (an hour, an honest answer), usa "an".',
        'Aunque "some" suele usarse en afirmativas, es la opción cortés y natural en ofrecimientos y peticiones: "Would you like some tea?" suena más amable que "any tea".',
        'Usa "a lot of" siempre que quieras un cuantificador seguro y natural en afirmativas: funciona tanto con contables plurales como con incontables.',
      ],
    },
  },

  prepositions: {
    title: 'Preposiciones: Tiempo, Lugar y Movimiento (Prepositions)',
    shortDesc:
      'Mejora tu precisión con in, on y at para tiempo y lugar, además de preposiciones clave de movimiento como into, across, through y towards.',
    lesson: {
      overview:
        'Las preposiciones conectan los sustantivos con información de tiempo, lugar y dirección. Tanto para el tiempo como para el lugar, el inglés sigue una pirámide muy útil de lo amplio ("in") a lo medio ("on") y lo exacto ("at"). Las preposiciones de movimiento muestran cómo cambia de posición alguien o algo: entrar ("into"), cruzar una superficie plana ("across"), atravesar el interior de un túnel o bosque ("through") o moverse sin preposición delante de "home".',
      whenToUse: [
        {
          title: 'Preposiciones de tiempo: IN, ON, AT (y sin preposición)',
          explanation:
            'Usa "in" para periodos largos y partes del día (meses, años, estaciones, in the morning). Usa "on" para días y fechas (on Monday, on June 5th, on Friday night). Usa "at" para horas exactas y puntos concretos (at 7:30, at midnight, at night). NO uses preposición delante de this, next, last, every, yesterday o tomorrow.',
          signalWords: ['in 2026', 'on Tuesday', 'at noon', 'next week (no prep)'],
          examples: [
            { en: 'The conference starts at 9:00 a.m. on Thursday.', tr: 'La conferencia empieza el jueves a las 9:00 de la mañana.' },
            { en: 'We usually travel to the coast in July.', tr: 'Normalmente viajamos a la costa en julio.' },
            { en: "Let's meet again next Friday.", tr: 'Volvamos a vernos el próximo viernes.' },
          ],
        },
        {
          title: 'Preposiciones de lugar: IN, ON, AT',
          explanation:
            'Usa "in" para espacios cerrados, habitaciones, ciudades, países, coches y taxis. Usa "on" para superficies, pisos/plantas, calles, pantallas y transporte público (on the bus, on the train). Usa "at" para puntos exactos, eventos, direcciones completas con número y frases fijas como "at home", "at work" y "at the bus stop".',
          signalWords: ['in Istanbul', 'on the table', 'at the station', 'in a taxi'],
          examples: [
            { en: 'Your keys are on the kitchen counter.', tr: 'Tus llaves están en la encimera de la cocina.' },
            { en: 'I left my jacket in the car.', tr: 'Dejé mi chaqueta en el coche.' },
            { en: 'She is waiting for us at the main entrance.', tr: 'Nos está esperando en la entrada principal.' },
          ],
        },
        {
          title: 'Preposiciones de movimiento',
          explanation:
            'Usa "to" para destinos (excepto "go home"), "into" al entrar en un espacio cerrado, "out of" al salir, "across" para ir de un lado a otro de una superficie plana, "through" para moverse por el interior de un espacio en 3D (un túnel, una multitud o un bosque) y "along" para seguir una línea como una carretera o un río.',
          signalWords: ['walk into', 'swim across', 'drive through', 'walk along'],
          examples: [
            { en: 'The cat jumped into the cardboard box.', tr: 'El gato saltó dentro de la caja de cartón.' },
            { en: 'They walked across the bridge to reach the old town.', tr: 'Caminaron por el puente hasta el otro lado para llegar al casco antiguo.' },
            { en: 'The train passed through a long mountain tunnel.', tr: 'El tren pasó por un largo túnel de montaña.' },
          ],
        },
        {
          title: 'Duración y plazos límite (for, since, during, by, until)',
          explanation:
            'Usa "for" con una duración (for two weeks), "since" con un punto de inicio (since 2021) y "during" con un evento o periodo nombrado (during the meeting). Usa "by" para una fecha límite (en o antes de ese momento) y "until" para una acción que continúa hasta un punto en que se detiene.',
          signalWords: ['for 3 hours', 'since Monday', 'during class', 'by Friday', 'until 6 p.m.'],
          examples: [
            { en: 'Please submit the form by Friday afternoon.', tr: 'Por favor, entregue el formulario antes del viernes por la tarde.' },
            { en: "The library stays open until nine o'clock.", tr: 'La biblioteca permanece abierta hasta las nueve.' },
            { en: 'She fell asleep during the movie.', tr: 'Se quedó dormida durante la película.' },
          ],
        },
      ],
      structures: [
        {
          label: 'La pirámide temporal IN → ON → AT',
          affirmative: 'IN (meses/años/estaciones/morning) | ON (días/fechas) | AT (horas exactas/night)',
          negative: 'SIN preposición con: this / next / last / every / tomorrow / yesterday',
          question: 'When / What time does the event start?',
          example: 'in winter / in the evening | on Monday morning / on April 2nd | at 6:30 / at midnight',
        },
        {
          label: 'Lugar: cerrado vs superficie vs punto',
          affirmative: 'IN (caja, habitación, ciudad, coche) | ON (pared, suelo, bus, tren) | AT (esquina, puerta, evento)',
          negative: 'Di "arrive at" (lugar/edificio) o "arrive in" (ciudad/país), NO "arrive to".',
          question: 'Where are you? / Where did you leave it?',
          example: 'in Izmir / on the second floor / at the airport',
        },
        {
          label: 'Verbos de movimiento + preposición',
          affirmative: 'Sujeto + verbo de movimiento + into / out of / across / through / along / towards + sustantivo',
          negative: 'NO uses "to" delante de "home": go home, drive home, arrive home.',
          question: 'Where did they run / walk / drive?',
          example: 'She walked along the river and went straight home.',
        },
      ],
      quickTable: {
        title: 'Hoja de referencia rápida de preposiciones',
        headers: ['Categoría', 'Preposición', 'Idea central', 'Ejemplos'],
        rows: [
          ['Tiempo', 'in', 'Periodos largos y partes del día', 'in May, in 2025, in the afternoon'],
          ['Tiempo', 'on', 'Días y fechas concretas', 'on Sunday, on July 4th, on my birthday'],
          ['Tiempo', 'at', 'Horas y puntos exactos', 'at 8:15, at noon, at night, at midnight'],
          ['Lugar', 'in', 'Interior / área delimitada / coche', 'in the bag, in Rome, in a taxi'],
          ['Lugar', 'on', 'Superficie / planta / transporte público', 'on the desk, on the bus, on the wall'],
          ['Lugar', 'at', 'Punto / estación / dirección / evento', 'at the door, at work, at the concert'],
          ['Movimiento', 'across', 'Superficie plana de lado a lado', 'walk across the street / bridge'],
          ['Movimiento', 'through', 'Espacio en 3D (entrada y salida)', 'drive through the tunnel / park'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'Our flight leaves in Monday morning.',
          right: 'Our flight leaves on Monday morning.',
          why: 'Cuando una parte del día acompaña al nombre de un día concreto ("Monday morning"), usa "on", no "in".',
        },
        {
          wrong: 'After the exam, I am going to go to home.',
          right: 'After the exam, I am going to go home.',
          why: '"Home" funciona como un adverbio de dirección tras verbos de movimiento, así que nunca pongas "to" delante.',
        },
        {
          wrong: 'We finally arrived to the hotel at midnight.',
          right: 'We finally arrived at the hotel at midnight.',
          why: 'Usa "arrive at" para edificios/lugares y "arrive in" para ciudades/países; nunca "arrive to".',
        },
        {
          wrong: "Let's meet in the next Tuesday.",
          right: "Let's meet next Tuesday.",
          why: 'Nunca uses "in", "on" o "at" delante de "next", "last", "this" o "every".',
        },
        {
          wrong: 'She dropped her phone on the taxi.',
          right: 'She dropped her phone in the taxi.',
          why: 'Usa "in" para vehículos pequeños cerrados en los que te sientas dentro (car, taxi, van), y "on" para transporte público más grande por el que puedes caminar (bus, train, plane).',
        },
      ],
      proTips: [
        'Usa el truco de "ponerse de pie y caminar" para el transporte: si puedes caminar por un pasillo (bus, train, plane, ship), usa "on"; si entras directamente a sentarte (car, taxi), usa "in".',
        'Imagina "across" como una superficie plana (una calle, un río, un campo) y "through" como un tubo o túnel (una tubería, árboles, una puerta, una multitud).',
        'Di "at night" (no "in the night" para hábitos generales), aunque morning, afternoon y evening usen "in the...".',
        'Con "by" vs "until": "by 5 p.m." significa terminar a las 5 p.m. o antes (plazo límite); "until 5 p.m." significa seguir haciendo la acción de forma continua hasta las 5 p.m.',
      ],
    },
  },

  conditionals: {
    title: 'Condicionales: Zero, 1st, 2nd y 3rd (Conditionals)',
    shortDesc:
      'Expresa hechos, posibilidades reales futuras, situaciones imaginarias presentes y arrepentimientos pasados con las cuatro cláusulas con if.',
    lesson: {
      overview:
        'Las oraciones condicionales conectan una condición (cláusula con "if") con un resultado (cláusula principal). El inglés las organiza en cuatro patrones clásicos según cuán real sea la situación y cuándo ocurra: Zero (siempre cierto), First (futuro real), Second (presente o futuro imaginario) y Third (pasado imposible o arrepentimiento). Una regla de oro se aplica a los cuatro tipos: nunca pongas "will" ni "would" dentro de la propia cláusula con "if".',
      whenToUse: [
        {
          title: 'Condicional Cero — Hechos, normas y hábitos',
          explanation:
            'Usa Zero Conditional para verdades científicas, resultados automáticos y rutinas que son siempre ciertas cada vez que ocurre la condición. A menudo puedes sustituir "if" por "when".',
          signalWords: ['always', 'whenever', 'every time', 'if/when'],
          examples: [
            { en: 'If you heat ice, it melts.', tr: 'Si calientas el hielo, se derrite.' },
            { en: "If I drink coffee after 6 p.m., I can't sleep.", tr: 'Si tomo café después de las 6 de la tarde, no puedo dormir.' },
            { en: "Plants die if they don't get enough sunlight.", tr: 'Las plantas mueren si no reciben suficiente luz solar.' },
          ],
        },
        {
          title: 'Primer Condicional — Posibilidades reales en el futuro',
          explanation:
            'Usa First Conditional para situaciones realistas en el futuro y sus resultados probables. Pon Present Simple en la cláusula con "if" y "will / won\'t / can / may" (o un imperativo) en la cláusula de resultado. "Unless" significa "if ... not" (a menos que).',
          signalWords: ['tomorrow', 'later', 'next week', 'unless', 'as soon as'],
          examples: [
            { en: 'If it rains tomorrow, we will cancel the picnic.', tr: 'Si llueve mañana, cancelaremos el pícnic.' },
            { en: "She won't catch the train unless she leaves now.", tr: 'No cogerá el tren a menos que salga ahora.' },
            { en: 'Call me if you need any help with the luggage.', tr: 'Llámame si necesitas ayuda con el equipaje.' },
          ],
        },
        {
          title: 'Segundo Condicional — Presente o futuro irreal o imaginario',
          explanation:
            'Usa Second Conditional para situaciones hipotéticas, poco probables o imposibles en el presente o el futuro, y para dar consejos ("If I were you..."). Usa Past Simple en la cláusula con "if" y "would / could / might + V1" en la cláusula de resultado.',
          signalWords: ['If I were you', 'imagine', 'right now (unreal)', 'dream'],
          examples: [
            { en: 'If I had more free time, I would learn Japanese.', tr: 'Si tuviera más tiempo libre, aprendería japonés.' },
            { en: 'If I were you, I would accept that job offer.', tr: 'Si yo fuera tú, aceptaría esa oferta de trabajo.' },
            { en: 'What would you do if you found a wallet on the bus?', tr: '¿Qué harías si encontraras una cartera en el autobús?' },
          ],
        },
        {
          title: 'Tercer Condicional — Pasado imaginario y arrepentimientos',
          explanation:
            'Usa Third Conditional para imaginar un resultado pasado diferente, algo imposible de cambiar ahora, como un arrepentimiento o un alivio. Usa Past Perfect ("had + V3") en la cláusula con "if" y "would/could/might have + V3" en la cláusula de resultado.',
          signalWords: ['yesterday', 'last year', 'regret', 'if only', 'back then'],
          examples: [
            { en: "If we had left earlier, we wouldn't have missed the flight.", tr: 'Si hubiéramos salido antes, no habríamos perdido el vuelo.' },
            { en: 'She would have passed the exam if she had studied harder.', tr: 'Habría aprobado el examen si hubiera estudiado más duro.' },
            { en: "If they hadn't warned us, we might have taken the wrong road.", tr: 'Si no nos hubieran avisado, quizá habríamos tomado el camino equivocado.' },
          ],
        },
      ],
      structures: [
        {
          label: 'Zero y First Conditional (real)',
          affirmative: 'Zero: If + V1, V1  |  First: If + V1, will + V1',
          negative: "If + don't/doesn't + V1, won't + V1",
          question: 'Will + sujeto + V1 + if + sujeto + V1?',
          example: 'If you press this button, the screen turns on. / If she studies, she will pass.',
        },
        {
          label: 'Second Conditional (presente/futuro imaginario)',
          affirmative: 'If + V2 (o were), would/could/might + V1',
          negative: "If + didn't + V1 (o weren't), wouldn't + V1",
          question: 'Would + sujeto + V1 + if + sujeto + V2?',
          example: 'If I lived by the sea, I would swim every morning.',
        },
        {
          label: 'Third Conditional (pasado imaginario)',
          affirmative: 'If + had + V3, would/could/might + have + V3',
          negative: "If + hadn't + V3, wouldn't + have + V3",
          question: 'Would + sujeto + have + V3 + if + sujeto + had + V3?',
          example: "If he had saved the file, he wouldn't have lost his work.",
        },
      ],
      quickTable: {
        title: 'Los cuatro condicionales comparados',
        headers: ['Tipo', 'Tiempo en la cláusula If', 'Cláusula de resultado', 'Realidad / momento'],
        rows: [
          ['Zero', 'Present Simple (V1)', 'Present Simple (V1)', 'Siempre cierto (hechos, normas)'],
          ['First (1st)', 'Present Simple (V1)', 'will / can / may + V1', 'Futuro real y probable'],
          ['Second (2nd)', 'Past Simple (V2 / were)', 'would / could / might + V1', 'Presente o futuro imaginario'],
          ['Third (3rd)', 'Past Perfect (had + V3)', 'would / could / might + have + V3', 'Pasado imaginario / arrepentimiento'],
          ['Unless (= if not)', 'Verbo afirmativo tras unless', 'will / would + V1', 'Condición negativa sin "not"'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'If it will snow tomorrow, the schools will close.',
          right: 'If it snows tomorrow, the schools will close.',
          why: 'En First Conditional, NUNCA pongas "will" dentro de la cláusula con "if". Usa Present Simple después de "if".',
        },
        {
          wrong: 'If I would have a car, I would drive to work.',
          right: 'If I had a car, I would drive to work.',
          why: 'En Second Conditional, usa Past Simple ("had") en la cláusula con "if", nunca "would + verbo".',
        },
        {
          wrong: 'If you had told me, I would help you yesterday.',
          right: 'If you had told me, I would have helped you yesterday.',
          why: 'En Third Conditional, la cláusula de resultado sobre el pasado debe usar "would have + V3", no "would + V1".',
        },
        {
          wrong: "You won't succeed unless you don't try harder.",
          right: "You won't succeed unless you try harder.",
          why: '"Unless" ya significa "if ... not" (a menos que). Añadir "don\'t" crea una doble negación e invierte el significado.',
        },
        {
          wrong: 'If I was you, I would apologize right away.',
          right: 'If I were you, I would apologize right away.',
          why: 'En inglés escrito estándar y en exámenes, usa siempre el subjuntivo "were" en la expresión de consejo "If I were you".',
        },
      ],
      proTips: [
        'Usa coma SOLO cuando la cláusula con "if" va primero ("If it rains, we\'ll stay home."). Quita la coma cuando la cláusula principal va primero ("We\'ll stay home if it rains.").',
        'Distingue entre "would" y "had" en las contracciones: "\'d + V1" significa "would" (I\'d go), mientras que "\'d + V3" significa "had" (If I\'d gone).',
        'Para diferenciar rápido el 2nd y el 3rd Conditional, mira la palabra de tiempo: "now / tomorrow" imaginario → 2nd Conditional; "yesterday / last year" imaginario → 3rd Conditional.',
        'Puedes sustituir "would" por "could" (habilidad/posibilidad) o "might" (incertidumbre) tanto en 2nd como en 3rd Conditional para añadir matices.',
      ],
    },
  },

  'passive-voice': {
    title: 'Voz Pasiva (Passive Voice)',
    shortDesc:
      'Centra la atención en la acción y en quien la recibe con be + participio pasado en distintos tiempos y modales.',
    lesson: {
      overview:
        'Usa la voz pasiva cuando la acción o la persona/cosa que la recibe importa más que quién la realizó. Forma la pasiva con el tiempo adecuado del verbo "be" seguido del participio pasado (V3). Cuando el agente (quien realiza la acción) es importante o sorprendente, introdúcelo con "by" al final de la cláusula.',
      whenToUse: [
        {
          title: 'Agente desconocido o sin importancia',
          explanation:
            'Elige la voz pasiva cuando no sabes quién realizó la acción, cuando es obvio por el contexto o cuando quien la hace simplemente no importa.',
          signalWords: ['someone', 'people', 'police', 'in general', 'usually', 'every year'],
          examples: [
            {
              en: 'My bicycle was stolen outside the train station last night.',
              tr: 'Me robaron la bicicleta fuera de la estación de tren anoche.',
            },
            {
              en: 'Spanish is spoken in more than twenty countries.',
              tr: 'El español se habla en más de veinte países.',
            },
            {
              en: 'All parcels are delivered before 5 p.m. on weekdays.',
              tr: 'Todos los paquetes se entregan antes de las 17:00 entre semana.',
            },
          ],
        },
        {
          title: 'Escritura formal, científica y periodística',
          explanation:
            'Los informes académicos, titulares de noticias, avisos oficiales e instrucciones técnicas prefieren la pasiva porque suena objetiva y mantiene el foco en los hechos y procesos.',
          signalWords: ['according to', 'research', 'official notice', 'required', 'prohibited', 'discovered'],
          examples: [
            {
              en: 'The samples were heated to 80 degrees Celsius for ten minutes.',
              tr: 'Las muestras se calentaron a 80 grados centígrados durante diez minutos.',
            },
            {
              en: 'Smoking is not permitted inside the terminal building.',
              tr: 'No está permitido fumar dentro del edificio de la terminal.',
            },
            {
              en: 'Three new species have been discovered in the rain forest.',
              tr: 'Se han descubierto tres nuevas especies en la selva tropical.',
            },
          ],
        },
        {
          title: 'Destacar al receptor (con "by")',
          explanation:
            'Empieza por la persona, el objeto o la obra que quieres enfatizar y añade "by + agente" cuando nombrar al creador o la causa aporta información esencial.',
          signalWords: ['by', 'designed by', 'written by', 'built by', 'invented by'],
          examples: [
            {
              en: 'This historic bridge was designed by a local architect in 1924.',
              tr: 'Este puente histórico fue diseñado por un arquitecto local en 1924.',
            },
            {
              en: 'The novel was translated into Turkish by an award-winning poet.',
              tr: 'La novela fue traducida al turco por un poeta galardonado.',
            },
            {
              en: 'The power outage was caused by a severe winter storm.',
              tr: 'El corte de luz fue causado por una fuerte tormenta invernal.',
            },
          ],
        },
        {
          title: 'Pasivas continuas, perfectas y modales',
          explanation:
            'Combina la voz pasiva con formas continuas ("being + V3"), perfectas ("been + V3") o verbos modales ("modal + be + V3") para expresar acciones en progreso, resultados recientes, normas o posibilidades.',
          signalWords: ['right now', 'currently', 'already', 'yet', 'must', 'should', 'can'],
          examples: [
            {
              en: 'The main road is being resurfaced this week, so expect delays.',
              tr: 'La carretera principal se está asfaltando de nuevo esta semana, así que se esperan retrasos.',
            },
            {
              en: 'The safety form must be signed before you enter the lab.',
              tr: 'El formulario de seguridad debe firmarse antes de entrar en el laboratorio.',
            },
            {
              en: 'The flight had already been delayed twice before we arrived.',
              tr: 'El vuelo ya se había retrasado dos veces antes de que llegáramos.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Pasiva simple (presente / pasado)',
          affirmative: 'Sujeto + am/is/are (was/were) + V3',
          negative: 'Sujeto + am/is/are (was/were) + not + V3',
          question: 'Am/Is/Are (Was/Were) + Sujeto + V3?',
          example: 'The orders are packed carefully. / Were the tickets sent yesterday?',
        },
        {
          label: 'Pasiva continua y perfecta',
          affirmative: 'Sujeto + is/was being + V3  |  has/have/had been + V3',
          negative: 'Sujeto + is/was not being + V3  |  has/have/had not been + V3',
          question: 'Is/Was + Sujeto + being + V3?  |  Has/Have/Had + Sujeto + been + V3?',
          example: 'The roof is being fixed. / Has the contract been signed yet?',
        },
        {
          label: 'Pasiva modal',
          affirmative: 'Sujeto + modal + be + V3',
          negative: 'Sujeto + modal + not + be + V3',
          question: 'Modal + Sujeto + be + V3?',
          example: 'This medicine should be kept in a cool place.',
        },
      ],
      quickTable: {
        title: 'Conversión de tiempos de activa a pasiva',
        headers: ['Tiempo / forma', 'Patrón activo', 'Patrón pasivo', 'Ejemplo pasivo'],
        rows: [
          ['Presente simple', 'writes / write', 'am/is/are + written', 'Emails are checked daily.'],
          ['Pasado simple', 'wrote', 'was/were + written', 'The letter was mailed on Monday.'],
          ['Presente continuo', 'is/are writing', 'am/is/are being + written', 'A new song is being recorded.'],
          ['Pasado continuo', 'was/were writing', 'was/were being + written', 'The hall was being cleaned.'],
          ['Presente perfecto', 'has/have written', 'has/have been + written', 'The report has been approved.'],
          ['Futuro (will)', 'will write', 'will be + written', 'Winners will be announced soon.'],
          ['Modal (must / can)', 'must/can write', 'must/can be + written', 'All devices must be turned off.'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'The window broken during the storm.',
          right: 'The window was broken during the storm.',
          why: 'Toda forma verbal pasiva debe incluir una forma de "be" (o "get" en habla informal) antes del participio pasado.',
        },
        {
          wrong: 'The article was wrote by a science journalist.',
          right: 'The article was written by a science journalist.',
          why: 'La voz pasiva siempre usa el participio pasado (V3), nunca el pasado simple (V2) de los verbos irregulares.',
        },
        {
          wrong: 'The accident was happened near the highway exit.',
          right: 'The accident happened near the highway exit.',
          why: 'Los verbos intransitivos como "happen", "occur", "arrive", "die" y "sleep" no tienen objeto y no pueden ponerse en pasiva.',
        },
        {
          wrong: 'My laptop is repairing at the service center right now.',
          right: 'My laptop is being repaired at the service center right now.',
          why: 'Un portátil no puede repararse a sí mismo; el presente continuo pasivo requiere "is/are being + V3".',
        },
        {
          wrong: 'The new museum has opened to the public last week.',
          right: 'The new museum was opened to the public last week.',
          why: 'Un marcador de tiempo pasado terminado como "last week" requiere pasado simple pasivo ("was opened"), no presente perfecto.',
        },
      ],
      proTips: [
        'Usa "by" para la persona o fuerza que realiza la acción, y "with" para la herramienta, material o ingrediente utilizado (p. ej. "cut with a sharp knife", "made with olive oil").',
        'Comprueba si el verbo admite objeto directo antes de formar la pasiva: puedes decir "The law was changed", pero nunca "He was arrived late."',
        'En la conversación cotidiana, "get + V3" suele sustituir a "be + V3" para sucesos inesperados o repentinos (p. ej. "She got promoted", "My phone got soaked").',
        'No abuses de la voz pasiva cuando una oración activa corta es más clara y natural (prefiere "We postponed the meeting" a "The meeting was postponed by us").',
      ],
    },
  },

  'reported-speech': {
    title: 'Estilo Indirecto (Reported Speech)',
    shortDesc:
      'Transmite afirmaciones, preguntas y órdenes con precisión aplicando los cambios de tiempo verbal, pronombres y expresiones de tiempo.',
    lesson: {
      overview:
        'El estilo indirecto (reported speech) permite contar lo que alguien dijo sin citar sus palabras exactas entre comillas. Cuando el verbo introductorio está en pasado ("said", "told", "asked"), los tiempos verbales suelen retroceder un paso en el tiempo, y los pronombres o expresiones temporales cambian para adaptarse al nuevo hablante y momento. Las preguntas indirectas usan siempre el orden normal de una afirmación sin "do/does/did".',
      whenToUse: [
        {
          title: 'Transmitir afirmaciones con retroceso verbal (backshift)',
          explanation:
            'Tras verbos introductorios en pasado como "said (that)" o "told me (that)", cambia los tiempos presentes a pasados, el pasado simple y el presente perfecto a pasado perfecto, y "will/can" a "would/could".',
          signalWords: ['said that', 'told me that', 'explained that', 'mentioned that', 'the next day', 'the day before'],
          examples: [
            {
              en: '"I am tired." → She said (that) she was tired.',
              tr: '«Estoy cansada.» → Dijo que estaba cansada.',
            },
            {
              en: '"We finished early." → They told us they had finished early.',
              tr: '«Terminamos temprano.» → Nos dijeron que habían terminado temprano.',
            },
            {
              en: '"I will call you tomorrow." → He promised he would call me the next day.',
              tr: '«Te llamaré mañana.» → Prometió que me llamaría al día siguiente.',
            },
          ],
        },
        {
          title: 'Transmitir preguntas de sí/no y preguntas con Wh-',
          explanation:
            'Introduce las preguntas de sí/no con "if" o "whether", y mantén la palabra interrogativa en las preguntas con wh-. Cambia siempre al orden afirmativo (Sujeto + Verbo) y termina con punto, no con signo de interrogación.',
          signalWords: ['asked if', 'asked whether', 'wanted to know', 'wondered where', 'inquired when'],
          examples: [
            {
              en: '"Are you free tonight?" → She asked if I was free that night.',
              tr: '«¿Estás libre esta noche?» → Preguntó si estaba libre esa noche.',
            },
            {
              en: '"Where do you live?" → He asked me where I lived.',
              tr: '«¿Dónde vives?» → Me preguntó dónde vivía.',
            },
            {
              en: '"When did the train leave?" → A passenger asked when the train had left.',
              tr: '«¿Cuándo salió el tren?» → Un pasajero preguntó cuándo había salido el tren.',
            },
          ],
        },
        {
          title: 'Transmitir órdenes, peticiones y consejos',
          explanation:
            'No retrocedas el tiempo verbal dentro de las órdenes. En su lugar, usa un verbo introductorio como "tell", "ask", "advise" o "warn" seguido de un objeto y "(not) to + verbo base".',
          signalWords: ['told us to', 'asked me not to', 'warned them to', 'advised her to', 'reminded him to'],
          examples: [
            {
              en: '"Close the window, please." → He asked me to close the window.',
              tr: '«Cierra la ventana, por favor.» → Me pidió que cerrara la ventana.',
            },
            {
              en: '"Don\'t touch that wire!" → She warned us not to touch that wire.',
              tr: '«¡No toquen ese cable!» → Nos advirtió que no tocáramos ese cable.',
            },
            {
              en: '"Take your passport." → Mum reminded me to take my passport.',
              tr: '«Lleva tu pasaporte.» → Mamá me recordó que llevara mi pasaporte.',
            },
          ],
        },
        {
          title: 'Cuándo NO retroceder los tiempos verbales',
          explanation:
            'Mantén el tiempo original cuando el verbo introductorio está en presente ("says", "has told") o cuando transmites una verdad general o una situación que sigue siendo cierta en el momento de hablar.',
          signalWords: ['says that', 'tells me', 'has said', 'always true', 'still'],
          examples: [
            {
              en: 'Lena says she loves working from home.',
              tr: 'Lena dice que le encanta trabajar desde casa.',
            },
            {
              en: 'Our teacher explained that water boils at 100 degrees Celsius.',
              tr: 'Nuestro profesor explicó que el agua hierve a 100 grados centígrados.',
            },
            {
              en: 'He told me his sister still lives in Izmir.',
              tr: 'Me dijo que su hermana sigue viviendo en Esmirna.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Afirmaciones indirectas (say vs tell)',
          affirmative: 'Sujeto + said (that) + cláusula  |  Sujeto + told + objeto + (that) + cláusula',
          negative: 'Sujeto + said (that) + cláusula con verbo negativo',
          question: 'Did + Sujeto + say/tell + objeto + (that) + cláusula?',
          example: "She told me (that) she wasn't coming. / He said (that) he needed help.",
        },
        {
          label: 'Preguntas indirectas',
          affirmative: 'Sujeto + asked (+ objeto) + if/whether/wh-word + sujeto + verbo',
          negative: 'Sujeto + asked (+ objeto) + if/wh-word + sujeto + verbo negativo',
          question: 'Do you know + if/wh-word + sujeto + verbo?',
          example: 'They asked whether the store opened on Sundays.',
        },
        {
          label: 'Órdenes y peticiones indirectas',
          affirmative: 'Sujeto + told/asked + objeto + to + V1',
          negative: 'Sujeto + told/asked + objeto + not to + V1',
          question: 'Did + Sujeto + ask + objeto + to + V1?',
          example: 'The guard told visitors not to take photos.',
        },
      ],
      quickTable: {
        title: 'Referencia de retroceso de tiempos (verbo en pasado)',
        headers: ['Estilo directo', 'Estilo indirecto', 'Ejemplo rápido'],
        rows: [
          ['Presente simple (go)', 'Pasado simple (went)', '"I work here." → he worked there'],
          ['Presente continuo (am going)', 'Pasado continuo (was going)', '"I\'m studying." → she was studying'],
          ['Pasado simple (went)', 'Pasado perfecto (had gone)', '"I saw him." → she had seen him'],
          ['Presente perfecto (have gone)', 'Pasado perfecto (had gone)', '"I\'ve lost it." → he had lost it'],
          ['Futuro (will go)', 'Condicional (would go)', '"I\'ll help." → she would help'],
          ['Modal (can go)', 'Modal pasado (could go)', '"I can swim." → he could swim'],
          ['Modal (must go)', 'had to go', '"I must leave." → she had to leave'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'She said me that the train was delayed.',
          right: 'She told me that the train was delayed.',
          why: '"Tell" requiere un objeto personal ("told me"), mientras que "say" no puede llevar una persona directamente sin "to" ("said to me").',
        },
        {
          wrong: 'He asked me where did I buy my jacket.',
          right: 'He asked me where I had bought my jacket.',
          why: 'Las preguntas indirectas usan orden afirmativo (sujeto antes del verbo) y nunca mantienen el auxiliar "do/does/did".',
        },
        {
          wrong: 'The clerk asked me was I paying by card.',
          right: 'The clerk asked me if I was paying by card.',
          why: 'Las preguntas indirectas de sí/no deben introducirse con "if" o "whether".',
        },
        {
          wrong: "The doctor told me don't drink coffee at night.",
          right: 'The doctor told me not to drink coffee at night.',
          why: 'Las órdenes indirectas negativas usan "not to + verbo base", nunca "don\'t".',
        },
        {
          wrong: 'Yesterday she said she would submit the essay tomorrow.',
          right: 'Yesterday she said she would submit the essay the next day.',
          why: 'Las expresiones de tiempo como "tomorrow", "yesterday" y "now" cambian a "the next day", "the day before" y "then" cuando ha pasado el día.',
        },
      ],
      proTips: [
        'Regla rápida para recordar: "say something (to someone)" frente a "tell someone something".',
        'Cambios de tiempo y lugar: today → that day, yesterday → the day before, tomorrow → the next day / the following day, here → there, now → then, this → that.',
        'Mejora el básico "said" con verbos introductorios más precisos: "suggest + -ing", "admit + -ing", "promise + to V1", "refuse + to V1", "warn + objeto + not to V1".',
        'Los modales "would", "could", "might", "should" y "ought to" no cambian más en el estilo indirecto.',
      ],
    },
  },

  'relative-clauses': {
    title: 'Oraciones de Relativo (Relative Clauses)',
    shortDesc:
      'Conecta ideas con fluidez usando who, which, that, whose y where, y domina las comas en defining vs non-defining clauses.',
    lesson: {
      overview:
        'Las oraciones de relativo describen o identifican a un sustantivo dentro de una frase, lo que te permite unir dos oraciones cortas en una sola declaración clara y natural. Empiezan con pronombres relativos ("who", "which", "that", "whose", "whom") o adverbios relativos ("where", "when", "why"). Elegir correctamente entre defining clauses (sin comas, significado esencial) y non-defining clauses (con comas, información extra) es una habilidad fundamental de B1–B2.',
      whenToUse: [
        {
          title: 'Personas, cosas y posesión',
          explanation:
            'Usa "who" (o "that" en defining clauses) para personas, "which" (o "that" en defining clauses) para cosas y animales, y "whose" para expresar posesión tanto para personas como para cosas.',
          signalWords: ['who', 'which', 'that', 'whose', 'whom'],
          examples: [
            {
              en: 'The engineer who designed this bridge won an international award.',
              tr: 'El ingeniero que diseñó este puente ganó un premio internacional.',
            },
            {
              en: 'I still have the notebook that you lent me last autumn.',
              tr: 'Todavía tengo el cuaderno que me prestaste el otoño pasado.',
            },
            {
              en: 'We spoke to a novelist whose latest book became a bestseller.',
              tr: 'Hablamos con un novelista cuyo último libro se convirtió en un éxito de ventas.',
            },
          ],
        },
        {
          title: 'Lugares y tiempos (where / when)',
          explanation:
            'Usa "where" cuando el sustantivo es el lugar en el que sucede una acción ("in/at which"), y "when" para un periodo de tiempo. Si el lugar mismo es el sujeto o el objeto directo del verbo (p. ej. "opened", "we visited"), usa "which" o "that" en lugar de "where".',
          signalWords: ['where', 'when', 'the place where', 'the day when'],
          examples: [
            {
              en: 'That is the cafe where we first met three years ago.',
              tr: 'Esa es la cafetería donde nos conocimos por primera vez hace tres años.',
            },
            {
              en: 'The cafe that opened across the street serves amazing espresso.',
              tr: 'La cafetería que abrió al otro lado de la calle sirve un espresso increíble.',
            },
            {
              en: 'I will never forget the summer when I learned to sail.',
              tr: 'Nunca olvidaré el verano en que aprendí a navegar.',
            },
          ],
        },
        {
          title: 'Defining Relative Clauses (información esencial)',
          explanation:
            'Una defining clause identifica exactamente a QUÉ persona o cosa te refieres, por lo que NO se usan comas. Puedes usar "that" para personas o cosas y puedes omitir "who/which/that" cuando funciona como objeto de la cláusula.',
          signalWords: ['no commas', 'identifies which one', 'that allowed', 'object pronoun optional'],
          examples: [
            {
              en: 'Students who hand in their essays late lose five points.',
              tr: 'Los estudiantes que entregan sus redacciones tarde pierden cinco puntos.',
            },
            {
              en: 'The movie (that) we watched yesterday was surprisingly funny.',
              tr: 'La película que vimos ayer fue sorprendentemente divertida.',
            },
            {
              en: 'Do you know the woman wearing the green coat who called earlier?',
              tr: '¿Conoces a la mujer del abrigo verde que llamó antes?',
            },
          ],
        },
        {
          title: 'Non-Defining Relative Clauses (información adicional)',
          explanation:
            'Una non-defining clause añade información extra sobre un sustantivo que ya está claramente identificado (como un nombre propio o un lugar único). Rodéala siempre con comas, NUNCA uses "that" y NUNCA omitas el pronombre relativo.',
          signalWords: ['comma pair', 'never "that"', 'extra detail', 'proper nouns'],
          examples: [
            {
              en: 'My older brother, who lives in Canada, is visiting us next week.',
              tr: 'Mi hermano mayor, que vive en Canadá, nos visita la próxima semana.',
            },
            {
              en: 'Istanbul, which connects Europe and Asia, has a rich history.',
              tr: 'Estambul, que conecta Europa y Asia, tiene una rica historia.',
            },
            {
              en: 'He arrived twenty minutes late, which annoyed the interviewer.',
              tr: 'Llegó veinte minutos tarde, lo que molestó al entrevistador.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Defining clause de sujeto',
          affirmative: 'Sustantivo + who/which/that + Verbo + ... (sin comas)',
          negative: 'Sustantivo + who/which/that + Verbo negativo + ...',
          question: 'Who is the person + who/that + Verbo + ...?',
          example: 'The bike that stands near the gate belongs to Sam.',
        },
        {
          label: 'Defining clause de objeto (pronombre opcional)',
          affirmative: 'Sustantivo + (who/which/that) + Sujeto + Verbo + ...',
          negative: 'Sustantivo + (who/which/that) + Sujeto + Verbo negativo + ...',
          question: 'Is this the book + (which/that) + you wanted?',
          example: 'The restaurant (which) we chose had live jazz.',
        },
        {
          label: 'Non-defining clause (siempre con comas)',
          affirmative: 'Sustantivo, who/which/whose/where + cláusula, cláusula principal',
          negative: 'Sustantivo, who/which + cláusula negativa, cláusula principal',
          question: 'Did you visit Kyoto, which is famous for its temples?',
          example: 'Mount Ararat, which is the highest peak in Turkey, attracts climbers.',
        },
      ],
      quickTable: {
        title: 'Pronombres y adverbios relativos de un vistazo',
        headers: ['Palabra', 'Se refiere a', '¿Permitido tras coma?', 'Ejemplo'],
        rows: [
          ['who', 'Personas (sujeto/objeto)', 'Sí', 'Dr. Kaya, who teaches biology, retired.'],
          ['which', 'Cosas / animales / toda la cláusula', 'Sí', 'The laptop, which cost $900, crashed.'],
          ['that', 'Personas o cosas (solo defining)', 'No', 'The bus that stops here runs late.'],
          ['whose', 'Posesión (personas o cosas)', 'Sí', 'A friend whose sister is a pilot called.'],
          ['where', 'Lugares ("in/at which")', 'Sí', 'Lisbon, where I studied, is sunny.'],
          ['when', 'Tiempos ("in/on which")', 'Sí', '2020 was the year when we moved.'],
          ['why', 'Motivos ("for which")', 'No (solo defining)', 'That is the reason why I left early.'],
          ['whom', 'Personas (objeto formal / tras prep.)', 'Sí', 'The candidate to whom I spoke left.'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'London, that is the capital of the UK, gets a lot of rain.',
          right: 'London, which is the capital of the UK, gets a lot of rain.',
          why: 'Nunca uses "that" en una non-defining relative clause después de una coma; usa "which" para cosas y lugares.',
        },
        {
          wrong: 'The book that I bought it yesterday is amazing.',
          right: 'The book that I bought yesterday is amazing.',
          why: 'No repitas el pronombre objeto ("it", "him", "them") porque el pronombre relativo ya lo representa.',
        },
        {
          wrong: "She is a designer who's work appears in major magazines.",
          right: 'She is a designer whose work appears in major magazines.',
          why: '"Who\'s" significa "who is" o "who has"; usa el posesivo "whose" delante de un sustantivo.',
        },
        {
          wrong: 'The museum where we visited last Sunday was free.',
          right: 'The museum that we visited last Sunday was free.',
          why: '"Visit" lleva objeto directo ("visit a museum"), no un complemento de lugar, así que usa "which" o "that" en lugar de "where".',
        },
        {
          wrong: 'The students who lives nearby walk to school.',
          right: 'The students who live nearby walk to school.',
          why: 'El verbo dentro de una relative clause de sujeto debe concordar con el sustantivo al que describe ("students" → "live").',
        },
      ],
      proTips: [
        'Comprueba si hacen falta comas: elimina la relative clause. Si la oración sigue identificando claramente al sustantivo, es non-defining y necesita comas.',
        'Recuerda: "which" después de una coma puede comentar TODA la cláusula anterior (p. ej. "She passed with honors, which surprised nobody.").',
        'En la escritura formal, las preposiciones se colocan delante de "which" o "whom" ("the company for which I work", "the colleague with whom she traveled").',
        'Usa "where" solo cuando puedas sustituirlo por "there" en una frase aparte ("We met there" → "where we met").',
      ],
    },
  },

  'gerunds-infinitives': {
    title: 'Gerundios e Infinitivos (Gerunds vs Infinitives)',
    shortDesc:
      'Domina los patrones de verbo-ing, infinitivo con to e infinitivo sin to, las preposiciones y los cambios avanzados de significado.',
    lesson: {
      overview:
        'Cuando dos verbos aparecen juntos en inglés, el segundo verbo adopta forma de gerundio ("verbo + -ing"), infinitivo completo ("to + verbo base") o infinitivo sin "to" ("verbo base"). Algunos verbos solo permiten un patrón estricto, mientras que verbos avanzados como "stop", "remember", "forget", "regret" y "try" cambian de significado según qué forma les siga. Dominar las reglas de preposiciones y las formas pasivas ("being told", "to be invited") lleva tu inglés a precisión C1.',
      whenToUse: [
        {
          title: 'Gerundios (-ing): preposiciones, sujetos y verbos con -ing',
          explanation:
            'Usa gerundio después de toda preposición (incluido "to" en "look forward to", "be used to" y "object to"), como sujeto de una oración y tras verbos como "enjoy", "avoid", "mind", "suggest", "admit", "deny", "finish", "keep" y "risk".',
          signalWords: ['enjoy', 'avoid', 'suggest', 'admit', 'mind', 'look forward to', 'instead of', 'good at'],
          examples: [
            {
              en: 'Swimming early in the morning boosts my energy all day.',
              tr: 'Nadar temprano por la mañana aumenta mi energía todo el día.',
            },
            {
              en: 'She denied breaking the vase, despite the evidence.',
              tr: 'Negó haber roto el jarrón, a pesar de las pruebas.',
            },
            {
              en: 'I really look forward to meeting your family next month.',
              tr: 'Tengo muchas ganas de conocer a tu familia el próximo mes.',
            },
          ],
        },
        {
          title: 'Infinitivos completos (to + V1): propósito, adjetivos y verbos con to',
          explanation:
            'Usa "to + verbo base" para expresar el propósito de una acción, detrás de adjetivos ("easy to read", "glad to help") y tras verbos como "decide", "agree", "refuse", "promise", "afford", "manage", "plan", "hope", "seem" y "pretend".',
          signalWords: ['decide', 'agree', 'refuse', 'manage', 'afford', 'hope', 'easy to', 'in order to'],
          examples: [
            {
              en: 'They managed to catch the very last ferry across the bay.',
              tr: 'Lograron coger el último ferri para cruzar la bahía.',
            },
            {
              en: 'I went to the bookstore to buy a dictionary for class.',
              tr: 'Fui a la librería para comprar un diccionario para clase.',
            },
            {
              en: 'It is important not to interrupt speakers during a panel.',
              tr: 'Es importante no interrumpir a los ponentes durante un debate.',
            },
          ],
        },
        {
          title: 'Cambios de significado: stop, remember, forget, regret, try',
          explanation:
            'Estos verbos de alta frecuencia se refieren a una experiencia previa o real con "-ing", y a una tarea futura, propósito o intento con "to + V1". Prestar atención a este contraste evita malentendidos importantes.',
          signalWords: ['stop', 'remember', 'forget', 'regret', 'try', 'go on', 'mean'],
          examples: [
            {
              en: 'He stopped smoking last year. / He stopped to buy coffee.',
              tr: 'Dejó de fumar el año pasado. / Se detuvo para comprar café.',
            },
            {
              en: 'I remember locking the door. / Please remember to lock the door.',
              tr: 'Recuerdo haber cerrado la puerta con llave. / Por favor, acuérdate de cerrar la puerta con llave.',
            },
            {
              en: 'We regret to inform you that the flight is canceled.',
              tr: 'Lamentamos informarle de que el vuelo ha sido cancelado.',
            },
          ],
        },
        {
          title: 'Infinitivos sin "to", "used to" y formas pasivas (C1)',
          explanation:
            'Usa infinitivos sin "to" tras "make", "let" y "had better" en activa. Contrasta el hábito pasado "used to + V1" con "be/get used to + -ing" (estar acostumbrado a). Cuando el sujeto recibe la segunda acción, usa "being + V3" o "to be + V3".',
          signalWords: ['make', 'let', 'would rather', 'be used to', 'being + V3', 'to be + V3'],
          examples: [
            {
              en: 'Our trainer made us repeat the sprint three times.',
              tr: 'Nuestro entrenador nos hizo repetir el esprint tres veces.',
            },
            {
              en: 'She is finally used to driving on the left side of the road.',
              tr: 'Por fin está acostumbrada a conducir por el lado izquierdo de la carretera.',
            },
            {
              en: 'Nobody enjoys being ignored during an important meeting.',
              tr: 'A nadie le gusta ser ignorado durante una reunión importante.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Patrón de gerundio (verbo / preposición + -ing)',
          affirmative: 'Verbo/Prep + verbo-ing  |  Pasiva: Verbo/Prep + being + V3',
          negative: 'Verbo/Prep + not + verbo-ing',
          question: 'Do you mind + (my) + verbo-ing?',
          example: 'He avoided answering. / She hates not being consulted.',
        },
        {
          label: 'Patrón de infinitivo completo (to + V1)',
          affirmative: 'Verbo/Adj + to + V1  |  Pasiva: Verbo + to be + V3',
          negative: 'Verbo/Adj + not to + V1',
          question: 'Did they agree + to + V1?',
          example: 'She hopes to be invited. / He promised not to reveal the secret.',
        },
        {
          label: 'Infinitivo sin "to" vs "make" pasivo',
          affirmative: 'Activa: make/let + obj + V1  |  Pasiva: be made + to + V1',
          negative: "don't let + obj + V1",
          question: 'Did they make you + V1?',
          example: 'They let us leave early. / We were made to wait outside.',
        },
      ],
      quickTable: {
        title: 'Verbos que cambian de significado (-ing vs to + V1)',
        headers: ['Verbo', 'Significado con -ing (gerundio)', 'Significado con to + V1 (infinitivo)'],
        rows: [
          ['stop', 'Dejar un hábito o acción en curso', 'Detener una acción para hacer otra'],
          ['remember', 'Recordar un hecho o recuerdo del pasado', 'No olvidar realizar una tarea'],
          ['forget', 'Olvidar una experiencia pasada (raro/neg.)', 'No hacer algo que debías hacer'],
          ['regret', 'Arrepentirse de una acción pasada', 'Lamentar dar una mala noticia (formal)'],
          ['try', 'Probar una posible solución como experimento', 'Hacer un esfuerzo difícil para lograr algo'],
          ['go on', 'Seguir haciendo la misma actividad', 'Pasar a un paso o tema nuevo y distinto'],
          ['mean', 'Implicar como consecuencia', 'Tener la intención o plan de hacer algo'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'I am looking forward to see you this weekend.',
          right: 'I am looking forward to seeing you this weekend.',
          why: 'En "look forward to", "to" es una preposición, así que siempre debe ir seguida de gerundio (-ing).',
        },
        {
          wrong: 'She suggested to take the coastal road instead.',
          right: 'She suggested taking the coastal road instead.',
          why: '"Suggest" lleva gerundio (-ing) o una cláusula con "that", nunca un infinitivo con "to".',
        },
        {
          wrong: "My boss made me to stay until eight o'clock.",
          right: "My boss made me stay until eight o'clock.",
          why: 'En voz activa, "make" y "let" llevan infinitivo sin "to". Solo la pasiva "be made" añade "to".',
        },
        {
          wrong: 'He is not used to live in such a cold climate.',
          right: 'He is not used to living in such a cold climate.',
          why: '"Be used to" significa "estar acostumbrado a", donde "to" es una preposición seguida de "-ing".',
        },
        {
          wrong: 'If the screen freezes, try to restart your computer.',
          right: 'If the screen freezes, try restarting your computer.',
          why: 'Usa "try + -ing" al sugerir una prueba sencilla o posible solución; "try + to V1" implica hacer un esfuerzo difícil.',
        },
      ],
      proTips: [
        'Cuidado con "to" como preposición: "look forward to", "be/get used to", "object to", "be committed to", "confess to" y "adapt to" llevan TODOS "-ing".',
        'Haz negativo cualquier gerundio o infinitivo poniendo "not" justo delante ("regret not calling", "decide not to go").',
        'Verbos como "advise", "allow", "encourage" y "recommend" llevan "-ing" sin objeto ("advise leaving early"), pero "to + V1" CON objeto ("advise them to leave early").',
        'En pasiva, "make" recupera el "to": la activa "They made him apologize" se convierte en pasiva "He was made to apologize."',
      ],
    },
  },
};

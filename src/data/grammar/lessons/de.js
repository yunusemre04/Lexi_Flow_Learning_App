export const GRAMMAR_LESSONS_DE = {
  'present-simple-continuous': {
    title: 'Gegenwart: Einfach & Verlaufsform (Present Simple & Continuous)',
    shortDesc:
      'Unterscheide tägliche Gewohnheiten, Fakten und Routinen von Handlungen, die genau jetzt oder nur vorübergehend stattfinden.',
    lesson: {
      overview:
        'Das Englische nutzt zwei grundlegende Gegenwartsformen. Das Present Simple beschreibt Gewohnheiten, Routinen, dauerhafte Fakten und Fahrpläne, die über längere Zeit gelten. Das Present Continuous beschreibt Handlungen, die genau in diesem Moment ablaufen, vorübergehende Situationen und aktuelle Entwicklungen. Wer sicher weiß, wann welche Zeitform steht – und Zustandsverben erkennt, die kein -ing vertragen –, spricht sofort viel klarer.',
      whenToUse: [
        {
          title: 'Gewohnheiten, Routinen & dauerhafte Fakten (Present Simple)',
          explanation:
            'Verwende das Present Simple für wiederholte Handlungen, tägliche Routinen, allgemeine Wahrheiten und dauerhafte Situationen. Denke daran, in bejahten Sätzen bei he, she und it ein -s oder -es an das Verb anzuhängen.',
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
              tr: 'Meine Schwester trinkt jeden Morgen vor der Arbeit grünen Tee.',
            },
            {
              en: 'Water boils at 100 degrees Celsius.',
              tr: 'Wasser kocht bei 100 Grad Celsius.',
            },
            {
              en: 'We live in Izmir and work near the coast.',
              tr: 'Wir leben in Izmir und arbeiten in der Nähe der Küste.',
            },
          ],
        },
        {
          title: 'Handlungen genau jetzt (Present Continuous)',
          explanation:
            'Verwende das Present Continuous (am/is/are + Verb-ing) für Aktivitäten, die genau im Moment des Sprechens im Gange sind. Es stellt die Handlung als noch nicht abgeschlossen und fortlaufend dar.',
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
              tr: 'Hör mal! Oben spielt jemand Geige.',
            },
            {
              en: 'I cannot talk right now because I am driving to the airport.',
              tr: 'Ich kann gerade nicht sprechen, weil ich zum Flughafen fahre.',
            },
            {
              en: 'The kids are doing their homework at the kitchen table.',
              tr: 'Die Kinder machen gerade am Küchentisch ihre Hausaufgaben.',
            },
          ],
        },
        {
          title: 'Vorübergehende Situationen & Trends im Wandel (Present Continuous)',
          explanation:
            'Auch wenn eine Handlung nicht exakt in dieser Sekunde passiert, nutzt du das Present Continuous für kurzfristige Situationen rund um die Gegenwart oder für schrittweise Veränderungen, die noch anhalten.',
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
              tr: 'Sie wohnt diesen Monat bei ihrer Tante, während ihre Wohnung gestrichen wird.',
            },
            {
              en: 'Electric cars are becoming more affordable every year.',
              tr: 'Elektroautos werden jedes Jahr erschwinglicher.',
            },
            {
              en: 'I am reading a fascinating history book these days.',
              tr: 'In diesen Tagen lese ich ein faszinierendes Geschichtsbuch.',
            },
          ],
        },
        {
          title: 'Zustandsverben / Stative Verbs (kein -ing bei Zuständen)',
          explanation:
            'Verben, die Gedanken, Gefühle, Besitz oder Sinneswahrnehmungen ausdrücken (know, like, love, hate, want, need, believe, understand, belong, own, seem), beschreiben normalerweise Zustände statt Handlungen und bleiben daher selbst für „gerade jetzt“ im Present Simple.',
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
              tr: 'Ich verstehe die Anweisungen jetzt ganz klar.',
            },
            {
              en: 'This backpack belongs to my older brother.',
              tr: 'Dieser Rucksack gehört meinem älteren Bruder.',
            },
            {
              en: 'Do you know where the nearest pharmacy is?',
              tr: 'Weißt du, wo die nächste Apotheke ist?',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Present Simple (Handlungsverben)',
          affirmative: 'I/You/We/They + V1  |  He/She/It + V1-s/-es',
          negative: "I/You/We/They + don't + V1  |  He/She/It + doesn't + V1",
          question: 'Do + I/you/we/they + V1?  |  Does + he/she/it + V1?',
          example: 'Does Deniz cycle to school? — No, he walks.',
        },
        {
          label: 'Present Simple mit „be“',
          affirmative: 'I am  |  He/She/It is  |  You/We/They are + Ergänzung',
          negative: "I'm not  |  isn't  |  aren't + Ergänzung",
          question: 'Am I...?  |  Is he/she/it...?  |  Are you/we/they...?',
          example: 'Are they ready for the quiz? — Yes, they are.',
        },
        {
          label: 'Present Continuous',
          affirmative: 'am / is / are + V-ing',
          negative: "am not / isn't / aren't + V-ing",
          question: 'Am / Is / Are + Subjekt + V-ing?',
          example: 'Why is she wearing a heavy coat today?',
        },
      ],
      quickTable: {
        title: 'Present Simple vs. Present Continuous auf einen Blick',
        headers: ['Verwendung', 'Zeitform', 'Signalwörter', 'Beispiel'],
        rows: [
          ['Tägliche Routine', 'Present Simple', 'every day, usually', 'She wakes up at 7 a.m.'],
          ['Allgemeiner Fakt', 'Present Simple', 'always, never', 'The Earth orbits the Sun.'],
          ['Handlung genau jetzt', 'Present Continuous', 'now, Look!, Listen!', 'He is cooking dinner now.'],
          ['Vorübergehende Situation', 'Present Continuous', 'this week, these days', "I'm living in Ankara for a month."],
          ['Trend / Veränderung', 'Present Continuous', 'more and more, nowadays', 'Prices are rising quickly.'],
          ['Mentaler / Gefühlszustand', 'Present Simple', 'know, love, need, want', 'I need your help right now.'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'She work in a hospital downtown.',
          right: 'She works in a hospital downtown.',
          why: 'In der 3. Person Singular (he, she, it) braucht das Vollverb im bejahten Present Simple ein -s oder -es.',
        },
        {
          wrong: "He doesn't likes spicy food.",
          right: "He doesn't like spicy food.",
          why: "Nach does / doesn't steht das Vollverb immer in der Grundform (like, nicht likes).",
        },
        {
          wrong: 'I am knowing the answer to this question.',
          right: 'I know the answer to this question.',
          why: '„Know“ ist ein Zustandsverb (mental state) und wird normalerweise nicht in der Verlaufsform verwendet.',
        },
        {
          wrong: 'Look! The bus coming around the corner.',
          right: 'Look! The bus is coming around the corner.',
          why: 'Das Present Continuous braucht immer das Hilfsverb am, is oder are vor der -ing-Form.',
        },
        {
          wrong: 'Are you usually drinking coffee in the morning?',
          right: 'Do you usually drink coffee in the morning?',
          why: 'Bei Gewohnheiten und Häufigkeitsadverbien wie „usually“ bildet man Fragen mit Do/Does im Present Simple.',
        },
      ],
      proTips: [
        'Rechtschreibung bei he/she/it: Verben auf -ch, -sh, -s, -x oder -o bekommen -es (watches, goes); Konsonant + -y wird zu -ies (studies, flies).',
        'Nutze „live“ für deinen dauerhaften Wohnort („I live in Bursa“) und „am living“ für eine Übergangslösung („I am living in a dorm this semester“).',
        'Manche Verben haben ZWEI Bedeutungen! „I have a dog“ (Besitz = Zustand) vs. „I am having lunch“ (Handlung = Verlaufsform). Genauso: „I think it is great“ (Meinung) vs. „I am thinking about the exam“ (Denkprozess).',
        'Stelle Häufigkeitsadverbien (always, usually, often, never) VOR Vollverben („She often reads“), aber NACH Formen von „be“ („She is often late“).',
      ],
    },
  },

  'past-simple-continuous': {
    title: 'Vergangenheit: Einfach & Verlaufsform (Past Simple & Continuous)',
    shortDesc:
      'Erzähle klare Geschichten in der Vergangenheit, indem du abgeschlossene Ereignisse mit laufenden Hintergrundhandlungen über when und while verknüpfst.',
    lesson: {
      overview:
        'Past Simple und Past Continuous arbeiten beim Erzählen zusammen wie eine Filmkamera. Das Past Simple bringt die Handlung mit abgeschlossenen Ereignissen und Abfolgen Schritt für Schritt voran. Das Past Continuous baut die Hintergrundszene auf und zeigt Handlungen, die zu einem bestimmten Zeitpunkt bereits im Gange waren – oft unterbrochen von einem kürzeren Ereignis im Past Simple.',
      whenToUse: [
        {
          title: 'Abgeschlossene Handlungen & Abfolgen (Past Simple)',
          explanation:
            'Verwende das Past Simple für Handlungen, die zu einer bekannten Zeit in der Vergangenheit begonnen und geendet haben, oder für eine Kette von Ereignissen nacheinander.',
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
              tr: 'Ich beendete meinen Bericht, klappte meinen Laptop zu und ging spazieren.',
            },
            {
              en: 'We visited Cappadocia last autumn and took hundreds of photos.',
              tr: 'Wir haben letzten Herbst Kappadokien besucht und Hunderte Fotos gemacht.',
            },
            {
              en: 'Did you hear the thunder around midnight?',
              tr: 'Hast du gegen Mitternacht den Donner gehört?',
            },
          ],
        },
        {
          title: 'Laufende Handlungen zu einem bestimmten Zeitpunkt (Past Continuous)',
          explanation:
            'Verwende das Past Continuous (was/were + Verb-ing), um zu zeigen, dass eine Handlung zu einem bestimmten Zeitpunkt in der Vergangenheit gerade stattfand – sie hatte davor begonnen und war noch nicht beendet.',
          signalWords: [
            'at 8 p.m. last night',
            'at that moment',
            'this time yesterday',
            'all evening',
          ],
          examples: [
            {
              en: 'At 9 p.m. yesterday, we were having dinner with our neighbors.',
              tr: 'Gestern um 21 Uhr aßen wir gerade mit unseren Nachbarn zu Abend.',
            },
            {
              en: 'What were you doing at this time last Sunday?',
              tr: 'Was hast du letzten Sonntag um diese Zeit gemacht?',
            },
            {
              en: 'It was raining softly outside all afternoon.',
              tr: 'Den ganzen Nachmittag über regnete es draußen leise.',
            },
          ],
        },
        {
          title: 'Unterbrochene Handlungen mit „when“ und „while“',
          explanation:
            'Kombiniere eine längere Hintergrundhandlung (Past Continuous) mit einem kürzeren, unterbrechenden Ereignis (Past Simple). In der Regel leitet „while“ die längere -ing-Handlung ein und „when“ das kürzere Ereignis.',
          signalWords: ['while', 'when', 'as', 'suddenly'],
          examples: [
            {
              en: 'While I was walking to the bus stop, I found a silver key.',
              tr: 'Während ich zur Bushaltestelle ging, fand ich einen silbernen Schlüssel.',
            },
            {
              en: 'They were watching a movie when the electricity went out.',
              tr: 'Sie schauten einen Film, als der Strom ausfiel.',
            },
            {
              en: 'He dropped his phone while he was running up the stairs.',
              tr: 'Er ließ sein Handy fallen, während er die Treppe hinauflief.',
            },
          ],
        },
        {
          title: 'Zwei parallele Handlungen in der Vergangenheit',
          explanation:
            'Wenn zwei längere Handlungen gleichzeitig in der Vergangenheit abliefen, ohne sich gegenseitig zu unterbrechen, steht in beiden mit „while“ verbundenen Teilsätzen das Past Continuous.',
          signalWords: ['while', 'at the same time', 'meanwhile'],
          examples: [
            {
              en: 'While my mom was baking bread, my dad was fixing the bicycle.',
              tr: 'Während meine Mutter Brot backte, reparierte mein Vater das Fahrrad.',
            },
            {
              en: 'The teacher was explaining the chart while students were taking notes.',
              tr: 'Die Lehrkraft erklärte das Diagramm, während die Lernenden Notizen machten.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Past Simple (regelmäßige & unregelmäßige Verben)',
          affirmative: 'Subjekt + V2 (-ed oder unregelmäßige Vergangenheitsform)',
          negative: "Subjekt + didn't + V1",
          question: 'Did + Subjekt + V1?',
          example: "Did she buy the tickets? — No, she didn't have time.",
        },
        {
          label: 'Past Simple mit „be“',
          affirmative: 'I/He/She/It was  |  You/We/They were',
          negative: "wasn't  |  weren't",
          question: 'Was I/he/she/it...?  |  Were you/we/they...?',
          example: 'Were the shops open late yesterday? — Yes, they were.',
        },
        {
          label: 'Past Continuous',
          affirmative: 'I/He/She/It was + V-ing  |  You/We/They were + V-ing',
          negative: "wasn't / weren't + V-ing",
          question: 'Was / Were + Subjekt + V-ing?',
          example: 'I was not listening when he asked the question.',
        },
      ],
      quickTable: {
        title: 'Muster für Past Simple vs. Past Continuous',
        headers: ['Situation', 'Zeitformen-Muster', 'Verbindungswort', 'Beispiel'],
        rows: [
          ['Abgeschlossenes Ereignis', 'Past Simple (V2)', 'yesterday, ago', 'She called me an hour ago.'],
          ['Ereignisabfolge', 'Past Simple → Past Simple', 'then, and', 'He stood up and left the room.'],
          ['Handlung zu exakter Uhrzeit', 'Past Continuous', 'at 7 p.m., this time yesterday', 'At 7 p.m. I was jogging.'],
          ['Unterbrochene Handlung', 'Past Cont. + Past Simple', 'when', 'I was cooking when you knocked.'],
          ['Handlung während einer anderen', 'Past Simple + Past Cont.', 'while / as', 'My pen broke while I was writing.'],
          ['Zwei gleichzeitige Handlungen', 'Past Cont. + Past Cont.', 'while', 'She was singing while he was playing guitar.'],
        ],
      },
      commonMistakes: [
        {
          wrong: "I didn't went to the cinema last night.",
          right: "I didn't go to the cinema last night.",
          why: "Nach did oder didn't steht immer die Grundform (go), niemals die Vergangenheitsform (went).",
        },
        {
          wrong: 'Did you saw the football match yesterday?',
          right: 'Did you see the football match yesterday?',
          why: 'Fragen mit „Did“ drücken die Vergangenheit bereits aus, daher bleibt das Vollverb in der Grundform (see).',
        },
        {
          wrong: 'We was waiting for the ferry at noon.',
          right: 'We were waiting for the ferry at noon.',
          why: 'Verwende „were“ bei Plural-Subjekten (we, you, they); „was“ gilt nur für I, he, she und it.',
        },
        {
          wrong: 'While I walked home, it started to hail.',
          right: 'While I was walking home, it started to hail.',
          why: '„While“ leitet eine laufende Hintergrundhandlung im Past Continuous (was walking) ein, die vom kurzen Ereignis (started) unterbrochen wird.',
        },
        {
          wrong: 'I was knowing the road, so we arrived fast.',
          right: 'I knew the road, so we arrived fast.',
          why: 'Zustandsverben wie know, believe und want stehen normalerweise im Past Simple statt im Past Continuous.',
        },
      ],
      proTips: [
        'Die regelmäßige Endung -ed hat drei Laute: /t/ nach stimmlosen Lauten (worked, washed), /d/ nach stimmhaften Lauten (played, lived) und /ɪd/ NUR nach t oder d (wanted, decided).',
        'Schnelltest für when vs. while: Setze „while“ vor die LÄNGERE -ing-Handlung („while I was showering“) und „when“ vor die KURZE Unterbrechung („when the bell rang“).',
        'Steht der when/while-Satz am Anfang, kommt zwischen die Teilsätze ein Komma („When he arrived, we left.“). Steht er in der Mitte, entfällt das Komma („We left when he arrived.“).',
        'Benutze niemals „did“ zusammen mit „was/were“ („Were you tired?“, NICHT „Did you be tired?“).',
      ],
    },
  },

  'present-perfect-vs-past': {
    title: 'Perfekt vs. Präteritum (Present Perfect vs Past Simple)',
    shortDesc:
      'Entscheide sicher, ob ein vergangenes Ereignis mit der Gegenwart verbunden ist oder in einer abgeschlossenen Vergangenheit liegt.',
    lesson: {
      overview:
        'Die Wahl zwischen Present Perfect und Past Simple hängt von einer einzigen Schlüsselfrage ab: Ist der Zeitraum abgeschlossen oder noch mit dem Jetzt verbunden? Nutze das Past Simple für abgeschlossene Zeitpunkte (yesterday, last week, in 2019). Nutze das Present Perfect, wenn der genaue Zeitpunkt unwichtig ist, der Zeitraum noch läuft (today, this year, so far) oder das Ergebnis jetzt sichtbar/relevant ist.',
      whenToUse: [
        {
          title: 'Lebenserfahrungen & unbestimmte Zeit (Present Perfect)',
          explanation:
            'Verwende das Present Perfect (have/has + V3), um nach Erfahrungen bis heute zu fragen oder davon zu erzählen, ohne zu nennen, wann genau sie passiert sind.',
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
              tr: 'Hast du schon einmal japanische Ramen probiert?',
            },
            {
              en: 'She has visited twelve countries so far.',
              tr: 'Sie hat bisher zwölf Länder besucht.',
            },
            {
              en: 'I have never seen such a bright rainbow.',
              tr: 'Ich habe noch nie einen so leuchtenden Regenbogen gesehen.',
            },
          ],
        },
        {
          title: 'Abgeschlossene Zeitangaben (Past Simple)',
          explanation:
            'Sobald du einen abgeschlossenen Zeitpunkt nennst – selbst wenn es erst eine Sekunde oder ein Jahr her ist –, wechselst du ins Past Simple. Das Present Perfect lässt sich nicht mit geschlossenen Vergangenheitsangaben kombinieren.',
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
              tr: 'Ich habe Dr. Kaya 2022 auf einer Konferenz kennengelernt.',
            },
            {
              en: 'They bought their first apartment three months ago.',
              tr: 'Sie haben vor drei Monaten ihre erste Wohnung gekauft.',
            },
            {
              en: 'We watched that documentary last Friday night.',
              tr: 'Wir haben diese Dokumentation letzten Freitagabend geschaut.',
            },
          ],
        },
        {
          title: 'Gegenwartsbezug & anhaltende Dauer (for, since, yet, already, just)',
          explanation:
            'Verwende das Present Perfect für Handlungen, die in der Vergangenheit begannen und heute noch andauern (for + Zeitdauer, since + Startpunkt), sowie für kürzliche Ereignisse mit Auswirkung auf die Gegenwart (just, already, yet).',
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
              tr: 'Er lebt seit 2019 in Berlin.',
            },
            {
              en: 'We have already finished the group presentation.',
              tr: 'Wir haben die Gruppenpräsentation schon fertiggestellt.',
            },
            {
              en: 'Have you replied to the invitation email yet?',
              tr: 'Hast du schon auf die Einladungs-E-Mail geantwortet?',
            },
          ],
        },
        {
          title: 'Einstieg mit Present Perfect, Details mit Past Simple',
          explanation:
            'Im natürlichen Gespräch leitet man Neuigkeiten oder Erfahrungen oft im Present Perfect ein und wechselt dann ins Past Simple, sobald man konkrete Details nennt (wann, wo, wer, wie).',
          signalWords: ['when', 'where', 'how', 'actually', 'in fact'],
          examples: [
            {
              en: "I've lost my sunglasses! I left them on the cafe table.",
              tr: 'Ich habe meine Sonnenbrille verloren! Ich habe sie auf dem Cafétisch liegen lassen.',
            },
            {
              en: 'She has been to Rome twice. She went there in 2018 and 2023.',
              tr: 'Sie war schon zweimal in Rom. Sie reiste 2018 und 2023 dorthin.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Present Perfect',
          affirmative: 'I/You/We/They have + V3  |  He/She/It has + V3',
          negative: "haven't + V3  |  hasn't + V3",
          question: 'Have / Has + Subjekt + V3?',
          example: "Has Ozan sent the draft yet? — No, he hasn't finished it.",
        },
        {
          label: 'Present Perfect: for / since / just / already / yet',
          affirmative: 'have/has + just / already + V3  |  ... for 5 years / since 2021',
          negative: "haven't / hasn't + V3 + ... + yet",
          question: 'How long have/has + Subjekt + V3?  |  Have/Has ... yet?',
          example: 'How long have you known each other? — Since high school.',
        },
        {
          label: 'Past Simple (Kontrast)',
          affirmative: 'Subjekt + V2 (abgeschlossene Zeit)',
          negative: "Subjekt + didn't + V1",
          question: 'When did + Subjekt + V1?',
          example: 'When did you move here? — I moved here five years ago.',
        },
      ],
      quickTable: {
        title: 'Schlüsselhinweise: Present Perfect vs. Past Simple',
        headers: ['Zeithinweis', 'Zeitform', 'Warum?', 'Beispiel'],
        rows: [
          ['ever / never / before', 'Present Perfect', 'Lebenserfahrung (ohne exakte Zeit)', 'Have you ever climbed a mountain?'],
          ['for + Zeitdauer', 'Present Perfect', 'Dauert bis heute an', "We've worked here for six years."],
          ['since + Startpunkt', 'Present Perfect', 'Damals begonnen, heute noch gültig', "She's taught math since 2018."],
          ['yet / already / just', 'Present Perfect', 'Ergebnis jetzt relevant', "I've just made fresh tea."],
          ['yesterday / last night', 'Past Simple', 'Abgeschlossener Zeitraum', 'He left early yesterday.'],
          ['... ago / in 2015', 'Past Simple', 'Konkretes vergangenes Datum', 'They opened the shop in 2015.'],
          ['When did ... ?', 'Past Simple', 'Frage nach genauem Zeitpunkt', 'When did you finish college?'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'I have seen that film yesterday.',
          right: 'I saw that film yesterday.',
          why: '„Yesterday“ ist eine abgeschlossene Zeitangabe und verlangt immer das Past Simple, niemals das Present Perfect.',
        },
        {
          wrong: 'She has worked at this bank since three years.',
          right: 'She has worked at this bank for three years.',
          why: 'Nutze „for“ bei einer Zeitdauer (three years, two hours) und „since“ bei einem Startpunkt (2022, Monday).',
        },
        {
          wrong: 'He has gone to London twice in his life.',
          right: 'He has been to London twice in his life.',
          why: '„Has been to“ bedeutet, jemand war dort und ist zurückgekehrt; „has gone to“ bedeutet, die Person ist gerade noch dort.',
        },
        {
          wrong: 'I live in this neighborhood since 2020.',
          right: 'I have lived in this neighborhood since 2020.',
          why: 'Anders als im Deutschen brauchen Handlungen, die in der Vergangenheit begannen und noch andauern, das Present Perfect – nicht das Present Simple.',
        },
        {
          wrong: 'Have you wrote the conclusion yet?',
          right: 'Have you written the conclusion yet?',
          why: 'Das Present Perfect verlangt immer das Partizip Perfekt (V3: written), nicht die Past-Simple-Form (V2: wrote).',
        },
      ],
      proTips: [
        'Nutze „been to“ für abgeschlossene Reisen („She has been to Tokyo — she loved it“) und „gone to“, wenn die Person gerade noch unterwegs ist („She has gone to Tokyo — she returns on Sunday“).',
        'Frage mit „How long have you...?“ im Present Perfect nach laufenden Situationen und mit „When did you...?“ im Past Simple nach abgeschlossenen Startpunkten.',
        'Eselsbrücke für „for“ vs. „since“: Kannst du die Zeit zählen („for 2 hours / 3 days / a long time“), nimm „for“. Nennt sie einen Punkt im Kalender oder auf der Uhr („since 9 a.m. / since June / since I was ten“), nimm „since“.',
        'Hinweis: Im lockeren amerikanischen Englisch hört man mit „just/already/yet“ manchmal das Past Simple („Did you eat yet?“); im internationalen Standardenglisch gilt jedoch das Present Perfect („Have you eaten yet?“).',
      ],
    },
  },

  'future-forms': {
    title: 'Zukunftsformen (Future Forms)',
    shortDesc:
      'Wähle souverän zwischen will, be going to, Present Continuous und Present Simple, wenn du über die Zukunft sprichst.',
    lesson: {
      overview:
        'Das Englische hat nicht nur eine einzige Zukunftsform – die Wahl richtet sich danach, WIE du das zukünftige Ereignis betrachtest. Nutze „will“ für spontane Entscheidungen, Versprechen, Angebote und Meinungsprognosen. Nutze „be going to“ für früher gefasste Pläne und Vorhersagen mit sichtbaren Beweisen. Nutze das Present Continuous für fest vereinbarte persönliche Termine und das Present Simple für offizielle Fahrpläne und zeitliche Nebensätze.',
      whenToUse: [
        {
          title: 'Spontane Entscheidungen, Angebote, Versprechen & Meinungen (will)',
          explanation:
            'Verwende will + Grundform, wenn du dich erst im Moment des Sprechens entscheidest, ein Versprechen oder Angebot machst oder eine persönliche Einschätzung mit Wörtern wie think, hope, probably oder I am sure ausdrückst.',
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
              tr: 'Dieser Koffer sieht schwer aus – ich trage ihn für dich.',
            },
            {
              en: "I promise I won't tell anyone your secret.",
              tr: 'Ich verspreche, ich werde niemandem dein Geheimnis verraten.',
            },
            {
              en: 'I think our team will win the final match.',
              tr: 'Ich glaube, unser Team wird das Finale gewinnen.',
            },
          ],
        },
        {
          title: 'Gefasste Pläne & sichtbare Anzeichen (be going to)',
          explanation:
            'Verwende am/is/are going to + Grundform, wenn dein Plan schon VOR dem Gespräch feststand oder wenn du gerade deutliche Beweise SIEHST, dass gleich etwas passiert.',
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
              tr: 'Wir werden nächstes Wochenende das Wohnzimmer neu streichen.',
            },
            {
              en: 'Look at those dark clouds — it is going to rain soon.',
              tr: 'Schau dir die dunklen Wolken an – es wird gleich regnen.',
            },
            {
              en: 'She is going to study architecture after high school.',
              tr: 'Sie hat vor, nach dem Abitur Architektur zu studieren.',
            },
          ],
        },
        {
          title: 'Fest vereinbarte Termine (Present Continuous)',
          explanation:
            'Wenn ein Zukunftsplan bereits mit einer anderen Person abgesprochen, gebucht oder im Kalender eingetragen ist (oft mit genauer Uhrzeit und Ort), steht das Present Continuous.',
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
              tr: 'Ich treffe Dr. Yilmaz morgen Nachmittag um 14:30 Uhr.',
            },
            {
              en: 'They are flying to Lisbon on Monday morning — the tickets are booked.',
              tr: 'Sie fliegen am Montagmorgen nach Lissabon – die Tickets sind gebucht.',
            },
            {
              en: 'We are having dinner with my aunt this Saturday.',
              tr: 'Wir essen diesen Samstag mit meiner Tante zu Abend.',
            },
          ],
        },
        {
          title: 'Fahrpläne & zukünftige Zeitsätze (Present Simple)',
          explanation:
            'Verwende das Present Simple für offizielle Zeitpläne (Züge, Flüge, Unterricht, Filme) UND in Nebensätzen mit when, as soon as, before, after und until – setze in diesen Nebensätzen niemals „will“.',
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
              tr: 'Der Hochgeschwindigkeitszug nach Eskisehir fährt um 8:15 Uhr ab.',
            },
            {
              en: 'I will call you as soon as I arrive at the hotel.',
              tr: 'Ich rufe dich an, sobald ich im Hotel ankomme.',
            },
            {
              en: 'The concert starts at nine, so let us leave early.',
              tr: 'Das Konzert beginnt um neun, also lass uns früh losgehen.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Will (Future Simple)',
          affirmative: "Subjekt + will ('ll) + V1",
          negative: "Subjekt + won't (will not) + V1",
          question: 'Will + Subjekt + V1?',
          example: "Will you help me move this desk? — Sure, I'll grab that end.",
        },
        {
          label: 'Be Going To',
          affirmative: 'am / is / are + going to + V1',
          negative: "am not / isn't / aren't + going to + V1",
          question: 'Am / Is / Are + Subjekt + going to + V1?',
          example: 'Is he going to buy a hybrid car next year?',
        },
        {
          label: 'Present Continuous & Present Simple für die Zukunft',
          affirmative: 'Verabredung: am/is/are + V-ing  |  Fahrplan: V1 / V1-s',
          negative: "isn't / aren't + V-ing  |  doesn't / don't + V1",
          question: 'Are you flying tomorrow?  |  When does the ferry leave?',
          example: "We're leaving once the movie ends at ten.",
        },
      ],
      quickTable: {
        title: 'Welche Zukunftsform soll ich wählen?',
        headers: ['Situation', 'Zukunftsform', 'Schlüsselhinweis', 'Beispiel'],
        rows: [
          ['Spontane Entscheidung / Angebot', 'will + V1', 'Gerade jetzt entschieden', "I'll answer the door!"],
          ['Versprechen / persönliche Vermutung', 'will + V1', 'promise, think, probably', "I think she'll love the gift."],
          ['Vorherige Absicht / Plan', 'be going to + V1', 'Bereits geplant', "I'm going to learn Spanish."],
          ['Prognose mit sichtbarem Beweis', 'be going to + V1', 'Look! Watch out!', "Watch out! You're going to slip."],
          ['Bestätigte Verabredung', 'Present Continuous', 'Kalender / gebuchte Zeit', "We're meeting at 6 tonight."],
          ['Fahrplan / Zeit-Nebensatz', 'Present Simple', 'at 9:00, when, as soon as', 'Text me when you land.'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'I will text you when I will get home.',
          right: 'I will text you when I get home.',
          why: 'Setze niemals „will“ in einen zukünftigen Nebensatz nach when, as soon as, before, after oder until – nimm stattdessen das Present Simple.',
        },
        {
          wrong: 'Look! That stack of books going to fall.',
          right: 'Look! That stack of books is going to fall.',
          why: 'Vergiss nie die passende Form von „be“ (am, is oder are) vor „going to“.',
        },
        {
          wrong: 'I think she will to pass the driving test easily.',
          right: 'I think she will pass the driving test easily.',
          why: 'Auf das Modalverb „will“ folgt direkt die Grundform ohne „to“ (pass, nicht „to pass“).',
        },
        {
          wrong: 'The train to Izmir will probably leaves at 7:30 every day.',
          right: 'The train to Izmir leaves at 7:30 every day.',
          why: 'Offizielle, wiederkehrende Fahrpläne stehen im Present Simple („leaves“). Und auch nach „will“ steht das Verb ohne -s.',
        },
        {
          wrong: 'Look at those black clouds — it is raining in five minutes.',
          right: 'Look at those black clouds — it is going to rain in five minutes.',
          why: 'Für Vorhersagen aufgrund sichtbarer Anzeichen nutzt man „be going to“, NICHT das Present Continuous (das für geplante menschliche Verabredungen steht).',
        },
      ],
      proTips: [
        'Nutze den „Entscheidungsmoment“-Test: Hast du dich erst jetzt beim Sprechen entschieden? Nimm „will“. Stand der Plan schon vor dem Gespräch fest? Nimm „be going to“.',
        'Nutze den „Kalender-Test“: Wenn eine andere Person, eine Buchung oder eine feste Uhrzeit im Spiel ist („meeting Sarah at 5“, „flying on Tuesday“), klingt das Present Continuous am natürlichsten.',
        'Nach „when“, „before“, „after“, „until“ und „as soon as“ steht für zukünftige Ereignisse immer das Present Simple („as soon as the class finishes“).',
        '„Gonna“ hört man oft in schneller Alltagssprache, Filmen und Songs – schreibe in Prüfungen, Aufsätzen und E-Mails aber immer „going to“.',
      ],
    },
  },

  'modal-verbs': {
    title: 'Modalverben (Modal Verbs)',
    shortDesc:
      'Beherrsche can, could, must, have to, should, may und might für Fähigkeiten, Pflichten, Verbote, Ratschläge und Möglichkeiten.',
    lesson: {
      overview:
        'Modalverben sind besondere Hilfsverben, die einem Vollverb Bedeutungen wie Fähigkeit, Erlaubnis, Ratschlag, Pflicht oder Möglichkeit hinzufügen. Echte Modalverben (can, could, must, should, may, might) bekommen in der 3. Person nie ein -s, brauchen kein do/does in Fragen oder Verneinungen und werden immer direkt von der Grundform ohne „to“ begleitet. Das Halb-Modalverb „have to“ drückt äußere Regeln aus und passt sich an Zeitform und Subjekt an (has to, had to, don\'t have to).',
      whenToUse: [
        {
          title: 'Fähigkeit & höfliche Bitten (can, could)',
          explanation:
            'Verwende „can“ für gegenwärtige Fähigkeiten sowie informelle Bitten oder Erlaubnis. Verwende „could“ für allgemeine Fähigkeiten in der Vergangenheit und für höflichere Bitten oder Angebote.',
          signalWords: ['now', 'when I was young', 'please', 'Excuse me'],
          examples: [
            {
              en: 'She can speak three languages fluently.',
              tr: 'Sie kann drei Sprachen fließend sprechen.',
            },
            {
              en: 'Could you open the window, please?',
              tr: 'Könnten Sie bitte das Fenster öffnen?',
            },
            {
              en: 'When he was ten, he could swim across the pool.',
              tr: 'Als er zehn war, konnte er durch das ganze Becken schwimmen.',
            },
          ],
        },
        {
          title: 'Pflicht vs. keine Pflicht (must, have to, don\'t have to)',
          explanation:
            'Nutze „must“ für starke innere Pflichten oder offizielle schriftliche Regeln und „have to“ für äußere Verpflichtungen, Gesetze sowie Vergangenheits-/Zukunftsformen (had to / will have to). „Mustn\'t“ bedeutet streng verboten, während „don\'t have to“ bedeutet, etwas ist freiwillig (nicht nötig) – genau wie „nicht müssen“ im Deutschen!',
          signalWords: ['mandatory', 'by law', 'forbidden', 'optional', 'rule'],
          examples: [
            {
              en: 'You must wear a seatbelt in the car.',
              tr: 'Du musst im Auto einen Sicherheitsgurt anlegen.',
            },
            {
              en: "Visitors mustn't take photos inside the museum.",
              tr: 'Besucher dürfen im Museum keine Fotos machen.',
            },
            {
              en: "Tomorrow is Sunday, so I don't have to wake up early.",
              tr: 'Morgen ist Sonntag, also muss ich nicht früh aufstehen.',
            },
          ],
        },
        {
          title: 'Ratschläge & Empfehlungen (should, shouldn\'t)',
          explanation:
            'Verwende „should“ oder „shouldn\'t“ für freundliche Ratschläge, eine Meinung darüber, was richtig ist, oder praktische Vorschläge.',
          signalWords: ['I think', 'if you ask me', 'really', 'probably'],
          examples: [
            {
              en: 'You should see a doctor about that cough.',
              tr: 'Wegen dieses Hustens solltest du zum Arzt gehen.',
            },
            {
              en: "We shouldn't leave our bags unattended.",
              tr: 'Wir sollten unsere Taschen nicht unbeaufsichtigt lassen.',
            },
            {
              en: 'Should I bring anything to the dinner party?',
              tr: 'Soll ich etwas zur Dinnerparty mitbringen?',
            },
          ],
        },
        {
          title: 'Möglichkeit & formelle Erlaubnis (may, might)',
          explanation:
            'Verwende „may“ und „might“ für unsichere Möglichkeiten in der Gegenwart oder Zukunft. „Might“ wirkt oft etwas unsicherer als „may“, und „may“ dient auch für formelle Erlaubnis.',
          signalWords: [
            'perhaps',
            'maybe',
            'not sure',
            'possibly',
            'it looks like',
          ],
          examples: [
            {
              en: 'Take an umbrella; it might rain later.',
              tr: 'Nimm einen Regenschirm mit; es könnte später regnen.',
            },
            {
              en: 'She may arrive a few minutes late because of traffic.',
              tr: 'Sie kommt wegen des Verkehrs vielleicht ein paar Minuten zu spät.',
            },
            {
              en: 'May I sit here?',
              tr: 'Darf ich mich hier hinsetzen?',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Echte Modalverben (can / could / must / should / may / might)',
          affirmative: 'Subjekt + modal + Grundform (V1)',
          negative: 'Subjekt + modal + not + Grundform (V1)',
          question: 'Modal + Subjekt + Grundform (V1)?',
          example: "You should rest today. / You shouldn't work late. / Should I call him?",
        },
        {
          label: 'Halb-Modalverb: Have to (Gegenwart)',
          affirmative: 'Subjekt + have/has to + Grundform (V1)',
          negative: "Subjekt + don't/doesn't have to + Grundform (V1)",
          question: 'Do/Does + Subjekt + have to + Grundform (V1)?',
          example: "He has to wear a badge. / He doesn't have to stay late. / Does he have to sign?",
        },
        {
          label: 'Pflicht in der Vergangenheit (had to)',
          affirmative: 'Subjekt + had to + Grundform (V1)',
          negative: "Subjekt + didn't have to + Grundform (V1)",
          question: 'Did + Subjekt + have to + Grundform (V1)?',
          example: "We had to wait outside. / We didn't have to pay. / Did you have to leave early?",
        },
      ],
      quickTable: {
        title: 'Kurzübersicht der Modalverb-Bedeutungen',
        headers: ['Modalverb', 'Hauptfunktion', 'Bedeutung der Verneinung', 'Beispiel'],
        rows: [
          ['can', 'Fähigkeit / informelle Bitte', "cannot / can't (nicht fähig / nicht erlaubt)", 'I can drive a manual car.'],
          ['could', 'Fähigkeit (Vergangenheit) / höfliche Bitte', "couldn't (konnte nicht)", 'Could you repeat that, please?'],
          ['must', 'Starke Pflicht / Regel', "mustn't (streng verboten / darf nicht)", "You mustn't park near the exit."],
          ['have to', 'Äußere Regel / Notwendigkeit', "don't have to (nicht nötig / muss nicht)", 'She has to finish by Friday.'],
          ['should', 'Ratschlag / beste Wahl', "shouldn't (schlechte Idee / sollte nicht)", 'You should drink more water.'],
          ['may', 'Möglichkeit / formelle Erlaubnis', 'may not (vielleicht nicht / nicht erlaubt)', 'May I ask a quick question?'],
          ['might', 'Weniger sichere Möglichkeit', 'might not (vielleicht nicht)', 'He might join us tonight.'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'She must to leave early today.',
          right: 'She must leave early today.',
          why: 'Echte Modalverben (can, could, must, should, may, might) stehen niemals mit „to“. Nur das Halb-Modalverb „have to“ braucht „to“.',
        },
        {
          wrong: 'He cans play the guitar very well.',
          right: 'He can play the guitar very well.',
          why: 'Echte Modalverben erhalten in der 3. Person Singular (he/she/it) niemals ein -s.',
        },
        {
          wrong: "It's free, so you mustn't buy a ticket.",
          right: "It's free, so you don't have to buy a ticket.",
          why: '„Mustn\'t“ heißt „darf nicht“ (Verbot), nicht „muss nicht“! Für „nicht nötig“ brauchst du immer „don\'t have to“.',
        },
        {
          wrong: 'Yesterday I must finish the report before noon.',
          right: 'Yesterday I had to finish the report before noon.',
          why: '„Must“ hat keine Vergangenheitsform für Pflichten. Nutze „had to“, wenn es um Notwendigkeit in der Vergangenheit geht.',
        },
        {
          wrong: 'Do you can help me with this box?',
          right: 'Can you help me with this box?',
          why: 'Echte Modalverben bilden Fragen durch Umstellung mit dem Subjekt – niemals mit „do/does/did“.',
        },
      ],
      proTips: [
        'Bei „mustn\'t“ vs. „don\'t have to“ hilft der Test: „Bekomme ich Ärger, wenn ich es tue?“ Wenn ja → „mustn\'t“ (darf nicht). Wenn nein → „don\'t have to“ (muss nicht).',
        'Vermeide „maybe“ und „might“ zusammen im selben Satz (sag „It might snow“, nicht „Maybe it might snow“), damit dein Englisch präzise klingt.',
        'Bei Fragen mit „may“ klingt „May I...?“ höflich und formell; „Can I...?“ ist unter Freunden natürlich, und „Could I...?“ passt fast immer.',
        'Denke daran, dass es keine Zukunftsform von „can“ oder „must“ gibt: Nutze „will be able to“ (werden können) und „will have to“ (werden müssen).',
      ],
    },
  },

  'articles-quantifiers': {
    title: 'Artikel & Mengenangaben (Articles & Quantifiers)',
    shortDesc:
      'Erkenne sicher, wann du a, an, the oder keinen Artikel brauchst, und wähle treffsicher zwischen some, any, much, many, a few und a little.',
    lesson: {
      overview:
        'Artikel (a, an, the und der Nullartikel) zeigen an, ob ein Nomen allgemein gemeint ist, zum ersten Mal erwähnt wird oder bereits bekannt und konkret ist. Mengenangaben (some, any, much, many, a few, a little) hängen davon ab, ob ein Nomen zählbar oder unzählbar ist. Wer die Ausspracheregeln („an hour“, „a university“) und die Zählbarkeit („much advice“, „many books“) beherrscht, vermeidet viele typische Fehler.',
      whenToUse: [
        {
          title: 'Unbestimmte Artikel (a / an) — Laut, nicht Schreibweise',
          explanation:
            'Verwende „a“ oder „an“ nur vor zählbaren Nomen im Singular, wenn etwas unbestimmt oder neu eingeführt ist. Wähle „a“ vor einem KonsonantenLAUT und „an“ vor einem VokalLAUT.',
          signalWords: ['first mention', 'one of many', 'jobs', 'per/every'],
          examples: [
            {
              en: 'She bought a university sweatshirt and an umbrella.',
              tr: 'Sie kaufte ein Uni-Sweatshirt und einen Regenschirm.',
            },
            {
              en: 'He waited for an hour outside the clinic.',
              tr: 'Er wartete eine Stunde lang vor der Klinik.',
            },
            {
              en: 'My cousin is an engineer in Berlin.',
              tr: 'Mein Cousin ist Ingenieur in Berlin.',
            },
          ],
        },
        {
          title: 'Bestimmter Artikel (the) vs. Nullartikel (Ø)',
          explanation:
            'Verwende „the“, wenn beide Seiten genau wissen, welcher Gegenstand gemeint ist, bei der zweiten Erwähnung, bei einzigartigen Dingen (the sun), Superlativen und Musikinstrumenten. Verwende KEINEN Artikel (Nullartikel) bei Plural- und unzählbaren Nomen im allgemeinen Sinn sowie bei Sportarten, Sprachen und den meisten Ländern.',
          signalWords: [
            'second mention',
            'only one',
            'superlatives (the best)',
            'general plurals',
          ],
          examples: [
            {
              en: 'I saw a cat in the garden. The cat looked very sleepy.',
              tr: 'Ich habe eine Katze im Garten gesehen. Die Katze sah sehr schläfrig aus.',
            },
            {
              en: 'Music helps me focus while I study.',
              tr: 'Musik hilft mir, mich beim Lernen zu konzentrieren.',
            },
            {
              en: 'They traveled to Japan after visiting the United Kingdom.',
              tr: 'Sie reisten nach Japan, nachdem sie das Vereinigte Königreich besucht hatten.',
            },
          ],
        },
        {
          title: 'Some vs. Any & Much vs. Many',
          explanation:
            'Nutze „some“ in bejahten Sätzen sowie bei höflichen Angeboten und Bitten; nutze „any“ in Verneinungen und allgemeinen Fragen. Nutze „many“ bei zählbaren Pluralnomen und „much“ bei unzählbaren Nomen (vor allem in Fragen und Verneinungen). „A lot of“ funktioniert bequem bei beiden.',
          signalWords: [
            'Would you like...?',
            'Do you have...?',
            'not much',
            'how many',
          ],
          examples: [
            {
              en: 'Would you like some coffee?',
              tr: 'Möchtest du etwas Kaffee?',
            },
            {
              en: "We don't have any milk left in the fridge.",
              tr: 'Wir haben keine Milch mehr im Kühlschrank.',
            },
            {
              en: 'How many emails do you receive every day?',
              tr: 'Wie viele E-Mails bekommst du jeden Tag?',
            },
          ],
        },
        {
          title: 'A Few / Few vs. A Little / Little',
          explanation:
            'Verwende „a few“ / „few“ mit zählbaren Pluralnomen und „a little“ / „little“ mit unzählbaren Nomen. Das „a“ sorgt für eine positive Färbung („eine kleine Menge, genug“), ohne „a“ wirkt es negativ („fast nichts, zu wenig“).',
          signalWords: [
            'a small number',
            'some enough',
            'almost none',
            'hardly any',
          ],
          examples: [
            {
              en: 'I have a few close friends who live nearby.',
              tr: 'Ich habe ein paar enge Freunde, die in der Nähe wohnen.',
            },
            {
              en: 'We still have a little time before the bus arrives.',
              tr: 'Wir haben noch ein wenig Zeit, bevor der Bus kommt.',
            },
            {
              en: 'Very few people attended the early lecture.',
              tr: 'Nur sehr wenige Leute besuchten die frühe Vorlesung.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Zählbare Pluralnomen (books, ideas, emails)',
          affirmative: 'some / a lot of / many / a few + Pluralnomen',
          negative: 'not any / not many / few + Pluralnomen',
          question: 'Are there any / How many + Pluralnomen?',
          example: "She has a few questions. / We don't have many chairs. / How many chairs are there?",
        },
        {
          label: 'Unzählbare Nomen (water, advice, traffic, money)',
          affirmative: 'some / a lot of / a little + unzählbares Nomen',
          negative: 'not any / not much / little + unzählbares Nomen',
          question: 'Is there any / How much + unzählbares Nomen?',
          example: "He gave me some useful advice. / There isn't much sugar left. / How much time do we have?",
        },
        {
          label: 'Artikelwahl (zählbares Nomen im Singular)',
          affirmative: 'a / an + Nomen (allgemein, Ersterwähnung) | the + Nomen (spezifisch)',
          negative: 'not a / an + Nomen | not the + Nomen',
          question: 'Do you have a / an + Nomen? | Where is the + Nomen?',
          example: 'I need a pen. / Pass me the blue pen on the desk.',
        },
      ],
      quickTable: {
        title: 'Artikel & Mengenangaben auf einen Blick',
        headers: ['Wort', 'Nomenart', 'Hauptbedeutung / Tonfall', 'Beispiel'],
        rows: [
          ['a / an', 'Singular, zählbar', 'Unbestimmt (Ausspracheregel)', 'a uniform, an honest man'],
          ['the', 'Jedes spezifische Nomen', 'Bekannt, einzigartig oder 2. Erwähnung', 'the moon, the tallest building'],
          ['Ø (kein Artikel)', 'Plural / unzählbar', 'Allgemeine Ideen, Sport, Sprachen', 'Coffee keeps me awake.'],
          ['some', 'Plural / unzählbar', 'Bejahte Sätze, Angebote/Bitten', 'Can I have some water?'],
          ['any', 'Plural / unzählbar', 'Verneinungen & allgemeine Fragen', 'Is there any bread left?'],
          ['many', 'Plural, zählbar', 'Große Anzahl (meist Frage / Vern.)', "There aren't many seats."],
          ['much', 'Unzählbar', 'Große Menge (meist Frage / Vern.)', 'How much luggage do you have?'],
          ['a few / a little', 'Zählbar / unzählbar', 'Wenig, aber positiv / genug', 'a few minutes, a little salt'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'He is studying at an university in London.',
          right: 'He is studying at a university in London.',
          why: '„University“ beginnt mit einem /j/-Konsonantenlaut („juh“), daher steht „a“ statt „an“. Entscheidend ist der Klang, nicht die Schreibweise.',
        },
        {
          wrong: 'Thank you for giving me an useful advice.',
          right: 'Thank you for giving me some useful advice.',
          why: '„Advice“ ist im Englischen unzählbar – benutze niemals „a/an“ oder einen Plural („advices“).',
        },
        {
          wrong: 'How many money do you need for the trip?',
          right: 'How much money do you need for the trip?',
          why: '„Money“ ist unzählbar. Nutze „much“ für Geld insgesamt und „many“ für zählbare Einheiten wie Dollar oder Münzen.',
        },
        {
          wrong: 'I love the dogs because they are loyal animals.',
          right: 'I love dogs because they are loyal animals.',
          why: 'Wenn du allgemein über Nomen im Plural sprichst, steht im Englischen kein „the“.',
        },
        {
          wrong: 'There are a little students waiting outside.',
          right: 'There are a few students waiting outside.',
          why: '„Students“ ist ein zählbares Pluralnomen – verwende daher „a few“ statt „a little“.',
        },
      ],
      proTips: [
        'Vorsicht bei typisch unzählbaren Nomen, die in anderen Sprachen (auch im Deutschen) oft zählbar sind: information, advice, furniture, luggage, news, homework, traffic und equipment.',
        'Teste „a“ vs. „an“ laut: Bildet dein Mund am Anfang einen „j“- oder „w“-Laut (a European city, a one-way ticket), nimm „a“; ist ein Buchstabe vor einem Vokallaut stumm (an hour, an honest answer), nimm „an“.',
        'Auch wenn „some“ meist in bejahten Sätzen steht, ist es bei Angeboten und Bitten die natürliche höfliche Wahl: „Would you like some tea?“ klingt freundlicher als „any tea“.',
        'Nutze „a lot of“, wenn du in bejahten Sätzen auf Nummer sicher gehen willst – es passt sowohl zu zählbaren Pluralnomen als auch zu unzählbaren Nomen.',
      ],
    },
  },

  prepositions: {
    title: 'Präpositionen: Zeit, Ort & Bewegung (Prepositions)',
    shortDesc:
      'Gewinne Sicherheit bei in, on und at für Zeit und Ort sowie bei wichtigen Bewegungspräpositionen wie into, across, through und towards.',
    lesson: {
      overview:
        'Präpositionen verknüpfen Nomen mit Angaben zu Zeit, Ort und Richtung. Für Zeit und Ort folgt das Englische einer praktischen Pyramide von weit („in“) über mittel („on“) bis genau („at“). Bewegungspräpositionen zeigen, wie sich jemand oder etwas bewegt – hinein („into“), über eine flache Oberfläche („across“), durch einen Tunnel oder Wald („through“) oder ohne Präposition vor „home“.',
      whenToUse: [
        {
          title: 'Zeitpräpositionen: IN, ON, AT (und keine Präposition)',
          explanation:
            'Verwende „in“ für längere Zeiträume und Tageszeiten (Monate, Jahre, Jahreszeiten, in the morning). Verwende „on“ für Tage und Daten (on Monday, on June 5th, on Friday night). Verwende „at“ für genaue Uhrzeiten und Zeitpunkte (at 7:30, at midnight, at night). Setze KEINE Präposition vor this, next, last, every, yesterday oder tomorrow.',
          signalWords: [
            'in 2026',
            'on Tuesday',
            'at noon',
            'next week (no prep)',
          ],
          examples: [
            {
              en: 'The conference starts at 9:00 a.m. on Thursday.',
              tr: 'Die Konferenz beginnt am Donnerstag um 9:00 Uhr.',
            },
            {
              en: 'We usually travel to the coast in July.',
              tr: 'Wir fahren normalerweise im Juli an die Küste.',
            },
            {
              en: "Let's meet again next Friday.",
              tr: 'Lass uns nächsten Freitag wieder treffen.',
            },
          ],
        },
        {
          title: 'Ortspräpositionen: IN, ON, AT',
          explanation:
            'Verwende „in“ für geschlossene Räume, Zimmer, Städte, Länder, Autos und Taxis. Verwende „on“ für Oberflächen, Stockwerke, Straßen, Bildschirme und öffentliche Verkehrsmittel (on the bus, on the train). Verwende „at“ für genaue Punkte, Veranstaltungen, vollständige Adressen mit Hausnummer sowie feste Wendungen wie „at home“, „at work“ und „at the bus stop“.',
          signalWords: [
            'in Istanbul',
            'on the table',
            'at the station',
            'in a taxi',
          ],
          examples: [
            {
              en: 'Your keys are on the kitchen counter.',
              tr: 'Deine Schlüssel liegen auf der Küchenarbeitsplatte.',
            },
            {
              en: 'I left my jacket in the car.',
              tr: 'Ich habe meine Jacke im Auto liegen lassen.',
            },
            {
              en: 'She is waiting for us at the main entrance.',
              tr: 'Sie wartet am Haupteingang auf uns.',
            },
          ],
        },
        {
          title: 'Bewegungspräpositionen',
          explanation:
            'Nutze „to“ für Ziele (außer „go home“), „into“ beim Betreten eines umschlossenen Raums, „out of“ beim Verlassen, „across“ für die Überquerung einer flachen Fläche von einer Seite zur anderen, „through“ für die Bewegung innerhalb eines 3D-Raums (Tunnel, Menschenmenge, Wald) und „along“ entlang einer Linie wie einer Straße oder eines Flusses.',
          signalWords: [
            'walk into',
            'swim across',
            'drive through',
            'walk along',
          ],
          examples: [
            {
              en: 'The cat jumped into the cardboard box.',
              tr: 'Die Katze sprang in den Karton.',
            },
            {
              en: 'They walked across the bridge to reach the old town.',
              tr: 'Sie gingen über die Brücke, um die Altstadt zu erreichen.',
            },
            {
              en: 'The train passed through a long mountain tunnel.',
              tr: 'Der Zug fuhr durch einen langen Bergtunnel.',
            },
          ],
        },
        {
          title: 'Dauer & Fristen (for, since, during, by, until)',
          explanation:
            'Nutze „for“ für eine Zeitdauer (for two weeks), „since“ für einen Startpunkt (since 2021) und „during“ für ein benanntes Ereignis oder eine Zeitspanne (during the meeting). Nutze „by“ für eine Frist („spätestens bis“) und „until“ für eine Handlung, die bis zu einem Endpunkt andauert.',
          signalWords: [
            'for 3 hours',
            'since Monday',
            'during class',
            'by Friday',
            'until 6 p.m.',
          ],
          examples: [
            {
              en: 'Please submit the form by Friday afternoon.',
              tr: 'Bitte reichen Sie das Formular bis spätestens Freitagnachmittag ein.',
            },
            {
              en: "The library stays open until nine o'clock.",
              tr: 'Die Bibliothek bleibt bis neun Uhr geöffnet.',
            },
            {
              en: 'She fell asleep during the movie.',
              tr: 'Sie ist während des Films eingeschlafen.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Die Zeitpyramide: IN → ON → AT',
          affirmative: 'IN (Monate/Jahre/Jahreszeiten/Morgen) | ON (Tage/Daten) | AT (Uhrzeiten/Nacht)',
          negative: 'KEINE Präposition bei: this / next / last / every / tomorrow / yesterday',
          question: 'When / What time does the event start?',
          example: 'in winter / in the evening | on Monday morning / on April 2nd | at 6:30 / at midnight',
        },
        {
          label: 'Ort: Umschlossen vs. Fläche vs. Punkt',
          affirmative: 'IN (Box, Raum, Stadt, Auto) | ON (Wand, Boden, Bus, Zug) | AT (Ecke, Tür, Event)',
          negative: 'Sag „arrive at“ (Ort/Gebäude) oder „arrive in“ (Stadt/Land), NICHT „arrive to“.',
          question: 'Where are you? / Where did you leave it?',
          example: 'in Izmir / on the second floor / at the airport',
        },
        {
          label: 'Bewegungsverben + Präposition',
          affirmative: 'Subjekt + Bewegungsverb + into / out of / across / through / along / towards + Nomen',
          negative: 'KEIN „to“ vor „home“: go home, drive home, arrive home.',
          question: 'Where did they run / walk / drive?',
          example: 'She walked along the river and went straight home.',
        },
      ],
      quickTable: {
        title: 'Spickzettel für Präpositionen',
        headers: ['Kategorie', 'Präposition', 'Grundidee', 'Beispiele'],
        rows: [
          ['Zeit', 'in', 'Lange Zeiträume & Tageszeiten', 'in May, in 2025, in the afternoon'],
          ['Zeit', 'on', 'Bestimmte Tage & Daten', 'on Sunday, on July 4th, on my birthday'],
          ['Zeit', 'at', 'Uhrzeiten & exakte Punkte', 'at 8:15, at noon, at night, at midnight'],
          ['Ort', 'in', 'Innen / begrenztes Gebiet / Auto', 'in the bag, in Rome, in a taxi'],
          ['Ort', 'on', 'Fläche / Etage / öffentl. Verkehr', 'on the desk, on the bus, on the wall'],
          ['Ort', 'at', 'Punkt / Station / Adresse / Event', 'at the door, at work, at the concert'],
          ['Bewegung', 'across', 'Flache Fläche von Seite zu Seite', 'walk across the street / bridge'],
          ['Bewegung', 'through', '3D-Raum (hinein und wieder hinaus)', 'drive through the tunnel / park'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'Our flight leaves in Monday morning.',
          right: 'Our flight leaves on Monday morning.',
          why: 'Steht eine Tageszeit zusammen mit einem bestimmten Wochentag („Monday morning“), brauchst du „on“ statt „in“.',
        },
        {
          wrong: 'After the exam, I am going to go to home.',
          right: 'After the exam, I am going to go home.',
          why: '„Home“ wirkt nach Bewegungsverben als Richtungsadverb – setze davor niemals „to“.',
        },
        {
          wrong: 'We finally arrived to the hotel at midnight.',
          right: 'We finally arrived at the hotel at midnight.',
          why: 'Nutze „arrive at“ für Gebäude/Punkte und „arrive in“ für Städte/Länder – niemals „arrive to“.',
        },
        {
          wrong: "Let's meet in the next Tuesday.",
          right: "Let's meet next Tuesday.",
          why: 'Vor „next“, „last“, „this“ oder „every“ steht niemals „in“, „on“ oder „at“.',
        },
        {
          wrong: 'She dropped her phone on the taxi.',
          right: 'She dropped her phone in the taxi.',
          why: 'Nutze „in“ für kleine geschlossene Fahrzeuge zum Hineinsetzen (car, taxi, van) und „on“ für größere Verkehrsmittel, in denen man gehen kann (bus, train, plane).',
        },
      ],
      proTips: [
        'Nutze den „Aufstehen-und-Gehen“-Trick für Verkehrsmittel: Kannst du durch einen Gang laufen (bus, train, plane, ship), nimm „on“; steigst du direkt in einen Sitz (car, taxi), nimm „in“.',
        'Stell dir „across“ wie einen flachen Pfannkuchen vor (Straße, Fluss, Feld) und „through“ wie einen Strohhalm oder Tunnel (Rohr, Bäume, Türöffnung, Menschenmenge).',
        'Es heißt „at night“ (nicht „in the night“ bei allgemeinen Gewohnheiten), obwohl morning, afternoon und evening alle mit „in the...“ stehen.',
        'Unterschied „by“ vs. „until“: „by 5 p.m.“ heißt spätestens bis 17 Uhr fertig (Frist); „until 5 p.m.“ heißt durchgehend bis 17 Uhr (Endpunkt).',
      ],
    },
  },

  conditionals: {
    title: 'Bedingungssätze: Typ 0, 1, 2 & 3 (Conditionals)',
    shortDesc:
      'Drücke Fakten, reale Zukunftsmöglichkeiten, vorgestellte Gegenwartssituationen und vergangenes Bedauern mit den vier zentralen if-Sätzen aus.',
    lesson: {
      overview:
        'Bedingungssätze verknüpfen eine Bedingung (if-Satz) mit einer Folge (Hauptsatz). Das Englische ordnet sie nach Realitätsgrad und Zeitpunkt in vier Grundmuster: Typ 0 (immer wahr), Typ 1 (reale Zukunft), Typ 2 (vorgestellte Gegenwart/Zukunft) und Typ 3 (unmögliche Vergangenheit/Bedauern). Eine goldene Regel gilt für alle vier Typen: Setze niemals „will“ oder „would“ in den if-Satz selbst.',
      whenToUse: [
        {
          title: 'Typ 0 (Zero Conditional) — Fakten, Regeln & Gewohnheiten',
          explanation:
            'Verwende den Typ 0 für naturwissenschaftliche Tatsachen, automatische Folgen und Routinen, die immer zutreffen, sobald die Bedingung eintritt. „If“ lässt sich oft durch „when“ ersetzen.',
          signalWords: ['always', 'whenever', 'every time', 'if/when'],
          examples: [
            {
              en: 'If you heat ice, it melts.',
              tr: 'Wenn man Eis erhitzt, schmilzt es.',
            },
            {
              en: "If I drink coffee after 6 p.m., I can't sleep.",
              tr: 'Wenn ich nach 18 Uhr Kaffee trinke, kann ich nicht schlafen.',
            },
            {
              en: "Plants die if they don't get enough sunlight.",
              tr: 'Pflanzen sterben, wenn sie nicht genug Sonnenlicht bekommen.',
            },
          ],
        },
        {
          title: 'Typ 1 (First Conditional) — Reale Zukunftsmöglichkeiten',
          explanation:
            'Verwende den Typ 1 für realistische Situationen in der Zukunft und ihre wahrscheinlichen Folgen. Im if-Satz steht das Present Simple, im Hauptsatz „will / won\'t / can / may“ (oder ein Imperativ). „Unless“ bedeutet „if ... not“ („wenn nicht / es sei denn“).',
          signalWords: [
            'tomorrow',
            'later',
            'next week',
            'unless',
            'as soon as',
          ],
          examples: [
            {
              en: 'If it rains tomorrow, we will cancel the picnic.',
              tr: 'Wenn es morgen regnet, sagen wir das Picknick ab.',
            },
            {
              en: "She won't catch the train unless she leaves now.",
              tr: 'Sie wird den Zug nicht erwischen, wenn sie nicht jetzt losgeht.',
            },
            {
              en: 'Call me if you need any help with the luggage.',
              tr: 'Ruf mich an, wenn du Hilfe mit dem Gepäck brauchst.',
            },
          ],
        },
        {
          title: 'Typ 2 (Second Conditional) — Unwirkliche / vorgestellte Gegenwart & Zukunft',
          explanation:
            'Verwende den Typ 2 für hypothetische, unwahrscheinliche oder unmögliche Situationen in Gegenwart oder Zukunft sowie für Ratschläge („If I were you...“). Im if-Satz steht das Past Simple, im Hauptsatz „would / could / might + V1“.',
          signalWords: [
            'If I were you',
            'imagine',
            'right now (unreal)',
            'dream',
          ],
          examples: [
            {
              en: 'If I had more free time, I would learn Japanese.',
              tr: 'Wenn ich mehr freie Zeit hätte, würde ich Japanisch lernen.',
            },
            {
              en: 'If I were you, I would accept that job offer.',
              tr: 'An deiner Stelle würde ich dieses Jobangebot annehmen.',
            },
            {
              en: 'What would you do if you found a wallet on the bus?',
              tr: 'Was würdest du tun, wenn du im Bus einen Geldbeutel fändest?',
            },
          ],
        },
        {
          title: 'Typ 3 (Third Conditional) — Vorgestellte Vergangenheit & Bedauern',
          explanation:
            'Verwende den Typ 3, um dir einen anderen Ausgang in der Vergangenheit vorzustellen – etwas, das sich nicht mehr ändern lässt (Bedauern oder Erleichterung). Im if-Satz steht das Past Perfect („had + V3“), im Hauptsatz „would/could/might have + V3“.',
          signalWords: [
            'yesterday',
            'last year',
            'regret',
            'if only',
            'back then',
          ],
          examples: [
            {
              en: "If we had left earlier, we wouldn't have missed the flight.",
              tr: 'Wenn wir früher losgefahren wären, hätten wir den Flug nicht verpasst.',
            },
            {
              en: 'She would have passed the exam if she had studied harder.',
              tr: 'Sie hätte die Prüfung bestanden, wenn sie härter gelernt hätte.',
            },
            {
              en: "If they hadn't warned us, we might have taken the wrong road.",
              tr: 'Wenn sie uns nicht gewarnt hätten, hätten wir vielleicht die falsche Straße genommen.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Typ 0 & Typ 1 (Real)',
          affirmative: 'Typ 0: If + V1, V1  |  Typ 1: If + V1, will + V1',
          negative: "If + don't/doesn't + V1, won't + V1",
          question: 'Will + Subjekt + V1 + if + Subjekt + V1?',
          example: 'If you press this button, the screen turns on. / If she studies, she will pass.',
        },
        {
          label: 'Typ 2 (Vorgestellte Gegenwart/Zukunft)',
          affirmative: 'If + V2 (oder were), would/could/might + V1',
          negative: "If + didn't + V1 (oder weren't), wouldn't + V1",
          question: 'Would + Subjekt + V1 + if + Subjekt + V2?',
          example: 'If I lived by the sea, I would swim every morning.',
        },
        {
          label: 'Typ 3 (Vorgestellte Vergangenheit)',
          affirmative: 'If + had + V3, would/could/might + have + V3',
          negative: "If + hadn't + V3, wouldn't + have + V3",
          question: 'Would + Subjekt + have + V3 + if + Subjekt + had + V3?',
          example: "If he had saved the file, he wouldn't have lost his work.",
        },
      ],
      quickTable: {
        title: 'Die vier Bedingungssätze im Vergleich',
        headers: ['Typ', 'Zeitform im if-Satz', 'Hauptsatz', 'Realität / Zeit'],
        rows: [
          ['Typ 0 (Zero)', 'Present Simple (V1)', 'Present Simple (V1)', 'Immer wahr (Fakten, Regeln)'],
          ['Typ 1 (First)', 'Present Simple (V1)', 'will / can / may + V1', 'Reale & wahrscheinliche Zukunft'],
          ['Typ 2 (Second)', 'Past Simple (V2 / were)', 'would / could / might + V1', 'Vorgestellte Gegenwart / Zukunft'],
          ['Typ 3 (Third)', 'Past Perfect (had + V3)', 'would / could / might + have + V3', 'Vorgestellte Vergangenheit / Bedauern'],
          ['Unless (= if not)', 'Bejahtes Verb nach unless', 'will / would + V1', 'Verneinte Bedingung ohne „not“'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'If it will snow tomorrow, the schools will close.',
          right: 'If it snows tomorrow, the schools will close.',
          why: 'Im Typ 1 darf NIEMALS „will“ im if-Satz stehen. Verwende nach „if“ das Present Simple.',
        },
        {
          wrong: 'If I would have a car, I would drive to work.',
          right: 'If I had a car, I would drive to work.',
          why: 'Im Typ 2 steht im if-Satz das Past Simple („had“), niemals „would + Verb“.',
        },
        {
          wrong: 'If you had told me, I would help you yesterday.',
          right: 'If you had told me, I would have helped you yesterday.',
          why: 'Im Typ 3 muss der Hauptsatz für die Vergangenheit „would have + V3“ enthalten, nicht „would + V1“.',
        },
        {
          wrong: "You won't succeed unless you don't try harder.",
          right: "You won't succeed unless you try harder.",
          why: '„Unless“ bedeutet bereits „if ... not“. Ein zusätzliches „don\'t“ erzeugt eine doppelte Verneinung und dreht den Sinn um.',
        },
        {
          wrong: 'If I was you, I would apologize right away.',
          right: 'If I were you, I would apologize right away.',
          why: 'Im geschriebenen Standardenglisch und in Prüfungen steht in der festen Wendung „If I were you“ immer die Konjunktivform „were“.',
        },
      ],
      proTips: [
        'Setze ein Komma NUR, wenn der if-Satz vorne steht („If it rains, we\'ll stay home.“). Steht der Hauptsatz zuerst, entfällt das Komma („We\'ll stay home if it rains.“).',
        'Erkenne den Unterschied zwischen „would“ und „had“ in Kurzformen: „\'d + V1“ steht für „would“ (I\'d go), „\'d + V3“ steht für „had“ (If I\'d gone).',
        'Um Typ 2 und Typ 3 blitzschnell zu unterscheiden, schau auf das Zeitwort: gedachtes „now / tomorrow“ → Typ 2; gedachtes „yesterday / last year“ → Typ 3.',
        'Sowohl im Typ 2 als auch im Typ 3 kannst du „would“ durch „could“ (Fähigkeit/Möglichkeit) oder „might“ (Unsicherheit) ersetzen, um feinere Nuancen auszudrücken.',
      ],
    },
  },

  'passive-voice': {
    title: 'Passiv (Passive Voice)',
    shortDesc:
      'Lege den Fokus auf die Handlung und ihr Ziel mit be + Partizip Perfekt über alle Zeitformen und Modalverben hinweg.',
    lesson: {
      overview:
        'Verwende das Passiv, wenn die Handlung selbst oder die Person/Sache, die sie erfährt, wichtiger ist als die handelnde Person. Gebildet wird das Passiv mit der passenden Zeitform von „be“ und dem Partizip Perfekt (V3). Ist der Handelnde (Agent) dennoch wichtig oder überraschend, hängst du ihn mit „by“ am Satzende an.',
      whenToUse: [
        {
          title: 'Unbekannter oder unwichtiger Handelnder',
          explanation:
            'Wähle das Passiv, wenn du nicht weißt, wer gehandelt hat, wenn es aus dem Zusammenhang klar ist oder wenn die handelnde Person schlicht unwichtig ist.',
          signalWords: [
            'someone',
            'people',
            'police',
            'in general',
            'usually',
            'every year',
          ],
          examples: [
            {
              en: 'My bicycle was stolen outside the train station last night.',
              tr: 'Mein Fahrrad wurde letzte Nacht vor dem Bahnhof gestohlen.',
            },
            {
              en: 'Spanish is spoken in more than twenty countries.',
              tr: 'Spanisch wird in mehr als zwanzig Ländern gesprochen.',
            },
            {
              en: 'All parcels are delivered before 5 p.m. on weekdays.',
              tr: 'Alle Pakete werden werktags vor 17:00 Uhr zugestellt.',
            },
          ],
        },
        {
          title: 'Formelle Sprache, Wissenschaft & Nachrichten',
          explanation:
            'Akademische Berichte, Schlagzeilen, offizielle Hinweise und technische Anleitungen bevorzugen das Passiv, weil es sachlich wirkt und Fakten sowie Abläufe in den Mittelpunkt stellt.',
          signalWords: [
            'according to',
            'research',
            'official notice',
            'required',
            'prohibited',
            'discovered',
          ],
          examples: [
            {
              en: 'The samples were heated to 80 degrees Celsius for ten minutes.',
              tr: 'Die Proben wurden zehn Minuten lang auf 80 Grad Celsius erhitzt.',
            },
            {
              en: 'Smoking is not permitted inside the terminal building.',
              tr: 'Im Terminalgebäude ist das Rauchen nicht gestattet.',
            },
            {
              en: 'Three new species have been discovered in the rain forest.',
              tr: 'Im Regenwald wurden drei neue Arten entdeckt.',
            },
          ],
        },
        {
          title: 'Betonung des Betroffenen (mit „by“)',
          explanation:
            'Beginne mit der Person, dem Objekt oder dem Werk, das du hervorheben möchtest, und ergänze „by + Handelnder“, wenn die Nennung von Urheber oder Ursache wichtig ist.',
          signalWords: [
            'by',
            'designed by',
            'written by',
            'built by',
            'invented by',
          ],
          examples: [
            {
              en: 'This historic bridge was designed by a local architect in 1924.',
              tr: 'Diese historische Brücke wurde 1924 von einem lokalen Architekten entworfen.',
            },
            {
              en: 'The novel was translated into Turkish by an award-winning poet.',
              tr: 'Der Roman wurde von einem preisgekrönten Dichter ins Türkische übersetzt.',
            },
            {
              en: 'The power outage was caused by a severe winter storm.',
              tr: 'Der Stromausfall wurde durch einen schweren Wintersturm verursacht.',
            },
          ],
        },
        {
          title: 'Laufendes, abgeschlossenes & modales Passiv',
          explanation:
            'Kombiniere das Passiv mit Verlaufsformen („being + V3“), Perfektformen („been + V3“) oder Modalverben („modal + be + V3“), um laufende Vorgänge, frische Ergebnisse, Regeln oder Möglichkeiten auszudrücken.',
          signalWords: [
            'right now',
            'currently',
            'already',
            'yet',
            'must',
            'should',
            'can',
          ],
          examples: [
            {
              en: 'The main road is being resurfaced this week, so expect delays.',
              tr: 'Die Hauptstraße wird diese Woche neu asphaltiert, rechne also mit Verzögerungen.',
            },
            {
              en: 'The safety form must be signed before you enter the lab.',
              tr: 'Das Sicherheitsformular muss unterschrieben werden, bevor du das Labor betrittst.',
            },
            {
              en: 'The flight had already been delayed twice before we arrived.',
              tr: 'Der Flug war bereits zweimal verschoben worden, bevor wir ankamen.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Einfaches Passiv (Gegenwart / Vergangenheit)',
          affirmative: 'Subjekt + am/is/are (was/were) + V3',
          negative: 'Subjekt + am/is/are (was/were) + not + V3',
          question: 'Am/Is/Are (Was/Were) + Subjekt + V3?',
          example: 'The orders are packed carefully. / Were the tickets sent yesterday?',
        },
        {
          label: 'Verlaufs- & Perfekt-Passiv',
          affirmative: 'Subjekt + is/was being + V3  |  has/have/had been + V3',
          negative: 'Subjekt + is/was not being + V3  |  has/have/had not been + V3',
          question: 'Is/Was + Subjekt + being + V3?  |  Has/Have/Had + Subjekt + been + V3?',
          example: 'The roof is being fixed. / Has the contract been signed yet?',
        },
        {
          label: 'Modales Passiv',
          affirmative: 'Subjekt + modal + be + V3',
          negative: 'Subjekt + modal + not + be + V3',
          question: 'Modal + Subjekt + be + V3?',
          example: 'This medicine should be kept in a cool place.',
        },
      ],
      quickTable: {
        title: 'Umwandlung von Aktiv zu Passiv',
        headers: ['Zeitform / Form', 'Aktiv-Muster', 'Passiv-Muster', 'Passiv-Beispiel'],
        rows: [
          ['Present Simple', 'writes / write', 'am/is/are + written', 'Emails are checked daily.'],
          ['Past Simple', 'wrote', 'was/were + written', 'The letter was mailed on Monday.'],
          ['Present Continuous', 'is/are writing', 'am/is/are being + written', 'A new song is being recorded.'],
          ['Past Continuous', 'was/were writing', 'was/were being + written', 'The hall was being cleaned.'],
          ['Present Perfect', 'has/have written', 'has/have been + written', 'The report has been approved.'],
          ['Future (will)', 'will write', 'will be + written', 'Winners will be announced soon.'],
          ['Modal (must / can)', 'must/can write', 'must/can be + written', 'All devices must be turned off.'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'The window broken during the storm.',
          right: 'The window was broken during the storm.',
          why: 'Jedes Passiv braucht eine Form von „be“ (oder umgangssprachlich „get“) vor dem Partizip Perfekt.',
        },
        {
          wrong: 'The article was wrote by a science journalist.',
          right: 'The article was written by a science journalist.',
          why: 'Im Passiv steht immer die 3. Form / das Partizip Perfekt (V3), niemals die einfache Vergangenheitsform (V2) unregelmäßiger Verben.',
        },
        {
          wrong: 'The accident was happened near the highway exit.',
          right: 'The accident happened near the highway exit.',
          why: 'Intransitive Verben wie „happen“, „occur“, „arrive“, „die“ und „sleep“ haben kein Objekt und können kein Passiv bilden.',
        },
        {
          wrong: 'My laptop is repairing at the service center right now.',
          right: 'My laptop is being repaired at the service center right now.',
          why: 'Ein Laptop kann sich nicht selbst reparieren; das laufende Passiv braucht „is/are being + V3“.',
        },
        {
          wrong: 'The new museum has opened to the public last week.',
          right: 'The new museum was opened to the public last week.',
          why: 'Eine abgeschlossene Zeitangabe wie „last week“ verlangt das Past Simple Passive („was opened“), nicht das Present Perfect.',
        },
      ],
      proTips: [
        'Nutze „by“ für die handelnde Person oder Kraft und „with“ für das Werkzeug, Material oder die Zutat (z. B. „cut with a sharp knife“, „made with olive oil“).',
        'Prüfe vor der Passivbildung, ob das Verb ein direktes Objekt nehmen kann: „The law was changed“ geht, aber „He was arrived late“ ist falsch.',
        'Im Alltag ersetzt „get + V3“ oft „be + V3“ bei plötzlichen oder unerwarteten Ereignissen (z. B. „She got promoted“, „My phone got soaked“).',
        'Übertreibe es nicht mit dem Passiv, wenn ein kurzer Aktivsatz klarer und natürlicher klingt (besser „We postponed the meeting“ als „The meeting was postponed by us“).',
      ],
    },
  },

  'reported-speech': {
    title: 'Indirekte Rede (Reported Speech)',
    shortDesc:
      'Gib Aussagen, Fragen und Aufforderungen präzise mit Zeit-, Pronomen- und Zeitangaben-Verschiebung wieder.',
    lesson: {
      overview:
        'Mit der indirekten Rede (Reported Speech) gibst du weiter, was jemand gesagt hat, ohne die exakten Worte in Anführungszeichen zu zitieren. Steht das einleitende Verb in der Vergangenheit („said“, „told“, „asked“), rutschen Zeitformen meist eine Stufe zurück (Backshift), und Pronomen oder Zeitangaben passen sich an die neue Sprechsituation an. Indirekte Fragen stehen immer in normaler Aussagesatz-Wortstellung ohne „do/does/did“.',
      whenToUse: [
        {
          title: 'Aussagen wiedergeben mit Zeitenverschiebung (Backshift)',
          explanation:
            'Nach einleitenden Verben in der Vergangenheit wie „said (that)“ oder „told me (that)“ verschiebst du Gegenwartsformen in Vergangenheitsformen, Past Simple und Present Perfect ins Past Perfect sowie „will/can“ zu „would/could“.',
          signalWords: [
            'said that',
            'told me that',
            'explained that',
            'mentioned that',
            'the next day',
            'the day before',
          ],
          examples: [
            {
              en: '"I am tired." → She said (that) she was tired.',
              tr: '„Ich bin müde.“ → Sie sagte, (dass) sie müde sei.',
            },
            {
              en: '"We finished early." → They told us they had finished early.',
              tr: '„Wir sind früh fertig geworden.“ → Sie sagten uns, sie seien früh fertig geworden.',
            },
            {
              en: '"I will call you tomorrow." → He promised he would call me the next day.',
              tr: '„Ich rufe dich morgen an.“ → Er versprach, mich am nächsten Tag anzurufen.',
            },
          ],
        },
        {
          title: 'Ja/Nein-Fragen und W-Fragen wiedergeben',
          explanation:
            'Leite Ja/Nein-Fragen mit „if“ oder „whether“ ein und behalte bei W-Fragen das Fragewort bei. Wechsle immer in die normale Wortstellung (Subjekt + Verb) und beende den Satz mit einem Punkt statt einem Fragezeichen.',
          signalWords: [
            'asked if',
            'asked whether',
            'wanted to know',
            'wondered where',
            'inquired when',
          ],
          examples: [
            {
              en: '"Are you free tonight?" → She asked if I was free that night.',
              tr: '„Hast du heute Abend Zeit?“ → Sie fragte, ob ich an jenem Abend Zeit hätte.',
            },
            {
              en: '"Where do you live?" → He asked me where I lived.',
              tr: '„Wo wohnst du?“ → Er fragte mich, wo ich wohne.',
            },
            {
              en: '"When did the train leave?" → A passenger asked when the train had left.',
              tr: '„Wann ist der Zug abgefahren?“ → Ein Fahrgast fragte, wann der Zug abgefahren war.',
            },
          ],
        },
        {
          title: 'Befehle, Bitten und Ratschläge wiedergeben',
          explanation:
            'Bei Aufforderungen gibt es keinen Backshift. Stattdessen nutzt du ein einleitendes Verb wie „tell“, „ask“, „advise“ oder „warn“ gefolgt von einem Objekt und „(not) to + Grundform“.',
          signalWords: [
            'told us to',
            'asked me not to',
            'warned them to',
            'advised her to',
            'reminded him to',
          ],
          examples: [
            {
              en: '"Close the window, please." → He asked me to close the window.',
              tr: '„Bitte schließ das Fenster.“ → Er bat mich, das Fenster zu schließen.',
            },
            {
              en: '"Don\'t touch that wire!" → She warned us not to touch that wire.',
              tr: '„Fasst dieses Kabel nicht an!“ → Sie warnte uns davor, dieses Kabel anzufassen.',
            },
            {
              en: '"Take your passport." → Mum reminded me to take my passport.',
              tr: '„Nimm deinen Reisepass mit.“ → Mama erinnerte mich daran, meinen Reisepass mitzunehmen.',
            },
          ],
        },
        {
          title: 'Wann KEINE Zeitenverschiebung nötig ist',
          explanation:
            'Behalte die ursprüngliche Zeitform bei, wenn das einleitende Verb in der Gegenwart steht („says“, „has told“) oder wenn du eine allgemeine Wahrheit bzw. eine Situation wiedergibst, die jetzt immer noch gilt.',
          signalWords: [
            'says that',
            'tells me',
            'has said',
            'always true',
            'still',
          ],
          examples: [
            {
              en: 'Lena says she loves working from home.',
              tr: 'Lena sagt, dass sie es liebt, von zu Hause aus zu arbeiten.',
            },
            {
              en: 'Our teacher explained that water boils at 100 degrees Celsius.',
              tr: 'Unsere Lehrkraft erklärte, dass Wasser bei 100 Grad Celsius kocht.',
            },
            {
              en: 'He told me his sister still lives in Izmir.',
              tr: 'Er erzählte mir, dass seine Schwester immer noch in Izmir wohnt.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Indirekte Aussagen (say vs. tell)',
          affirmative: 'Subjekt + said (that) + Nebensatz  |  Subjekt + told + Objekt + (that) + Nebensatz',
          negative: 'Subjekt + said (that) + Nebensatz mit verneintem Verb',
          question: 'Did + Subjekt + say/tell + Objekt + (that) + Nebensatz?',
          example: "She told me (that) she wasn't coming. / He said (that) he needed help.",
        },
        {
          label: 'Indirekte Fragen',
          affirmative: 'Subjekt + asked (+ Objekt) + if/whether/W-Wort + Subjekt + Verb',
          negative: 'Subjekt + asked (+ Objekt) + if/W-Wort + Subjekt + verneintes Verb',
          question: 'Do you know + if/W-Wort + Subjekt + Verb?',
          example: 'They asked whether the store opened on Sundays.',
        },
        {
          label: 'Indirekte Befehle & Bitten',
          affirmative: 'Subjekt + told/asked + Objekt + to + V1',
          negative: 'Subjekt + told/asked + Objekt + not to + V1',
          question: 'Did + Subjekt + ask + Objekt + to + V1?',
          example: 'The guard told visitors not to take photos.',
        },
      ],
      quickTable: {
        title: 'Übersicht Zeitenverschiebung (Backshift)',
        headers: ['Direkte Rede', 'Indirekte Rede', 'Kurzes Beispiel'],
        rows: [
          ['Present Simple (go)', 'Past Simple (went)', '"I work here." → he worked there'],
          ['Present Continuous (am going)', 'Past Continuous (was going)', '"I\'m studying." → she was studying'],
          ['Past Simple (went)', 'Past Perfect (had gone)', '"I saw him." → she had seen him'],
          ['Present Perfect (have gone)', 'Past Perfect (had gone)', '"I\'ve lost it." → he had lost it'],
          ['Future (will go)', 'Conditional (would go)', '"I\'ll help." → she would help'],
          ['Modal (can go)', 'Past Modal (could go)', '"I can swim." → he could swim'],
          ['Modal (must go)', 'had to go', '"I must leave." → she had to leave'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'She said me that the train was delayed.',
          right: 'She told me that the train was delayed.',
          why: '„Tell“ braucht ein direktes Personenobjekt („told me“), während „say“ eine Person nur mit „to“ anschließen kann („said to me“).',
        },
        {
          wrong: 'He asked me where did I buy my jacket.',
          right: 'He asked me where I had bought my jacket.',
          why: 'Indirekte Fragen nutzen die normale Aussagesatz-Reihenfolge (Subjekt vor Verb) und behalten niemals das Hilfsverb „do/does/did“.',
        },
        {
          wrong: 'The clerk asked me was I paying by card.',
          right: 'The clerk asked me if I was paying by card.',
          why: 'Indirekte Ja/Nein-Fragen müssen mit „if“ oder „whether“ eingeleitet werden.',
        },
        {
          wrong: "The doctor told me don't drink coffee at night.",
          right: 'The doctor told me not to drink coffee at night.',
          why: 'Verneinte indirekte Aufforderungen bildet man mit „not to + Grundform“, niemals mit „don\'t“.',
        },
        {
          wrong: 'Yesterday she said she would submit the essay tomorrow.',
          right: 'Yesterday she said she would submit the essay the next day.',
          why: 'Zeitangaben wie „tomorrow“, „yesterday“ und „now“ verschieben sich zu „the next day“, „the day before“ und „then“, wenn ein anderer Tag gemeint ist.',
        },
      ],
      proTips: [
        'Kurze Merkregel: „say something (to someone)“ vs. „tell someone something“.',
        'Zeit- und Ortswechsel: today → that day, yesterday → the day before, tomorrow → the next day / the following day, here → there, now → then, this → that.',
        'Ersetze ein schlichtes „said“ durch genauere Verben: „suggest + -ing“, „admit + -ing“, „promise + to V1“, „refuse + to V1“, „warn + Objekt + not to V1“.',
        'Die Modalverben „would“, „could“, „might“, „should“ und „ought to“ verändern sich in der indirekten Rede nicht weiter.',
      ],
    },
  },

  'relative-clauses': {
    title: 'Relativsätze (Relative Clauses)',
    shortDesc:
      'Verknüpfe Ideen flüssig mit who, which, that, whose und where – und setze Kommas bei bestimmenden vs. nicht-bestimmenden Relativsätzen richtig.',
    lesson: {
      overview:
        'Relativsätze beschreiben oder bestimmen ein Nomen näher und machen aus zwei kurzen Sätzen einen eleganten, klaren Satz. Sie beginnen mit Relativpronomen („who“, „which“, „that“, „whose“, „whom“) oder Relativadverbien („where“, „when“, „why“). Die sichere Unterscheidung zwischen bestimmenden Sätzen (keine Kommas, unverzichtbare Info) und nicht-bestimmenden Sätzen (Kommas, Zusatzinfo) gehört zu den wichtigsten B1–B2-Kompetenzen.',
      whenToUse: [
        {
          title: 'Personen, Dinge und Besitz',
          explanation:
            'Verwende „who“ (oder „that“ in bestimmenden Sätzen) für Personen, „which“ (oder „that“ in bestimmenden Sätzen) für Dinge und Tiere sowie „whose“ für Besitz bei Personen und Dingen.',
          signalWords: ['who', 'which', 'that', 'whose', 'whom'],
          examples: [
            {
              en: 'The engineer who designed this bridge won an international award.',
              tr: 'Die Ingenieurin, die diese Brücke entworfen hat, gewann einen internationalen Preis.',
            },
            {
              en: 'I still have the notebook that you lent me last autumn.',
              tr: 'Ich habe immer noch das Notizbuch, das du mir letzten Herbst geliehen hast.',
            },
            {
              en: 'We spoke to a novelist whose latest book became a bestseller.',
              tr: 'Wir sprachen mit einem Romanautor, dessen neuestes Buch ein Bestseller wurde.',
            },
          ],
        },
        {
          title: 'Orte und Zeiten (where / when)',
          explanation:
            'Nutze „where“, wenn das Nomen der Ort ist, an dem etwas geschieht („in/at which“), und „when“ für eine Zeitspanne. Ist der Ort selbst Subjekt oder direktes Objekt des Verbs (z. B. „opened“, „we visited“), nimm statt „where“ besser „which“ oder „that“.',
          signalWords: ['where', 'when', 'the place where', 'the day when'],
          examples: [
            {
              en: 'That is the cafe where we first met three years ago.',
              tr: 'Das ist das Café, in dem wir uns vor drei Jahren zum ersten Mal getroffen haben.',
            },
            {
              en: 'The cafe that opened across the street serves amazing espresso.',
              tr: 'Das Café, das auf der anderen Straßenseite eröffnet hat, serviert fantastischen Espresso.',
            },
            {
              en: 'I will never forget the summer when I learned to sail.',
              tr: 'Ich werde den Sommer nie vergessen, in dem ich segeln gelernt habe.',
            },
          ],
        },
        {
          title: 'Bestimmende Relativsätze / Defining (wichtige Information)',
          explanation:
            'Ein bestimmender Relativsatz legt genau fest, WELCHE Person oder Sache gemeint ist – deshalb stehen hier KEINE Kommas (anders als im Deutschen!). Du kannst „that“ für Personen und Dinge verwenden und „who/which/that“ weglassen, wenn es Objekt des Relativsatzes ist.',
          signalWords: [
            'no commas',
            'identifies which one',
            'that allowed',
            'object pronoun optional',
          ],
          examples: [
            {
              en: 'Students who hand in their essays late lose five points.',
              tr: 'Studierende, die ihre Aufsätze zu spät abgeben, verlieren fünf Punkte.',
            },
            {
              en: 'The movie (that) we watched yesterday was surprisingly funny.',
              tr: 'Der Film, den wir gestern gesehen haben, war überraschend lustig.',
            },
            {
              en: 'Do you know the woman wearing the green coat who called earlier?',
              tr: 'Kennst du die Frau im grünen Mantel, die vorhin angerufen hat?',
            },
          ],
        },
        {
          title: 'Nicht-bestimmende Relativsätze / Non-Defining (Zusatzinfo)',
          explanation:
            'Ein nicht-bestimmender Relativsatz liefert eine zusätzliche Information über ein bereits eindeutig identifiziertes Nomen (z. B. einen Eigennamen oder einzigartigen Ort). Setze ihn immer in Kommas, verwende NIEMALS „that“ und lasse das Relativpronomen NIE weg.',
          signalWords: [
            'comma pair',
            'never "that"',
            'extra detail',
            'proper nouns',
          ],
          examples: [
            {
              en: 'My older brother, who lives in Canada, is visiting us next week.',
              tr: 'Mein älterer Bruder, der in Kanada lebt, besucht uns nächste Woche.',
            },
            {
              en: 'Istanbul, which connects Europe and Asia, has a rich history.',
              tr: 'Istanbul, das Europa und Asien verbindet, hat eine reiche Geschichte.',
            },
            {
              en: 'He arrived twenty minutes late, which annoyed the interviewer.',
              tr: 'Er kam zwanzig Minuten zu spät, was den Gesprächspartner verärgerte.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Bestimmender Subjekt-Relativsatz',
          affirmative: 'Nomen + who/which/that + Verb + ... (keine Kommas)',
          negative: 'Nomen + who/which/that + verneintes Verb + ...',
          question: 'Who is the person + who/that + Verb + ...?',
          example: 'The bike that stands near the gate belongs to Sam.',
        },
        {
          label: 'Bestimmender Objekt-Relativsatz (Pronomen optional)',
          affirmative: 'Nomen + (who/which/that) + Subjekt + Verb + ...',
          negative: 'Nomen + (who/which/that) + Subjekt + verneintes Verb + ...',
          question: 'Is this the book + (which/that) + you wanted?',
          example: 'The restaurant (which) we chose had live jazz.',
        },
        {
          label: 'Nicht-bestimmender Relativsatz (immer mit Kommas)',
          affirmative: 'Nomen, who/which/whose/where + Nebensatz, Hauptsatz',
          negative: 'Nomen, who/which + verneinter Nebensatz, Hauptsatz',
          question: 'Did you visit Kyoto, which is famous for its temples?',
          example: 'Mount Ararat, which is the highest peak in Turkey, attracts climbers.',
        },
      ],
      quickTable: {
        title: 'Relativpronomen & -adverbien auf einen Blick',
        headers: ['Wort', 'Bezieht sich auf', 'Nach Komma erlaubt?', 'Beispiel'],
        rows: [
          ['who', 'Personen (Subjekt/Objekt)', 'Ja', 'Dr. Kaya, who teaches biology, retired.'],
          ['which', 'Dinge / Tiere / ganzen Satz', 'Ja', 'The laptop, which cost $900, crashed.'],
          ['that', 'Personen oder Dinge (nur bestimmend)', 'Nein', 'The bus that stops here runs late.'],
          ['whose', 'Besitz (Personen oder Dinge)', 'Ja', 'A friend whose sister is a pilot called.'],
          ['where', 'Orte („in/at which“)', 'Ja', 'Lisbon, where I studied, is sunny.'],
          ['when', 'Zeiten („in/on which“)', 'Ja', '2020 was the year when we moved.'],
          ['why', 'Gründe („for which“)', 'Nein (nur bestimmend)', 'That is the reason why I left early.'],
          ['whom', 'Personen (formelles Objekt / nach Präp.)', 'Ja', 'The candidate to whom I spoke left.'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'London, that is the capital of the UK, gets a lot of rain.',
          right: 'London, which is the capital of the UK, gets a lot of rain.',
          why: 'Verwende in einem nicht-bestimmenden Relativsatz nach einem Komma niemals „that“ – nutze für Dinge und Orte immer „which“.',
        },
        {
          wrong: 'The book that I bought it yesterday is amazing.',
          right: 'The book that I bought yesterday is amazing.',
          why: 'Wiederhole nicht das Objektpronomen („it“, „him“, „them“), denn das Relativpronomen steht bereits dafür.',
        },
        {
          wrong: "She is a designer who's work appears in major magazines.",
          right: 'She is a designer whose work appears in major magazines.',
          why: '„Who\'s“ bedeutet „who is“ oder „who has“; vor einem Nomen steht das besitzanzeigende „whose“.',
        },
        {
          wrong: 'The museum where we visited last Sunday was free.',
          right: 'The museum that we visited last Sunday was free.',
          why: '„Visit“ verlangt ein direktes Objekt („visit a museum“) und keine Ortsangabe – nimm daher „which“ oder „that“ statt „where“.',
        },
        {
          wrong: 'The students who lives nearby walk to school.',
          right: 'The students who live nearby walk to school.',
          why: 'Das Verb in einem Subjekt-Relativsatz muss sich nach dem beschriebenen Nomen richten („students“ → „live“).',
        },
      ],
      proTips: [
        'Komma-Test: Streiche den Relativsatz probeweise. Ist trotzdem völlig klar, welches Nomen gemeint ist, ist er nicht-bestimmend und braucht Kommas.',
        'Merke: „which“ nach einem Komma kann sich auf den GESAMTEN vorherigen Satz beziehen (z. B. „She passed with honors, which surprised nobody.“).',
        'In formellem Englisch stehen Präpositionen vor „which“ oder „whom“ („the company for which I work“, „the colleague with whom she traveled“).',
        'Nutze „where“ nur dann, wenn du es in einem getrennten Satz durch „there“ ersetzen könntest („We met there“ → „where we met“).',
      ],
    },
  },

  'gerunds-infinitives': {
    title: 'Gerundium vs. Infinitiv (Gerunds vs Infinitives)',
    shortDesc:
      'Beherrsche verb-ing, to-Infinitiv, Infinitiv ohne to, Präpositionen und wichtige Bedeutungswechsel.',
    lesson: {
      overview:
        'Treffen im Englischen zwei Verben aufeinander, steht das zweite entweder als Gerundium („Verb + -ing“), als voller Infinitiv („to + Grundform“) oder als reiner Infinitiv ohne to („Grundform“). Manche Verben erlauben strikt nur ein Muster, während wichtige Verben wie „stop“, „remember“, „forget“, „regret“ und „try“ je nach Form ihre Bedeutung ändern. Sichere Präpositionsregeln und Passivformen („being told“, „to be invited“) bringen dein Englisch auf C1-Niveau.',
      whenToUse: [
        {
          title: 'Gerundium (-ing): Präpositionen, Subjekte und -ing-Verben',
          explanation:
            'Verwende das Gerundium nach jeder Präposition (auch nach „to“ in „look forward to“, „be used to“ und „object to“), als Satzsubjekt sowie nach Verben wie „enjoy“, „avoid“, „mind“, „suggest“, „admit“, „deny“, „finish“, „keep“ und „risk“.',
          signalWords: [
            'enjoy',
            'avoid',
            'suggest',
            'admit',
            'mind',
            'look forward to',
            'instead of',
            'good at',
          ],
          examples: [
            {
              en: 'Swimming early in the morning boosts my energy all day.',
              tr: 'Früh morgens zu schwimmen steigert meine Energie den ganzen Tag lang.',
            },
            {
              en: 'She denied breaking the vase, despite the evidence.',
              tr: 'Sie stritt trotz der Beweise ab, die Vase zerbrochen zu haben.',
            },
            {
              en: 'I really look forward to meeting your family next month.',
              tr: 'Ich freue mich wirklich darauf, nächsten Monat deine Familie kennenzulernen.',
            },
          ],
        },
        {
          title: 'Voller Infinitiv (to + V1): Zweck, Adjektive und to-Verben',
          explanation:
            'Verwende „to + Grundform“, um den Zweck einer Handlung auszudrücken, nach Adjektiven („easy to read“, „glad to help“) sowie nach Verben wie „decide“, „agree“, „refuse“, „promise“, „afford“, „manage“, „plan“, „hope“, „seem“ und „pretend“.',
          signalWords: [
            'decide',
            'agree',
            'refuse',
            'manage',
            'afford',
            'hope',
            'easy to',
            'in order to',
          ],
          examples: [
            {
              en: 'They managed to catch the very last ferry across the bay.',
              tr: 'Sie schafften es, die allerletzte Fähre über die Bucht zu erwischen.',
            },
            {
              en: 'I went to the bookstore to buy a dictionary for class.',
              tr: 'Ich ging in die Buchhandlung, um ein Wörterbuch für den Unterricht zu kaufen.',
            },
            {
              en: 'It is important not to interrupt speakers during a panel.',
              tr: 'Es ist wichtig, Redner während einer Podiumsdiskussion nicht zu unterbrechen.',
            },
          ],
        },
        {
          title: 'Bedeutungswechsel: stop, remember, forget, regret, try',
          explanation:
            'Diese häufigen Verben beziehen sich mit „-ing“ auf eine frühere/reale Erfahrung und mit „to + V1“ auf eine bevorstehende Aufgabe, einen Zweck oder einen Versuch. Wer diesen Kontrast kennt, vermeidet schwere Missverständnisse.',
          signalWords: [
            'stop',
            'remember',
            'forget',
            'regret',
            'try',
            'go on',
            'mean',
          ],
          examples: [
            {
              en: 'He stopped smoking last year. / He stopped to buy coffee.',
              tr: 'Er hörte letztes Jahr mit dem Rauchen auf. / Er hielt an, um Kaffee zu kaufen.',
            },
            {
              en: 'I remember locking the door. / Please remember to lock the door.',
              tr: 'Ich erinnere mich daran, die Tür abgeschlossen zu haben. / Bitte denk daran, die Tür abzuschließen.',
            },
            {
              en: 'We regret to inform you that the flight is canceled.',
              tr: 'Wir bedauern, Ihnen mitteilen zu müssen, dass der Flug annulliert wurde.',
            },
          ],
        },
        {
          title: 'Reiner Infinitiv, „used to“ und Passivformen (C1)',
          explanation:
            'Verwende den Infinitiv ohne „to“ nach aktivem „make“, „let“ und „had better“. Unterscheide die frühere Gewohnheit „used to + V1“ von „be/get used to + -ing“ (daran gewöhnt sein / sich gewöhnen). Erfährt das Subjekt die zweite Handlung, nutze „being + V3“ oder „to be + V3“.',
          signalWords: [
            'make',
            'let',
            'would rather',
            'be used to',
            'being + V3',
            'to be + V3',
          ],
          examples: [
            {
              en: 'Our trainer made us repeat the sprint three times.',
              tr: 'Unser Trainer ließ uns den Sprint dreimal wiederholen.',
            },
            {
              en: 'She is finally used to driving on the left side of the road.',
              tr: 'Sie hat sich endlich daran gewöhnt, auf der linken Straßenseite zu fahren.',
            },
            {
              en: 'Nobody enjoys being ignored during an important meeting.',
              tr: 'Niemand mag es, während eines wichtigen Meetings ignoriert zu werden.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Gerundium-Muster (Verb / Präposition + -ing)',
          affirmative: 'Verb/Präp. + verb-ing  |  Passiv: Verb/Präp. + being + V3',
          negative: 'Verb/Präp. + not + verb-ing',
          question: 'Do you mind + (my) + verb-ing?',
          example: 'He avoided answering. / She hates not being consulted.',
        },
        {
          label: 'Voller Infinitiv (to + V1)',
          affirmative: 'Verb/Adj. + to + V1  |  Passiv: Verb + to be + V3',
          negative: 'Verb/Adj. + not to + V1',
          question: 'Did they agree + to + V1?',
          example: 'She hopes to be invited. / He promised not to reveal the secret.',
        },
        {
          label: 'Reiner Infinitiv vs. Passiv bei „make“',
          affirmative: 'Aktiv: make/let + Objekt + V1  |  Passiv: be made + to + V1',
          negative: "don't let + Objekt + V1",
          question: 'Did they make you + V1?',
          example: 'They let us leave early. / We were made to wait outside.',
        },
      ],
      quickTable: {
        title: 'Verben mit Bedeutungswechsel (-ing vs. to + V1)',
        headers: ['Verb', 'Bedeutung mit -ing (Gerundium)', 'Bedeutung mit to + V1 (Infinitiv)'],
        rows: [
          ['stop', 'Eine laufende Gewohnheit / Handlung beenden', 'Eine Handlung unterbrechen, um eine andere zu tun'],
          ['remember', 'Sich an ein vergangenes Ereignis erinnern', 'Nicht vergessen, eine Aufgabe zu erledigen'],
          ['forget', 'Eine frühere Erfahrung vergessen (selten/verneint)', 'Etwas Nötiges versäumen zu tun'],
          ['regret', 'Eine vergangene Handlung bereuen', 'Bedauern, schlechte Nachrichten mitzuteilen (formell)'],
          ['try', 'Eine mögliche Lösung ausprobieren', 'Sich anstrengen, etwas Schwieriges zu schaffen'],
          ['go on', 'Dieselbe Tätigkeit fortsetzen', 'Zu einem neuen Schritt / Thema übergehen'],
          ['mean', 'Als Folge mit sich bringen / bedeuten', 'Beabsichtigen oder planen, etwas zu tun'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'I am looking forward to see you this weekend.',
          right: 'I am looking forward to seeing you this weekend.',
          why: 'In „look forward to“ ist „to“ eine Präposition und verlangt daher immer ein Gerundium (-ing).',
        },
        {
          wrong: 'She suggested to take the coastal road instead.',
          right: 'She suggested taking the coastal road instead.',
          why: 'Auf „suggest“ folgt ein Gerundium (-ing) oder ein „that“-Satz – niemals ein to-Infinitiv.',
        },
        {
          wrong: "My boss made me to stay until eight o'clock.",
          right: "My boss made me stay until eight o'clock.",
          why: 'Im Aktiv stehen „make“ und „let“ mit dem reinen Infinitiv (ohne „to“). Nur im Passiv („be made“) kommt „to“ hinzu.',
        },
        {
          wrong: 'He is not used to live in such a cold climate.',
          right: 'He is not used to living in such a cold climate.',
          why: '„Be used to“ bedeutet „daran gewöhnt sein“; „to“ ist hier eine Präposition und verlangt „-ing“.',
        },
        {
          wrong: 'If the screen freezes, try to restart your computer.',
          right: 'If the screen freezes, try restarting your computer.',
          why: 'Nutze „try + -ing“ für einen einfachen Test oder Lösungsversuch; „try + to V1“ betont eine schwierige Anstrengung.',
        },
      ],
      proTips: [
        'Vorsicht bei „to“ als Präposition: „look forward to“, „be/get used to“, „object to“, „be committed to“, „confess to“ und „adapt to“ verlangen ALLE „-ing“.',
        'Verneine jedes Gerundium und jeden Infinitiv, indem du „not“ direkt davor setzt („regret not calling“, „decide not to go“).',
        'Verben wie „advise“, „allow“, „encourage“ und „recommend“ stehen ohne Objekt mit „-ing“ („advise leaving early“), aber MIT Objekt mit „to + V1“ („advise them to leave early“).',
        'Im Passiv bekommt „make“ das „to“ zurück: Aktiv „They made him apologize“ wird im Passiv zu „He was made to apologize.“',
      ],
    },
  },
};

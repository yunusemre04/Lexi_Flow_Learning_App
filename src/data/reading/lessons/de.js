export const READING_LESSONS_DE = {
  A1: {
    title: 'A1 — Einstieg ins Lesen',
    shortDesc:
      'Kurze, alltägliche Absätze zu Hauptgedanken, grundlegenden Fakten und vertrauten Wörtern.',
    lesson: {
      overview:
        'Auf dem Niveau A1 sind Lesetexte kurz und verwenden Alltagswörter rund um Zuhause, Essen, Schule, Arbeit und Freizeit. Du musst nicht jedes einzelne Wort verstehen, um die Fragen richtig zu beantworten. Suche stattdessen zuerst nach dem Thema, achte auf Schlüsselwörter wie Namen, Zahlen und Uhrzeiten und ordne jede Frage dem passenden Satz im Absatz zu.',
      strategies: [
        {
          title: 'Zuerst das Hauptthema finden',
          explanation:
            'Bevor du jedes Detail liest, lies die Überschrift und den ersten Satz. Sie zeigen dir meistens, um wen es im Text geht und was passiert.',
          steps: [
            'Lies zuerst die Überschrift des Absatzes.',
            'Lies den ersten Satz langsam.',
            'Frage dich: „Um wen oder worum geht es in diesem Absatz?“',
          ],
          examples: [
            {
              en: 'Milo is a small orange cat. He sleeps on the warm chair every afternoon.',
              tr: 'Milo ist eine kleine orangefarbene Katze. Er schläft jeden Nachmittag auf dem warmen Stuhl.',
            },
            {
              en: 'Anna wakes up at seven o\'clock. She makes hot tea and eats toast.',
              tr: 'Anna wacht um sieben Uhr auf. Sie kocht heißen Tee und isst Toast.',
            },
          ],
        },
        {
          title: 'Nach Namen, Zahlen und Uhrzeiten scannen',
          explanation:
            'Viele Anfängerfragen lauten „Wann?“, „Wo?“, „Wie viele?“ oder „Wie viel?“. Lass deine Augen schnell über den Text wandern, um Zahlen, Wochentage, Orte und Großbuchstaben zu finden.',
          steps: [
            'Lies das Fragewort (wer, wo, wann, wie viel).',
            'Suche im Absatz nach Zahlen, Uhrzeiten oder großgeschriebenen Namen und Orten.',
            'Lies den ganzen Satz rund um dieses Wort, um sicherzugehen.',
          ],
          examples: [
            {
              en: 'The train leaves from platform three at 9:15 in the morning.',
              tr: 'Der Zug fährt morgens um 9:15 Uhr von Gleis drei ab.',
            },
            {
              en: 'The blue backpack costs twenty-five dollars at the corner shop.',
              tr: 'Der blaue Rucksack kostet im Laden an der Ecke fünfundzwanzig Dollar.',
            },
          ],
        },
        {
          title: 'Neue Wörter aus den Nachbarwörtern erraten',
          explanation:
            'Wenn du ein Wort nicht kennst, brich das Lesen nicht ab. Schau dir die einfachen Wörter davor und danach an, um die Bedeutung zu erschließen.',
          steps: [
            'Unterstreiche oder merke dir das unbekannte Wort.',
            'Achte auf die Wörter direkt daneben (Verben, Orte oder Gefühle).',
            'Setze eine einfache Bedeutung in den Satz ein und prüfe, ob sie passt.',
          ],
          examples: [
            {
              en: 'The soup is delicious, so everyone asks for a second bowl.',
              tr: 'Die Suppe ist köstlich, deshalb fragt jeder nach einer zweiten Schüssel.',
            },
            {
              en: 'It is chilly today, so Maya puts on her thick coat and scarf.',
              tr: 'Heute ist es kühl, deshalb zieht Maya ihren dicken Mantel und ihren Schal an.',
            },
          ],
        },
        {
          title: 'Kleine Pronomen zurückverfolgen',
          explanation:
            'Wörter wie „he“, „she“, „it“ und „they“ ersetzen ein Nomen aus einem früheren Satz. Schau immer einen Satz zurück, um zu prüfen, wer oder was damit gemeint ist.',
          steps: [
            'Kreise das Pronomen (he, she, it, they, we) im Satz ein.',
            'Lies den Satz direkt davor.',
            'Gleiche Einzahl/Mehrzahl sowie Person/Sache ab, um das richtige Nomen zu finden.',
          ],
          examples: [
            {
              en: 'Leo has a new bike. He rides it to school every sunny day.',
              tr: 'Leo hat ein neues Fahrrad. An jedem sonnigen Tag fährt er damit zur Schule.',
            },
            {
              en: 'Sara buys fresh apples at the market. They are sweet and cheap.',
              tr: 'Sara kauft frische Äpfel auf dem Markt. Sie sind süß und günstig.',
            },
          ],
        },
      ],
      questionTypeGuide: [
        {
          type: 'main_idea',
          title: 'Hauptgedanke (Main Idea)',
          howToSpot:
            'Achte auf Fragen wie „What is this paragraph mostly about?“ oder „What is the main idea?“.',
          howToSolve:
            'Prüfe die Überschrift, den ersten Satz und den letzten Satz. Wähle die Antwort, die den ganzen Absatz abdeckt und nicht nur ein kleines Detail.',
        },
        {
          type: 'detail',
          title: 'Detail (konkrete Fakten)',
          howToSpot:
            'Achte auf Fragen mit „What“, „Where“, „When“, „Who“, „How many“ oder „How much“.',
          howToSolve:
            'Suche das passende Schlüsselwort oder die Zahl im Text. Lies den ganzen Satz sorgfältig, denn falsche Antworten ändern oft nur ein einziges kleines Wort.',
        },
        {
          type: 'vocabulary',
          title: 'Wortschatz im Kontext',
          howToSpot:
            'Achte auf Fragen wie „What does the word \'...\' mean in the text?“ oder „Which word is closest in meaning to \'...\'?“.',
          howToSolve:
            'Setze jede Antwortoption anstelle des Zielworts in den Satz ein. Wähle diejenige, die die Bedeutung bewahrt und sinnvoll klingt.',
        },
        {
          type: 'reference',
          title: 'Bezugswörter (Pronomen)',
          howToSpot:
            'Achte auf Fragen wie „What does \'it\' / \'they\' / \'he\' / \'she\' refer to?“.',
          howToSolve:
            'Lies den Satz vor dem Pronomen. Prüfe, ob du eine einzelne Person, eine Sache oder mehrere Personen bzw. Dinge brauchst.',
        },
        {
          type: 'true_false',
          title: 'Richtig- / Falsch-Aussagen',
          howToSpot:
            'Achte auf Fragen wie „Which sentence is TRUE?“ oder „Which statement is FALSE according to the text?“.',
          howToSolve:
            'Prüfe jede Option einzeln anhand des Absatzes. Achte besonders auf Wörter wie „never“, „always“, „only“ sowie vertauschte Zahlen oder Namen.',
        },
      ],
      workedExample: {
        title: 'Sams Samstagsmarkt',
        text: 'Every Saturday morning, Sam walks to the small market near his house. He always buys red apples, fresh bread, and yellow cheese. The market is busy at ten o\'clock, so Sam arrives early at eight. He brings a big cloth bag because he does not like plastic bags.',
        textTr:
          'Jeden Samstagmorgen geht Sam zu Fuß zu dem kleinen Markt in der Nähe seines Hauses. Er kauft immer rote Äpfel, frisches Brot und gelben Käse. Um zehn Uhr ist auf dem Markt viel los, deshalb kommt Sam schon früh um acht Uhr. Er bringt eine große Stofftasche mit, weil er keine Plastiktüten mag.',
        question: 'Why does Sam go to the market at eight o\'clock?',
        options: [
          'Because he buys plastic bags there.',
          'Because the market is busy at ten o\'clock.',
          'Because the market closes at nine o\'clock.',
          'Because he lives far from the market.',
        ],
        answer: 'Because the market is busy at ten o\'clock.',
        walkthrough:
          'Suche im Text nach den Wörtern „eight“ und „because/so“. Satz 3 lautet: „The market is busy at ten o\'clock, so Sam arrives early at eight.“ Das Wort „so“ zeigt das Ergebnis (um acht Uhr kommen) nach dem Grund (um zehn Uhr viel los). Die anderen Antworten sind falsch oder stehen nicht im Text.',
      },
      keyLinkers: [
        {
          word: 'and',
          role: 'Fügt eine weitere ähnliche Idee oder einen Punkt hinzu.',
          example: 'She drinks coffee and eats an egg every morning.',
          tr: 'Sie trinkt jeden Morgen Kaffee und isst ein Ei.',
        },
        {
          word: 'but',
          role: 'Zeigt einen Gegensatz oder eine gegensätzliche Idee.',
          example: 'The room is small, but it is very sunny.',
          tr: 'Das Zimmer ist klein, aber es ist sehr sonnig.',
        },
        {
          word: 'because',
          role: 'Nennt den Grund, warum etwas passiert.',
          example: 'He wears a jacket because the wind is cold.',
          tr: 'Er trägt eine Jacke, weil der Wind kalt ist.',
        },
        {
          word: 'so',
          role: 'Zeigt das Ergebnis von etwas.',
          example: 'The bus is late, so Nina walks to work.',
          tr: 'Der Bus hat Verspätung, deshalb geht Nina zu Fuß zur Arbeit.',
        },
        {
          word: 'first / then',
          role: 'Zeigt die Reihenfolge von Schritten oder Ereignissen.',
          example: 'First, I wash the fruit. Then, I put it in a bowl.',
          tr: 'Zuerst wasche ich das Obst. Dann lege ich es in eine Schüssel.',
        },
      ],
      commonTraps: [
        {
          trap: 'Eine Option nur wählen, weil sie ein Wort aus dem Text wiederholt',
          wrongApproach:
            'Sofort die Antwort anklicken, sobald dasselbe Wort aus dem Absatz darin vorkommt.',
          rightApproach:
            'Lies den ganzen Satz sowohl im Text als auch in der Option, um zu prüfen, ob die Bedeutung übereinstimmt.',
        },
        {
          trap: '„NOT“ oder „FALSE“ in der Frage übersehen',
          wrongApproach:
            'Schnell lesen und den ersten wahren Satz auswählen, den man sieht.',
          rightApproach:
            'Markiere Wörter wie NOT, FALSE oder EXCEPT in der Frage, bevor du die Optionen prüfst.',
        },
        {
          trap: 'Beim ersten unbekannten Wort stehen bleiben',
          wrongApproach:
            'An einem schwierigen Wort hängen bleiben und den Rest des Absatzes vergessen.',
          rightApproach:
            'Lies bis zum Ende des Satzes weiter; einfache Wörter in der Nähe erklären die Bedeutung meistens.',
        },
        {
          trap: 'Ein kleines Detail bei einer Hauptgedanken-Frage wählen',
          wrongApproach:
            'Eine Option wählen, die nur für einen einzigen Satz des Textes stimmt.',
          rightApproach:
            'Wähle die Option, die den ganzen Absatz von Anfang bis Ende beschreibt.',
        },
      ],
      proTips: [
        'Lies zuerst die Frage und dann den Absatz, damit deine Augen genau wissen, wonach sie suchen sollen.',
        'Prüfe Zahlen, Uhrzeiten, Wochentage und Namen doppelt — falsche Antworten ändern oft nur eine Kleinigkeit.',
        'Schließe zuerst offensichtlich falsche Optionen aus; schon auf A1 macht das Streichen von zwei Möglichkeiten die Lösung klar.',
      ],
    },
  },

  A2: {
    title: 'A2 — Grundlegendes Lesen',
    shortDesc:
      'Klare Alltagsgeschichten, E-Mails und kurze Artikel zum Aufbau von Schlussfolgerungs- und Detailkompetenzen.',
    lesson: {
      overview:
        'Auf dem Niveau A2 gehen Lesetexte über einzelne Sätze hinaus und umfassen kurze Geschichten, E-Mails, Hinweise und Alltagsartikel. Du lernst, die Reihenfolge von Ereignissen zu verfolgen, Gegensätze sowie Ursache-Wirkungs-Verknüpfungen zu erkennen und Ideen zu verstehen, die eher angedeutet als direkt ausgesprochen werden. Wenn du dir kurz Zeit nimmst, um die Bezüge von Pronomen zu prüfen, vermeidest du Flüchtigkeitsfehler in längeren Absätzen.',
      strategies: [
        {
          title: 'Überblick gewinnen und den Hauptgedanken finden',
          explanation:
            'Bevor du jedes Wort langsam liest, wirf einen Blick auf die Überschrift, den ersten Satz und den letzten Satz. Zusammen zeigen sie meist das Thema und die zentrale Aussage des gesamten Absatzes.',
          steps: [
            'Lies die Überschrift und überlege, um welche Textsorte es sich handelt (E-Mail, Geschichte oder kurzer Artikel).',
            'Lies den ersten Satz, um die wichtigste Person, den Ort oder das Problem zu erkennen.',
            'Lies den letzten Satz, um das Ergebnis, den Rat oder die abschließende Stimmung zu erfassen.',
            'Fasse den Absatz im Kopf in fünf bis acht einfachen Wörtern zusammen.',
          ],
          examples: [
            {
              en: 'Although the rain started early, our street market stayed open and raised enough money for the local library.',
              tr: 'Obwohl der Regen früh einsetzte, blieb unser Straßenmarkt geöffnet und sammelte genug Geld für die örtliche Bibliothek.',
            },
            {
              en: 'I joined the weekend walking group to stay active, and I quickly made three good friends.',
              tr: 'Ich bin der Wochenend-Wandergruppe beigetreten, um aktiv zu bleiben, und habe schnell drei gute Freunde gefunden.',
            },
          ],
        },
        {
          title: 'Bindewörtern und zeitlicher Reihenfolge folgen',
          explanation:
            'Kurze Bindewörter wirken wie Wegweiser. Wörter für Gegensätze kündigen eine Überraschung oder Wendung an, während Zeit- und Folgewörter zeigen, wie Ereignisse zusammenhängen.',
          steps: [
            'Unterstreiche Gegensatzwörter wie „however“, „but“ und „although“, weil die Antwort oft direkt danach steht.',
            'Achte auf Zeitwörter wie „before“, „after“, „then“ und „while“, um die Reihenfolge der Handlungen klar zu behalten.',
            'Prüfe Folgewörter wie „so“ und „therefore“, um eine Ursache mit ihrer Wirkung zu verbinden.',
            'Frage dich, ob die zweite Satzhälfte die erste bestätigt oder abändert.',
          ],
          examples: [
            {
              en: 'The cafe was small and noisy; however, its warm soup brought customers back every week.',
              tr: 'Das Café war klein und laut; doch seine warme Suppe ließ die Gäste jede Woche wiederkommen.',
            },
            {
              en: 'Before leaving the house, Omar downloaded the city map so he could find the museum without mobile data.',
              tr: 'Bevor er das Haus verließ, lud Omar den Stadtplan herunter, damit er das Museum ohne mobile Daten finden konnte.',
            },
          ],
        },
        {
          title: 'Zwischen den Zeilen lesen (einfache Schlussfolgerung)',
          explanation:
            'Autoren nennen nicht jede Tatsache direkt. Indem du zwei klare Hinweise aus dem Text kombinierst, kannst du ein Gefühl, einen Grund oder eine wahrscheinliche Handlung zuverlässig erschließen.',
          steps: [
            'Finde die Schlüsselwörter, die Handlungen, Preise, Wetter oder Reaktionen beschreiben.',
            'Frage: „Warum hat die Person das getan?“ oder „Wie hat sie sich wahrscheinlich gefühlt?“.',
            'Prüfe, ob deine Vermutung wirklich vom Text gestützt wird und nicht nur aus deiner Fantasie stammt.',
            'Verwirf jede Antwort, die extreme Wörter wie „always“, „never“ oder „everyone“ ohne Beleg hinzufügt.',
          ],
          examples: [
            {
              en: 'Lina checked her watch twice and hurried to the platform, even though the bakery smelled wonderful.',
              tr: 'Lina schaute zweimal auf ihre Uhr und eilte zum Bahnsteig, obwohl es aus der Bäckerei herrlich duftete.',
            },
            {
              en: 'By the end of the lesson, not a single student had left their phone on the desk.',
              tr: 'Am Ende der Unterrichtsstunde hatte kein einziger Schüler sein Handy auf dem Tisch liegen lassen.',
            },
          ],
        },
        {
          title: 'Pronomen und Umschreibungen verfolgen',
          explanation:
            'Fragen nutzen oft andere Wörter als der Text, und Absätze verwenden Pronomen wie „it“, „they“, „this“ oder „one“, statt Nomen zu wiederholen. Wenn du sie genau zuordnest, vermeidest du falsche Entscheidungen.',
          steps: [
            'Wenn du ein Pronomen siehst, lies den Satz direkt davor, um das passende Nomen in Einzahl oder Mehrzahl zu finden.',
            'Teste deine Zuordnung, indem du das Nomen direkt in den Satz einsetzt und prüfst, ob die Bedeutung logisch bleibt.',
            'Suche in den Antwortoptionen nach Synonymen oder einfacheren Formulierungen statt nach exakt denselben Wörtern.',
            'Lies den ganzen Satz rund um ein unbekanntes Wort, um seine Bedeutung aus dem Zusammenhang zu erschließen.',
          ],
          examples: [
            {
              en: 'Maya borrowed two cookbooks from her aunt, and she returned them clean after a week.',
              tr: 'Maya lieh sich zwei Kochbücher von ihrer Tante und gab sie nach einer Woche sauber zurück.',
            },
            {
              en: 'The hotel was cozy, with soft lamps, thick blankets, and a small fireplace in the corner.',
              tr: 'Das Hotel war gemütlich, mit sanftem Lampenlicht, dicken Decken und einem kleinen Kamin in der Ecke.',
            },
          ],
        },
      ],
      questionTypeGuide: [
        {
          type: 'main_idea',
          title: 'Hauptgedanke (Main Idea)',
          howToSpot:
            'Die Frage zielt darauf ab, worum es im Text hauptsächlich geht, welcher Titel am besten passt oder was die zentrale Botschaft ist.',
          howToSolve:
            'Prüfe den ersten und letzten Satz und wähle die Option, die den ganzen Absatz abdeckt statt nur einer kleinen Tatsache.',
        },
        {
          type: 'detail',
          title: 'Konkretes Detail',
          howToSpot:
            'Die Frage nutzt who, what, when, where, why oder how, um nach einer ausdrücklich genannten Tatsache zu fragen.',
          howToSolve:
            'Suche nach Namen, Zahlen oder zentralen Nomen, lies den ganzen passenden Satz und achte auf Umschreibungen.',
        },
        {
          type: 'inference',
          title: 'Einfache Schlussfolgerung',
          howToSpot:
            'Die Frage enthält Wörter wie „probably“, „suggests“, „implies“ oder „can be understood“.',
          howToSolve:
            'Verbinde zwei Hinweise aus dem Text und wähle die naheliegendste Schlussfolgerung, die durch Belege gestützt wird.',
        },
        {
          type: 'vocabulary',
          title: 'Wortschatz im Kontext',
          howToSpot:
            'Die Frage zitiert ein Wort oder eine kurze Wendung und fragt, welche Option bedeutungsmäßig am nächsten kommt.',
          howToSolve:
            'Setze jede Option in den Originalsatz ein und wähle diejenige, die sich natürlich in den Kontext einfügt.',
        },
        {
          type: 'reference',
          title: 'Pronomenbezug',
          howToSpot:
            'Die Frage will wissen, worauf sich ein Wort wie „it“, „they“, „this“, „them“ oder „their“ bezieht.',
          howToSolve:
            'Schau einen Satz zurück, gleiche Einzahl/Mehrzahl sowie Person/Sache ab und prüfe, ob die Bedeutung passt.',
        },
        {
          type: 'purpose',
          title: 'Absicht des Verfassers',
          howToSpot:
            'Die Frage fragt, warum der Verfasser die E-Mail, Geschichte oder einen bestimmten Satz geschrieben hat.',
          howToSolve:
            'Überlege, welches Ziel verfolgt wird: einladen, warnen, erklären, vergleichen, danken, empfehlen oder sich beschweren.',
        },
      ],
      workedExample: {
        title: 'Eine E-Mail von einer Nachbarin',
        text: 'Hi Sam, I am writing to let you know about the street repair next Tuesday. Workers will close Oak Street from 8 a.m. to 3 p.m., so please move your car before breakfast. Although the noise may be annoying for a few hours, the new road will finally fix those deep holes near the school crossing. If you need help moving anything heavy, just knock on my door on Monday evening. Best, Nora.',
        textTr:
          'Hallo Sam, ich schreibe dir, um dich über die Straßenreparatur am nächsten Dienstag zu informieren. Arbeiter werden die Oak Street von 8 bis 15 Uhr sperren, also stell dein Auto bitte vor dem Frühstück um. Auch wenn der Lärm ein paar Stunden lang nervig sein kann, wird die neue Straße endlich die tiefen Schlaglöcher am Schulübergang beseitigen. Falls du Hilfe beim Tragen von etwas Schwerem brauchst, klopf einfach am Montagabend an meine Tür. Viele Grüße, Nora.',
        question: 'Why did Nora write this email to Sam?',
        options: [
          'To complain about the noise from the workers',
          'To warn him about the road closure and offer help',
          'To invite him to have breakfast on Tuesday morning',
          'To ask him to repair the holes near the school',
        ],
        answer: 'To warn him about the road closure and offer help',
        walkthrough:
          'Nora beginnt mit „I am writing to let you know about the street repair next Tuesday“ und bittet Sam, sein Auto vor dem Frühstück umzustellen. Gegen Ende fügt sie hinzu: „If you need help moving anything heavy, just knock on my door.“ Obwohl sie den Lärm erwähnt, ist Beschweren nicht ihr Hauptziel. Sie lädt ihn weder zum Frühstück ein noch bittet sie ihn, die Straße zu reparieren — daher fasst die zweite Option beide Teile ihrer Nachricht genau zusammen.',
      },
      keyLinkers: [
        {
          word: 'however',
          role: 'Gegensatz — leitet nach einem Punkt oder Semikolon eine überraschende oder gegensätzliche Idee ein',
          example:
            'The bus arrived ten minutes late; however, we still reached the theater on time.',
          tr: 'Der Bus kam zehn Minuten zu spät; trotzdem erreichten wir das Theater noch rechtzeitig.',
        },
        {
          word: 'although',
          role: 'Gegensatz — verbindet zwei gegensätzliche Gedanken innerhalb eines Satzes',
          example:
            'Although the jacket was expensive, David bought it because it lasted for years.',
          tr: 'Obwohl die Jacke teuer war, kaufte David sie, weil sie jahrelang hielt.',
        },
        {
          word: 'before / after',
          role: 'Zeitliche Reihenfolge — zeigt, welche Handlung zuerst und welche danach geschieht',
          example:
            'After finishing her shift at the hospital, Elena walked through the quiet park.',
          tr: 'Nach dem Ende ihrer Schicht im Krankenhaus ging Elena durch den ruhigen Park.',
        },
        {
          word: 'therefore / so',
          role: 'Folge — verbindet einen Grund direkt mit seinem logischen Ergebnis',
          example:
            'The library heater broke on Friday; therefore, the weekend club moved to Room B.',
          tr: 'Die Heizung der Bibliothek fiel am Freitag aus; deshalb zog der Wochenendclub in Raum B um.',
        },
        {
          word: 'for example',
          role: 'Beispiel — führt einen konkreten Fall ein, um eine allgemeine Aussage zu erläutern',
          example:
            'Many small steps save energy; for example, turning off lights in empty rooms helps a lot.',
          tr: 'Viele kleine Schritte sparen Energie; zum Beispiel hilft es sehr, in leeren Räumen das Licht auszuschalten.',
        },
        {
          word: 'while',
          role: 'Gleichzeitigkeit oder Gegensatz — zeigt zwei parallele Handlungen oder stellt zwei Dinge gegenüber',
          example:
            'While Tom washed the vegetables, his sister prepared the table for dinner.',
          tr: 'Während Tom das Gemüse wusch, deckte seine Schwester den Tisch fürs Abendessen.',
        },
      ],
      commonTraps: [
        {
          trap: 'Wortübereinstimmung ohne passenden Sinn',
          wrongApproach:
            'Eine Option wählen, nur weil sie dasselbe Nomen oder dieselbe Zahl aus dem Absatz wiederholt.',
          rightApproach:
            'Lies die ganze Option genau; falsche Antworten verwenden echte Wörter häufig in einem falschen Zusammenhang.',
        },
        {
          trap: 'Detail mit Hauptgedanken verwechseln',
          wrongApproach:
            'Einen wahren Satz aus der Mitte des Absatzes als Antwort auf eine Hauptgedanken-Frage wählen.',
          rightApproach:
            'Frage dich, ob die Option den ganzen Text beschreibt oder nur ein kleines Beispiel darin.',
        },
        {
          trap: 'Bei Schlussfolgerungen zu weit gehen',
          wrongApproach:
            'Eine Antwort auswählen, die im echten Leben plausibel klingt, obwohl der Text keinen Hinweis darauf gibt.',
          rightApproach:
            'Zeige auf den genauen Satz, der deine Annahme stützt, bevor du die Antwort auswählst.',
        },
        {
          trap: 'Verneinungen und kleine Wörter übersehen',
          wrongApproach:
            'Zu schnell lesen und „not“, „except“, „only“, „before“ oder „after“ überfliegen.',
          rightApproach:
            'Halte bei kleinen Einschränkungswörtern kurz inne und prüfe die zeitliche Reihenfolge im Text noch einmal.',
        },
      ],
      proTips: [
        'Unterstreiche für jede beantwortete Frage einen kurzen Beleg im Absatz.',
        'Prüfe bei E-Mails und Hinweisen immer Absender, Empfänger, Datum und die gewünschte Handlung.',
        'Wenn zwei Optionen ähnlich wirken, vergleiche gezielt nur die Wörter, in denen sie sich unterscheiden, mit dem Text.',
      ],
    },
  },

  B1: {
    title: 'B1 — Selbstständiges Lesen',
    shortDesc:
      'Zusammenhängende Artikel und Erzählungen zum Vertiefen von Schlussfolgerung, Absicht, Tonfall und Wortschatz im Kontext.',
    lesson: {
      overview:
        'Auf dem Niveau B1 geht es beim Lesen nicht mehr nur darum, einzelne Fakten herauszufischen, sondern zu verfolgen, wie Ideen über einen ganzen Absatz hinweg zusammenhängen. Dir begegnen kurze Artikel, Erklärungen und meinungsbetonte Beschreibungen, in denen Autoren Gründe andeuten, mithilfe von Bindewörtern die Richtung wechseln oder durch Wortwahl eine Haltung erkennen lassen. Wer B1-Texte sicher beherrscht, verbindet schnelles strukturelles Überfliegen mit sorgfältiger Belegprüfung vor der Antwortwahl.',
      strategies: [
        {
          title: 'Den Absatzverlauf vor dem Antworten skizzieren',
          explanation:
            'Die meisten B1-Absätze folgen einem klaren Aufbau: Ein Themensatz führt die Idee ein, stützende Sätze erklären oder kontrastieren sie, und ein Schlusssatz liefert ein Ergebnis oder eine Bewertung. Wenn du diese Struktur erkennst, findest du die passende Stelle für jede Frage sofort.',
          steps: [
            'Lies den ersten Satz aufmerksam, um das Hauptthema zu erfassen.',
            'Kreise Gegensatz- und Folgekonnektoren wie „nevertheless“, „whereas“ und „as a result“ ein oder merke sie dir.',
            'Unterstreiche die entscheidende Wendung oder Schlussfolgerung im letzten Satz.',
          ],
          examples: [
            {
              en: 'Many commuters disliked the bike lane at first; nevertheless, traffic delays dropped within three months.',
              tr: 'Viele Pendler mochten den Radweg anfangs nicht; dennoch gingen die Verkehrsverzögerungen innerhalb von drei Monaten zurück.',
            },
            {
              en: 'Because the study followed only fifty students, the researchers advised against drawing broad conclusions.',
              tr: 'Da die Studie nur fünfzig Studierende begleitete, rieten die Forschenden davon ab, weitreichende Schlüsse zu ziehen.',
            },
          ],
        },
        {
          title: 'Fakten von begründeten Schlussfolgerungen trennen',
          explanation:
            'Schlussfolgerungsfragen zielen darauf ab, was stark nahegelegt wird, ohne wörtlich dazustehen. Eine gültige Schlussfolgerung bleibt eng an einen Hinweis im Text gebunden, statt zu persönlichen Meinungen oder extremen Behauptungen zu springen.',
          steps: [
            'Finde den Satz, der sich direkt auf die Aufgabenstellung bezieht.',
            'Frage dich, was logisch wahr sein muss, wenn dieser Satz stimmt.',
            'Verwirf Optionen, die neue Fakten hinzufügen oder unbelegte Wörter wie „always“, „never“ oder „completely“ verwenden.',
          ],
          examples: [
            {
              en: 'The museum extended its Friday hours after queues stretched around the block for four straight weeks.',
              tr: 'Das Museum verlängerte seine Öffnungszeiten am Freitag, nachdem die Warteschlangen vier Wochen hintereinander um den Häuserblock reichten.',
            },
            {
              en: 'In fact, several local cafés reported higher evening sales once the new timetable began.',
              tr: 'Tatsächlich meldeten mehrere örtliche Cafés höhere Abendumsätze, sobald der neue Fahrplan in Kraft trat.',
            },
          ],
        },
        {
          title: 'Unbekannte Wörter über Kontexthinweise erschließen',
          explanation:
            'Du musst nicht jedes Wort in einem B1-Artikel kennen, um ihn zu verstehen. Autoren erklären neue Begriffe oft durch Definitionen, Beispiele, Gegensätze oder Ursache-Wirkungs-Hinweise direkt daneben.',
          steps: [
            'Lies den ganzen Satz mit dem Zielwort sowie den Satz unmittelbar davor oder danach.',
            'Prüfe, ob ein Bindewort Ähnlichkeit (in addition, in fact) oder Gegensatz (whereas, despite) anzeigt.',
            'Setze jede Option zurück in den Originalsatz ein, um zu sehen, welche Bedeutung und Tonfall zugleich bewahrt.',
          ],
          examples: [
            {
              en: 'Unlike fragile glass bottles, the new steel containers remain intact after repeated drops.',
              tr: 'Im Gegensatz zu zerbrechlichen Glasflaschen bleiben die neuen Stahlbehälter auch nach mehrfachem Herunterfallen unversehrt.',
            },
            {
              en: 'As a result of the sudden drought, farmers switched to hardy crops that need minimal irrigation.',
              tr: 'Infolge der plötzlichen Dürre stiegen Landwirte auf widerstandsfähige Nutzpflanzen um, die kaum Bewässerung brauchen.',
            },
          ],
        },
        {
          title: 'Auf Autorenabsicht und Tonfall lesen',
          explanation:
            'Auf B1 berichten Autoren nicht bloß neutral über Daten — sie ermutigen, warnen, vergleichen oder wägen ab. Achte auf Adjektive, Modalverben und wertende Adverbien, um zu beurteilen, warum der Absatz geschrieben wurde und wie der Autor zum Thema steht.',
          steps: [
            'Achte auf wertende Wörter wie „promising“, „risky“, „surprising“, „practical“ oder „disappointing“.',
            'Frage dich, was der Autor bei den Lesenden nach der Lektüre erreichen möchte — was sollen sie denken, fühlen oder tun?',
            'Stimme deine Antwort auf die Stärke der Sprache ab — vorsichtiges Lob ist keine blinde Begeisterung.',
          ],
          examples: [
            {
              en: 'Although the app saves time, learners should still practice speaking with real people.',
              tr: 'Obwohl die App Zeit spart, sollten Lernende trotzdem das Sprechen mit echten Menschen üben.',
            },
            {
              en: 'Despite early doubts, the neighborhood tool library quickly became a model for nearby towns.',
              tr: 'Trotz anfänglicher Zweifel wurde die Werkzeugbibliothek des Viertels schnell zum Vorbild für Nachbarstädte.',
            },
          ],
        },
      ],
      questionTypeGuide: [
        {
          type: 'main_idea',
          title: 'Hauptgedanke (Main Idea)',
          howToSpot:
            'Die Frage zielt darauf ab, worum es im Absatz hauptsächlich geht, was die zentrale Botschaft ist oder welcher Titel am besten passt.',
          howToSolve:
            'Verbinde das Thema im ersten Satz mit dem Leitgedanken, der im restlichen Text entwickelt wird. Streiche Optionen, die zu eng (nur ein Beispiel) oder zu weit gefasst sind.',
        },
        {
          type: 'detail',
          title: 'Konkretes Detail',
          howToSpot:
            'Die Frage lautet, was laut Absatz gilt, warum etwas geschah oder welche Tatsache erwähnt wird.',
          howToSolve:
            'Suche nach Schlüsselwörtern oder Synonymen aus der Frage, lies den ganzen passenden Satz sorgfältig und prüfe Namen, Zahlen, Ursachen und Bedingungen.',
        },
        {
          type: 'inference',
          title: 'Schlussfolgerung (Inference)',
          howToSpot:
            'Die Frage verwendet Verben wie „infer“, „suggest“, „imply“ oder „most likely conclude“.',
          howToSolve:
            'Finde den entscheidenden Hinweissatz und wähle den sichersten logischen Schritt, der daraus folgt, ohne ungenannte Annahmen oder extreme Verallgemeinerungen einzuführen.',
        },
        {
          type: 'vocabulary',
          title: 'Wortschatz im Kontext',
          howToSpot:
            'Die Frage zitiert ein Wort oder eine kurze Wendung und fragt, welcher Ausdruck bedeutungsmäßig am nächsten kommt.',
          howToSolve:
            'Ignoriere die Standardbedeutung aus dem Wörterbuch, wenn sie sich mit dem Satz reibt. Teste jede Option in der Lücke, um Bedeutung, Grammatik und Tonfall zu bestätigen.',
        },
        {
          type: 'purpose',
          title: 'Absicht des Autors',
          howToSpot:
            'Die Frage fragt, warum der Autor ein Detail erwähnt, ein Beispiel anführt oder den Absatz verfasst hat.',
          howToSolve:
            'Geh einen Schritt zurück und frage dich, welche Aufgabe der Satz erfüllt: Führt er ein Problem ein, liefert er einen Beleg, stellt er zwei Sichtweisen gegenüber oder warnt er die Lesenden?',
        },
        {
          type: 'tone',
          title: 'Tonfall und Haltung des Autors',
          howToSpot:
            'Die Frage fragt nach Tonfall, Haltung oder Einstellung des Autors gegenüber dem Thema.',
          howToSolve:
            'Sammle positive, negative und abschwächende Wörter (etwa perhaps, partly, encouraging oder worrying). Wähle das Adjektiv, das die Gesamttendenz am besten trifft.',
        },
      ],
      workedExample: {
        title: 'Städtische Pocket Parks',
        text: 'Over the past decade, several crowded cities have transformed unused parking spaces and narrow alleys into pocket parks. Although these green corners are rarely larger than a tennis court, planners report that residents pause there to read, eat lunch, and chat with neighbors. In addition, the trees and shrubs cool surrounding pavements during hot summers and absorb heavy rainwater after storms. Critics sometimes argue that such tiny sites cannot solve major environmental problems; nevertheless, most city councils continue funding them because they visibly improve daily life at a modest cost.',
        textTr:
          'Im vergangenen Jahrzehnt haben mehrere dicht bebaute Städte ungenutzte Parkplätze und schmale Gassen in sogenannte Pocket Parks (Miniparks) verwandelt. Obwohl diese grünen Ecken selten größer als ein Tennisplatz sind, berichten Stadtplaner, dass Anwohnende dort innehalten, um zu lesen, zu Mittag zu essen und mit Nachbarn zu plaudern. Darüber hinaus kühlen Bäume und Sträucher in heißen Sommern das umliegende Pflaster und nehmen nach Unwettern große Mengen Regenwasser auf. Kritiker wenden manchmal ein, dass so winzige Flächen keine großen Umweltprobleme lösen können; dennoch finanzieren die meisten Stadträte sie weiter, weil sie den Alltag zu bescheidenen Kosten spürbar verbessern.',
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
          'Beginne damit, das Wort „Critics“ im letzten Satz aufzusuchen. Der Teilsatz nennt ihren Einwand („cannot solve major environmental problems“), unmittelbar gefolgt vom Gegensatzkonnektor „nevertheless“ und dem Hauptgrund, warum die Stadträte die Parks weiter fördern („they visibly improve daily life at a modest cost“). Der Autor stimmt den Kritikern nicht zu, um Miniparks abzulehnen; stattdessen erkennt er eine berechtigte Grenze an, um ein ausgewogenes Bild zu zeigen, bevor er den stärkeren praktischen Nutzen hervorhebt. Optionen über verschwendetes Geld, abgeneigte Anwohnende oder das Ersetzen von Tennisplätzen widersprechen dem Text, und die letzte Option übertreibt die Aussage der Kritiker.',
      },
      keyLinkers: [
        {
          word: 'nevertheless',
          role: 'Gegensatz / Einräumung',
          example:
            'The climb was exhausting; nevertheless, every hiker smiled at the summit view.',
          tr: 'Der Aufstieg war erschöpfend; dennoch lächelte jeder Wanderer beim Blick vom Gipfel.',
        },
        {
          word: 'in addition',
          role: 'Ergänzung',
          example:
            'The library lends books for free. In addition, it hosts weekly coding workshops.',
          tr: 'Die Bibliothek verleiht Bücher kostenlos. Darüber hinaus veranstaltet sie wöchentliche Programmier-Workshops.',
        },
        {
          word: 'as a result',
          role: 'Ursache und Wirkung',
          example:
            'Bus fares were reduced by half; as a result, passenger numbers grew sharply.',
          tr: 'Die Busfahrpreise wurden halbiert; infolgedessen stieg die Zahl der Fahrgäste stark an.',
        },
        {
          word: 'whereas',
          role: 'Direkter Vergleich / Gegensatz',
          example:
            'Northern districts receive heavy snow, whereas coastal towns stay mild all winter.',
          tr: 'Die nördlichen Bezirke bekommen viel Schnee, während die Küstenstädte den ganzen Winter über mild bleiben.',
        },
        {
          word: 'despite',
          role: 'Gegensatz vor einer Nomengruppe',
          example:
            'Despite the light rain, the outdoor concert attracted hundreds of listeners.',
          tr: 'Trotz des leichten Regens zog das Open-Air-Konzert Hunderte Zuhörer an.',
        },
        {
          word: 'in fact',
          role: 'Hervorhebung / Präzisierung',
          example:
            'She was not nervous before the talk; in fact, she looked forward to the questions.',
          tr: 'Sie war vor dem Vortrag nicht nervös; tatsächlich freute sie sich sogar auf die Fragen.',
        },
      ],
      commonTraps: [
        {
          trap: 'Wortabgleich ohne Bedeutungsprüfung',
          wrongApproach:
            'Eine Option wählen, bloß weil sie exakte Wörter aus dem Absatz wiederholt.',
          rightApproach:
            'Prüfe, ob die Option dasselbe Subjekt, dieselbe Beziehung und dieselbe Bedingung beibehält — falsche Antworten verdrehen wiederholte Wörter oft zu einer falschen Aussage.',
        },
        {
          trap: 'Extreme Formulierungen',
          wrongApproach:
            'Optionen mit „always“, „never“, „only“, „completely“ oder „impossible“ wählen, obwohl der Text vorsichtig klingt.',
          rightApproach:
            'Vergleiche die Stärke der Aussage: B1-Autoren schränken meist mit „often“, „some“, „may“, „tend to“ oder „partly“ ein.',
        },
        {
          trap: 'Halbwahre Optionen',
          wrongApproach:
            'Aufhören zu lesen, sobald die erste Hälfte einer Option richtig wirkt.',
          rightApproach:
            'Lies jede Option Wort für Wort bis zum Schluss. Ein einziges falsches Zusatzdetail macht die gesamte Wahl falsch.',
        },
        {
          trap: 'Vorwissen von außen einbringen',
          wrongApproach:
            'Auf Basis dessen antworten, was im echten Leben richtig erscheint, statt anhand dessen, was im Text steht.',
          rightApproach:
            'Belege jede Antwort durch einen konkreten wörtlichen Hinweis im Absatz selbst.',
        },
      ],
      proTips: [
        'Lies die Frage, bevor du den Absatz erneut liest, damit deine Augen sofort nach dem passenden Satz suchen.',
        'Prüfe bei Wortschatzfragen immer die Wörter unmittelbar vor und nach dem Zielwort auf Gegensatz- oder Beispielsignale.',
        'Wenn du zwischen zwei Optionen schwankst, frage dich, welche weniger zusätzliche Annahmen über den Text hinaus benötigt.',
        'Achte besonders auf Pronomen wie „it“, „this“, „these“ und Wendungen wie „such ideas“ — sie verbergen oft genau die Verknüpfung, die in Referenz- und Schlussfolgerungsfragen getestet wird.',
      ],
    },
  },

  B2: {
    title: 'B2 — Fortgeschrittenes Lesen',
    shortDesc:
      'Analytische Essays und Berichte mit Schwerpunkt auf Autorenhaltung, impliziten Aussagen und nuancierten Formulierungen.',
    lesson: {
      overview:
        'Auf dem Niveau B2 geht es beim Lesen über das Auffinden expliziter Fakten hinaus: Du bewertest, wie Autoren argumentieren, Aussagen einschränken und die Erwartungen der Leserschaft lenken. Texte stellen häufig zunächst eine verbreitete Ansicht vor, bevor sie diese mithilfe abschwächender Sprache, subtiler Gegensätze und präzisen akademischen Wortschatzes verfeinern oder entkräften. Starke B2-Lesende verfolgen sowohl den roten Argumentationsfaden als auch die Signale für Haltung, Geltungsbereich und logische Entwicklung.',
      strategies: [
        {
          title: 'These, Beleg und Einräumung trennen',
          explanation:
            'Essays auf gehobenem Mittelstufenniveau vertreten selten von Anfang bis Ende nur eine schlichte Meinung. Autoren räumen oft eine Teilwahrheit ein, bevor sie ihr zentrales Argument vorbringen; deshalb musst du erkennen, welcher Teilsatz die tatsächliche Position trägt und welcher nur eine Gegenansicht würdigt.',
          steps: [
            'Kreise Einräumungssignale wie „albeit“, „while“, „admittedly“ und „even though“ ein.',
            'Ordne jeden Satz gedanklich als Hintergrund, Gegenposition, Hauptthese oder stützenden Beleg ein.',
            'Gib bei Fragen zum Hauptgedanken oder zur Haltung dem Hauptsatz Vorrang, der nach einer Gegensatzwendung folgt.',
          ],
          examples: [
            {
              en: 'Although digital maps eliminate the need to fold bulky paper sheets, they can weaken our intuitive sense of neighborhood layout.',
              tr: 'Obwohl digitale Karten das Falten sperriger Papierpläne überflüssig machen, können sie unser intuitives Gefühl für die räumliche Struktur eines Viertels schwächen.',
            },
            {
              en: 'The reform reduced administrative delays; nonetheless, frontline staff reported heavier caseloads within six months.',
              tr: 'Die Reform verringerte Verzögerungen in der Verwaltung; nichtsdestoweniger meldete das Personal an der Basis innerhalb von sechs Monaten eine höhere Fallbelastung.',
            },
          ],
        },
        {
          title: 'Abschwächungssprache und Autorenhaltung entschlüsseln',
          explanation:
            'Analytisch schreibende Autoren vermeiden pauschale Behauptungen, sofern keine wasserdichten Beweise vorliegen. Modalverben, Adverbien und Redeeinleitungsverben wie „may“, „tends to“, „ostensibly“, „argues“ und „remains debatable“ zeigen an, wie stark der Autor hinter einer Aussage steht.',
          steps: [
            'Achte darauf, ob der Autor eine Behauptung anderen zuschreibt („critics contend“) oder sie direkt selbst vertritt.',
            'Markiere Einschränkungen wie „largely“, „occasionally“, „under certain conditions“ oder „scarcely“.',
            'Schließe Antwortoptionen aus, die eine vorsichtige Aussage zu einer absoluten Regel überhöhen („always“, „proves“, „never“).',
          ],
          examples: [
            {
              en: 'Early trials suggest that flexible scheduling may curb burnout, though the evidence remains too narrow for sweeping mandates.',
              tr: 'Erste Versuche deuten darauf hin, dass flexible Arbeitszeiten Burnout eindämmen könnten; für pauschale Vorgaben bleibt die Datenlage jedoch zu schmal.',
            },
            {
              en: 'Rather than solving congestion, wider roads frequently postpone it by attracting additional drivers.',
              tr: 'Statt Staus zu lösen, verschieben breitere Straßen das Problem häufig bloß, indem sie zusätzliche Autofahrer anziehen.',
            },
          ],
        },
        {
          title: 'Bedeutungen über Kollokationen und Gegensätze erschließen',
          explanation:
            'Wenn dir ein unbekanntes B2-Wort oder eine Redewendung begegnet, ist es wichtiger, wildes Raten zu vermeiden, als seltene Definitionen auswendig zu lernen. Achte auf den umgebenden Tonfall, parallele Satzstrukturen und strukturelle Kontraste, um die genaue Funktion des Wortes im Satz einzugrenzen.',
          steps: [
            'Ersetze das Zielwort durch eine Lücke und lies den Satz unmittelbar davor sowie den Satz danach.',
            'Prüfe, ob ein Bindewort Gleichklang (positive/negative Übereinstimmung) oder Gegensatz (umgekehrte Wertung) signalisiert.',
            'Teste jede Option zurück im Originalsatz, um sowohl Bedeutung als auch grammatische Passung zu überprüfen.',
          ],
          examples: [
            {
              en: 'Far from being a fleeting novelty, community tool libraries have become an enduring fixture of urban neighborhoods.',
              tr: 'Weit davon entfernt, eine flüchtige Neuheit zu sein, sind gemeinschaftliche Werkzeugbibliotheken zu einem dauerhaften Bestandteil städtischer Viertel geworden.',
            },
            {
              en: 'Because the guidelines were phrased in ambiguous terms, regional offices interpreted them inconsistently.',
              tr: 'Da die Richtlinien mehrdeutig formuliert waren, legten die Regionalbüros sie uneinheitlich aus.',
            },
          ],
        },
        {
          title: 'Kohärenz und Referenzketten verfolgen',
          explanation:
            'Dichte Absätze verdichten komplexe Sachverhalte in kurzen Etiketten wie „this shift“, „such reluctance“ oder „the latter“. Wenn du diese Rückverweise verfolgst, verlierst du Ursache und Wirkung nicht aus dem Blick und löst Fragen zur logischen Fortsetzung mühelos.',
          steps: [
            'Halte bei „this“, „these“, „such“ oder „its“ kurz inne und benenne genau die Phrase, die sie zusammenfassen.',
            'Prüfe den Schlusssatz eines Absatzes, um zu erkennen, ob er mit einer Einschränkung, einer Empfehlung oder einer neuen Frage endet.',
            'Wähle Fortsetzungsoptionen, die sowohl zum Thema als auch zur logischen Richtung dieses Schlusssatzes passen.',
          ],
          examples: [
            {
              en: 'Municipalities often celebrate pilot projects without funding their upkeep. This oversight explains why promising initiatives quietly stall.',
              tr: 'Kommunen feiern häufig Pilotprojekte, ohne deren laufende Instandhaltung zu finanzieren. Dieses Versäumnis erklärt, warum vielversprechende Initiativen sang- und klanglos ins Stocken geraten.',
            },
            {
              en: 'Two factors shaped the downturn: tighter credit and falling household confidence. The latter proved far harder to reverse.',
              tr: 'Zwei Faktoren prägten den Abschwung: straffere Kreditbedingungen und ein sinkendes Vertrauen der Haushalte. Letzteres erwies sich als weitaus schwerer umkehrbar.',
            },
          ],
        },
      ],
      questionTypeGuide: [
        {
          type: 'main_idea',
          title: 'Hauptgedanke und zentrale These',
          howToSpot:
            'Fragen zielen auf den „central point“, das „primary argument“, den besten Titel oder den „overall focus“ des Absatzes.',
          howToSolve:
            'Verbinde den Einstiegsrahmen mit der abschließenden Wendung. Verwirf Optionen, die nur ein einzelnes Beispiel nennen oder die Aussage über den Text hinaus ausweiten.',
        },
        {
          type: 'inference',
          title: 'Implizite Bedeutung und Schlussfolgerung',
          howToSpot:
            'Achte auf Verben wie „suggests“, „implies“, „can be inferred“ oder „most likely agrees“.',
          howToSolve:
            'Kombiniere zwei genannte Tatsachen, ohne Annahmen von außen hinzuzufügen. Die richtige Antwort muss logisch gestützt sein, auch wenn sie umschrieben statt kopiert wird.',
        },
        {
          type: 'vocabulary',
          title: 'Wortschatz und Nuancen im Kontext',
          howToSpot:
            'Fragen zitieren ein Wort oder eine kurze Wendung und fragen, was sie im Text am ehesten bedeutet oder vermittelt.',
          howToSolve:
            'Setze jede Option in den Satz ein. Achte auf geläufige Nebenbedeutungen, die die Standardübersetzung aus dem Wörterbuch schlagen.',
        },
        {
          type: 'purpose',
          title: 'Rhetorische Absicht',
          howToSpot:
            'Fragen lauten „Why does the author mention...?“ oder „What is the function of the sentence about...?“.',
          howToSolve:
            'Lies den Satz unmittelbar vor dem genannten Detail. Konzentriere dich auf das Handlungsverb in jeder Option (veranschaulichen, hinterfragen, einschränken, einräumen, gegenüberstellen).',
        },
        {
          type: 'tone',
          title: 'Autorenhaltung und Tonfall',
          howToSpot:
            'Achte auf „attitude toward“, „tone of the passage“ oder Adjektive wie „cautious“, „skeptical“, „pragmatic“ oder „dismissive“.',
          howToSolve:
            'Sammle wertende Adjektive, Adverbien und Abschwächungsformulierungen. Unterscheide maßvolle Skepsis von offener Feindseligkeit und vorsichtigen Optimismus von blindem Lob.',
        },
        {
          type: 'true_false',
          title: 'Aussagenprüfung (Richtig / Nicht richtig)',
          howToSpot:
            'Fragen prüfen, welche Aussage gestützt wird, NICHT gestützt wird oder dem Absatz widerspricht.',
          howToSolve:
            'Prüfe jedes Detail unabhängig: Subjekt, Menge, Zeitraum, Richtung von Ursache und Wirkung sowie den Grad der Sicherheit. Ein einziger vertauschter Quantifikator entlarvt eine Falschantwort.',
        },
        {
          type: 'logical_next',
          title: 'Logische Fortsetzung',
          howToSpot:
            'Fragen zielen darauf ab, was der Absatz am ehesten als Nächstes behandeln würde oder welcher Satz am besten anschließt.',
          howToSolve:
            'Verankere deine Wahl am letzten Satz. Führt er ein Problem ein, sind Reaktionen oder Zielkonflikte zu erwarten; nennt er einen zweiten Faktor, dürfte dieser als Nächstes erläutert werden.',
        },
      ],
      workedExample: {
        title: 'Die Grenzen von Leistungskennzahlen am Arbeitsplatz',
        text: 'Many organizations assume that replacing subjective performance reviews with quantitative dashboards automatically produces fairer evaluations. Clear numbers do curb personal favoritism, albeit only for tasks that can be counted reliably. When staff realize that promotion depends on easily tallied outputs, they predictably neglect quieter duties such as mentoring junior colleagues or flagging long-term risks. Consequently, a system designed to reward effectiveness may inadvertently distort the very cooperation it relies upon.',
        textTr:
          'Viele Organisationen gehen davon aus, dass der Ersatz subjektiver Leistungsbeurteilungen durch quantitative Dashboards automatisch zu faireren Bewertungen führt. Klare Zahlen dämmen persönliche Bevorzugung tatsächlich ein, allerdings nur bei Aufgaben, die sich zuverlässig zählen lassen. Sobald Mitarbeitende erkennen, dass Beförderungen von leicht erfassbaren Ergebnissen abhängen, vernachlässigen sie vorhersehbar leisere Pflichten wie die Betreuung jüngerer Kolleginnen und Kollegen oder das Hinweisen auf langfristige Risiken. Folglich kann ein System, das Effektivität belohnen soll, unbeabsichtigt genau die Zusammenarbeit verzerren, auf die es angewiesen ist.',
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
          'Achte auf die Einräumung in Satz 2: „Clear numbers do curb personal favoritism, albeit only for tasks that can be counted reliably.“ Das schließt eine pauschale Ablehnung (Optionen C und E) aus. Satz 3 erklärt die unbeabsichtigte Verhaltensverschiebung (Vernachlässigung von Mentoring und Risikohinweisen), und „Consequently“ besiegelt die ausgewogene Kritik. Option A übertreibt den Nutzen mit „every form of unfairness“, und Option D erfindet eine zusammenhangslose Bedingung. Nur Option B spiegelt sowohl den anerkannten Vorteil als auch den unbeabsichtigten Nachteil wider.',
      },
      keyLinkers: [
        {
          word: 'nonetheless',
          role: 'Starke Einräumung / Gegensatz',
          example:
            'The bridge retrofit exceeded its original budget; nonetheless, engineers rated it vital for seismic safety.',
          tr: 'Die Sanierung der Brücke überschritt das ursprüngliche Budget; nichtsdestoweniger stuften Ingenieure sie als entscheidend für die Erdbebensicherheit ein.',
        },
        {
          word: 'consequently',
          role: 'Logische Folge / Auswirkung',
          example:
            'Ticket prices doubled overnight; consequently, off-peak ridership fell by nearly a third.',
          tr: 'Die Ticketpreise verdoppelten sich über Nacht; folglich sank die Zahl der Fahrgäste außerhalb der Stoßzeiten um fast ein Drittel.',
        },
        {
          word: 'conversely',
          role: 'Spiegelbildlicher Gegensatz',
          example:
            'Compact cities shorten average commutes; conversely, sprawling suburbs force residents to rely heavily on private cars.',
          tr: 'Kompakte Städte verkürzen durchschnittliche Arbeitswege; umgekehrt zwingen weitläufige Vororte ihre Bewohner, sich stark auf eigene Autos zu verlassen.',
        },
        {
          word: 'moreover',
          role: 'Verstärkendes Zusatzargument',
          example:
            'Street trees cool sidewalks during heatwaves; moreover, their roots help absorb sudden stormwater runoff.',
          tr: 'Straßenbäume kühlen Gehwege während Hitzewellen; überdies helfen ihre Wurzeln dabei, plötzliche Regenwassermassen aufzunehmen.',
        },
        {
          word: 'by contrast',
          role: 'Scharfer Vergleich zwischen zwei Gruppen oder Fällen',
          example:
            'Print subscribers tend to read full investigations; by contrast, social-media visitors often stop at the headline.',
          tr: 'Printabonnenten neigen dazu, Recherchen vollständig zu lesen; im Gegensatz dazu bleiben Besucher aus sozialen Medien oft bei der Überschrift stehen.',
        },
        {
          word: 'albeit',
          role: 'Einschränkende Einräumung („wenn auch / obgleich begrenzt auf“)',
          example:
            'The treaty lowered industrial emissions, albeit far more slowly than climate scientists had urged.',
          tr: 'Der Vertrag senkte die Industrieemissionen, wenn auch deutlich langsamer, als Klimawissenschaftler gefordert hatten.',
        },
      ],
      commonTraps: [
        {
          trap: 'Verzerrung durch extreme Formulierungen',
          wrongApproach:
            'Eine Option mit „always“, „never“, „solely“ oder „completely“ wählen, weil sie die Themenwörter trifft.',
          rightApproach:
            'Prüfe die Wortstärke des Autors. B2-Texte schränken Aussagen meist mit „often“, „tend to“, „partially“ oder „can“ ein.',
        },
        {
          trap: 'Wörter erkennen, ohne die Logik zu prüfen',
          wrongApproach:
            'Eine Antwort wählen, nur weil sie seltene Ausdrücke direkt aus dem Absatz übernimmt.',
          rightApproach:
            'Erwarte, dass richtige B2-Antworten die Idee umschreiben, während Ablenker oft exaktes Vokabular in einer umgekehrten oder verdrehten Behauptung recyceln.',
        },
        {
          trap: 'Gegenargument mit der Sicht des Autors verwechseln',
          wrongApproach:
            'Eine mit „critics argue“ oder „many assume“ eingeleitete Meinung als eigene Schlussfolgerung des Autors betrachten.',
          rightApproach:
            'Prüfe stets, ob der Folgesatz die zitierte Ansicht bestätigt, verfeinert oder entkräftet.',
        },
        {
          trap: 'Zu weitreichende Schlüsse aus Vorwissen ziehen',
          wrongApproach:
            'Eine faktisch plausible Aussage wählen, die im echten Leben wahr klingt, obwohl der Text sie nie andeutet.',
          rightApproach:
            'Frage dich, welcher genaue Satz im Absatz diesen Schluss erzwingt; gibt es keinen, streiche die Option.',
        },
      ],
      proTips: [
        'Lies den ersten Satz, den letzten Satz und jeden Gegensatzkonnektor, bevor du die Fragen anfasst, um dir schnell eine gedankliche Karte zu erstellen.',
        'Streiche bei Tonfallfragen emotional übersteigerte Adjektive wie „furious“ oder „ecstatic“, sofern der Text diese Schärfe nicht wirklich zeigt.',
        'Prüfe jede „NOT“- oder „EXCEPT“-Frage, indem du jede falsche Option buchstäblich ihrer stützenden Stelle im Text zuordnest.',
        'Nimm dir zehn Sekunden extra für Pronomenbezüge („it“, „they“, „this tendency“), sobald ein Satz dicht oder abstrakt wirkt.',
      ],
    },
  },

  C1: {
    title: 'C1 — Kompetentes Lesen',
    shortDesc:
      'Akademische und journalistische Texte, die rhetorisches Gespür, Analyse von Einschränkungen und nuancierte Schlussfolgerungen erfordern.',
    lesson: {
      overview:
        'Auf dem Niveau C1 reicht Textverständnis weit über das Auffinden ausdrücklicher Fakten hinaus: Du musst nachvollziehen, wie ein Autor Aussagen relativiert, konkurrierende Standpunkte austariert und Haltungen durch subtile Wortwahl signalisiert. Akademische und journalistische Texte greifen regelmäßig auf Abschwächungssprache (Hedging), Einräumungen und Nominalisierungen zurück, statt plakativer Behauptungen. Wer diese rhetorischen Mechanismen durchschaut, unterscheidet sicher, was ein Text vorsichtig nahelegt, von dem, was Ablenker überziehen.',
      strategies: [
        {
          title: 'Hedging und epistemische Stärke prüfen',
          explanation:
            'Anspruchsvolle Autoren beanspruchen selten absolute Gewissheit, es sei denn, sie führen ein anerkanntes Grundprinzip an. Modalverben, Adverbien und Redeeinleitungsverben kalibrieren exakt, wie entschieden der Autor eine These mitträgt; wer den Gewissheitsgrad des Textes mit der Antwortoption abgleicht, umgeht die meisten Übertreibungsfallen.',
          steps: [
            'Unterstreiche Abschwächungsmarker wie „tends to“, „arguably“, „appears to“, „remains provisional“ und „largely“.',
            'Halte fest, ob eine Aussage direkt vom Autor stammt oder Dritten zugeschrieben wird („critics contend“, „proponents insist“).',
            'Streiche Antwortoptionen mit Absolutheitswörtern wie „invariably“, „proves beyond doubt“ oder „solely“, wenn der Text vorsichtig formuliert.',
            'Prüfe, ob eine scheinbare Zustimmung durch einen nachfolgenden Einschränkungssatz tatsächlich relativiert wird.',
          ],
          examples: [
            {
              en: 'The intervention appears to dampen short-term volatility, though its distributional effects remain contested.',
              tr: 'Die Maßnahme scheint kurzfristige Schwankungen zu dämpfen, wenngleich ihre Verteilungswirkungen weiterhin umstritten bleiben.',
            },
            {
              en: 'Proponents herald the statute as transformative; empirical audits, however, yield a decidedly more modest verdict.',
              tr: 'Befürworter preisen das Gesetz als wegweisend; empirische Prüfungen liefern jedoch ein entschieden bescheideneres Urteil.',
            },
          ],
        },
        {
          title: 'Einräumung-und-Wendepunkt-Struktur erfassen',
          explanation:
            'C1-Absätze räumen häufig einen Teil einer Gegenposition ein, bevor sie die eigentliche These des Autors entfalten. Wer den eingeräumten Auftakt mit der Hauptaussage verwechselt, tappt leicht in stimmig klingende Fallen, die bloß die verworfene Prämisse abbilden.',
          steps: [
            'Finde konzessive Strukturen wie „notwithstanding“, „albeit“, „granted that“, „while it is true that“ und „ostensibly“.',
            'Markiere den eingeräumten Teilsatz als Hintergrund oder Gegenpunkt und suche dann das Wendewort (yet, nonetheless, however, paradoxically).',
            'Behandle den Teilsatz nach dem Wendepunkt als Schwerpunkt des Autors und prüfe, wie er die Richtung des Absatzes verändert.',
            'Teste Fragen zur Textabsicht an der Funktion der gesamten Wendung und nicht bloß am Inhalt des eingeräumten Satzes.',
          ],
          examples: [
            {
              en: 'Notwithstanding its formidable computational cost, the model outperforms classical baselines insofar as it captures rare boundary events.',
              tr: 'Ungeachtet seines erheblichen Rechenaufwands übertrifft das Modell klassische Referenzverfahren insofern, als es seltene Grenzfälle erfasst.',
            },
            {
              en: 'Ostensibly a neutral efficiency audit, the report quietly reframes civic maintenance as a luxury expenditure.',
              tr: 'Angeblich eine neutrale Effizienzprüfung, deutet der Bericht öffentliche Instandhaltung stillschweigend in eine Luxusausgabe um.',
            },
          ],
        },
        {
          title: 'Nominalisierungen und kapselnde Verweise entschlüsseln',
          explanation:
            'Wissenschaftliche Prosa verdichtet ganze Teilsätze zu abstrakten Nominalphrasen wie „this asymmetry“, „such an arrangement“ oder „the resulting shortfall“. Wenn du auflöst, was diese Mantelnomina bündeln, vermeidest du Verwirrung bei Referenz-, Detail- und Schlussfolgerungsfragen.',
          steps: [
            'Halte bei Demonstrativen in Verbindung mit abstrakten Nomen inne („this tension“, „that concession“, „the phenomenon“, „these caveats“).',
            'Verfolge den Verweis zurück bis zum vollständigen Teilsatz, Zusammenhang oder Prozess, statt bloß das nächstgelegene einzelne Nomen zu greifen.',
            'Formuliere die kapselnde Nominalphrase als einfachen Satz aus Subjekt und Verb um, um die Genauigkeit zu testen.',
            'Prüfe, ob das Nomen zugleich eine Wertung transportiert (etwa deutet „this oversight“ auf Kritik hin, „this refinement“ auf Anerkennung).',
          ],
          examples: [
            {
              en: 'Municipalities deferred routine pipe replacement to balance annual budgets, and this myopia later quadrupled emergency repair bills.',
              tr: 'Kommunen schoben den regulären Austausch von Rohren auf, um die Jahreshaushalte auszugleichen, und diese Kurzsichtigkeit vervierfachte später die Kosten für Notreparaturen.',
            },
            {
              en: 'The statute binds signatories without imposing verifiable penalties, an omission that weakens its deterrent force.',
              tr: 'Das Gesetz verpflichtet die Unterzeichner, ohne überprüfbare Sanktionen vorzusehen — ein Versäumnis, das seine abschreckende Wirkung schwächt.',
            },
          ],
        },
        {
          title: 'Autorenposition von zitierten Perspektiven trennen',
          explanation:
            'Anspruchsvoller Journalismus und Forschung inszenieren regelmäßig Debatten zwischen Historikern, Ökonomen oder Kritikern, bevor sie andeuten, wo der Autor selbst steht. Wer subtile wertende Adjektive und Redeeinleitungsverben verfolgt, erkennt den Tonfall auch ohne ausdrückliche Ich-Aussagen.',
          steps: [
            'Ordne jedes Redeeinleitungsverb als neutral (notes, observes), zustimmend (demonstrates, underscores) oder skeptisch (alleges, purports, assumes) ein.',
            'Achte auf ironische Anführungszeichen oder distanzierende Adverbien wie „ostensibly“, „purportedly“ und „supposedly“.',
            'Prüfe den letzten Satz des Absatzes: Autoren behalten sich ihre leise Synthese oder Einschränkung oft für den Schluss vor.',
            'Bestimme den Tonfall auf zwei Achsen: emotionale Temperatur (nüchtern vs. polemisch) und Haltung (skeptisch, vorsichtig, anerkennend, ambivalent).',
          ],
          examples: [
            {
              en: 'The manifesto purports to democratize design, yet its steep subscription tier effectively excludes grassroots collectives.',
              tr: 'Das Manifest gibt vor, Design zu demokratisieren, doch seine hohe Abogebühr schließt Basis-Kollektive faktisch aus.',
            },
            {
              en: 'Correspondingly, scholars who once dismissed oral testimony now treat its inconsistencies as diagnostic evidence rather than error.',
              tr: 'Dementsprechend behandeln Forschende, die mündliche Zeugnisse einst abgetan haben, deren Widersprüche heute eher als diagnostisches Indiz denn als Fehler.',
            },
          ],
        },
      ],
      questionTypeGuide: [
        {
          type: 'inference',
          title: 'Nuancierte Schlussfolgerung',
          howToSpot:
            'Fragen enthalten Formulierungen wie „can be inferred“, „most strongly implies“, „would most likely agree“ oder „suggests about“.',
          howToSolve:
            'Verknüpfe zwei eng verbundene Hinweise im Text zum kleinsten belastbaren logischen Schritt. Verwirf Optionen, die auf Faktenwissen von außen beruhen, eine begrenzte Aussage verallgemeinern oder eine bloße Möglichkeit als feststehende Tatsache behandeln.',
        },
        {
          type: 'purpose',
          title: 'Rhetorische Absicht',
          howToSpot:
            'Fragen lauten „why does the author mention“, „serves primarily to“ oder „what is the function of“.',
          howToSolve:
            'Lies den Satz unmittelbar vor und nach dem zitierten Detail. Bestimme seine strukturelle Aufgabe — einen Vorbehalt illustrieren, eine Annahme widerlegen, den Geltungsbereich eingrenzen oder zwei Theorien verbinden —, statt bloß seinen wörtlichen Inhalt zu wiederholen.',
        },
        {
          type: 'tone',
          title: 'Haltung und Tonfall',
          howToSpot:
            'Fragen zielen auf „attitude“, „stance“, „tone“ oder „primary evaluation“ eines Konzepts oder Vorschlags ab.',
          howToSolve:
            'Wäge wertende Zusätze (merely, formidable, fragile, overdue) gegen Einschränkungen (partially, arguably, though) ab. Auf C1-Niveau sind richtige Antworten meist fein austariert — etwa vorsichtig aufgeschlossen, analytisch skeptisch oder bedingt kritisch — und selten extrem.',
        },
        {
          type: 'vocabulary',
          title: 'Wortschatz im Kontext',
          howToSpot:
            'Fragen zitieren ein Wort oder eine Wendung und fragen, welche Option „closest in meaning“ ist oder die Bedeutung am besten trifft.',
          howToSolve:
            'Lass zunächst die geläufigste Wörterbuchbedeutung beiseite. Prüfe Kollokationen, Kontrasthinweise und wertende Richtung im Umfeld und setze dann jeden Kandidaten direkt in den Satz ein, um Bedeutung und Stilebene zu testen.',
        },
        {
          type: 'reference',
          title: 'Kapselnder Verweis',
          howToSpot:
            'Fragen zielen darauf ab, worauf ein Pronomen, Demonstrativ oder abstrakter Ausdruck (z. B. „this asymmetry“, „such concessions“, „it“) verweist.',
          howToSolve:
            'Prüfe grammatische Übereinstimmung und logische Passung über ein bis zwei vorangehende Sätze hinweg. Unterscheide, ob sich die Wendung auf eine konkrete Größe, eine ganze vorausgehende Aussage oder einen Gegensatz zweier Positionen bezieht.',
        },
        {
          type: 'true_false',
          title: 'Überprüfung und Ausnahme (Richtig / Falsch / Nicht gestützt)',
          howToSpot:
            'Fragen verlangen, welche Aussage vom Text gestützt wird, ihm widerspricht, ihn genau wiedergibt oder nicht daraus gefolgert werden kann.',
          howToSolve:
            'Prüfe jeden einzelnen Teilsatz einer Option gegen den Text und achte besonders auf Quantifikatoren (most, some, only), die Kausalrichtung (A verursacht B vs. B korreliert mit A) und zeitliche Verschiebungen (früher vs. heute).',
        },
        {
          type: 'logical_next',
          title: 'Logische Fortsetzung',
          howToSpot:
            'Fragen lauten, was der Autor „most logically discuss next“ würde, „which sentence best continues“ oder was „most plausibly follow“ könnte.',
          howToSolve:
            'Untersuche den Schlusssatz auf offene Ankündigungen, unerledigte Vorbehalte, neu eingeführte Gegensätze oder thematische Schwenks. Bevorzuge die Fortsetzung, die genau die Spannung auflöst, die am Absatzende offenbleibt.',
        },
      ],
      workedExample: {
        title: 'Eine einräumende These zu Stadtbäumen prüfen',
        text: 'Urban forestry initiatives are routinely justified through headline figures promising dramatic summertime cooling, and there is little doubt that mature canopies lower localized street temperatures by shading asphalt. Yet municipal planners increasingly caution that this metric obscures an equally consequential variable: irrigation demand during protracted droughts. Where drought-stressed cities plant moisture-hungry species solely to maximize near-term shade, the resulting water strain can ironically undermine the very resilience such programs purport to advance. A more defensible strategy, ecologists argue, pairs modest canopy targets with native, drought-tolerant flora, thereby trading spectacle for durability.',
        textTr:
          'Initiativen zur Stadtbegrünung werden routinemäßig mit schlagzeilenträchtigen Zahlen gerechtfertigt, die im Sommer drastische Abkühlung versprechen, und es besteht wenig Zweifel daran, dass ausgewachsene Baumkronen die örtlichen Straßentemperaturen durch die Beschattung des Asphalts senken. Doch Stadtplaner warnen zunehmend davor, dass diese Kennzahl eine ebenso folgenreiche Variable verdeckt: den Bewässerungsbedarf während lang anhaltender Dürren. Wo von Trockenheit geplagte Städte feuchtigkeitsbedürftige Arten allein deshalb pflanzen, um kurzfristig möglichst viel Schatten zu erzeugen, kann die daraus entstehende Wasserknappheit ironischerweise genau jene Widerstandsfähigkeit untergraben, die solche Programme angeblich fördern. Eine tragfähigere Strategie, so Ökologen, verbindet maßvolle Kronen-Ziele mit heimischer, trockenheitsresistenter Flora und tauscht damit Spektakel gegen Beständigkeit.',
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
          'Satz 1 räumt einen echten Nutzen ein („little doubt that mature canopies lower localized street temperatures“) und schließt damit die Behauptungen aus, Bäume würden nicht kühlen (Option 1) oder dienten ausschließlich ästhetischen Zwecken (Option 5). Nach dem Wendepunkt „Yet“ hebt der Autor den Bewässerungsbedarf und die Artenwahl hervor und zeigt, wie eine einseitige Optimierung nach hinten losgehen kann. Option 2 übertreibt „obscures an equally consequential variable“ zu „statistically fabricated“. Option 4 kehrt die Schlussempfehlung („native, drought-tolerant flora“) ins Gegenteil um. Option 3 spiegelt beide Hälften der konzessiven Wendung wider und bewahrt die modale Abschwächung („can erode“).',
      },
      keyLinkers: [
        {
          word: 'notwithstanding',
          role: 'Formelle Einräumung / trotz',
          example:
            'Notwithstanding minor archival gaps, the ledger establishes a remarkably coherent chronology of maritime taxation.',
          tr: 'Ungeachtet kleinerer Archivlücken erstellt das Hauptbuch eine bemerkenswert schlüssige Chronologie der Seebesteuerung.',
        },
        {
          word: 'correspondingly',
          role: 'Parallele Proportionalität / entsprechende Veränderung',
          example:
            'As sampling resolution improves, the uncertainty envelope shrinks, and correspondingly, competing models face stricter tests.',
          tr: 'Mit zunehmender Stichprobenauflösung schrumpft das Unsicherheitsintervall, und entsprechend werden konkurrierende Modelle strengeren Prüfungen unterzogen.',
        },
        {
          word: 'paradoxically',
          role: 'Gegenintuitiver Widerspruch',
          example:
            'Paradoxically, expanding highway capacity often intensifies peak-hour congestion by inducing latent commuter demand.',
          tr: 'Paradoxerweise verschärft der Ausbau von Autobahnkapazitäten häufig den Stau zur Stoßzeit, indem er latente Pendler-Nachfrage weckt.',
        },
        {
          word: 'insofar as',
          role: 'Bedingte Geltungseinschränkung / insofern als',
          example:
            'The precedent remains binding only insofar as the factual contours of subsequent disputes mirror the original ruling.',
          tr: 'Der Präzedenzfall bleibt nur insofern bindend, als die tatsächlichen Konturen späterer Streitfälle dem ursprünglichen Urteil entsprechen.',
        },
        {
          word: 'ostensibly',
          role: 'Signalisiert Skepsis gegenüber dem vorgegebenen Anschein',
          example:
            'Ostensibly drafted to simplify compliance, the revision introduced fourteen new reporting thresholds.',
          tr: 'Angeblich zur Vereinfachung der Einhaltung entworfen, führte die Neufassung vierzehn neue Meldeschwellen ein.',
        },
        {
          word: 'thereby',
          role: 'Verbindet eine Handlung direkt mit ihrer logischen Folge',
          example:
            'Translators preserved archaic syntax throughout the novel, thereby reminding readers of the text\'s historical distance.',
          tr: 'Die Übersetzenden bewahrten den archaischen Satzbau im gesamten Roman und erinnerten die Leserschaft dadurch an die historische Distanz des Textes.',
        },
      ],
      commonTraps: [
        {
          trap: 'Überzeichnung abgeschwächter Aussagen',
          wrongApproach:
            '„may exacerbate“, „largely stems from“ oder „appears compatible with“ in einer Antwortoption als Beweis für universelle Gewissheit zu werten.',
          rightApproach:
            'Gleiche Modalität und Quantifizierung genau mit dem Text ab; verwirf Optionen, die „always“, „inevitably“, „solely“ oder „proves“ einsetzen.',
        },
        {
          trap: 'Geltungsbereichsverschiebung (Scope Shift)',
          wrongApproach:
            'Eine Aussage zu wählen, die für eine Epoche, Teilgruppe oder Laborstudie gilt, als beschriebe sie das gesamte Fachgebiet oder die ganze Bevölkerung.',
          rightApproach:
            'Prüfe Nomen und Einschränkungen sorgfältig: Wer, wann und unter welchen Bedingungen stellt der Text diese Behauptung tatsächlich auf?',
        },
        {
          trap: 'Umgekehrte Ursache und Wirkung',
          wrongApproach:
            'Eine vertraut klingende Option zu akzeptieren, die Auslöser und Ergebnis vertauscht oder bloße Korrelation in direkte Kausalität umwandelt.',
          rightApproach:
            'Ziehe im Kopf einen kurzen Pfeil (A -> B) für kausale Aussagen im Text und prüfe, ob die Option sowohl Richtung als auch Stärke der Ursache beibehält.',
        },
        {
          trap: 'Ungesagte Annahme / eingeräumter Auftakt',
          wrongApproach:
            'Einen Ablenker zu wählen, der moralisch plausibel oder intellektuell ausgefeilt klingt — oder eine Position exakt zusammenfasst, die der Autor bloß einräumt, bevor er sie zurückweist.',
          rightApproach:
            'Verlange für jeden Baustein der richtigen Wahl einen klaren Textanker und trenne die These des Autors von zitierten Gegenargumenten.',
        },
      ],
      proTips: [
        'Lies den ersten und den letzten Satz eines Absatzes zusammen, bevor du Hauptgedanken- oder Tonfallfragen angehst; C1-Autoren stellen oft früh ein Problem auf und enthüllen erst am Ende ihre vorsichtig abgewogene Lösung.',
        'Wenn zwei Optionen gleichermaßen geschliffen wirken, vergleiche zuerst ihre Verben und Quantifikatoren — C1-Prüfungen trennen richtige Antworten von Fallen über die Präzision des Grades statt über Themenwörter.',
        'Behandle unbekannte Fachbegriffe als lösbare Rätsel: Prüfe, ob die umgebende Syntax sie definiert, kontrastiert oder bewertet, bevor du rätst.',
        'Weise in zeitbegrenzten Texten jedem Satz gedanklich seine rhetorische Aufgabe zu (These, Einräumung, Beleg, Vorbehalt, Synthese), statt bloß Oberflächenfakten auswendig zu lernen.',
      ],
    },
  },

  C2: {
    title: 'C2 — Souveränes Lesen',
    shortDesc:
      'Dichte literarische, wissenschaftliche und kritische Prosa zur Prüfung von feiner Ironie, Rhetorik und impliziter Logik.',
    lesson: {
      overview:
        'Auf dem Niveau C2 geht Textverständnis weit über das Herauslösen einzelner Aussagen hinaus: Du musst nachvollziehen, wie Syntax, Konzession, Ironie und Stilebene den genauen Erkenntnisanspruch eines Autors austarieren. Autoren geben regelmäßig fremde Deutungsmuster wieder, ohne Widerspruch anzukündigen, betten vorsichtige Vorbehalte in Nebensätze ein und setzen bildliche Sprache ein, um ein Argument zu vollziehen, statt es bloß zu schmücken. Souveränes Lesen heißt zu unterscheiden, was ein Text behauptet, was er bloß referiert, was er stillschweigend voraussetzt und was er durch kontrollierte Untertreibung bloßstellt.',
      strategies: [
        {
          title: 'Autorenposition von geliehenen Stimmen trennen',
          explanation:
            'Wissenschaftliche und kritische Prosa fasst konkurrierende Thesen, populäre Annahmen oder historische Denkweisen oft in geschliffenem, scheinbar wohlwollendem Ton zusammen, bevor sie — manchmal mit einem einzigen Adverb oder Modalverb — zur Kritik ansetzt. Verwechsle Eleganz oder plastische Sprache niemals mit Zustimmung.',
          steps: [
            'Markiere jedes Zuschreibungssignal („ostensibly“, „supposedly“, „proponents contend“, „it is tempting to assume“, „one might imagine“).',
            'Verfolge Tempus- und Modalitätswechsel („would“, „might“, „is said to“), mit denen der Autor Distanz zur referierten Behauptung aufbaut.',
            'Finde das Drehpunktwort — oft ein unscheinbares „yet“, „scarcely“ oder „only“ —, an dem der Autor seine eigene argumentative Stimme zurückgewinnt.',
            'Prüfe, ob die abschließende Wertung die Eingangsprämisse bestätigt, einschränkt, umdeutet oder leise unterminiert.',
          ],
          examples: [
            {
              en: 'Proponents herald the rubric as a triumph of impartiality; that it measures only what bureaucrats already value scarcely troubles its architects.',
              tr: 'Befürworter feiern den Bewertungsmaßstab als Triumph der Unparteilichkeit; dass er lediglich misst, was Bürokraten ohnehin schätzen, bekümmert seine Urheber kaum.',
            },
            {
              en: 'To read the memoir as a straightforward confession is to flatter its narrator with a candor she systematically refuses to grant.',
              tr: 'Die Memoiren als schlichtes Geständnis zu lesen, heißt der Erzählerin mit einer Offenheit zu schmeicheln, die sie systematisch verweigert.',
            },
          ],
        },
        {
          title: 'Konzessive Architektur und Geltungseinschränkungen zerlegen',
          explanation:
            'In dichten C2-Sätzen ist der grammatische Kern oft unter gestapelten Einräumungen und einschränkenden Zusätzen verborgen. Ablenker glätten diese präzise kalibrierten Einschränkungen häufig zu absoluten Behauptungen oder kehren um, welcher Teilsatz das argumentative Hauptgewicht trägt.',
          steps: [
            'Klammere konzessive Nebensätze („albeit“, „even granting that“, „however compelling“) ein, um die Hauptaussage freizulegen.',
            'Kreise Grad- und Häufigkeitsmodifikatoren („largely“, „seldom“, „by no means“, „insofar as“, „scarcely“) ein und hüte sie beim Ausschließen der Optionen.',
            'Prüfe jede Antwortoption auf schleichende Ausweitung des Geltungsbereichs: Wurde aus „rarely suffices“ stillschweigend ein „never works“?',
            'Gib das Satzgerüst — Subjekt, finites Verb und einschränkendes Adverb — in zehn schlichten Wörtern wieder, bevor du die Optionen betrachtest.',
          ],
          examples: [
            {
              en: 'Albeit indispensable as a diagnostic heuristic, the model offers little warrant for predicting institutional collapse.',
              tr: 'So unverzichtbar das Modell als diagnostische Heuristik auch sein mag, bietet es doch kaum Grundlage für die Vorhersage institutionellen Zusammenbruchs.',
            },
            {
              en: 'The statute fails not because it neglects empirical nuance altogether, but because it codifies yesterday\'s anomalies as enduring norms.',
              tr: 'Das Gesetz scheitert nicht daran, dass es empirische Nuancen völlig vernachlässigt, sondern daran, dass es die Ausnahmen von gestern als dauerhafte Normen festschreibt.',
            },
          ],
        },
        {
          title: 'Pragmatische Ironie, Litotes und Stilbrüche entschlüsseln',
          explanation:
            'Ironie auf gehobener Stilebene kündigt sich selten durch Ausrufezeichen oder plumpen Sarkasmus an. Stattdessen erzeugen Autoren Distanz durch untertreibende Verneinung (Litotes), absichtlich unpassende Register (etwa bürokratische Begriffe für Trauer) oder scheinbar großzügiges Lob, das mit einem vernichtenden Detail gekoppelt wird.',
          steps: [
            'Achte auf doppelte Verneinungen und verhaltene Einschränkungen („not wholly implausible“, „less than reassuring“, „scarcely accidental“), die die emotionale Intensität umkehren.',
            'Registriere abrupte Brüche in der Wortwahl — etwa kühle Wirtschaftssprache für Intimes oder sakrale Begriffe für Kommerz.',
            'Lies Metaphern als strukturelle Argumente: Frage, was das gewählte Bild betont und was es listig ausblendet.',
            'Prüfe, ob ein Lob durch ein unpassendes Attribut oder einen nachgestellten Zusatz untergraben wird.',
          ],
          examples: [
            {
              en: 'The committee greeted the catastrophic audit with an admirably brisk commitment to forming a further subcommittee.',
              tr: 'Der Ausschuss begegnete dem katastrophalen Prüfbericht mit einem bewundernswert zügigen Entschluss, einen weiteren Unterausschuss zu bilden.',
            },
            {
              en: 'Her apology was not entirely unencumbered by a keen awareness of the cameras assembled outside.',
              tr: 'Ihre Entschuldigung war nicht gänzlich frei von einem ausgeprägten Bewusstsein für die draußen versammelten Kameras.',
            },
          ],
        },
        {
          title: 'Implizite logische Brücken und anaphorische Ketten abbilden',
          explanation:
            'Anspruchsvolle Prosa spart explizite Wegweiser aus. Autoren nutzen begriffliche Mantelnomina („this asymmetry“, „such belated generosity“, „the foregoing paradox“), um ganze vorangehende Sätze in ein einziges grammatisches Subjekt zu pressen und das Argument durch implizite Schlussfolgerung voranzutreiben.',
          steps: [
            'Setze bei einer Demonstrativphrase („this concession“, „that sleight of hand“) gedanklich die vollständige vorangehende Aussage ein, um die Passung zu prüfen.',
            'Achte auf die wertende Färbung im zusammenfassenden Nomen selbst — eine Behauptung als „Manöver“ zu bezeichnen, fällt bereits ein Urteil.',
            'Erkenne die Richtung des Schlusssatzes: Eröffnet er eine ungelöste Spannung, spricht er eine methodische Warnung aus oder bereitet er ein konkretes Beispiel vor?',
            'Verwirf Fortsetzungsoptionen, die den spezifischen Analyserahmen des Absatzes abrupt zugunsten allgemeiner Moralisierung verlassen.',
          ],
          examples: [
            {
              en: 'By renaming deregulation as friction removal, the memo smuggled a normative preference into the vocabulary of engineering; that lexical pivot proved decisive.',
              tr: 'Indem das Papier Deregulierung in Reibungsabbau umbenannte, schmuggelte es eine normative Präferenz in das Vokabular der Ingenieurwissenschaft; diese begriffliche Drehung erwies sich als entscheidend.',
            },
            {
              en: 'If archival completeness is unattainable in principle, the historian\'s candor must begin where the catalog falls silent.',
              tr: 'Wenn archivische Vollständigkeit grundsätzlich unerreichbar ist, muss die Redlichkeit der Geschichtsschreibung dort beginnen, wo der Katalog schweigt.',
            },
          ],
        },
      ],
      questionTypeGuide: [
        {
          type: 'inference',
          title: 'Implizite Schlussfolgerung und ungesagte Prämisse',
          howToSpot:
            'Fragen zielen darauf ab, was gefolgert werden kann, was der Autor stillschweigend voraussetzt oder welcher Schluss streng gerechtfertigt ist, ohne wörtlich dazustehen.',
          howToSolve:
            'Verknüpfe zwei konkrete Textsignale — oft eine Einräumung gepaart mit einem wertenden Nomen — und verwirf Optionen, die bloß einen Teilsatz umschreiben, das Ausmaß überziehen oder plausibles Außenwissen ohne Textbeleg einführen.',
        },
        {
          type: 'tone',
          title: 'Tonfall, Haltung und Ironie',
          howToSpot:
            'Fragen richten sich auf die Einstellung, die rhetorische Haltung oder die Position des Autors gegenüber einem Thema, einer Theorie oder einer zitierten Person.',
          howToSolve:
            'Prüfe Adjektive, Adverbien, Verbentscheidungen („claim“ vs. „demonstrate“, „herald“ vs. „observe“) und Stilbrüche. Unterscheide kühle Skepsis von offener Feindseligkeit und verhaltene Sympathie von unkritischer Billigung.',
        },
        {
          type: 'purpose',
          title: 'Rhetorische Absicht und strukturelle Funktion',
          howToSpot:
            'Fragen wollen wissen, warum der Autor eine Anekdote, Analogie, Parenthese, Konzession oder einen Gegenbegriff einführt.',
          howToSolve:
            'Blende das Oberflächenthema der Wendung aus und bestimme den argumentativen Zug, den sie im Verhältnis zum umgebenden Satz ausführt: einem Einwand zuvorkommen, ein Paradoxon zuspitzen, eine Behauptung eingrenzen oder eine verborgene Annahme offenlegen.',
        },
        {
          type: 'vocabulary',
          title: 'Kontextueller Wortschatz und bildliche Nuance',
          howToSpot:
            'Fragen zitieren ein Wort oder eine Wendung im Kontext und fragen, was sie am ehesten vermittelt — häufig mit Fokus auf mehrdeutigen oder metaphorischen Gebrauch.',
          howToSolve:
            'Hüte dich vor der Hauptbedeutung im Wörterbuch. Lies zwei Sätze über die Stelle hinaus, beachte die syntaktische Rolle und die tonale Färbung des Begriffs und setze jede Option ein, um sachliche Genauigkeit wie Stilebene zu testen.',
        },
        {
          type: 'reference',
          title: 'Anaphorischer und Diskursverweis',
          howToSpot:
            'Fragen isolieren Pronomen oder abstrakte Mantelnomina wie „this asymmetry“, „that conceit“, „the latter“ oder „such diligence“.',
          howToSolve:
            'Geh zurück zur genauen Proposition, zum Teilsatz oder zur eingebetteten Haltung, die durch die Nomengruppe verdichtet wird — nicht bloß zum nächstgelegenen grammatisch passenden Nomen. Prüfe Numerus/Syntax und wertende Konnotation gleichermaßen.',
        },
        {
          type: 'true_false',
          title: 'Richtig/Falsch und Präzisionsprüfung',
          howToSpot:
            'Fragen prüfen, welche Aussage die Behauptungen des Textes genau wiedergibt — oder ihnen widerspricht bzw. nicht mit ihnen vereinbar ist.',
          howToSolve:
            'Kontrolliere in jeder Option jeden einzelnen Modifikator (only, rarely, invariably, primarily, merely) und jeden Kausalbezug (because, thereby, in order to). Richtige Antworten bewahren exakt den epistemischen Vorbehalt des Textes.',
        },
        {
          type: 'logical_next',
          title: 'Logische Fortsetzung und argumentativer Verlauf',
          howToSpot:
            'Fragen zielen darauf ab, was am logischsten unmittelbar auf den Schlusssatz im nächsten Absatz oder Teilsatz folgen würde.',
          howToSolve:
            'Bestimme die genaue offene Schuld des Schlusssatzes — ein angekündigtes Beispiel, ein benanntes Gegenbeispiel, eine noch ungeprüfte Folge oder einen methodischen Vorbehalt — und wähle die engste strukturelle Fortsetzung.',
        },
      ],
      workedExample: {
        title: 'Der wohlwollende Index',
        text: 'Modern rankings of university prestige flatter themselves that they merely hold a mirror to merit, as though the act of measurement left the object measured serenely untouched. In practice, such indices operate less like mirrors than like gravitational fields: once institutional survival hinges on a handful of quantifiable proxies, scholarship bends discreetly toward whatever raises the score. Administrators seldom denounce curiosity outright; rather, they simply reward legible output, leaving the slower, unindexable forms of inquiry to wither without a formal decree.',
        textTr:
          'Moderne Ranglisten akademischen Prestiges schmeicheln sich damit, dem Verdienst lediglich einen Spiegel vorzuhalten, als ließe der Akt der Messung den gemessenen Gegenstand gelassen unberührt. In der Praxis wirken solche Indizes weniger wie Spiegel als vielmehr wie Gravitationsfelder: Sobald das institutionelle Überleben an einer Handvoll quantifizierbarer Ersatzgrößen hängt, biegt sich die Wissenschaft diskret zu allem hin, was die Punktzahl erhöht. Verwaltungsleitungen verurteilen Neugier selten offen; vielmehr belohnen sie schlicht leicht ablesbare Ergebnisse und überlassen die langsameren, nicht indexierbaren Formen des Forschens ganz ohne förmlichen Erlass dem Verkümmern.',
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
          'Die Schlüsselformulierung lautet „seldom denounce curiosity outright; rather, they simply reward legible output, leaving... to wither without a formal decree.“ Genau das beschreibt einen indirekten Mechanismus schleichender Aushöhlung und deckt sich passgenau mit der zweiten Option. Option 1 widerspricht „without a formal decree“; Option 3 verkehrt aktives Belohnen in Machtlosigkeit; Option 4 erfindet ein nirgends erwähntes früheres goldenes Zeitalter; und Option 5 dreht „wither“ in „persist“ um.',
      },
      keyLinkers: [
        {
          word: 'albeit',
          role: 'Führt eine kompakte Einräumung ein, die eine Nominal-, Adjektiv- oder Partizipialphrase einschränkt, ohne sie aufzuheben.',
          example:
            'The translation preserves the cadence of the original, albeit at the cost of several lexical subtleties.',
          tr: 'Die Übersetzung bewahrt den Rhythmus des Originals, wenn auch um den Preis mehrerer lexikalischer Feinheiten.',
        },
        {
          word: 'inasmuch as',
          role: 'Benennt genau die Hinsicht oder den kausalen Grund, unter dem eine eingeschränkte Aussage zutrifft.',
          example:
            'The treaty remains persuasive only inasmuch as both signatories fear the cost of visible defection.',
          tr: 'Der Vertrag bleibt nur insoweit überzeugend, als beide Unterzeichner den Preis eines offenkundigen Wortbruchs fürchten.',
        },
        {
          word: 'hitherto',
          role: 'Markiert die Grenze zwischen bisheriger Praxis oder Kenntnis und einem neu entstehenden Zustand.',
          example:
            'Digital collations exposed variants that had hitherto escaped three centuries of conscientious editors.',
          tr: 'Digitale Textvergleiche förderten Lesarten zutage, die bis dahin drei Jahrhunderten gewissenhafter Herausgeber entgangen waren.',
        },
        {
          word: 'ipso facto / by the same token',
          role: '„Ipso facto“ leitet eine Folge unmittelbar aus dem Sachverhalt selbst ab; „by the same token“ überträgt eine parallele Logik auf einen Gegenfall.',
          example:
            'A law is not just ipso facto because a majority enacted it; by the same token, minority dissent guarantees no moral superiority.',
          tr: 'Ein Gesetz ist nicht ipso facto gerecht, nur weil eine Mehrheit es erlassen hat; nach derselben Logik garantiert auch der Widerspruch einer Minderheit keine moralische Überlegenheit.',
        },
        {
          word: 'paradoxically',
          role: 'Kennzeichnet ein Ergebnis, das der intuitiven Erwartung zuwiderläuft, obwohl es gerade aus dem beschriebenen Mechanismus hervorgeht.',
          example:
            'Paradoxically, relentless transparency can deepen opacity by burying decisive facts beneath mountains of trivial filings.',
          tr: 'Paradoxerweise kann unerbittliche Transparenz Intransparenz vertiefen, indem sie entscheidende Fakten unter Bergen belangloser Unterlagen begräbt.',
        },
        {
          word: 'even so',
          role: 'Bekräftigt eine Hauptthese erneut, nachdem einem unmittelbar vorangehenden Einwand oder einer Einräumung volles Gewicht gegeben wurde.',
          example:
            'The archive is undeniably fragmentary and partisan; even so, it supplies our sole contemporaneous window onto the dispute.',
          tr: 'Das Archiv ist zweifellos bruchstückhaft und parteiisch; dennoch öffnet es unser einziges zeitgenössisches Fenster zu dem Streit.',
        },
      ],
      commonTraps: [
        {
          trap: 'Referierten Konsens mit Zustimmung des Autors verwechseln',
          wrongApproach:
            'Anzunehmen, eine geschliffene Eingangsbehauptung in akademischem Ton gebe bereits die eigene These des Autors wieder.',
          rightApproach:
            'Prüfe, ob der Satz die Ansicht als gängige Weisheit rahmt („it is axiomatic“, „commentators routinely“), bevor eine subtile Wendung sie zerlegt.',
        },
        {
          trap: 'Kalibrierte Einschränkungen zu Absolutismen glätten',
          wrongApproach:
            'Eine Option mit „entirely“, „never“ oder „solely“ zu wählen, weil sie zentrale Inhaltsnomen des Absatzes aufgreift.',
          rightApproach:
            'Vergleiche die epistemische Stärke Wort für Wort: C2-Autoren bevorzugen „rarely“, „chiefly“, „scarcely“ und „in part“ — und prüfen, ob du sie wahrnimmst.',
        },
        {
          trap: 'Strukturelle Metaphern wörtlich nehmen',
          wrongApproach:
            'Ein bildstarkes Motiv — wie „gravitational field“ oder „palimpsest“ — als wörtliche Behauptung oder bloßen rhetorischen Zierrat zu lesen.',
          rightApproach:
            'Übersetze die Metapher in die analytische Beziehung, die sie abbildet: Kraft, Schichtung, Verdeckung, Verzerrung oder Wechselseitigkeit.',
        },
        {
          trap: 'Aus plausiblem Weltwissen zu weit schließen',
          wrongApproach:
            'Eine Aussage zu akzeptieren, die im echten Leben wahr, fortschrittlich oder intellektuell klug klingt, obwohl der Text sie nicht trägt.',
          rightApproach:
            'Verankere jede Auswahl in einer wörtlichen Textstelle des Absatzes; verlangt der Schluss ein zusätzliches unausgesprochenes Werturteil, streiche ihn.',
        },
      ],
      proTips: [
        'Lies den ersten und letzten Satz eines dichten Absatzes langsam, bevor du den Mittelteil überfliegst — C2-Autoren eröffnen oft zuerst eine Grundspannung und setzen den entscheidenden Vorbehalt ans Ende.',
        'Wenn zwei Optionen gleichermaßen anspruchsvoll wirken, misstraue derjenigen, die bloß prestigeträchtiges Vokabular aus dem Text recycelt; treffende Antworten umschreiben oft abstrakt mit schlichteren Verben.',
        'Behandle Semikolons, Doppelpunkte und Gedankenstriche als logische Operatoren: Sie verdichten fast immer Gegensatz, Beispiel oder scharfe Neudefinition, ohne „however“ oder „namely“ auszuschreiben.',
        'Versieh bei schweren Fünf-Optionen-Aufgaben die vier Verlierer im Kopf mit einem knappen Ablehnungsetikett (zu stark, vertauschter Akteur, ungenannte Ursache, falscher Bezug), bevor du dich festlegst.',
      ],
    },
  },
};

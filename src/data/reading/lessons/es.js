export const READING_LESSONS_ES = {
  A1: {
    title: 'A1 — Lectura Inicial',
    shortDesc:
      'Párrafos cortos y cotidianos sobre ideas principales, datos básicos y vocabulario familiar.',
    lesson: {
      overview:
        'En el nivel A1, los textos de lectura son breves y usan palabras cotidianas sobre la casa, la comida, la escuela, el trabajo y el tiempo libre. No necesitas entender cada palabra para responder correctamente. En su lugar, busca primero el tema general, localiza palabras clave como nombres, números y horas, y relaciona cada pregunta con la oración exacta del párrafo.',
      strategies: [
        {
          title: 'Encuentra primero el tema general',
          explanation:
            'Antes de leer cada detalle, lee el título y la primera oración. Normalmente te indican de quién trata el texto y qué está ocurriendo.',
          steps: [
            'Lee primero el título del párrafo.',
            'Lee despacio la primera oración.',
            'Pregúntate: "¿De quién o de qué trata este párrafo?"',
          ],
          examples: [
            {
              en: 'Milo is a small orange cat. He sleeps on the warm chair every afternoon.',
              tr: 'Milo es un gato naranja pequeño. Duerme en la silla cálida todas las tardes.',
            },
            {
              en: 'Anna wakes up at seven o\'clock. She makes hot tea and eats toast.',
              tr: 'Anna se despierta a las siete. Prepara té caliente y come tostadas.',
            },
          ],
        },
        {
          title: 'Busca nombres, números y horas',
          explanation:
            'Muchas preguntas de nivel inicial preguntan "¿Cuándo?", "¿Dónde?", "¿Cuántos?" o "¿Cuánto cuesta?". Mueve la vista rápidamente para encontrar números, días, lugares y letras mayúsculas.',
          steps: [
            'Lee la palabra interrogativa (who, where, when, how much).',
            'Busca números, horas o letras mayúsculas en el párrafo.',
            'Lee la oración completa alrededor de esa palabra para asegurarte.',
          ],
          examples: [
            {
              en: 'The train leaves from platform three at 9:15 in the morning.',
              tr: 'El tren sale del andén tres a las 9:15 de la mañana.',
            },
            {
              en: 'The blue backpack costs twenty-five dollars at the corner shop.',
              tr: 'La mochila azul cuesta veinticinco dólares en la tienda de la esquina.',
            },
          ],
        },
        {
          title: 'Deduce palabras nuevas por las vecinas',
          explanation:
            'Si ves una palabra que no conoces, no dejes de leer. Fíjate en las palabras sencillas de antes y de después para adivinar su significado.',
          steps: [
            'Subraya o marca la palabra desconocida.',
            'Observa las palabras que están justo al lado (verbos, lugares o sensaciones).',
            'Prueba un significado sencillo dentro de la oración para comprobar si encaja.',
          ],
          examples: [
            {
              en: 'The soup is delicious, so everyone asks for a second bowl.',
              tr: 'La sopa está deliciosa, así que todos piden un segundo plato.',
            },
            {
              en: 'It is chilly today, so Maya puts on her thick coat and scarf.',
              tr: 'Hoy hace fresco, así que Maya se pone su abrigo grueso y su bufanda.',
            },
          ],
        },
        {
          title: 'Sigue los pronombres hacia atrás',
          explanation:
            'Palabras como he, she, it y they sustituyen a un sustantivo de una oración anterior. Mira siempre una oración atrás para comprobar a quién o a qué se refieren.',
          steps: [
            'Rodea el pronombre (he, she, it, they, we) en la oración.',
            'Mira la oración que está justo antes.',
            'Comprueba singular/plural y persona/cosa para encontrar el sustantivo real.',
          ],
          examples: [
            {
              en: 'Leo has a new bike. He rides it to school every sunny day.',
              tr: 'Leo tiene una bicicleta nueva. Va en ella a la escuela todos los días soleados.',
            },
            {
              en: 'Sara buys fresh apples at the market. They are sweet and cheap.',
              tr: 'Sara compra manzanas frescas en el mercado. Son dulces y baratas.',
            },
          ],
        },
      ],
      questionTypeGuide: [
        {
          type: 'main_idea',
          title: 'Idea principal',
          howToSpot:
            'Busca preguntas como "What is this paragraph mostly about?" o "What is the main idea?".',
          howToSolve:
            'Revisa el título, la primera oración y la última oración. Elige la opción que abarque todo el párrafo, no solo un pequeño detalle.',
        },
        {
          type: 'detail',
          title: 'Detalle (datos específicos)',
          howToSpot:
            'Busca preguntas con "What", "Where", "When", "Who", "How many" o "How much".',
          howToSolve:
            'Encuentra la palabra clave o el número correspondiente en el texto. Lee esa oración completa con cuidado, ya que las opciones incorrectas suelen cambiar una sola palabra.',
        },
        {
          type: 'vocabulary',
          title: 'Vocabulario en contexto',
          howToSpot:
            'Busca "What does the word \'...\' mean in the text?" o "Which word is closest in meaning to \'...\'?".',
          howToSolve:
            'Coloca cada opción dentro de la oración en lugar de la palabra objetivo. Elige la que mantenga el mismo significado y tenga sentido.',
        },
        {
          type: 'reference',
          title: 'Referencia (pronombres)',
          howToSpot:
            'Busca "What does \'it\' / \'they\' / \'he\' / \'she\' refer to?".',
          howToSolve:
            'Lee la oración anterior al pronombre. Comprueba si necesitas una persona, una cosa o más de una persona o cosa.',
        },
        {
          type: 'true_false',
          title: 'Afirmaciones verdaderas o falsas',
          howToSpot:
            'Busca "Which sentence is TRUE?" o "Which statement is FALSE according to the text?".',
          howToSolve:
            'Comprueba cada opción una por una con el párrafo. Ten cuidado con palabras como "never", "always", "only" y con números o nombres intercambiados.',
        },
      ],
      workedExample: {
        title: 'El mercado de los sábados de Sam',
        text: 'Every Saturday morning, Sam walks to the small market near his house. He always buys red apples, fresh bread, and yellow cheese. The market is busy at ten o\'clock, so Sam arrives early at eight. He brings a big cloth bag because he does not like plastic bags.',
        textTr:
          'Todos los sábados por la mañana, Sam camina al pequeño mercado cerca de su casa. Siempre compra manzanas rojas, pan fresco y queso amarillo. El mercado se llena a las diez, así que Sam llega temprano, a las ocho. Lleva una bolsa grande de tela porque no le gustan las bolsas de plástico.',
        question: 'Why does Sam go to the market at eight o\'clock?',
        options: [
          'Because he buys plastic bags there.',
          'Because the market is busy at ten o\'clock.',
          'Because the market closes at nine o\'clock.',
          'Because he lives far from the market.',
        ],
        answer: 'Because the market is busy at ten o\'clock.',
        walkthrough:
          'Busca las palabras "eight" y "because/so" en el texto. La oración 3 dice: "The market is busy at ten o\'clock, so Sam arrives early at eight." La palabra "so" muestra el resultado (llegar a las ocho) después de la razón (se llena a las diez). Las demás opciones son falsas o no aparecen en el texto.',
      },
      keyLinkers: [
        {
          word: 'and',
          role: 'Añade otra idea o elemento similar.',
          example: 'She drinks coffee and eats an egg every morning.',
          tr: 'Bebe café y come un huevo todas las mañanas.',
        },
        {
          word: 'but',
          role: 'Muestra un contraste o una idea opuesta.',
          example: 'The room is small, but it is very sunny.',
          tr: 'La habitación es pequeña, pero es muy soleada.',
        },
        {
          word: 'because',
          role: 'Explica la razón por la que ocurre algo.',
          example: 'He wears a jacket because the wind is cold.',
          tr: 'Lleva chaqueta porque el viento está frío.',
        },
        {
          word: 'so',
          role: 'Muestra el resultado o consecuencia de algo.',
          example: 'The bus is late, so Nina walks to work.',
          tr: 'El autobús llega tarde, así que Nina va caminando al trabajo.',
        },
        {
          word: 'first / then',
          role: 'Muestra el orden de los pasos o acontecimientos.',
          example: 'First, I wash the fruit. Then, I put it in a bowl.',
          tr: 'Primero lavo la fruta. Luego la pongo en un cuenco.',
        },
      ],
      commonTraps: [
        {
          trap: 'Elegir una opción solo porque repite una palabra del texto',
          wrongApproach:
            'Escoger la respuesta de inmediato al ver la misma palabra que aparece en el párrafo.',
          rightApproach:
            'Lee la oración completa tanto en el texto como en la opción para comprobar si el significado coincide.',
        },
        {
          trap: 'No ver "NOT" o "FALSE" en la pregunta',
          wrongApproach:
            'Leer rápido y elegir la primera oración verdadera que ves.',
          rightApproach:
            'Subraya palabras como NOT, FALSE o EXCEPT en la pregunta antes de revisar las opciones.',
        },
        {
          trap: 'Detenerse en la primera palabra desconocida',
          wrongApproach:
            'Atascarse en una palabra difícil y olvidar el resto del párrafo.',
          rightApproach:
            'Sigue leyendo hasta el final de la oración; las palabras sencillas cercanas suelen explicar la idea.',
        },
        {
          trap: 'Elegir un pequeño detalle en una pregunta de idea principal',
          wrongApproach:
            'Escoger una opción que solo es cierta para una oración del texto.',
          rightApproach:
            'Elige la opción que describe todo el párrafo de principio a fin.',
        },
      ],
      proTips: [
        'Lee la pregunta antes de leer el párrafo para que tus ojos sepan exactamente qué buscar.',
        'Revisa dos veces los números, las horas, los días de la semana y los nombres: los distractores suelen cambiar solo uno.',
        'Descarta primero las opciones claramente incorrectas; incluso en A1, tachar dos opciones hace que la respuesta se vea mucho más clara.',
      ],
    },
  },
  A2: {
    title: 'A2 — Lectura Elemental',
    shortDesc:
      'Historias cotidianas claras, correos y artículos breves para desarrollar la inferencia y los detalles.',
    lesson: {
      overview:
        'En el nivel A2, los textos de lectura pasan de oraciones sueltas a historias cortas, correos electrónicos, avisos y artículos cotidianos. Aprenderás a seguir el orden de los acontecimientos, identificar conectores de contraste y de causa y efecto, y comprender ideas que se sugieren en lugar de decirse directamente. Tomarte un momento para comprobar a quién o a qué se refieren los pronombres te ayudará a evitar errores por descuido en párrafos más largos.',
      strategies: [
        {
          title: 'Haz una vista previa y halla la idea principal',
          explanation:
            'Antes de leer cada palabra despacio, echa un vistazo al título, a la primera oración y a la última. Juntas suelen mostrar el tema y el punto principal de todo el párrafo.',
          steps: [
            'Lee el título y piensa qué tipo de texto es (un correo, una historia o un artículo breve).',
            'Lee la primera oración para identificar a la persona, el lugar o el problema principal.',
            'Lee la última oración para ver el resultado, el consejo o la sensación final.',
            'Resume el párrafo en tu mente con cinco a ocho palabras sencillas.',
          ],
          examples: [
            {
              en: 'Although the rain started early, our street market stayed open and raised enough money for the local library.',
              tr: 'Aunque la lluvia empezó temprano, nuestro mercado callejero permaneció abierto y recaudó suficiente dinero para la biblioteca local.',
            },
            {
              en: 'I joined the weekend walking group to stay active, and I quickly made three good friends.',
              tr: 'Me uní al grupo de caminata de fin de semana para mantenerme activo y enseguida hice tres buenos amigos.',
            },
          ],
        },
        {
          title: 'Sigue los conectores y el orden temporal',
          explanation:
            'Las palabras de conexión cortas actúan como señales de tráfico. Las de contraste avisan de una sorpresa o un cambio, mientras que las de tiempo y resultado muestran cómo se relacionan los hechos.',
          steps: [
            'Subraya palabras de contraste como "however", "but" y "although", porque las respuestas suelen aparecer justo después.',
            'Fíjate en palabras de tiempo como "before", "after", "then" y "while" para mantener claro el orden de las acciones.',
            'Revisa palabras de resultado como "so" y "therefore" para unir una causa con su efecto.',
            'Pregúntate si la segunda mitad de la oración coincide con la primera o la cambia.',
          ],
          examples: [
            {
              en: 'The cafe was small and noisy; however, its warm soup brought customers back every week.',
              tr: 'La cafetería era pequeña y ruidosa; sin embargo, su sopa caliente hacía que los clientes volvieran cada semana.',
            },
            {
              en: 'Before leaving the house, Omar downloaded the city map so he could find the museum without mobile data.',
              tr: 'Antes de salir de casa, Omar descargó el mapa de la ciudad para poder encontrar el museo sin datos móviles.',
            },
          ],
        },
        {
          title: 'Lee entre líneas (inferencia sencilla)',
          explanation:
            'Los escritores no siempre dicen cada hecho de forma directa. Al combinar dos pistas claras del texto, puedes deducir con seguridad un sentimiento, una razón o una acción probable.',
          steps: [
            'Encuentra las palabras clave que describen acciones, precios, el clima o reacciones.',
            'Pregúntate: "¿Por qué hizo esto la persona?" o "¿Cómo se sintió probablemente?".',
            'Comprueba que tu deducción esté bien respaldada por el texto y no solo por tu imaginación.',
            'Descarta cualquier respuesta que añada palabras extremas como "always", "never" o "everyone" sin pruebas.',
          ],
          examples: [
            {
              en: 'Lina checked her watch twice and hurried to the platform, even though the bakery smelled wonderful.',
              tr: 'Lina miró su reloj dos veces y corrió hacia el andén, aunque la panadería olía de maravilla.',
            },
            {
              en: 'By the end of the lesson, not a single student had left their phone on the desk.',
              tr: 'Al final de la clase, ni un solo estudiante había dejado su teléfono sobre el pupitre.',
            },
          ],
        },
        {
          title: 'Rastrea pronombres y paráfrasis',
          explanation:
            'Las preguntas suelen usar palabras distintas a las del texto, y los párrafos emplean pronombres como "it", "they", "this" u "one" en lugar de repetir sustantivos. Relacionarlos con precisión evita elegir mal.',
          steps: [
            'Cuando veas un pronombre, lee la oración anterior para localizar el sustantivo singular o plural que corresponde.',
            'Comprueba tu elección sustituyendo el sustantivo dentro de la oración para ver si el sentido sigue siendo lógico.',
            'Busca sinónimos o frases más simples en las opciones en lugar de esperar palabras idénticas.',
            'Lee toda la oración que rodea a una palabra desconocida para adivinar su significado por contexto.',
          ],
          examples: [
            {
              en: 'Maya borrowed two cookbooks from her aunt, and she returned them clean after a week.',
              tr: 'Maya tomó prestados dos libros de cocina de su tía y se los devolvió limpios una semana después.',
            },
            {
              en: 'The hotel was cozy, with soft lamps, thick blankets, and a small fireplace in the corner.',
              tr: 'El hotel era acogedor, con lámparas suaves, mantas gruesas y una pequeña chimenea en la esquina.',
            },
          ],
        },
      ],
      questionTypeGuide: [
        {
          type: 'main_idea',
          title: 'Idea principal',
          howToSpot:
            'Las preguntas indagan de qué trata principalmente el texto, cuál es el mejor título o el mensaje central.',
          howToSolve:
            'Revisa la primera y la última oración y elige la opción que abarque todo el párrafo, no solo un pequeño dato.',
        },
        {
          type: 'detail',
          title: 'Detalle específico',
          howToSpot:
            'Las preguntas usan who, what, when, where, why o how para pedir un dato expresado en el texto.',
          howToSolve:
            'Busca nombres, números o sustantivos clave, lee completa la oración correspondiente y presta atención a las paráfrasis.',
        },
        {
          type: 'inference',
          title: 'Inferencia sencilla',
          howToSpot:
            'Las preguntas incluyen palabras como "probably", "suggests", "implies" o "can be understood".',
          howToSolve:
            'Une dos pistas del texto y escoge la conclusión más razonable que esté respaldada por la evidencia.',
        },
        {
          type: 'vocabulary',
          title: 'Vocabulario en contexto',
          howToSpot:
            'Las preguntas citan una palabra o frase corta y preguntan qué opción tiene el significado más cercano.',
          howToSolve:
            'Sustituye cada opción en la oración original y elige la que mantenga el contexto natural.',
        },
        {
          type: 'reference',
          title: 'Referencia pronominal',
          howToSpot:
            'Las preguntas indagan a qué se refiere una palabra como "it", "they", "this", "them" o "their".',
          howToSolve:
            'Mira una oración hacia atrás, comprueba singular/plural y persona/cosa, y verifica que el sentido encaje.',
        },
        {
          type: 'purpose',
          title: 'Propósito del autor',
          howToSpot:
            'Las preguntas indagan por qué el autor escribió el correo, la historia o una oración.',
          howToSolve:
            'Piensa en el objetivo del autor: invitar, advertir, explicar, comparar, agradecer, recomendar o quejarse.',
        },
      ],
      workedExample: {
        title: 'Un correo de una vecina',
        text: 'Hi Sam, I am writing to let you know about the street repair next Tuesday. Workers will close Oak Street from 8 a.m. to 3 p.m., so please move your car before breakfast. Although the noise may be annoying for a few hours, the new road will finally fix those deep holes near the school crossing. If you need help moving anything heavy, just knock on my door on Monday evening. Best, Nora.',
        textTr:
          'Hola, Sam: te escribo para avisarte sobre la reparación de la calle el próximo martes. Los trabajadores cerrarán Oak Street de 8 a. m. a 3 p. m., así que por favor mueve tu coche antes del desayuno. Aunque el ruido pueda ser molesto durante unas horas, el nuevo pavimento arreglará por fin esos baches profundos cerca del cruce escolar. Si necesitas ayuda para mover algo pesado, solo llama a mi puerta el lunes por la tarde. Un saludo, Nora.',
        question: 'Why did Nora write this email to Sam?',
        options: [
          'To complain about the noise from the workers',
          'To warn him about the road closure and offer help',
          'To invite him to have breakfast on Tuesday morning',
          'To ask him to repair the holes near the school',
        ],
        answer: 'To warn him about the road closure and offer help',
        walkthrough:
          'Nora comienza diciendo "I am writing to let you know about the street repair next Tuesday" y le pide a Sam que mueva su coche antes del desayuno. Cerca del final añade: "If you need help moving anything heavy, just knock on my door." Aunque menciona el ruido, quejarse no es su objetivo principal. Tampoco lo invita a desayunar ni le pide arreglar la calle, así que la segunda opción recoge ambas partes de su mensaje.',
      },
      keyLinkers: [
        {
          word: 'however',
          role: 'Contraste: introduce una idea sorprendente u opuesta tras un punto o punto y coma.',
          example:
            'The bus arrived ten minutes late; however, we still reached the theater on time.',
          tr: 'El autobús llegó diez minutos tarde; sin embargo, igualmente llegamos al teatro a tiempo.',
        },
        {
          word: 'although',
          role: 'Contraste: conecta dos ideas opuestas dentro de una misma oración.',
          example:
            'Although the jacket was expensive, David bought it because it lasted for years.',
          tr: 'Aunque la chaqueta era cara, David la compró porque duraba años.',
        },
        {
          word: 'before / after',
          role: 'Orden temporal: indica qué acción ocurre primero y cuál después.',
          example:
            'After finishing her shift at the hospital, Elena walked through the quiet park.',
          tr: 'Después de terminar su turno en el hospital, Elena caminó por el parque tranquilo.',
        },
        {
          word: 'therefore / so',
          role: 'Resultado: conecta directamente una razón con su consecuencia lógica.',
          example:
            'The library heater broke on Friday; therefore, the weekend club moved to Room B.',
          tr: 'La calefacción de la biblioteca se estropeó el viernes; por lo tanto, el club de fin de semana se trasladó a la sala B.',
        },
        {
          word: 'for example',
          role: 'Ejemplo: introduce un caso concreto para explicar una idea general.',
          example:
            'Many small steps save energy; for example, turning off lights in empty rooms helps a lot.',
          tr: 'Muchos pequeños pasos ahorran energía; por ejemplo, apagar las luces en las habitaciones vacías ayuda mucho.',
        },
        {
          word: 'while',
          role: 'Simultaneidad o contraste: muestra dos acciones al mismo tiempo o compara dos cosas.',
          example:
            'While Tom washed the vegetables, his sister prepared the table for dinner.',
          tr: 'Mientras Tom lavaba las verduras, su hermana preparaba la mesa para cenar.',
        },
      ],
      commonTraps: [
        {
          trap: 'Coincidencia exacta de palabras sin significado',
          wrongApproach:
            'Elegir una opción solo porque repite el mismo sustantivo o número del párrafo.',
          rightApproach:
            'Lee la opción completa con cuidado; los distractores suelen reutilizar una palabra real en una relación falsa.',
        },
        {
          trap: 'Confundir un detalle con la idea principal',
          wrongApproach:
            'Escoger una oración verdadera de la mitad del párrafo como respuesta de idea principal.',
          rightApproach:
            'Pregúntate si la opción describe todo el texto o solo un pequeño ejemplo dentro de él.',
        },
        {
          trap: 'Ir demasiado lejos al inferir',
          wrongApproach:
            'Seleccionar una respuesta que parece posible en la vida real aunque el texto no dé ninguna pista.',
          rightApproach:
            'Señala la oración exacta que respalda tu deducción antes de marcar la respuesta.',
        },
        {
          trap: 'Pasar por alto negaciones y palabras pequeñas',
          wrongApproach:
            'Leer deprisa e ignorar "not", "except", "only", "before" o "after".',
          rightApproach:
            'Detente en las palabras pequeñas que limitan el significado y comprueba de nuevo el orden temporal en el texto.',
        },
      ],
      proTips: [
        'Subraya una breve prueba dentro del párrafo para cada pregunta que respondas.',
        'En correos y avisos, comprueba siempre quién envía, quién recibe, la fecha y qué acción se solicita.',
        'Si dos opciones parecen muy parecidas, compara con el texto únicamente las palabras en las que se diferencian.',
      ],
    },
  },
  B1: {
    title: 'B1 — Lectura Intermedia',
    shortDesc:
      'Artículos y relatos conectados que desarrollan inferencia, propósito, tono y vocabulario en contexto.',
    lesson: {
      overview:
        'En el nivel B1, leer deja de consistir solo en hallar datos aislados y pasa a seguir cómo se conectan las ideas a lo largo de todo un párrafo. Encontrarás artículos breves, explicaciones y descripciones con opinión donde el autor sugiere razones, cambia de dirección con conectores o señala su actitud mediante la elección de palabras. Dominar la lectura B1 implica combinar un escaneo estructural rápido con una verificación cuidadosa de la evidencia antes de elegir una respuesta.',
      strategies: [
        {
          title: 'Traza la estructura del párrafo antes de responder',
          explanation:
            'La mayoría de los párrafos de B1 siguen un arco predecible: una oración temática presenta la idea, las oraciones de apoyo la explican o la contrastan, y la línea final ofrece un resultado o una valoración. Ver ese mapa te ayuda a localizar rápido adónde apunta cada pregunta.',
          steps: [
            'Lee atentamente la primera oración para captar el tema principal.',
            'Rodea o señala los conectores de contraste y resultado como nevertheless, whereas y as a result.',
            'Subraya el giro o la conclusión clave en la última oración.',
          ],
          examples: [
            {
              en: 'Many commuters disliked the bike lane at first; nevertheless, traffic delays dropped within three months.',
              tr: 'Al principio a muchos viajeros no les gustó el carril bici; sin embargo, los retrasos de tráfico disminuyeron en tres meses.',
            },
            {
              en: 'Because the study followed only fifty students, the researchers advised against drawing broad conclusions.',
              tr: 'Dado que el estudio siguió únicamente a cincuenta estudiantes, los investigadores aconsejaron no sacar conclusiones amplias.',
            },
          ],
        },
        {
          title: 'Separa hechos de inferencias razonables',
          explanation:
            'Las preguntas de inferencia indagan qué se sugiere con fuerza sin decirse palabra por palabra. Una inferencia válida permanece estrechamente ligada a una pista del texto, sin saltar a opiniones personales ni a afirmaciones extremas.',
          steps: [
            'Encuentra la oración que se conecta directamente con la pregunta.',
            'Pregúntate qué tendría que ser lógicamente cierto si esa oración es verdadera.',
            'Descarta opciones que añadan datos nuevos o usen palabras como always, never o completely sin respaldo.',
          ],
          examples: [
            {
              en: 'The museum extended its Friday hours after queues stretched around the block for four straight weeks.',
              tr: 'El museo amplió su horario de los viernes después de que las filas dieran la vuelta a la manzana durante cuatro semanas seguidas.',
            },
            {
              en: 'In fact, several local cafés reported higher evening sales once the new timetable began.',
              tr: 'De hecho, varias cafeterías locales registraron mayores ventas por la tarde una vez que empezó el nuevo horario.',
            },
          ],
        },
        {
          title: 'Usa pistas del contexto para descifrar palabras nuevas',
          explanation:
            'No necesitas conocer cada palabra de un artículo B1 para comprender su significado. Los autores suelen explicar términos nuevos mediante definiciones, ejemplos, contrastes o relaciones de causa y efecto justo al lado.',
          steps: [
            'Lee la oración completa que contiene la palabra objetivo y la oración inmediatamente anterior o posterior.',
            'Comprueba si un conector señala similitud (in addition, in fact) o contraste (whereas, despite).',
            'Sustituye cada opción en la oración original para ver cuál conserva tanto el significado como el tono.',
          ],
          examples: [
            {
              en: 'Unlike fragile glass bottles, the new steel containers remain intact after repeated drops.',
              tr: 'A diferencia de las frágiles botellas de vidrio, los nuevos envases de acero permanecen intactos tras caídas repetidas.',
            },
            {
              en: 'As a result of the sudden drought, farmers switched to hardy crops that need minimal irrigation.',
              tr: 'Como resultado de la sequía repentina, los agricultores cambiaron a cultivos resistentes que requieren riego mínimo.',
            },
          ],
        },
        {
          title: 'Lee buscando el propósito y el tono del autor',
          explanation:
            'En B1, los escritores hacen más que presentar datos neutros: animan, advierten, comparan o reflexionan. Fíjate en los adjetivos, verbos modales y adverbios valorativos para juzgar por qué se escribió el párrafo y qué siente el autor.',
          steps: [
            'Busca palabras valorativas como promising, risky, surprising, practical o disappointing.',
            'Pregúntate qué quiere el autor que el lector piense, sienta o haga tras leer.',
            'Ajusta la respuesta a la intensidad del lenguaje del autor: un elogio prudente no es entusiasmo ciego.',
          ],
          examples: [
            {
              en: 'Although the app saves time, learners should still practice speaking with real people.',
              tr: 'Aunque la aplicación ahorra tiempo, los estudiantes deberían seguir practicando la conversación con personas reales.',
            },
            {
              en: 'Despite early doubts, the neighborhood tool library quickly became a model for nearby towns.',
              tr: 'A pesar de las dudas iniciales, la biblioteca de herramientas del barrio pronto se convirtió en un modelo para los pueblos cercanos.',
            },
          ],
        },
      ],
      questionTypeGuide: [
        {
          type: 'main_idea',
          title: 'Idea principal',
          howToSpot:
            'Las preguntas indagan de qué trata principalmente el párrafo, el mensaje central o el mejor título.',
          howToSolve:
            'Combina el tema de la oración inicial con el punto clave desarrollado en el resto del texto. Elimina las opciones demasiado estrechas (solo un ejemplo) o demasiado amplias.',
        },
        {
          type: 'detail',
          title: 'Detalle específico',
          howToSpot:
            'Las preguntas plantean "according to the paragraph", por qué ocurrió algo o qué hecho se menciona.',
          howToSolve:
            'Busca palabras clave o sinónimos de la pregunta, lee atentamente toda la oración coincidente y verifica nombres, números, causas y condiciones.',
        },
        {
          type: 'inference',
          title: 'Inferencia',
          howToSpot:
            'Las preguntas usan verbos como infer, suggest, imply o most likely conclude.',
          howToSolve:
            'Localiza la oración con la pista y elige el paso lógico más seguro que se derive de ella, sin añadir suposiciones no dichas ni absolutos extremos.',
        },
        {
          type: 'vocabulary',
          title: 'Vocabulario en contexto',
          howToSpot:
            'Las preguntas citan una palabra o frase corta y preguntan a qué se acerca más en significado.',
          howToSolve:
            'Ignora el significado habitual del diccionario si choca con la oración. Prueba cada opción en el hueco original para confirmar significado, gramática y tono.',
        },
        {
          type: 'purpose',
          title: 'Propósito del autor',
          howToSpot:
            'Las preguntas indagan por qué el autor menciona un detalle, incluye un ejemplo o escribió el párrafo.',
          howToSolve:
            'Toma distancia de lo que dice literalmente la oración y pregunta qué función cumple: ¿presenta un problema, aporta pruebas, contrasta dos posturas o advierte al lector?',
        },
        {
          type: 'tone',
          title: 'Tono y actitud del autor',
          howToSpot:
            'Las preguntas indagan sobre el tono, la actitud o el sentimiento del autor hacia el tema.',
          howToSolve:
            'Reúne palabras positivas, negativas y matizadoras (como perhaps, partly, encouraging o worrying). Elige el adjetivo que refleje el equilibrio general.',
        },
      ],
      workedExample: {
        title: 'Parques de bolsillo urbanos',
        text: 'Over the past decade, several crowded cities have transformed unused parking spaces and narrow alleys into pocket parks. Although these green corners are rarely larger than a tennis court, planners report that residents pause there to read, eat lunch, and chat with neighbors. In addition, the trees and shrubs cool surrounding pavements during hot summers and absorb heavy rainwater after storms. Critics sometimes argue that such tiny sites cannot solve major environmental problems; nevertheless, most city councils continue funding them because they visibly improve daily life at a modest cost.',
        textTr:
          'Durante la última década, varias ciudades densas han transformado aparcamientos en desuso y callejones estrechos en parques de bolsillo. Aunque estos rincones verdes rara vez son más grandes que una pista de tenis, los urbanistas señalan que los vecinos se detienen allí para leer, almorzar y charlar. Además, los árboles y arbustos refrescan las aceras circundantes durante los veranos calurosos y absorben el agua de lluvia intensa tras las tormentas. Los críticos sostienen a veces que espacios tan pequeños no pueden resolver grandes problemas medioambientales; sin embargo, la mayoría de los ayuntamientos siguen financiándolos porque mejoran visiblemente la vida diaria con un coste modesto.',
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
          'Empieza localizando la palabra "Critics" en la última oración. Esa cláusula expone su objeción ("cannot solve major environmental problems"), seguida de inmediato por el conector de contraste "nevertheless" y la razón principal por la que los ayuntamientos siguen financiando estos parques ("they visibly improve daily life at a modest cost"). El autor no da la razón a los críticos para rechazar los parques; más bien reconoce una limitación razonable para mostrar una postura equilibrada antes de presentar el beneficio práctico más fuerte. Las opciones que hablan de malgastar dinero, vecinos reacios o sustituir pistas de tenis contradicen el texto, y la última exagera lo que dijeron los críticos.',
      },
      keyLinkers: [
        {
          word: 'nevertheless',
          role: 'Contraste / concesión',
          example:
            'The climb was exhausting; nevertheless, every hiker smiled at the summit view.',
          tr: 'La subida fue agotadora; sin embargo, cada excursionista sonrió ante la vista de la cima.',
        },
        {
          word: 'in addition',
          role: 'Adición',
          example:
            'The library lends books for free. In addition, it hosts weekly coding workshops.',
          tr: 'La biblioteca presta libros gratis. Además, organiza talleres semanales de programación.',
        },
        {
          word: 'as a result',
          role: 'Causa y efecto',
          example:
            'Bus fares were reduced by half; as a result, passenger numbers grew sharply.',
          tr: 'Las tarifas de autobús se redujeron a la mitad; como resultado, el número de pasajeros creció bruscamente.',
        },
        {
          word: 'whereas',
          role: 'Comparación directa / contraste',
          example:
            'Northern districts receive heavy snow, whereas coastal towns stay mild all winter.',
          tr: 'Los distritos del norte reciben fuertes nevadas, mientras que las ciudades costeras se mantienen templadas todo el invierno.',
        },
        {
          word: 'despite',
          role: 'Contraste delante de un sintagma nominal',
          example:
            'Despite the light rain, the outdoor concert attracted hundreds of listeners.',
          tr: 'A pesar de la lluvia ligera, el concierto al aire libre atrajo a cientos de oyentes.',
        },
        {
          word: 'in fact',
          role: 'Énfasis / aclaración',
          example:
            'She was not nervous before the talk; in fact, she looked forward to the questions.',
          tr: 'No estaba nerviosa antes de la charla; de hecho, esperaba con ganas las preguntas.',
        },
      ],
      commonTraps: [
        {
          trap: 'Emparejar palabras sin comprobar el significado',
          wrongApproach:
            'Elegir una opción simplemente porque repite palabras exactas del párrafo.',
          rightApproach:
            'Comprueba si la opción mantiene el mismo sujeto, la misma relación y la misma condición: las respuestas erróneas suelen retorcer palabras repetidas para formar una afirmación falsa.',
        },
        {
          trap: 'Lenguaje extremo',
          wrongApproach:
            'Escoger opciones con always, never, only, completely o impossible cuando el texto suena prudente.',
          rightApproach:
            'Compara la fuerza de la afirmación: los autores de B1 suelen matizar con often, some, may, tend to o partly.',
        },
        {
          trap: 'Opciones parcialmente verdaderas',
          wrongApproach:
            'Detenerse en cuanto la primera mitad de una opción parece correcta.',
          rightApproach:
            'Lee cada palabra de la opción hasta el final. Un solo detalle incorrecto añadido invalida toda la respuesta.',
        },
        {
          trap: 'Aportar conocimientos externos',
          wrongApproach:
            'Responder según lo que parece cierto en el mundo real en vez de según lo que dice el texto.',
          rightApproach:
            'Verifica cada respuesta con una pista literal concreta dentro del propio párrafo.',
        },
      ],
      proTips: [
        'Lee la pregunta antes de releer el párrafo para que tu vista busque de inmediato la oración pertinente.',
        'En preguntas de vocabulario, revisa siempre las palabras inmediatamente anteriores y posteriores en busca de señales de contraste o ejemplo.',
        'Cuando dudes entre dos opciones, pregúntate cuál exige menos suposiciones adicionales más allá de la evidencia escrita.',
        'Presta especial atención a pronombres como it, this, these y expresiones como such ideas: suelen esconder el enlace exacto que evalúan las preguntas de referencia e inferencia.',
      ],
    },
  },
  B2: {
    title: 'B2 — Lectura Intermedia Alta',
    shortDesc:
      'Ensayos e informes analíticos centrados en la actitud del autor, afirmaciones implícitas y matices expresivos.',
    lesson: {
      overview:
        'En el nivel B2, leer va más allá de localizar datos explícitos y consiste en evaluar cómo argumenta el autor, cómo matiza sus afirmaciones y cómo moldea las expectativas del lector. Los textos suelen presentar una opinión extendida antes de refinarla o refutarla mediante lenguaje cauteloso, contrastes sutiles y vocabulario académico preciso. Un buen lector de B2 sigue tanto la línea principal de razonamiento como las señales que revelan actitud, alcance y progresión lógica.',
      strategies: [
        {
          title: 'Distingue afirmación, evidencia y concesión',
          explanation:
            'Los ensayos de nivel intermedio alto rara vez exponen una única postura de principio a fin. Los autores suelen conceder una verdad parcial antes de presentar su argumento central, por lo que debes identificar qué cláusula expresa la postura real del escritor y cuál solo reconoce una visión opuesta.',
          steps: [
            'Rodea marcadores de concesión como "albeit", "while", "admittedly" y "even though".',
            'Etiqueta mentalmente cada oración como contexto, contrapunto, tesis principal o prueba de apoyo.',
            'En preguntas de idea principal o actitud, da prioridad a la cláusula principal introducida tras un giro de contraste.',
          ],
          examples: [
            {
              en: 'Although digital maps eliminate the need to fold bulky paper sheets, they can weaken our intuitive sense of neighborhood layout.',
              tr: 'Aunque los mapas digitales eliminan la necesidad de doblar voluminosas hojas de papel, pueden debilitar nuestro sentido intuitivo de la distribución del barrio.',
            },
            {
              en: 'The reform reduced administrative delays; nonetheless, frontline staff reported heavier caseloads within six months.',
              tr: 'La reforma redujo los retrasos administrativos; no obstante, el personal de primera línea informó de mayores cargas de trabajo en seis meses.',
            },
          ],
        },
        {
          title: 'Descifra la atenuación y la actitud del autor',
          explanation:
            'Los autores analíticos evitan afirmaciones categóricas salvo que tengan pruebas irrefutables. Modales, adverbios y verbos de reporte como "may", "tends to", "ostensibly", "argues" y "remains debatable" señalan con cuánta fuerza respalda el escritor un punto.',
          steps: [
            'Observa si el autor atribuye la idea a otra persona ("critics contend") o la afirma directamente.',
            'Destaca matizadores como "largely", "occasionally", "under certain conditions" o "scarcely".',
            'Descarta opciones que exageren una afirmación cautelosa hasta convertirla en regla absoluta ("always", "proves", "never").',
          ],
          examples: [
            {
              en: 'Early trials suggest that flexible scheduling may curb burnout, though the evidence remains too narrow for sweeping mandates.',
              tr: 'Los primeros ensayos sugieren que los horarios flexibles podrían frenar el agotamiento laboral, aunque la evidencia sigue siendo demasiado limitada para imponer medidas generalizadas.',
            },
            {
              en: 'Rather than solving congestion, wider roads frequently postpone it by attracting additional drivers.',
              tr: 'En lugar de resolver la congestión, las carreteras más anchas suelen posponerla al atraer a más conductores.',
            },
          ],
        },
        {
          title: 'Infiere significados por colocación y contraste',
          explanation:
            'Cuando encuentres una palabra o expresión B2 desconocida, evitar una suposición descabellada importa más que memorizar definiciones raras. Fíjate en el tono circundante, la estructura paralela y el contraste para precisar su función exacta en la oración.',
          steps: [
            'Sustituye la palabra objetivo por un hueco y lee las oraciones inmediatamente anterior y posterior.',
            'Comprueba si un conector señala similitud (coincidencia positiva o negativa) u oposición (carga contraria).',
            'Vuelve a colocar cada opción en la oración original para verificar tanto el significado como el encaje gramatical.',
          ],
          examples: [
            {
              en: 'Far from being a fleeting novelty, community tool libraries have become an enduring fixture of urban neighborhoods.',
              tr: 'Lejos de ser una novedad pasajera, las bibliotecas comunitarias de herramientas se han convertido en un elemento duradero de los barrios urbanos.',
            },
            {
              en: 'Because the guidelines were phrased in ambiguous terms, regional offices interpreted them inconsistently.',
              tr: 'Como las directrices estaban redactadas en términos ambiguos, las oficinas regionales las interpretaron de forma incoherente.',
            },
          ],
        },
        {
          title: 'Sigue la coherencia y las cadenas de referencia',
          explanation:
            'Los párrafos densos condensan ideas complejas en etiquetas breves como "this shift", "such reluctance" o "the latter". Rastrear estos vínculos hacia atrás evita perder el hilo de causa y efecto y facilita las preguntas de continuación lógica.',
          steps: [
            'Cada vez que veas "this", "these", "such" o "its", haz una pausa y nombra la frase exacta que resume.',
            'Observa la última oración del párrafo para detectar si cierra con una limitación, una recomendación o una nueva pregunta.',
            'Elige opciones de continuación que coincidan tanto con el tema como con la dirección lógica marcada por ese cierre.',
          ],
          examples: [
            {
              en: 'Municipalities often celebrate pilot projects without funding their upkeep. This oversight explains why promising initiatives quietly stall.',
              tr: 'Los municipios suelen celebrar los proyectos piloto sin financiar su mantenimiento. Este descuido explica por qué iniciativas prometedoras se estancan en silencio.',
            },
            {
              en: 'Two factors shaped the downturn: tighter credit and falling household confidence. The latter proved far harder to reverse.',
              tr: 'Dos factores configuraron la recesión: un crédito más estricto y la caída de la confianza de los hogares. Este último resultó mucho más difícil de revertir.',
            },
          ],
        },
      ],
      questionTypeGuide: [
        {
          type: 'main_idea',
          title: 'Idea principal y tesis central',
          howToSpot:
            'Las preguntas piden el "central point", "primary argument", "best title" u "overall focus" del párrafo.',
          howToSolve:
            'Sintetiza el planteamiento inicial y el giro final. Descarta opciones que sean solo un ejemplo o que amplíen la tesis más allá del texto.',
        },
        {
          type: 'inference',
          title: 'Significado implícito e inferencia',
          howToSpot:
            'Busca verbos como "suggests", "implies", "can be inferred" o "most likely agrees".',
          howToSolve:
            'Combina dos hechos expuestos sin añadir suposiciones externas. La respuesta correcta debe sostenerse lógicamente aunque esté parafraseada en lugar de copiada.',
        },
        {
          type: 'vocabulary',
          title: 'Vocabulario y matiz en contexto',
          howToSpot:
            'Las preguntas citan una palabra o frase corta y preguntan qué "most closely means" o "conveys" en el texto.',
          howToSolve:
            'Sustituye cada opción en la oración. Presta atención a significados secundarios frecuentes que prevalecen sobre la acepción básica del diccionario.',
        },
        {
          type: 'purpose',
          title: 'Propósito retórico',
          howToSpot:
            'Las preguntas indagan "Why does the author mention...?" o "What is the function of the sentence about...?".',
          howToSolve:
            'Lee la oración inmediatamente anterior al detalle señalado. Céntrate en el verbo de acción de cada opción (illustrate, challenge, qualify, concede, contrast).',
        },
        {
          type: 'tone',
          title: 'Actitud y tono del autor',
          howToSpot:
            'Busca "attitude toward", "tone of the passage" o adjetivos como "cautious", "skeptical", "pragmatic" o "dismissive".',
          howToSolve:
            'Reúne adjetivos valorativos, adverbios y expresiones atenuadoras. Distingue el escepticismo mesurado de la hostilidad abierta, y el optimismo cauteloso del elogio ciego.',
        },
        {
          type: 'true_false',
          title: 'Verificación de enunciados (Verdadero / No verdadero)',
          howToSpot:
            'Las preguntas indagan qué afirmación "is supported", "is NOT supported" o "contradicts the paragraph".',
          howToSolve:
            'Verifica cada detalle por separado: sujeto, cantidad, periodo temporal, dirección causa-efecto y grado de certeza. Un solo cuantificador cambiado estropea un distractor.',
        },
        {
          type: 'logical_next',
          title: 'Continuación lógica',
          howToSpot:
            'Las preguntas usan expresiones como "would most logically discuss next" o preguntan qué oración "best follows".',
          howToSolve:
            'Ancla tu elección a la oración final. Si presenta un problema, espera respuestas o contrapartidas; si menciona un segundo factor, espera que ese factor se desarrolle.',
        },
      ],
      workedExample: {
        title: 'Los límites de las métricas laborales',
        text: 'Many organizations assume that replacing subjective performance reviews with quantitative dashboards automatically produces fairer evaluations. Clear numbers do curb personal favoritism, albeit only for tasks that can be counted reliably. When staff realize that promotion depends on easily tallied outputs, they predictably neglect quieter duties such as mentoring junior colleagues or flagging long-term risks. Consequently, a system designed to reward effectiveness may inadvertently distort the very cooperation it relies upon.',
        textTr:
          'Muchas organizaciones asumen que sustituir las evaluaciones subjetivas de desempeño por paneles cuantitativos produce automáticamente valoraciones más justas. Las cifras claras sí frenan el favoritismo personal, aunque solo en tareas que pueden medirse de forma fiable. Cuando el personal advierte que el ascenso depende de resultados fáciles de contabilizar, descuida de manera predecible deberes más discretos, como orientar a compañeros jóvenes o alertar sobre riesgos a largo plazo. En consecuencia, un sistema diseñado para premiar la eficacia puede distorsionar sin querer la misma cooperación en la que se apoya.',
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
          'Fíjate en la concesión de la oración 2: "Clear numbers do curb personal favoritism, albeit only for tasks that can be counted reliably." Esto descarta un rechazo total (opciones C y E). La oración 3 explica el cambio de conducta no deseado (descuidar la mentoría y la detección de riesgos), y "Consequently" sella la crítica equilibrada. La opción A exagera el beneficio al decir "every form of unfairness", y la opción D inventa una condición ajena al texto. Solo la opción B refleja tanto la ventaja reconocida como el coste colateral imprevisto.',
      },
      keyLinkers: [
        {
          word: 'nonetheless',
          role: 'Concesión / contraste fuerte',
          example:
            'The bridge retrofit exceeded its original budget; nonetheless, engineers rated it vital for seismic safety.',
          tr: 'La rehabilitación del puente superó su presupuesto inicial; no obstante, los ingenieros la consideraron vital para la seguridad sísmica.',
        },
        {
          word: 'consequently',
          role: 'Resultado / efecto lógico',
          example:
            'Ticket prices doubled overnight; consequently, off-peak ridership fell by nearly a third.',
          tr: 'El precio de los billetes se duplicó de la noche a la mañana; en consecuencia, la afluencia en horas valle cayó casi un tercio.',
        },
        {
          word: 'conversely',
          role: 'Oposición especular / inversa',
          example:
            'Compact cities shorten average commutes; conversely, sprawling suburbs force residents to rely heavily on private cars.',
          tr: 'Las ciudades compactas acortan los desplazamientos medios; a la inversa, los suburbios dispersos obligan a los vecinos a depender mucho del coche privado.',
        },
        {
          word: 'moreover',
          role: 'Argumento adicional de refuerzo',
          example:
            'Street trees cool sidewalks during heatwaves; moreover, their roots help absorb sudden stormwater runoff.',
          tr: 'Los árboles urbanos refrescan las aceras durante las olas de calor; es más, sus raíces ayudan a absorber el agua de escorrentía repentina.',
        },
        {
          word: 'by contrast',
          role: 'Comparación marcada entre dos grupos o casos',
          example:
            'Print subscribers tend to read full investigations; by contrast, social-media visitors often stop at the headline.',
          tr: 'Los suscriptores de prensa impresa suelen leer las investigaciones completas; por el contrario, los usuarios de redes sociales a menudo se quedan en el titular.',
        },
        {
          word: 'albeit',
          role: 'Concesión restrictiva ("aunque / si bien limitado a")',
          example:
            'The treaty lowered industrial emissions, albeit far more slowly than climate scientists had urged.',
          tr: 'El tratado redujo las emisiones industriales, si bien mucho más lentamente de lo que habían reclamado los científicos del clima.',
        },
      ],
      commonTraps: [
        {
          trap: 'Distorsión por lenguaje extremo',
          wrongApproach:
            'Elegir una opción que incluye "always", "never", "solely" o "completely" porque coincide con las palabras del tema.',
          rightApproach:
            'Comprueba la intensidad de la redacción del autor. Los textos B2 suelen matizar sus ideas con "often", "tend to", "partially" o "can".',
        },
        {
          trap: 'Detectar palabras sin seguir la lógica',
          wrongApproach:
            'Escoger una respuesta simplemente porque repite frases poco comunes copiadas del párrafo.',
          rightApproach:
            'Espera que las respuestas correctas de B2 parafraseen la idea, mientras que los distractores suelen reciclar vocabulario exacto en una afirmación invertida o deformada.',
        },
        {
          trap: 'Confundir el contraargumento con la opinión del autor',
          wrongApproach:
            'Tomar una opinión introducida por "critics argue" o "many assume" como la conclusión propia del escritor.',
          rightApproach:
            'Verifica siempre si la oración siguiente respalda, matiza o desmonta la creencia citada.',
        },
        {
          trap: 'Sobreinferir a partir de conocimientos externos',
          wrongApproach:
            'Elegir una afirmación plausible que suena cierta en la vida real aunque el texto nunca la sugiera.',
          rightApproach:
            'Pregúntate qué oración exacta del párrafo fuerza esa conclusión; si ninguna lo hace, descarta la opción.',
        },
      ],
      proTips: [
        'Lee la primera oración, la última y todos los conectores de contraste antes de abordar las preguntas para trazar un mapa mental rápido.',
        'En preguntas de tono, elimina adjetivos emocionalmente extremos como "furious" o "ecstatic" salvo que el texto muestre realmente esa intensidad.',
        'Verifica cada pregunta con "NOT" o "EXCEPT" emparejando literalmente cada opción incorrecta con su frase de respaldo en el texto.',
        'Dedica diez segundos extra a comprobar los referentes pronominales ("it", "they", "this tendency") siempre que una oración resulte densa o abstracta.',
      ],
    },
  },
  C1: {
    title: 'C1 — Lectura Avanzada',
    shortDesc:
      'Textos académicos y periodísticos que exigen dominio retórico, análisis de matices e inferencia fina.',
    lesson: {
      overview:
        'En el nivel C1, la comprensión va mucho más allá de localizar datos declarados: debes rastrear cómo el autor matiza sus afirmaciones, gestiona puntos de vista contrapuestos y transmite su actitud mediante una dicción sutil. Los redactores académicos y periodísticos recurren habitualmente a la atenuación epistémica, la concesión y la nominalización en lugar de afirmaciones tajantes. Dominar estos mecanismos retóricos te permite distinguir lo que el texto sugiere con prudencia de lo que los distractores exageran.',
      strategies: [
        {
          title: 'Evalúa la atenuación y la fuerza epistémica',
          explanation:
            'Los autores avanzados rara vez afirman una certeza absoluta salvo al citar un axioma establecido. Modales, adverbios y verbos de reporte calibran con qué firmeza respalda el escritor una proposición, de modo que ajustar el nivel de certeza del texto al de la opción elimina la mayoría de las trampas por exageración.',
          steps: [
            'Subraya marcadores de cautela como tends to, arguably, appears to, remains provisional y largely.',
            'Observa si una afirmación la formula el autor directamente o se la atribuye a un tercero (critics contend, proponents insist).',
            'Descarta opciones que contengan absolutos como invariably, proves beyond doubt o solely cuando el texto usa un lenguaje prudente.',
            'Comprueba si un respaldo aparente queda suavizado por una cláusula restrictiva posterior.',
          ],
          examples: [
            {
              en: 'The intervention appears to dampen short-term volatility, though its distributional effects remain contested.',
              tr: 'La intervención parece amortiguar la volatilidad a corto plazo, aunque sus efectos distributivos siguen siendo objeto de debate.',
            },
            {
              en: 'Proponents herald the statute as transformative; empirical audits, however, yield a decidedly more modest verdict.',
              tr: 'Sus defensores ensalzan la ley como transformadora; sin embargo, las auditorías empíricas arrojan un veredicto decididamente más modesto.',
            },
          ],
        },
        {
          title: 'Identifica la arquitectura de concesión y giro',
          explanation:
            'Los párrafos C1 suelen conceder parte de un argumento opuesto antes de presentar la tesis real del autor. Los lectores que confunden la preparación concesiva con la idea principal suelen caer en distractores verosímiles que solo recogen la premisa descartada.',
          steps: [
            'Localiza estructuras concesivas como notwithstanding, albeit, granted that, while it is true that y ostensibly.',
            'Etiqueta la cláusula concedida como contexto o contrapunto y localiza la palabra pivote (yet, nonetheless, however, paradoxically).',
            'Trata la cláusula posterior al pivote como el énfasis principal del autor y comprueba cómo reorienta el párrafo.',
            'Evalúa las preguntas de propósito según la función del giro completo, no solo según el contenido de la oración concedida.',
          ],
          examples: [
            {
              en: 'Notwithstanding its formidable computational cost, the model outperforms classical baselines insofar as it captures rare boundary events.',
              tr: 'A pesar de su considerable coste computacional, el modelo supera los referentes clásicos en la medida en que capta sucesos límite infrecuentes.',
            },
            {
              en: 'Ostensibly a neutral efficiency audit, the report quietly reframes civic maintenance as a luxury expenditure.',
              tr: 'Aparentemente una auditoría neutral de eficiencia, el informe replantea discretamente el mantenimiento público como un gasto de lujo.',
            },
          ],
        },
        {
          title: 'Desglosa nominalizaciones y referencias encapsuladoras',
          explanation:
            'La prosa académica condensa cláusulas enteras en sintagmas nominales abstractos como this asymmetry, such an arrangement o the resulting shortfall. Resolver qué encapsulan estos sustantivos vacíos evita confusiones en preguntas de referencia, detalle e inferencia.',
          steps: [
            'Detente ante demostrativos acompañados de sustantivos abstractos (this tension, that concession, the phenomenon, these caveats).',
            'Retrocede hasta la cláusula, relación o proceso completo resumido, en vez de tomar el sustantivo aislado más cercano.',
            'Parafrasea el sintagma nominal como una oración simple de Sujeto + Verbo para comprobar su precisión.',
            'Verifica si el sustantivo conlleva también una carga valorativa (p. ej., this oversight implica crítica; this refinement implica aprobación).',
          ],
          examples: [
            {
              en: 'Municipalities deferred routine pipe replacement to balance annual budgets, and this myopia later quadrupled emergency repair bills.',
              tr: 'Los municipios aplazaron la sustitución rutinaria de tuberías para cuadrar los presupuestos anuales, y esta miopía cuadruplicó después las facturas de reparación de urgencia.',
            },
            {
              en: 'The statute binds signatories without imposing verifiable penalties, an omission that weakens its deterrent force.',
              tr: 'La ley obliga a los firmantes sin imponer sanciones verificables, una omisión que debilita su fuerza disuasoria.',
            },
          ],
        },
        {
          title: 'Separa la postura autoral de las perspectivas citadas',
          explanation:
            'El periodismo y el ensayo complejo suelen escenificar debates entre historiadores, economistas o críticos antes de revelar la posición del escritor. Seguir adjetivos valorativos sutiles y verbos de reporte deja ver el tono sin necesidad de opinión en primera persona.',
          steps: [
            'Clasifica cada verbo de reporte como neutro (notes, observes), de respaldo (demonstrates, underscores) o escéptico (alleges, purports, assumes).',
            'Presta atención a comillas irónicas o adverbios de distanciamiento como ostensibly, purportedly y supposedly.',
            'Revisa la oración final del párrafo: muchos autores reservan su síntesis discreta o su salvedad para el cierre.',
            'Describe el tono en dos ejes: temperatura emocional (mesurado frente a polémico) y postura (escéptico, cauteloso, receptivo, ambivalente).',
          ],
          examples: [
            {
              en: 'The manifesto purports to democratize design, yet its steep subscription tier effectively excludes grassroots collectives.',
              tr: 'El manifiesto pretende democratizar el diseño; sin embargo, su elevado precio de suscripción excluye en la práctica a los colectivos de base.',
            },
            {
              en: 'Correspondingly, scholars who once dismissed oral testimony now treat its inconsistencies as diagnostic evidence rather than error.',
              tr: 'De forma paralela, los investigadores que antes desestimaban el testimonio oral tratan ahora sus inconsistencias como prueba diagnóstica más que como error.',
            },
          ],
        },
      ],
      questionTypeGuide: [
        {
          type: 'inference',
          title: 'Inferencia matizada',
          howToSpot:
            'Las preguntas incluyen "can be inferred", "most strongly implies", "would most likely agree" o "suggests about".',
          howToSolve:
            'Combina dos pistas estrechamente conectadas del texto para dar el paso lógico más pequeño y defendible. Descarta opciones que recurran a datos externos, universalicen una afirmación local o presenten una posibilidad hipotética como un hecho probado.',
        },
        {
          type: 'purpose',
          title: 'Propósito retórico',
          howToSpot:
            'Las preguntas indagan "why does the author mention", "serves primarily to" o "what is the function of".',
          howToSolve:
            'Lee la oración inmediatamente anterior y la posterior al detalle citado. Identifica su función estructural —ilustrar una salvedad, refutar un supuesto, acotar un alcance o tender un puente entre dos teorías— en lugar de repetir lo que dice literalmente.',
        },
        {
          type: 'tone',
          title: 'Actitud y tono',
          howToSpot:
            'Las preguntas indagan sobre "attitude", "stance", "tone" o "primary evaluation" del autor respecto a un concepto o propuesta.',
          howToSolve:
            'Pondera modificadores valorativos (merely, formidable, fragile, overdue) junto con atenuadores (partially, arguably, though). En C1 las respuestas correctas suelen estar calibradas —como cautelosamente receptivo, analíticamente escéptico o críticamente matizado— y rara vez son extremas.',
        },
        {
          type: 'vocabulary',
          title: 'Vocabulario en contexto',
          howToSpot:
            'Las preguntas citan una palabra o frase y preguntan qué opción es "closest in meaning" o "best captures the sense of".',
          howToSolve:
            'Descarta primero el sentido más común del diccionario. Observa las colocaciones, las pistas de contraste y la polaridad discursiva alrededor, y luego sustituye cada opción directamente en la oración para comprobar tanto significado como registro.',
        },
        {
          type: 'reference',
          title: 'Referencia encapsuladora',
          howToSpot:
            'Las preguntas indagan a qué se refiere un pronombre, demostrativo o sintagma abstracto (p. ej., "this asymmetry", "such concessions", "it").',
          howToSolve:
            'Comprueba concordancia gramatical y encaje lógico a lo largo de la oración o dos anteriores. Distingue si la frase apunta a una entidad concreta, a una proposición completa previa o al contraste entre dos posturas enfrentadas.',
        },
        {
          type: 'true_false',
          title: 'Verificación y excepción (Verdadero / Falso / No respaldado)',
          howToSpot:
            'Las preguntas indagan qué afirmación "is supported by", "contradicts", "accurately reflects" o "cannot be concluded from" el texto.',
          howToSolve:
            'Verifica cada cláusula de la opción frente al texto, prestando especial atención a cuantificadores (most, some, only), dirección causal (A causa B frente a B se correlaciona con A) y cambios temporales (históricamente frente a actualmente).',
        },
        {
          type: 'logical_next',
          title: 'Continuación lógica',
          howToSpot:
            'Las preguntas incluyen "most logically discuss next", "which sentence best continues" o "most plausibly follow".',
          howToSolve:
            'Examina la oración final en busca de promesas sin resolver, salvedades abiertas, contrastes recién introducidos o giros temáticos. Prefiere la continuación que resuelva la tensión exacta que queda planteada al final del párrafo.',
        },
      ],
      workedExample: {
        title: 'Evaluación de una afirmación concesiva sobre árboles urbanos',
        text: 'Urban forestry initiatives are routinely justified through headline figures promising dramatic summertime cooling, and there is little doubt that mature canopies lower localized street temperatures by shading asphalt. Yet municipal planners increasingly caution that this metric obscures an equally consequential variable: irrigation demand during protracted droughts. Where drought-stressed cities plant moisture-hungry species solely to maximize near-term shade, the resulting water strain can ironically undermine the very resilience such programs purport to advance. A more defensible strategy, ecologists argue, pairs modest canopy targets with native, drought-tolerant flora, thereby trading spectacle for durability.',
        textTr:
          'Las iniciativas de silvicultura urbana suelen justificarse mediante cifras llamativas que prometen una drástica bajada térmica en verano, y cabe poca duda de que las copas maduras reducen las temperaturas locales de las calles al dar sombra al asfalto. Sin embargo, los planificadores municipales advierten cada vez más que este indicador oculta una variable igualmente decisiva: la demanda de riego durante sequías prolongadas. Allí donde ciudades sometidas a estrés hídrico plantan especies ávidas de humedad únicamente para maximizar la sombra a corto plazo, la presión hídrica resultante puede socavar irónicamente la propia resiliencia que dichos programas dicen promover. Una estrategia más defendible, sostienen los ecólogos, combina objetivos moderados de cobertura arbórea con flora autóctona tolerante a la sequía, cambiando así vistosidad por durabilidad.',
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
          'La oración 1 concede un beneficio real ("little doubt that mature canopies lower localized street temperatures"), lo que descarta que los árboles no refresquen (opción 1) o sirvan solo como adorno (opción 5). Tras el pivote "Yet", el autor subraya la demanda de riego y la elección de especies, mostrando cómo una optimización miope puede resultar contraproducente. La opción 2 exagera "obscures an equally consequential variable" hasta convertirlo en "statistically fabricated". La opción 4 invierte la recomendación final ("native, drought-tolerant flora"). La opción 3 recoge ambas mitades del giro concesivo y conserva la atenuación modal ("can erode").',
      },
      keyLinkers: [
        {
          word: 'notwithstanding',
          role: 'Concesión formal / a pesar de',
          example:
            'Notwithstanding minor archival gaps, the ledger establishes a remarkably coherent chronology of maritime taxation.',
          tr: 'A pesar de pequeñas lagunas de archivo, el registro establece una cronología notablemente coherente de la fiscalidad marítima.',
        },
        {
          word: 'correspondingly',
          role: 'Proporcionalidad paralela / cambio correspondiente',
          example:
            'As sampling resolution improves, the uncertainty envelope shrinks, and correspondingly, competing models face stricter tests.',
          tr: 'A medida que mejora la resolución de muestreo, el margen de incertidumbre se reduce y, paralelamente, los modelos rivales afrontan pruebas más estrictas.',
        },
        {
          word: 'paradoxically',
          role: 'Contradicción contraintuitiva',
          example:
            'Paradoxically, expanding highway capacity often intensifies peak-hour congestion by inducing latent commuter demand.',
          tr: 'Paradójicamente, ampliar la capacidad de las autopistas suele intensificar la congestión en hora punta al inducir una demanda latente de desplazamientos.',
        },
        {
          word: 'insofar as',
          role: 'Limitador condicional de alcance / en la medida en que',
          example:
            'The precedent remains binding only insofar as the factual contours of subsequent disputes mirror the original ruling.',
          tr: 'El precedente sigue siendo vinculante únicamente en la medida en que los contornos fácticos de los litigios posteriores reflejen el fallo original.',
        },
        {
          word: 'ostensibly',
          role: 'Señala escepticismo frente a la apariencia declarada',
          example:
            'Ostensibly drafted to simplify compliance, the revision introduced fourteen new reporting thresholds.',
          tr: 'Redactada aparentemente para simplificar el cumplimiento normativo, la revisión introdujo catorce nuevos umbrales de información.',
        },
        {
          word: 'thereby',
          role: 'Vincula directamente una acción con su consecuencia lógica',
          example:
            'Translators preserved archaic syntax throughout the novel, thereby reminding readers of the text\'s historical distance.',
          tr: 'Los traductores conservaron la sintaxis arcaica a lo largo de la novela, recordando así a los lectores la distancia histórica del texto.',
        },
      ],
      commonTraps: [
        {
          trap: 'Exageración de afirmaciones matizadas',
          wrongApproach:
            'Tratar "may exacerbate", "largely stems from" o "appears compatible with" como prueba de certeza universal en una opción.',
          rightApproach:
            'Ajusta la modalidad y el cuantificador exactos del texto; descarta opciones que sustituyan por always, inevitably, solely o proves.',
        },
        {
          trap: 'Desplazamiento de alcance',
          wrongApproach:
            'Seleccionar un enunciado cierto para un periodo histórico, subgrupo o estudio de laboratorio como si describiera todo el campo o la población.',
          rightApproach:
            'Revisa con cuidado los sustantivos y calificadores: ¿quién, cuándo y bajo qué condiciones hace realmente el texto esa afirmación?',
        },
        {
          trap: 'Inversión de causa y efecto',
          wrongApproach:
            'Aceptar una opción que suena familiar pero intercambia causa y consecuencia, o convierte mera correlación en causalidad directa.',
          rightApproach:
            'Traza mentalmente una flecha (A -> B) para las relaciones causales del texto y verifica que la opción conserve tanto la dirección como la fuerza causal.',
        },
        {
          trap: 'Supuesto no declarado / premisa concedida',
          wrongApproach:
            'Elegir un distractor moralmente plausible, intelectualmente sofisticado o que resume con exactitud una postura que el autor solo concede antes de refutarla.',
          rightApproach:
            'Exige un anclaje textual explícito para cada elemento de la respuesta correcta y distingue la tesis del autor de los contraargumentos citados.',
        },
      ],
      proTips: [
        'Lee juntas la primera y la última oración del párrafo antes de afrontar preguntas de idea principal o tono; en C1 los autores suelen plantear un problema al principio y revelar su resolución matizada al final.',
        'Cuando dos opciones parezcan igual de pulidas, compara primero sus verbos y cuantificadores: los exámenes de C1 distinguen las respuestas correctas de las trampas por precisión de grado, no por palabras clave del tema.',
        'Trata los términos técnicos desconocidos como rompecabezas resolubles: identifica si la sintaxis cercana los define, los contrasta o los evalúa antes de aventurar un significado.',
        'En lecturas cronometradas, etiqueta mentalmente cada oración según su función retórica (tesis, concesión, evidencia, salvedad, síntesis) en lugar de memorizar datos superficiales.',
      ],
    },
  },
  C2: {
    title: 'C2 — Lectura de Maestría',
    shortDesc:
      'Prosa literaria, académica y crítica densa que evalúa ironía sutil, retórica y lógica implícita.',
    lesson: {
      overview:
        'En el nivel C2, la comprensión va mucho más allá de extraer proposiciones: exige rastrear cómo la sintaxis, la concesión, la ironía y el registro léxico calibran la postura epistémica exacta del autor. Los escritores suelen exponer marcos opuestos sin anunciar desacuerdo, incrustar salvedades atenuadas en cláusulas subordinadas y emplear lenguaje figurado para ejecutar un argumento en vez de adornarlo. La lectura de maestría requiere distinguir entre lo que un texto afirma, lo que meramente refiere, lo que presupone de forma tácita y lo que ridiculiza mediante una atenuación controlada.',
      strategies: [
        {
          title: 'Separa la voz autoral de las posturas reproducidas',
          explanation:
            'La prosa académica y crítica suele resumir una tesis rival, un supuesto popular o una mentalidad histórica en términos fluidos y en apariencia comprensivos antes de girar —a veces con un solo adverbio o modal— para criticarla. Nunca equipares la elocuencia o la viveza expresiva con el respaldo del autor.',
          steps: [
            'Marca cada señal de atribución (ostensibly, supposedly, proponents contend, it is tempting to assume, one might imagine).',
            'Sigue los cambios de tiempo verbal y de modal (would, might, is said to) que distancian al autor de la afirmación citada.',
            'Localiza la palabra bisagra —a menudo un discreto yet, scarcely u only— en la que el autor recupera la voz argumentativa.',
            'Pregúntate si la expresión valorativa final respalda, matiza, replantea o socava discretamente la premisa inicial.',
          ],
          examples: [
            {
              en: 'Proponents herald the rubric as a triumph of impartiality; that it measures only what bureaucrats already value scarcely troubles its architects.',
              tr: 'Sus defensores ensalzan la rúbrica como un triunfo de la imparcialidad; que solo mida aquello que los burócratas ya valoran apenas inquieta a sus artífices.',
            },
            {
              en: 'To read the memoir as a straightforward confession is to flatter its narrator with a candor she systematically refuses to grant.',
              tr: 'Leer las memorias como una confesión franca equivale a halagar a su narradora con una sinceridad que se niega sistemáticamente a conceder.',
            },
          ],
        },
        {
          title: 'Analiza la arquitectura concesiva y los calificadores de alcance',
          explanation:
            'En las oraciones densas de C2, el núcleo gramatical suele retrasarse bajo concesiones acumuladas y modificadores restrictivos. Los distractores tienden a aplanar estos matizadores calibrados en afirmaciones absolutas o a invertir qué cláusula soporta el peso argumentativo principal.',
          steps: [
            'Delimita mentalmente las subordinadas concesivas (albeit, even granting that, however compelling) para aislar la tesis principal.',
            'Rodea modificadores de grado y frecuencia (largely, seldom, by no means, insofar as, scarcely) y consérvalos al eliminar opciones.',
            'Comprueba si alguna opción incurre en un desplazamiento silencioso del alcance: ¿acaso "rarely suffices" se convirtió discretamente en "never works"?',
            'Parafrasea el esqueleto de la oración —sujeto, verbo conjugado y adverbio calificador— en diez palabras llanas antes de mirar las opciones.',
          ],
          examples: [
            {
              en: 'Albeit indispensable as a diagnostic heuristic, the model offers little warrant for predicting institutional collapse.',
              tr: 'Aunque indispensable como heurística diagnóstica, el modelo ofrece poco fundamento para predecir un colapso institucional.',
            },
            {
              en: 'The statute fails not because it neglects empirical nuance altogether, but because it codifies yesterday\'s anomalies as enduring norms.',
              tr: 'La ley fracasa no porque ignore por completo los matices empíricos, sino porque codifica las anomalías de ayer como normas duraderas.',
            },
          ],
        },
        {
          title: 'Descifra la ironía pragmática, la lítote y los cambios de registro',
          explanation:
            'La ironía de registro elevado rara vez se anuncia con exclamaciones o sarcasmo explícito. En su lugar, el autor señala distancia mediante negaciones atenuadas (lítotes), contrastes de registro (un término burocrático aplicado al duelo) o elogios falsamente generosos acompañados de un detalle demoledor.',
          steps: [
            'Atiende a dobles negaciones y calificadores contenidos (not wholly implausible, less than reassuring, scarcely accidental) que invierten la intensidad emocional.',
            'Observa choques abruptos de léxico: por ejemplo, economía clínica aplicada a la intimidad o vocabulario devocional aplicado al comercio.',
            'Lee las metáforas como argumentos estructurales: pregúntate qué subraya el vehículo elegido y qué omite con astucia.',
            'Comprueba si un elogio queda minado por un modificador incongruente o una aposición final.',
          ],
          examples: [
            {
              en: 'The committee greeted the catastrophic audit with an admirably brisk commitment to forming a further subcommittee.',
              tr: 'El comité recibió la catastrófica auditoría con un compromiso admirablemente ágil de crear otra subcomisión.',
            },
            {
              en: 'Her apology was not entirely unencumbered by a keen awareness of the cameras assembled outside.',
              tr: 'Su disculpa no estuvo del todo libre de una aguda conciencia de las cámaras congregadas fuera.',
            },
          ],
        },
        {
          title: 'Traza puentes lógicos implícitos y cadenas anafóricas',
          explanation:
            'La prosa de maestría reduce al mínimo la señalización explícita. Los autores se apoyan en sustantivos conceptuales (this asymmetry, such belated generosity, the foregoing paradox) para condensar cláusulas completas en un único sujeto gramatical y hacer avanzar el argumento mediante inferencia implícita.',
          steps: [
            'Al encontrar un sintagma demostrativo (this concession, that sleight of hand), sustitúyelo mentalmente por la proposición previa completa para verificar su ajuste.',
            'Repara en el matiz valorativo contenido en el propio sustantivo encapsulador: calificar una afirmación de "maniobra" ya emite un veredicto.',
            'Anticipa la trayectoria de la oración final: ¿abre una tensión sin resolver, lanza una advertencia metodológica o prepara una ilustración concreta?',
            'Descarta opciones de continuación lógica que abandonen bruscamente el marco analítico específico del párrafo para caer en moralismos genéricos.',
          ],
          examples: [
            {
              en: 'By renaming deregulation as friction removal, the memo smuggled a normative preference into the vocabulary of engineering; that lexical pivot proved decisive.',
              tr: 'Al rebautizar la desregulación como eliminación de fricciones, el memorando coló de contrabando una preferencia normativa en el vocabulario de la ingeniería; ese giro léxico resultó decisivo.',
            },
            {
              en: 'If archival completeness is unattainable in principle, the historian\'s candor must begin where the catalog falls silent.',
              tr: 'Si la exhaustividad documental es inalcanzable por principio, la honestidad del historiador debe comenzar allí donde el catálogo guarda silencio.',
            },
          ],
        },
      ],
      questionTypeGuide: [
        {
          type: 'inference',
          title: 'Inferencia implícita y premisa tácita',
          howToSpot:
            'Las preguntas indagan qué puede inferirse, qué presupone tácitamente el autor o qué conclusión está estrictamente justificada sin afirmarse de forma literal.',
          howToSolve:
            'Sintetiza dos pistas textuales concretas —a menudo una concesión junto con un sustantivo valorativo— y rechaza opciones que se limiten a parafrasear una sola cláusula, exageren el grado o incorporen conocimientos externos plausibles pero ausentes del texto.',
        },
        {
          type: 'tone',
          title: 'Tono, actitud e ironía',
          howToSpot:
            'Las preguntas indagan la actitud del autor, su postura retórica o su disposición hacia un tema, teoría o figura citada.',
          howToSolve:
            'Examina adjetivos, adverbios, elecciones verbales (claim frente a demonstrate, herald frente a observe) y choques de registro. Distingue el escepticismo frío de la hostilidad abierta, y la simpatía cautelosa del respaldo acrítico.',
        },
        {
          type: 'purpose',
          title: 'Propósito retórico y función estructural',
          howToSpot:
            'Las preguntas indagan por qué el autor introduce una anécdota, analogía, inciso, concesión o término contrastivo.',
          howToSolve:
            'Prescinde del tema superficial de la frase e identifica el movimiento argumentativo que ejecuta respecto a la oración circundante: anticipar una objeción, dramatizar una paradoja, acotar una afirmación o exponer un supuesto oculto.',
        },
        {
          type: 'vocabulary',
          title: 'Vocabulario contextual y matiz figurado',
          howToSpot:
            'Las preguntas citan una palabra o expresión en contexto y piden qué transmite aproximadamente, apuntando a menudo a usos polisémicos o metafóricos.',
          howToSolve:
            'Desconfía de la primera acepción del diccionario. Lee dos oraciones alrededor, advierte la función sintáctica y la carga tonal del término, y sustituye cada opción para probar tanto precisión proposicional como registro.',
        },
        {
          type: 'reference',
          title: 'Referencia anafórica y discursiva',
          howToSpot:
            'Las preguntas aíslan pronombres o sustantivos encapsuladores como "this asymmetry", "that conceit", "the latter" o "such diligence".',
          howToSolve:
            'Retrocede hasta la proposición, cláusula o actitud implícita exacta comprimida en el sintagma nominal, no simplemente hasta el sustantivo más cercano que concuerda gramaticalmente. Verifica tanto número y sintaxis como connotación valorativa.',
        },
        {
          type: 'true_false',
          title: 'Verdadero/Falso y verificación de precisión',
          howToSpot:
            'Las preguntas indagan qué afirmación refleja con exactitud —o contradice o no concuerda con— los planteamientos del texto.',
          howToSolve:
            'Examina cada calificador (only, rarely, invariably, primarily, merely) y cada enlace causal (because, thereby, in order to) dentro de cada opción. Las respuestas correctas conservan la atenuación epistémica exacta del pasaje.',
        },
        {
          type: 'logical_next',
          title: 'Continuación lógica y trayectoria argumentativa',
          howToSpot:
            'Las preguntas indagan qué seguiría de forma más lógica tras la oración final en el párrafo siguiente o en la cláusula inmediata.',
          howToSolve:
            'Diagnostica la deuda exacta sin resolver que deja el cierre —una ilustración anunciada, un contraejemplo mencionado, una consecuencia no examinada o una salvedad metodológica— y elige la continuación estructural más ajustada.',
        },
      ],
      workedExample: {
        title: 'El índice benévolo',
        text: 'Modern rankings of university prestige flatter themselves that they merely hold a mirror to merit, as though the act of measurement left the object measured serenely untouched. In practice, such indices operate less like mirrors than like gravitational fields: once institutional survival hinges on a handful of quantifiable proxies, scholarship bends discreetly toward whatever raises the score. Administrators seldom denounce curiosity outright; rather, they simply reward legible output, leaving the slower, unindexable forms of inquiry to wither without a formal decree.',
        textTr:
          'Las clasificaciones modernas de prestigio universitario se halagan a sí mismas creyendo que se limitan a sostener un espejo ante el mérito, como si el acto de medir dejara serenamente intacto el objeto medido. En la práctica, dichos índices operan menos como espejos que como campos gravitatorios: una vez que la supervivencia institucional depende de un puñado de indicadores cuantificables, la labor académica se inclina discretamente hacia todo lo que eleve la puntuación. Los administradores rara vez condenan abiertamente la curiosidad; más bien se limitan a premiar la producción fácilmente registrable, dejando que las formas de indagación más lentas e inindexables se marchiten sin decreto formal alguno.',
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
          'La frase clave es "seldom denounce curiosity outright; rather, they simply reward legible output, leaving... to wither without a formal decree." Eso explica directamente un mecanismo indirecto de erosión, lo que coincide con exactitud con la segunda opción. La opción 1 contradice "without a formal decree"; la opción 3 transforma la recompensa activa en impotencia; la opción 4 inventa una edad de oro anterior jamás mencionada; y la opción 5 invierte "wither" en "persist".',
      },
      keyLinkers: [
        {
          word: 'albeit',
          role: 'Introduce una concesión compacta que limita un sustantivo, adjetivo o participio sin negarlo.',
          example:
            'The translation preserves the cadence of the original, albeit at the cost of several lexical subtleties.',
          tr: 'La traducción conserva la cadencia del original, aunque a costa de varias sutilezas léxicas.',
        },
        {
          word: 'inasmuch as',
          role: 'Especifica el aspecto preciso o el fundamento causal bajo el cual una afirmación matizada resulta verdadera.',
          example:
            'The treaty remains persuasive only inasmuch as both signatories fear the cost of visible defection.',
          tr: 'El tratado sigue resultando persuasivo solo en la medida en que ambos firmantes temen el coste de una defección visible.',
        },
        {
          word: 'hitherto',
          role: 'Marca una frontera entre la práctica o el conocimiento previos y un nuevo estado de cosas.',
          example:
            'Digital collations exposed variants that had hitherto escaped three centuries of conscientious editors.',
          tr: 'Los cotejos digitales sacaron a la luz variantes que hasta entonces habían escapado a tres siglos de editores meticulosos.',
        },
        {
          word: 'ipso facto / by the same token',
          role: '"Ipso facto" deriva una consecuencia directamente del hecho mismo; "by the same token" extiende una lógica paralela a un caso equivalente.',
          example:
            'A law is not just ipso facto because a majority enacted it; by the same token, minority dissent guarantees no moral superiority.',
          tr: 'Una ley no es justa ipso facto por el mero hecho de que la apruebe una mayoría; por la misma lógica, el disenso de una minoría no garantiza superioridad moral alguna.',
        },
        {
          word: 'paradoxically',
          role: 'Señala un resultado contrario a la expectativa intuitiva pero surgido del propio mecanismo descrito.',
          example:
            'Paradoxically, relentless transparency can deepen opacity by burying decisive facts beneath mountains of trivial filings.',
          tr: 'Paradójicamente, una transparencia implacable puede ahondar la opacidad al sepultar hechos decisivos bajo montañas de trámites triviales.',
        },
        {
          word: 'even so',
          role: 'Reafirma la tesis principal tras conceder pleno peso a una objeción o concesión inmediatamente anterior.',
          example:
            'The archive is undeniably fragmentary and partisan; even so, it supplies our sole contemporaneous window onto the dispute.',
          tr: 'El archivo es innegablemente fragmentario y parcial; aun así, constituye nuestra única ventana coetánea al conflicto.',
        },
      ],
      commonTraps: [
        {
          trap: 'Confundir un consenso referido con un respaldo autoral',
          wrongApproach:
            'Asumir que una afirmación inicial fluida y escrita en dicción académica pulida representa la tesis propia del escritor.',
          rightApproach:
            'Comprueba si la oración presenta esa visión como saber recibido ("it is axiomatic", "commentators routinely") antes de que un giro sutil la desmonte.',
        },
        {
          trap: 'Aplanar calificadores calibrados en absolutos',
          wrongApproach:
            'Elegir una opción con "entirely", "never" o "solely" porque repite sustantivos clave del párrafo.',
          rightApproach:
            'Compara la fuerza epistémica palabra por palabra: los autores de C2 prefieren "rarely", "chiefly", "scarcely" e "in part", y evalúan si los adviertes.',
        },
        {
          trap: 'Tomar literalmente metáforas estructurales',
          wrongApproach:
            'Interpretar una imagen sugerente —como "gravitational field" o "palimpsest"— como una afirmación literal o un mero adorno estilístico.',
          rightApproach:
            'Traduce la metáfora a la relación analítica que modela: fuerza, superposición, ocultación, distorsión o reciprocidad.',
        },
        {
          trap: 'Sobreinferir a partir de conocimiento general plausible',
          wrongApproach:
            'Aceptar una afirmación que suena verdadera, progresista o intelectualmente sofisticada en el mundo real aunque el texto nunca la autorice.',
          rightApproach:
            'Ancla cada elección en un fragmento literal del párrafo; si la inferencia exige un juicio de valor adicional no expresado, descártala.',
        },
      ],
      proTips: [
        'Lee despacio la primera y la última oración de un párrafo denso antes de ojear el centro: los autores de C2 suelen anunciar primero una tensión de encuadre y reservar la salvedad decisiva para el final.',
        'Cuando dos opciones parezcan igualmente sofisticadas, desconfía de la que simplemente recicla vocabulario prestigioso del texto; las respuestas correctas suelen parafrasear de forma abstracta con verbos más sobrios.',
        'Trata el punto y coma, los dos puntos y las rayas como operadores lógicos: casi siempre condensan contraste, ejemplificación o una redefinición incisiva sin escribir "however" o "namely".',
        'En preguntas difíciles de cinco opciones, formula mentalmente una etiqueta de descarte de una línea para las cuatro incorrectas (demasiado fuerte, agente invertido, causa no declarada, referente erróneo) antes de decidirte.',
      ],
    },
  },
};

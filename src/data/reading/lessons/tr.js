export const READING_LESSONS_TR = {
  A1: {
    title: 'A1 — Başlangıç Seviyesi Okuma',
    shortDesc:
      'Ana fikirleri, temel bilgileri ve günlük kelimeleri kapsayan kısa, anlaşılır paragraflar.',
    lesson: {
      overview:
        'A1 seviyesinde okuma metinleri kısadır ve ev, yemek, okul, iş ve boş zamanla ilgili günlük kelimeler içerir. Soruları doğru yanıtlamak için her bir kelimeyi bilmeniz gerekmez. Bunun yerine önce konuyu bulun, isim, sayı ve saat gibi anahtar kelimeleri yakalayın ve her soruyu paragraftaki doğru cümleyle eşleştirin.',
      strategies: [
        {
          title: 'Önce Ana Konuyu Bulun',
          explanation:
            'Her ayrıntıyı okumadan önce başlığı ve ilk cümleyi okuyun. Genellikle metnin kimin hakkında olduğunu ve ne yaşandığını bu iki yer söyler.',
          steps: [
            'Önce paragrafın başlığını okuyun.',
            'İlk cümleyi yavaşça okuyun.',
            'Kendinize şu soruyu sorun: "Bu paragraf kim veya ne hakkında?"',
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
          title: 'İsimleri, Sayıları ve Saatleri Tarayın',
          explanation:
            'Başlangıç seviyesindeki birçok soru "Ne zaman?", "Nerede?", "Kaç tane?" veya "Ne kadar?" diye sorar. Sayıları, günleri, yerleri ve büyük harfli isimleri bulmak için gözlerinizi metin üzerinde hızlıca gezdirin.',
          steps: [
            'Soru kelimesini okuyun (who, where, when, how much).',
            'Paragrafta sayıları, saatleri veya büyük harfli kelimeleri arayın.',
            'Emin olmak için o kelimenin geçtiği cümlenin tamamını okuyun.',
          ],
          examples: [
            {
              en: 'The train leaves from platform three at 9:15 in the morning.',
              tr: 'Tren sabah 9.15\'te üçüncü perondan kalkar.',
            },
            {
              en: 'The blue backpack costs twenty-five dollars at the corner shop.',
              tr: 'Mavi sırt çantası köşedeki dükkânda yirmi beş dolara satılır.',
            },
          ],
        },
        {
          title: 'Bilmediğiniz Kelimeleri Yanındaki Kelimelerden Tahmin Edin',
          explanation:
            'Bilmediğiniz bir kelime gördüğünüzde okumayı bırakmayın. Anlamını tahmin etmek için öncesindeki ve sonrasındaki kolay kelimelere bakın.',
          steps: [
            'Bilmediğiniz kelimenin altını çizin veya onu aklınızda işaretleyin.',
            'Hemen yanındaki kelimelere bakın (fiiller, yerler veya duygular).',
            'Cümleye uyup uymadığını görmek için basit bir anlam deneyin.',
          ],
          examples: [
            {
              en: 'The soup is delicious, so everyone asks for a second bowl.',
              tr: 'Çorba çok lezzetli, bu yüzden herkes ikinci bir kâse istiyor.',
            },
            {
              en: 'It is chilly today, so Maya puts on her thick coat and scarf.',
              tr: 'Bugün hava serin, bu yüzden Maya kalın montunu ve atkısını giyiyor.',
            },
          ],
        },
        {
          title: 'Küçük Zamirleri Geriye Doğru Takip Edin',
          explanation:
            'he, she, it ve they gibi kelimeler daha önceki bir cümlede geçen bir ismin yerini tutar. Kimi veya neyi karşıladıklarını kontrol etmek için her zaman bir önceki cümleye bakın.',
          steps: [
            'Cümledeki zamiri (he, she, it, they, we) daire içine alın.',
            'Hemen önceki cümleye bakın.',
            'Gerçek ismi bulmak için tekil/çoğul ve kişi/nesne uyumunu kontrol edin.',
          ],
          examples: [
            {
              en: 'Leo has a new bike. He rides it to school every sunny day.',
              tr: 'Leo\'nun yeni bir bisikleti var. Her güneşli gün onunla okula gider.',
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
          title: 'Ana Fikir',
          howToSpot:
            '"What is this paragraph mostly about?" veya "What is the main idea?" gibi soru köklerine bakın.',
          howToSolve:
            'Başlığı, ilk cümleyi ve son cümleyi kontrol edin. Yalnızca küçük bir ayrıntıyı değil, paragrafın tamamını kapsayan seçeneği işaretleyin.',
        },
        {
          type: 'detail',
          title: 'Ayrıntı (Belirli Bilgiler)',
          howToSpot:
            '"What", "Where", "When", "Who", "How many" veya "How much" sorularına bakın.',
          howToSolve:
            'Metindeki eşleşen anahtar kelimeyi veya sayıyı bulun. Yanlış seçenekler çoğu zaman küçük bir kelimeyi değiştirdiği için o cümlenin tamamını dikkatle okuyun.',
        },
        {
          type: 'vocabulary',
          title: 'Bağlamda Kelime Anlamı',
          howToSpot:
            '"What does the word \'...\' mean in the text?" veya "Which word is closest in meaning to \'...\'?" gibi soru köklerine bakın.',
          howToSolve:
            'Hedef kelimenin yerine her bir seçeneği cümleye koyun. Aynı anlamı koruyan ve mantıklı olan seçeneği seçin.',
        },
        {
          type: 'reference',
          title: 'Gönderim (Zamirler)',
          howToSpot:
            '"What does \'it\' / \'they\' / \'he\' / \'she\' refer to?" gibi sorulara bakın.',
          howToSolve:
            'Zamirden önceki cümleyi okuyun. Tek bir kişiye mi, tek bir nesneye mi, yoksa birden fazla kişiye/nesneye mi ihtiyacınız olduğunu kontrol edin.',
        },
        {
          type: 'true_false',
          title: 'Doğru / Yanlış İfadeler',
          howToSpot:
            '"Which sentence is TRUE?" veya "Which statement is FALSE according to the text?" gibi sorulara bakın.',
          howToSolve:
            'Her seçeneği paragrafla tek tek karşılaştırın. "never", "always", "only" gibi kelimelere ve yer değiştirilmiş sayılara veya isimlere dikkat edin.',
        },
      ],
      workedExample: {
        title: 'Sam\'in Cumartesi Pazarı',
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
          'Metinde "eight" ve "because/so" kelimelerini arayın. 3. cümlede şöyle diyor: "The market is busy at ten o\'clock, so Sam arrives early at eight." "so" bağlacı, sebebin (onda kalabalık olması) ardından gelen sonucu (sekizde varması) gösterir. Diğer seçenekler yanlıştır ya da metinde hiç geçmez.',
      },
      keyLinkers: [
        {
          word: 'and',
          role: 'Benzer bir fikir veya öğe ekler.',
          example: 'She drinks coffee and eats an egg every morning.',
          tr: 'Her sabah kahve içer ve bir yumurta yer.',
        },
        {
          word: 'but',
          role: 'Zıtlık veya karşıt bir fikir gösterir.',
          example: 'The room is small, but it is very sunny.',
          tr: 'Oda küçük ama çok güneşli.',
        },
        {
          word: 'because',
          role: 'Bir şeyin neden gerçekleştiğini açıklar.',
          example: 'He wears a jacket because the wind is cold.',
          tr: 'Rüzgâr soğuk olduğu için ceket giyiyor.',
        },
        {
          word: 'so',
          role: 'Bir şeyin sonucunu gösterir.',
          example: 'The bus is late, so Nina walks to work.',
          tr: 'Otobüs gecikti, bu yüzden Nina işe yürüyerek gidiyor.',
        },
        {
          word: 'first / then',
          role: 'Adımların veya olayların sırasını gösterir.',
          example: 'First, I wash the fruit. Then, I put it in a bowl.',
          tr: 'Önce meyveyi yıkarım. Sonra bir kâseye koyarım.',
        },
      ],
      commonTraps: [
        {
          trap: 'Sırf metinden bir kelimeyi tekrar ediyor diye seçeneği işaretlemek',
          wrongApproach:
            'Paragraftaki aynı kelimeyi görür görmez o seçeneği hemen işaretlemek.',
          rightApproach:
            'Anlamın gerçekten eşleşip eşleşmediğini kontrol etmek için hem metindeki hem de seçenekteki cümlenin tamamını okuyun.',
        },
        {
          trap: 'Sorudaki "NOT" veya "FALSE" kelimesini gözden kaçırmak',
          wrongApproach:
            'Hızlı okuyup gördüğünüz ilk doğru cümleyi seçmek.',
          rightApproach:
            'Seçeneklere bakmadan önce sorudaki NOT, FALSE veya EXCEPT gibi kelimelerin altını çizin.',
        },
        {
          trap: 'Bilmediğiniz ilk kelimede takılıp kalmak',
          wrongApproach:
            'Tek bir zor kelimeye takılıp paragrafın geri kalanını unutmak.',
          rightApproach:
            'Cümlenin sonuna kadar okumaya devam edin; yakındaki kolay kelimeler genellikle anlamı açıklar.',
        },
        {
          trap: 'Ana Fikir sorusunda küçük bir ayrıntıyı seçmek',
          wrongApproach:
            'Metnin yalnızca tek bir cümlesi için doğru olan seçeneği işaretlemek.',
          rightApproach:
            'Paragrafı başından sonuna kadar anlatan seçeneği tercih edin.',
        },
      ],
      proTips: [
        'Gözlerinizin ne arayacağını bilmesi için paragrafı okumadan önce soruyu okuyun.',
        'Sayıları, saatleri, haftanın günlerini ve isimleri iki kez kontrol edin; çeldiriciler çoğu zaman yalnızca bir tanesini değiştirir.',
        'Önce açıkça yanlış olan seçenekleri eleyin; A1 seviyesinde bile iki şıkkı çizmek doğru cevabı netleştirir.',
      ],
    },
  },
  A2: {
    title: 'A2 — Temel Seviye Okuma',
    shortDesc:
      'Çıkarım ve ayrıntı bulma becerilerini geliştiren anlaşılır günlük hikâyeler, e-postalar ve kısa makaleler.',
    lesson: {
      overview:
        'A2 seviyesinde okuma metinleri tek tek cümlelerin ötesine geçerek kısa hikâyelere, e-postalara, duyurulara ve günlük makalelere uzanır. Olayların sırasını takip etmeyi, zıtlık ve sebep-sonuç bağlaçlarını fark etmeyi ve doğrudan söylenmeyip ima edilen fikirleri anlamayı öğreneceksiniz. Zamirlerin kimi veya neyi karşıladığını kontrol etmeye kısa bir an ayırmak, daha uzun paragraflarda dikkatsizlik hatalarını önlemenize yardımcı olur.',
      strategies: [
        {
          title: 'Ön İzleme Yapın ve Ana Fikri Bulun',
          explanation:
            'Her kelimeyi yavaşça okumadan önce başlığa, ilk cümleye ve son cümleye göz atın. Bu üçü birlikte genellikle konuyu ve tüm paragrafın ana noktasını gösterir.',
          steps: [
            'Başlığı okuyun ve bunun ne tür bir metin olduğunu düşünün (e-posta, hikâye veya kısa makale).',
            'Ana kişiyi, yeri veya sorunu görmek için ilk cümleyi okuyun.',
            'Sonucu, tavsiyeyi veya kapanış duygusunu görmek için son cümleyi okuyun.',
            'Paragrafı kendi zihninizde beş ila sekiz basit kelimeyle özetleyin.',
          ],
          examples: [
            {
              en: 'Although the rain started early, our street market stayed open and raised enough money for the local library.',
              tr: 'Yağmur erken başlamasına rağmen mahalle pazarımız açık kaldı ve yerel kütüphane için yeterli para topladı.',
            },
            {
              en: 'I joined the weekend walking group to stay active, and I quickly made three good friends.',
              tr: 'Aktif kalmak için hafta sonu yürüyüş grubuna katıldım ve kısa sürede üç iyi arkadaş edindim.',
            },
          ],
        },
        {
          title: 'Bağlaçları ve Zaman Sırasını Takip Edin',
          explanation:
            'Kısa bağlantı kelimeleri yol işaretleri gibi çalışır. Zıtlık kelimeleri bir sürprizin veya değişikliğin geldiğini bildirirken zaman ve sonuç kelimeleri olayların nasıl bağlandığını gösterir.',
          steps: [
            'Cevaplar çoğu zaman hemen arkalarında yer aldığı için "however", "but" ve "although" gibi zıtlık kelimelerinin altını çizin.',
            'Eylemlerin sırasını net tutmak için "before", "after", "then" ve "while" gibi zaman kelimelerine dikkat edin.',
            'Bir sebebi sonucuna bağlamak için "so" ve "therefore" gibi sonuç kelimelerini kontrol edin.',
            'Kendinize cümlenin ikinci yarısının ilk yarıyla aynı yönde mi gittiğini yoksa onu değiştirdiğini mi sorun.',
          ],
          examples: [
            {
              en: 'The cafe was small and noisy; however, its warm soup brought customers back every week.',
              tr: 'Kafe küçük ve gürültülüydü; ancak sıcak çorbası müşterilerin her hafta geri gelmesini sağladı.',
            },
            {
              en: 'Before leaving the house, Omar downloaded the city map so he could find the museum without mobile data.',
              tr: 'Evden çıkmadan önce Omar, mobil veri olmadan müzeyi bulabilmek için şehir haritasını indirdi.',
            },
          ],
        },
        {
          title: 'Satır Aralarını Okuyun (Basit Çıkarım)',
          explanation:
            'Yazarlar her bilgiyi doğrudan söylemez. Metindeki iki net ipucunu birleştirerek bir duyguyu, sebebi veya olası bir eylemi güvenle anlayabilirsiniz.',
          steps: [
            'Eylemleri, fiyatları, hava durumunu veya tepkileri anlatan anahtar ipucu kelimelerini bulun.',
            '"Bu kişi bunu neden yaptı?" veya "Muhtemelen nasıl hissetti?" sorularını sorun.',
            'Tahmininizin yalnızca hayal gücünüzle değil, metinle güçlü biçimde desteklendiğini kontrol edin.',
            'Kanıt olmadan "always", "never" veya "everyone" gibi uç kelimeler ekleyen seçenekleri eleyin.',
          ],
          examples: [
            {
              en: 'Lina checked her watch twice and hurried to the platform, even though the bakery smelled wonderful.',
              tr: 'Lina fırın harika kokmasına rağmen saatine iki kez baktı ve perona doğru acele etti.',
            },
            {
              en: 'By the end of the lesson, not a single student had left their phone on the desk.',
              tr: 'Dersin sonunda hiçbir öğrenci telefonunu sıranın üzerinde bırakmamıştı.',
            },
          ],
        },
        {
          title: 'Zamirleri ve Eş Anlamlı İfadeleri İzleyin',
          explanation:
            'Sorular çoğu zaman parçadakinden farklı kelimeler kullanır ve paragraflar isimleri tekrarlamak yerine "it", "they", "this" veya "one" gibi zamirlerden yararlanır. Bunları doğru eşleştirmek yanlış seçimleri önler.',
          steps: [
            'Bir zamir gördüğünüzde eşleşen tekil veya çoğul ismi bulmak için hemen önceki cümleyi okuyun.',
            'Anlamın mantıklı kalıp kalmadığını görmek için ismi doğrudan cümlenin içine koyarak eşleşmenizi deneyin.',
            'Birebir aynı kelimeleri beklemek yerine seçeneklerde eş anlamlı veya daha basit ifadeler arayın.',
            'Bilmediğiniz bir kelimenin anlamını bağlamdan tahmin etmek için etrafındaki cümlenin tamamını okuyun.',
          ],
          examples: [
            {
              en: 'Maya borrowed two cookbooks from her aunt, and she returned them clean after a week.',
              tr: 'Maya teyzesinden iki yemek kitabı ödünç aldı ve bir hafta sonra onları temiz bir şekilde geri verdi.',
            },
            {
              en: 'The hotel was cozy, with soft lamps, thick blankets, and a small fireplace in the corner.',
              tr: 'Otel, yumuşak lambaları, kalın battaniyeleri ve köşedeki küçük şöminesiyle sıcacık ve rahattı.',
            },
          ],
        },
      ],
      questionTypeGuide: [
        {
          type: 'main_idea',
          title: 'Ana Fikir',
          howToSpot:
            'Sorular parçanın esas olarak ne hakkında olduğunu, en uygun başlığı veya temel mesajı sorar.',
          howToSolve:
            'İlk ve son cümleleri kontrol edin ve yalnızca küçük bir bilgiyi değil, paragrafın tamamını kapsayan seçeneği seçin.',
        },
        {
          type: 'detail',
          title: 'Belirli Ayrıntı',
          howToSpot:
            'Sorular açıkça belirtilen bir bilgiyi öğrenmek için who, what, when, where, why veya how kullanır.',
          howToSolve:
            'İsimleri, sayıları veya anahtar isimleri tarayın, eşleşen cümlenin tamamını okuyun ve farklı ifadelerle yeniden yazılmış (paraphrase) seçeneklere dikkat edin.',
        },
        {
          type: 'inference',
          title: 'Basit Çıkarım',
          howToSpot:
            'Sorularda "probably", "suggests", "implies" veya "can be understood" gibi ifadeler yer alır.',
          howToSolve:
            'Parçadaki iki ipucunu birleştirin ve kanıtlarla desteklenen en makul sonucu seçin.',
        },
        {
          type: 'vocabulary',
          title: 'Bağlamda Kelime Anlamı',
          howToSpot:
            'Sorular tek bir kelimeyi veya kısa ifadeyi tırnak içinde verir ve anlamca en yakın seçeneği sorar.',
          howToSolve:
            'Her seçeneği özgün cümlenin içine geri yerleştirin ve bağlamı doğal biçimde koruyan seçeneği seçin.',
        },
        {
          type: 'reference',
          title: 'Zamir Gönderimi',
          howToSpot:
            'Sorular "it", "they", "this", "them" veya "their" gibi bir kelimenin neye gönderme yaptığını sorar.',
          howToSolve:
            'Bir cümle geriye bakın, tekil/çoğul ve kişi/nesne uyumunu eşleştirin ve anlamın uyduğunu doğrulayın.',
        },
        {
          type: 'purpose',
          title: 'Yazarın Amacı',
          howToSpot:
            'Sorular yazarın e-postayı, hikâyeyi veya belirli bir cümleyi neden yazdığını sorar.',
          howToSolve:
            'Yazarın hedefini düşünün: davet etmek, uyarmak, açıklamak, karşılaştırmak, teşekkür etmek, önermek veya şikâyet etmek.',
        },
      ],
      workedExample: {
        title: 'Komşudan Bir E-posta',
        text: 'Hi Sam, I am writing to let you know about the street repair next Tuesday. Workers will close Oak Street from 8 a.m. to 3 p.m., so please move your car before breakfast. Although the noise may be annoying for a few hours, the new road will finally fix those deep holes near the school crossing. If you need help moving anything heavy, just knock on my door on Monday evening. Best, Nora.',
        textTr:
          'Merhaba Sam, gelecek salı yapılacak yol onarımını sana haber vermek için yazıyorum. İşçiler Oak Caddesi\'ni sabah 8\'den öğleden sonra 3\'e kadar kapatacak, bu yüzden lütfen arabanı kahvaltıdan önce kaldır. Gürültü birkaç saatliğine rahatsız edici olabilse de yeni yol sonunda okul geçidinin yakınındaki o derin çukurları düzeltecek. Ağır bir şey taşımak için yardıma ihtiyacın olursa pazartesi akşamı kapımı çalman yeterli. Sevgiler, Nora.',
        question: 'Why did Nora write this email to Sam?',
        options: [
          'To complain about the noise from the workers',
          'To warn him about the road closure and offer help',
          'To invite him to have breakfast on Tuesday morning',
          'To ask him to repair the holes near the school',
        ],
        answer: 'To warn him about the road closure and offer help',
        walkthrough:
          'Nora e-postaya "I am writing to let you know about the street repair next Tuesday" diyerek başlıyor ve Sam\'e kahvaltıdan önce arabasını kaldırmasını söylüyor. Sonlara doğru ise "If you need help moving anything heavy, just knock on my door." diye ekliyor. Gürültüden söz etse de şikâyet etmek temel amacı değildir. Onu kahvaltıya davet etmiyor ya da yolu tamir etmesini istemiyor; bu nedenle ikinci seçenek mesajının her iki bölümünü de eksiksiz yakalar.',
      },
      keyLinkers: [
        {
          word: 'however',
          role: 'Zıtlık — nokta veya noktalı virgülden sonra şaşırtıcı ya da karşıt bir fikir sunar',
          example: 'The bus arrived ten minutes late; however, we still reached the theater on time.',
          tr: 'Otobüs on dakika geç geldi; ancak yine de tiyatroya zamanında ulaştık.',
        },
        {
          word: 'although',
          role: 'Zıtlık — tek bir cümle içinde iki karşıt fikri birbirine bağlar',
          example: 'Although the jacket was expensive, David bought it because it lasted for years.',
          tr: 'Ceket pahalı olmasına rağmen David yıllarca dayandığı için onu satın aldı.',
        },
        {
          word: 'before / after',
          role: 'Zaman sırası — hangi eylemin önce, hangisinin sonra gerçekleştiğini gösterir',
          example: 'After finishing her shift at the hospital, Elena walked through the quiet park.',
          tr: 'Hastanedeki vardiyasını bitirdikten sonra Elena sessiz parkta yürüdü.',
        },
        {
          word: 'therefore / so',
          role: 'Sonuç — bir sebebi doğrudan mantıklı sonucuna bağlar',
          example: 'The library heater broke on Friday; therefore, the weekend club moved to Room B.',
          tr: 'Kütüphanenin ısıtıcısı cuma günü bozuldu; bu nedenle hafta sonu kulübü B Odası\'na taşındı.',
        },
        {
          word: 'for example',
          role: 'Örnekleme — genel bir noktayı açıklamak için somut bir örnek sunar',
          example: 'Many small steps save energy; for example, turning off lights in empty rooms helps a lot.',
          tr: 'Birçok küçük adım enerji tasarrufu sağlar; örneğin boş odalardaki ışıkları kapatmak çok işe yarar.',
        },
        {
          word: 'while',
          role: 'Eş zamanlılık veya zıtlık — birlikte gerçekleşen iki eylemi gösterir ya da iki şeyi karşılaştırır',
          example: 'While Tom washed the vegetables, his sister prepared the table for dinner.',
          tr: 'Tom sebzeleri yıkarken kız kardeşi akşam yemeği için masayı hazırladı.',
        },
      ],
      commonTraps: [
        {
          trap: 'Anlamsız Birebir Kelime Eşleştirmesi',
          wrongApproach:
            'Paragraftaki aynı ismi veya sayıyı tekrar ettiği için bir seçeneği hemen seçmek.',
          rightApproach:
            'Seçeneğin tamamını dikkatle okuyun; çeldiriciler çoğu zaman gerçek bir kelimeyi yanlış bir ilişki içinde yeniden kullanır.',
        },
        {
          trap: 'Ayrıntıyı Ana Fikirle Karıştırmak',
          wrongApproach:
            'Ana fikir sorusunda paragrafın ortasındaki doğru bir cümleyi cevap olarak seçmek.',
          rightApproach:
            'Seçeneğin tüm parçayı mı yoksa içindeki yalnızca küçük bir örneği mi anlattığını sorun.',
        },
        {
          trap: 'Çıkarımda Fazla İleri Gitmek',
          wrongApproach:
            'Parçada hiçbir ipucu olmasa bile gerçek hayatta olası görünen bir cevabı seçmek.',
          rightApproach:
            'Cevabı işaretlemeden önce tahmininizi destekleyen cümleyi parmağınızla gösterin.',
        },
        {
          trap: 'Olumsuzluk ve Küçük Kelimeleri Kaçırmak',
          wrongApproach:
            'Hızlı okuyup "not", "except", "only", "before" veya "after" kelimelerini atlamak.',
          rightApproach:
            'Küçük sınırlayıcı kelimelerde duraklayın ve metindeki zaman sırasını bir kez daha kontrol edin.',
        },
      ],
      proTips: [
        'Cevapladığınız her soru için paragrafın içindeki kısa bir kanıtın altını çizin.',
        'E-postalarda ve duyurularda her zaman göndereni, alıcıyı, tarihi ve hangi eylemin istendiğini kontrol edin.',
        'İki seçenek birbirine yakın görünüyorsa yalnızca aralarında farklı olan kelimeleri parçayla karşılaştırın.',
      ],
    },
  },
  B1: {
    title: 'B1 — Orta Seviye Okuma',
    shortDesc:
      'Çıkarım, amaç, üslup ve bağlamda kelime becerilerini geliştiren bağlantılı makaleler ve anlatılar.',
    lesson: {
      overview:
        'B1 seviyesinde okuma yalnızca tek tek bilgileri bulmaktan çıkıp fikirlerin bir paragraf boyunca nasıl bağlandığını takip etmeye dönüşür. Yazarın nedenleri ima ettiği, bağlaçlarla yön değiştirdiği veya kelime seçimiyle bir tutum sergilediği kısa makaleler, açıklamalar ve görüş içeren betimlemelerle karşılaşacaksınız. B1 okumada ustalaşmak, cevabı seçmeden önce hızlı yapısal taramayı dikkatli kanıt kontrolüyle birleştirmeyi gerektirir.',
      strategies: [
        {
          title: 'Cevaplamadan Önce Paragraf Akışını Haritalandırın',
          explanation:
            'Çoğu B1 paragrafı öngörülebilir bir yay izler: bir konu cümlesi fikri tanıtır, destekleyici cümleler onu açıklar veya karşıtlık kurar ve kapanış cümlesi bir sonuç ya da değerlendirme sunar. Bu haritayı görmek her sorunun nereye işaret ettiğini hızla bulmanızı sağlar.',
          steps: [
            'Ana konuyu yakalamak için ilk cümleyi yakından okuyun.',
            'nevertheless, whereas ve as a result gibi zıtlık ve sonuç bağlaçlarını daire içine alın veya fark edin.',
            'Son cümledeki temel yön değişimini ya da sonucu vurgulayın.',
          ],
          examples: [
            {
              en: 'Many commuters disliked the bike lane at first; nevertheless, traffic delays dropped within three months.',
              tr: 'Birçok yolcu ilk başta bisiklet şeridini sevmedi; buna rağmen üç ay içinde trafik gecikmeleri azaldı.',
            },
            {
              en: 'Because the study followed only fifty students, the researchers advised against drawing broad conclusions.',
              tr: 'Çalışma yalnızca elli öğrenciyi izlediği için araştırmacılar geniş çıkarımlar yapılmamasını tavsiye etti.',
            },
          ],
        },
        {
          title: 'Gerçekleri Makul Çıkarımlardan Ayırın',
          explanation:
            'Çıkarım soruları kelimesi kelimesine yazılmadan güçlü biçimde ima edilen şeyi sorar. Geçerli bir çıkarım kişisel görüşe veya aşırı iddialara sıçramak yerine metindeki bir ipucuna sıkı sıkıya bağlı kalır.',
          steps: [
            'Soru köküyle doğrudan bağlantı kuran cümleyi bulun.',
            'O cümle doğruysa mantıken başka neyin doğru olması gerektiğini sorun.',
            'Yeni bilgiler ekleyen veya destek olmadan always, never ya da completely gibi kelimeler kullanan seçenekleri eleyin.',
          ],
          examples: [
            {
              en: 'The museum extended its Friday hours after queues stretched around the block for four straight weeks.',
              tr: 'Kuyruklar dört hafta üst üste binanın etrafını sarınca müze cuma akşamı saatlerini uzattı.',
            },
            {
              en: 'In fact, several local cafés reported higher evening sales once the new timetable began.',
              tr: 'Aslında yeni saatler başlayınca birkaç yerel kafe akşam satışlarının arttığını bildirdi.',
            },
          ],
        },
        {
          title: 'Bilmediğiniz Kelimeleri Çözmek İçin Bağlam İpuçlarını Kullanın',
          explanation:
            'Bir B1 makalesinin ne anlattığını kavrayabilmek için her kelimeyi bilmeniz gerekmez. Yazarlar yeni terimleri çoğu zaman hemen yanındaki tanımlar, örnekler, zıtlıklar veya sebep-sonuç ipuçlarıyla açıklar.',
          steps: [
            'Hedef kelimeyi içeren cümlenin tamamını ve hemen öncesindeki ya da sonrasındaki cümleyi okuyun.',
            'Bir bağlacın benzerlik mi (in addition, in fact) yoksa zıtlık mı (whereas, despite) bildirdiğini kontrol edin.',
            'Hem anlamı hem üslubu hangisinin koruduğunu görmek için her seçeneği özgün cümlenin içine geri koyun.',
          ],
          examples: [
            {
              en: 'Unlike fragile glass bottles, the new steel containers remain intact after repeated drops.',
              tr: 'Kırılgan cam şişelerin aksine yeni çelik kaplar tekrar tekrar düşürüldükten sonra sağlam kalır.',
            },
            {
              en: 'As a result of the sudden drought, farmers switched to hardy crops that need minimal irrigation.',
              tr: 'Ani kuraklığın sonucunda çiftçiler çok az sulama gerektiren dayanıklı ürünlere yöneldi.',
            },
          ],
        },
        {
          title: 'Yazarın Amacı ve Üslubu İçin Okuyun',
          explanation:
            'B1 seviyesinde yazarlar tarafsız veri aktarmaktan fazlasını yapar; teşvik eder, uyarır, karşılaştırır veya değerlendirir. Paragrafın neden yazıldığını ve yazarın nasıl hissettiğini anlamak için sıfatlara, kip fiillerine ve değerlendirici zarflara dikkat edin.',
          steps: [
            'promising, risky, surprising, practical veya disappointing gibi değerlendirici kelimeleri tarayın.',
            'Yazarın okuyucunun metinden sonra ne düşünmesini, hissetmesini veya yapmasını istediğini sorun.',
            'Cevabı yazarın dilinin gücüyle eşleştirin; temkinli övgü körü körüne bir coşku değildir.',
          ],
          examples: [
            {
              en: 'Although the app saves time, learners should still practice speaking with real people.',
              tr: 'Uygulama zaman kazandırsa da öğrenciler yine de gerçek insanlarla konuşma pratiği yapmalıdır.',
            },
            {
              en: 'Despite early doubts, the neighborhood tool library quickly became a model for nearby towns.',
              tr: 'Başlangıçtaki şüphelere rağmen mahalle alet kütüphanesi kısa sürede komşu kasabalar için örnek oldu.',
            },
          ],
        },
      ],
      questionTypeGuide: [
        {
          type: 'main_idea',
          title: 'Ana Fikir',
          howToSpot:
            'Sorular paragrafın esas olarak ne hakkında olduğunu, merkezi mesajını veya en uygun başlığını sorar.',
          howToSolve:
            'Açılış cümlesindeki konuyu metnin geri kalanında geliştirilen ana noktayla birleştirin. Çok dar (tek bir örnek) veya çok geniş seçenekleri eleyin.',
        },
        {
          type: 'detail',
          title: 'Belirli Ayrıntı',
          howToSpot:
            'Sorular paragrafa göre ne olduğunu, bir şeyin neden yaşandığını veya hangi bilginin anıldığını sorar.',
          howToSolve:
            'Sorudaki anahtar kelimeleri veya eş anlamlılarını tarayın, eşleşen cümlenin tamamını dikkatle okuyun ve isimleri, sayıları, nedenleri ve koşulları doğrulayın.',
        },
        {
          type: 'inference',
          title: 'Çıkarım',
          howToSpot:
            'Sorularda infer, suggest, imply veya most likely conclude gibi fiiller yer alır.',
          howToSolve:
            'İpucu cümlesini bulun ve belirtilmemiş varsayımlar ya da aşırı kesin ifadeler eklemeden ondan çıkan en güvenli mantıksal adımı seçin.',
        },
        {
          type: 'vocabulary',
          title: 'Bağlamda Kelime Anlamı',
          howToSpot:
            'Sorular bir kelimeyi veya kısa ifadeyi alıntılar ve anlamca en yakın olanı sorar.',
          howToSolve:
            'Cümleyle çelişiyorsa kelimenin temel sözlük anlamını göz ardı edin. Anlamı, dil bilgisini ve üslubu doğrulamak için her seçeneği özgün boşlukta deneyin.',
        },
        {
          type: 'purpose',
          title: 'Yazarın Amacı',
          howToSpot:
            'Sorular yazarın bir ayrıntıyı neden andığını, neden bir örnek verdiğini veya paragrafı neden yazdığını sorar.',
          howToSolve:
            'Cümlenin ne söylediğinden bir adım geri çekilip hangi işi gördüğünü sorun: bir sorun mu tanıtıyor, kanıt mı sunuyor, iki görüşü mü karşılaştırıyor, yoksa okuyucuyu mu uyarıyor?',
        },
        {
          type: 'tone',
          title: 'Yazarın Üslubu ve Tutumu',
          howToSpot:
            'Sorular yazarın konuya karşı üslubunu, tutumunu veya duygusunu sorar.',
          howToSolve:
            'Olumlu, olumsuz ve temkinli ifadeleri (perhaps, partly, encouraging veya worrying gibi) toplayın. Genel dengeye uyan sıfatı seçin.',
        },
      ],
      workedExample: {
        title: 'Kentsel Cep Parkları',
        text: 'Over the past decade, several crowded cities have transformed unused parking spaces and narrow alleys into pocket parks. Although these green corners are rarely larger than a tennis court, planners report that residents pause there to read, eat lunch, and chat with neighbors. In addition, the trees and shrubs cool surrounding pavements during hot summers and absorb heavy rainwater after storms. Critics sometimes argue that such tiny sites cannot solve major environmental problems; nevertheless, most city councils continue funding them because they visibly improve daily life at a modest cost.',
        textTr:
          'Son on yılda birçok kalabalık şehir, kullanılmayan otopark alanlarını ve dar sokak aralarını cep parklarına dönüştürdü. Bu yeşil köşeler nadiren bir tenis kortundan büyük olsa da şehir plancıları, sakinlerin burada kitap okumak, öğle yemeği yemek ve komşularıyla sohbet etmek için durakladığını bildiriyor. Buna ek olarak ağaçlar ve çalılar sıcak yazlarda çevredeki kaldırımları serinletiyor ve fırtınalardan sonra yoğun yağmur suyunu emiyor. Eleştirmenler bazen bu kadar küçük alanların büyük çevre sorunlarını çözemeyeceğini savunuyor; buna rağmen çoğu belediye meclisi, mütevazı bir maliyetle günlük yaşamı gözle görülür biçimde iyileştirdikleri için bu parkları finanse etmeye devam ediyor.',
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
          'Son cümlede "Critics" kelimesini bularak başlayın. Yan cümle onların itirazını dile getiriyor ("cannot solve major environmental problems"); hemen ardından gelen "nevertheless" zıtlık bağlacı ise belediye meclislerinin bu parkları fonlamayı sürdürme gerekçesini sunuyor ("they visibly improve daily life at a modest cost"). Yazar cep parklarını reddetmek için eleştirmenlere katılmıyor; aksine, daha güçlü pratik faydayı vermeden önce dengeli bir bakış sunmak için makul bir sınırlılığı kabul ediyor. İsraf edilen paradan, isteksiz sakinlerden veya tenis kortlarının değiştirilmesinden söz eden seçenekler metinle çelişiyor; son seçenek ise eleştirmenlerin söylediğini abartıyor.',
      },
      keyLinkers: [
        {
          word: 'nevertheless',
          role: 'Zıtlık / Ödün verme',
          example: 'The climb was exhausting; nevertheless, every hiker smiled at the summit view.',
          tr: 'Tırmanış çok yorucuydu; buna rağmen her yürüyüşçü zirve manzarasına gülümsedi.',
        },
        {
          word: 'in addition',
          role: 'Ekleme',
          example: 'The library lends books for free. In addition, it hosts weekly coding workshops.',
          tr: 'Kütüphane kitapları ücretsiz ödünç veriyor. Buna ek olarak haftalık kodlama atölyeleri düzenliyor.',
        },
        {
          word: 'as a result',
          role: 'Sebep ve Sonuç',
          example: 'Bus fares were reduced by half; as a result, passenger numbers grew sharply.',
          tr: 'Otobüs ücretleri yarı yarıya düşürüldü; sonuç olarak yolcu sayısı hızla arttı.',
        },
        {
          word: 'whereas',
          role: 'Doğrudan Karşılaştırma / Zıtlık',
          example: 'Northern districts receive heavy snow, whereas coastal towns stay mild all winter.',
          tr: 'Kuzey ilçeleri yoğun kar alırken kıyı kasabaları tüm kış ılıman kalıyor.',
        },
        {
          word: 'despite',
          role: 'İsim öbeğinden önce zıtlık',
          example: 'Despite the light rain, the outdoor concert attracted hundreds of listeners.',
          tr: 'Hafif yağmura rağmen açık hava konseri yüzlerce dinleyiciyi çekti.',
        },
        {
          word: 'in fact',
          role: 'Vurgu / Açıklığa kavuşturma',
          example: 'She was not nervous before the talk; in fact, she looked forward to the questions.',
          tr: 'Konuşmadan önce gergin değildi; aslında soruları dört gözle bekliyordu.',
        },
      ],
      commonTraps: [
        {
          trap: 'Anlamdan Kopuk Kelime Eşleştirmesi',
          wrongApproach:
            'Sırf paragraftaki kelimeleri birebir tekrar ettiği için bir seçeneği işaretlemek.',
          rightApproach:
            'Seçeneğin aynı özneyi, ilişkiyi ve koşulu koruyup korumadığını kontrol edin; yanlış cevaplar çoğu zaman tekrar edilen kelimeleri yanlış bir iddiaya dönüştürür.',
        },
        {
          trap: 'Aşırı Kesin İfadeler',
          wrongApproach:
            'Metin temkinli bir dil kullanırken always, never, only, completely veya impossible içeren seçenekleri seçmek.',
          rightApproach:
            'İddianın gücünü karşılaştırın: B1 yazarları genellikle often, some, may, tend to veya partly gibi yumuşatıcı ifadeler kullanır.',
        },
        {
          trap: 'Yarısı Doğru Seçenekler',
          wrongApproach:
            'Seçeneğin ilk yarısı doğru görünür görünmez okumayı bırakmak.',
          rightApproach:
            'Seçeneğin her kelimesini sonuna kadar okuyun. Eklenen tek bir yanlış ayrıntı tüm şıkkı yanlış yapar.',
        },
        {
          trap: 'Dış Bilgi Eklemek',
          wrongApproach:
            'Parçanın söylediğinden ziyade gerçek dünyada doğru görünen bilgiye göre cevaplamak.',
          rightApproach:
            'Her cevabı paragrafın içindeki açık ve doğrudan bir ipucuyla doğrulayın.',
        },
      ],
      proTips: [
        'Gözlerinizin hemen ilgili cümleyi yakalaması için paragrafı yeniden okumadan önce soru kökünü okuyun.',
        'Kelime sorularında zıtlık veya örnek sinyalleri için hedef kelimenin hemen öncesindeki ve sonrasındaki kelimeleri mutlaka kontrol edin.',
        'İki seçenek arasında kaldığınızda hangisinin yazılı kanıtın ötesinde daha az ek varsayım gerektirdiğini sorun.',
        'it, this, these ve "such ideas" gibi zamirlere özel dikkat gösterin; gönderim ve çıkarım sorularının test ettiği tam bağlantı çoğu zaman bunların ardında gizlidir.',
      ],
    },
  },
  B2: {
    title: 'B2 — Orta Üstü Seviye Okuma',
    shortDesc:
      'Yazar tutumuna, ima edilen iddialara ve ince ifadelere odaklanan analitik denemeler ve raporlar.',
    lesson: {
      overview:
        'B2 seviyesinde okuma, açık bilgileri bulmanın ötesine geçerek yazarın nasıl argüman kurduğunu, iddiaları nasıl sınırladığını ve okuyucu beklentilerini nasıl şekillendirdiğini değerlendirmeye yönelir. Parçalar çoğu zaman yaygın bir görüşü ortaya koyduktan sonra onu temkinli ifadeler, ince zıtlıklar ve kesin akademik sözcüklerle inceltir ya da çürütür. Güçlü B2 okuyucuları hem ana akıl yürütme çizgisini hem de tutumu, kapsamı ve mantıksal ilerleyişi gösteren sinyalleri takip eder.',
      strategies: [
        {
          title: 'İddia, Kanıt ve Ödün Vermeyi Ayırın',
          explanation:
            'Orta üstü denemeler baştan sona tek bir görüşü nadiren doğrudan sıralar. Yazarlar çoğu zaman merkezî argümanlarını sunmadan önce kısmi bir doğruyu kabul eder; bu yüzden hangi cümleciğin yazarın gerçek duruşunu taşıdığını ve hangisinin yalnızca karşıt görüşü tanıdığını ayırt etmelisiniz.',
          steps: [
            '"albeit", "while", "admittedly" ve "even though" gibi ödün verme bağlaçlarını daire içine alın.',
            'Her cümleyi zihninizde arka plan, karşı görüş, ana iddia veya destekleyici kanıt olarak etiketleyin.',
            'Ana fikir veya tutum sorularını yanıtlarken bir zıtlık dönüşünden sonra gelen ana cümleciğe öncelik verin.',
          ],
          examples: [
            {
              en: 'Although digital maps eliminate the need to fold bulky paper sheets, they can weaken our intuitive sense of neighborhood layout.',
              tr: 'Dijital haritalar hacimli kâğıt haritaları katlama ihtiyacını ortadan kaldırsa da mahalle düzenine dair sezgisel algımızı zayıflatabilir.',
            },
            {
              en: 'The reform reduced administrative delays; nonetheless, frontline staff reported heavier caseloads within six months.',
              tr: 'Reform idari gecikmeleri azalttı; buna rağmen sahadaki personel altı ay içinde daha ağır iş yükü bildirdi.',
            },
          ],
        },
        {
          title: 'Temkinli İfadeleri ve Yazar Tutumunu Çözümleyin',
          explanation:
            'Analitik yazarlar sağlam kanıtları olmadıkça genellemeci iddialardan kaçınır. "may", "tends to", "ostensibly", "argues" ve "remains debatable" gibi kip fiilleri, zarflar ve aktarma fiilleri yazarın bir görüşü ne kadar güçlü benimsediğini gösterir.',
          steps: [
            'Yazarın bir iddiayı başkasına mı atfettiğine ("critics contend") yoksa doğrudan kendi mi savunduğuna dikkat edin.',
            '"largely", "occasionally", "under certain conditions" veya "scarcely" gibi niteleyicileri vurgulayın.',
            'Temkinli bir ifadeyi mutlak bir kurala ("always", "proves", "never") dönüştüren seçenekleri eleyin.',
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
          title: 'Eşdizim ve Zıtlıktan Anlam Çıkarın',
          explanation:
            'Tanımadığınız bir B2 kelimesi veya deyimiyle karşılaştığınızda nadir sözlük tanımlarını ezberlemekten çok, rastgele tahminden kaçınmak önemlidir. Kelimenin cümledeki tam işlevini daraltmak için çevredeki üsluba, paralel ifadelere ve yapısal zıtlığa bakın.',
          steps: [
            'Hedef kelimeyi bir boşlukla değiştirin ve hemen öncesindeki ve sonrasındaki cümleleri okuyun.',
            'Bir bağlacın benzerlik mi (olumlu/olumsuz uyum) yoksa karşıtlık mı (ters yönlü anlam) bildirdiğini kontrol edin.',
            'Hem anlam hem dil bilgisi uyumunu doğrulamak için her seçeneği özgün cümlenin içine geri koyun.',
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
          title: 'Bağdaşıklığı ve Gönderim Zincirlerini İzleyin',
          explanation:
            'Yoğun paragraflar karmaşık fikirleri "this shift", "such reluctance" veya "the latter" gibi kısa etiketlere sıkıştırır. Bu geriye dönük bağlantıları takip etmek sebep-sonuç ilişkisini kaybetmemenizi sağlar ve mantıksal devam sorularını kolaylaştırır.',
          steps: [
            '"this", "these", "such" veya "its" gördüğünüzde durun ve özetlediği tam ifadeyi adlandırın.',
            'Bir sınırlılık, öneri veya yeni bir soruyla bitip bitmediğini görmek için paragrafın son cümlesine bakın.',
            'O kapanış cümlesinin belirlediği hem konuya hem de mantıksal yöne uyan devam seçeneklerini seçin.',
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
          title: 'Ana Fikir ve Merkezî İddia',
          howToSpot:
            'Sorular paragrafın "central point", "primary argument", "best title" veya "overall focus" değerini sorar.',
          howToSolve:
            'Açılış çerçevesini ve kapanış dönüşünü sentezleyin. Yalnızca tek bir örnek olan ya da iddiayı metnin ötesine genişleten seçenekleri eleyin.',
        },
        {
          type: 'inference',
          title: 'Örtük Anlam ve Çıkarım',
          howToSpot:
            '"suggests", "implies", "can be inferred" veya "most likely agrees" gibi fiillere bakın.',
          howToSolve:
            'Dış varsayımlar eklemeden belirtilmiş iki bilgiyi birleştirin. Doğru cevap birebir kopyalanmak yerine farklı sözcüklerle ifade edilse de mantıken desteklenmelidir.',
        },
        {
          type: 'vocabulary',
          title: 'Bağlamda Kelime ve İnce Anlam',
          howToSpot:
            'Sorular bir kelimeyi veya kısa ifadeyi alıntılayıp parçada neyi "most closely means" veya "conveys" diye sorar.',
          howToSolve:
            'Her seçeneği cümleye geri yerleştirin. Temel sözlük anlamının önüne geçen yaygın ikincil anlamlara dikkat edin.',
        },
        {
          type: 'purpose',
          title: 'Sözbilimsel Amaç',
          howToSpot:
            'Sorular "Why does the author mention...?" veya "What is the function of the sentence about...?" diye sorar.',
          howToSolve:
            'Hedef ayrıntıdan hemen önceki cümleyi okuyun. Her seçenekteki eylem fiiline odaklanın (örneklemek, sorgulamak, sınırlandırmak, kabul etmek, karşıtlık kurmak).',
        },
        {
          type: 'tone',
          title: 'Yazarın Tutumu ve Üslubu',
          howToSpot:
            '"attitude toward", "tone of the passage" ifadelerine veya "cautious", "skeptical", "pragmatic" ya da "dismissive" gibi sıfatlara bakın.',
          howToSolve:
            'Değerlendirici sıfatları, zarfları ve temkinli ifadeleri toplayın. Ölçülü şüpheciliği açık düşmanlıktan, temkinli iyimserliği ise kör övgüden ayırt edin.',
        },
        {
          type: 'true_false',
          title: 'İfade Doğrulama (Doğru / Doğru Değil)',
          howToSpot:
            'Sorular hangi ifadenin "is supported", "is NOT supported" veya "contradicts the paragraph" olduğunu sorar.',
          howToSolve:
            'Her ayrıntıyı bağımsız doğrulayın: özne, miktar, zaman aralığı, sebep-sonuç yönü ve kesinlik derecesi. Tek bir değiştirilmiş nicelik belirteci çeldiriciyi bozar.',
        },
        {
          type: 'logical_next',
          title: 'Mantıksal Devam',
          howToSpot:
            'Sorular paragrafın "would most logically discuss next" neyi ele alacağını veya hangi cümlenin "best follows" olduğunu sorar.',
          howToSolve:
            'Seçiminizi son cümleye dayandırın. Bir sorun tanıtılıyorsa tepkiler veya ödünleşimler; ikinci bir etken anılıyorsa o etkenin açımlanmasını bekleyin.',
        },
      ],
      workedExample: {
        title: 'İş Yeri Ölçütlerinin Sınırları',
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
          '2. cümledeki ödün vermeye dikkat edin: "Clear numbers do curb personal favoritism, albeit only for tasks that can be counted reliably." Bu ifade topyekûn reddi (C ve E seçenekleri) eler. 3. cümle istenmeyen davranışsal kaymayı açıklar (rehberlik ve risk raporlamasının ihmal edilmesi) ve "Consequently" dengeli eleştiriyi mühürler. A seçeneği "every form of unfairness" diyerek faydayı abartır, D seçeneği ise ilgisiz bir koşul uydurur. Yalnızca B seçeneği hem kabul edilen artıyı hem de istenmeyen bedeli birlikte yansıtır.',
      },
      keyLinkers: [
        {
          word: 'nonetheless',
          role: 'Güçlü ödün verme / zıtlık',
          example:
            'The bridge retrofit exceeded its original budget; nonetheless, engineers rated it vital for seismic safety.',
          tr: 'Köprü güçlendirme çalışması başlangıç bütçesini aştı; buna rağmen mühendisler bunu deprem güvenliği açısından hayati değerlendirdi.',
        },
        {
          word: 'consequently',
          role: 'Mantıksal sonuç / etki',
          example:
            'Ticket prices doubled overnight; consequently, off-peak ridership fell by nearly a third.',
          tr: 'Bilet fiyatları bir gecede iki katına çıktı; dolayısıyla yoğun olmayan saatlerdeki yolcu sayısı neredeyse üçte bir düştü.',
        },
        {
          word: 'conversely',
          role: 'Ayna görüntüsü gibi karşıtlık',
          example:
            'Compact cities shorten average commutes; conversely, sprawling suburbs force residents to rely heavily on private cars.',
          tr: 'Kompakt şehirler ortalama işe gidip gelme sürelerini kısaltır; tersine, yayılmış banliyöler sakinleri özel araçlara büyük ölçüde bağımlı kılar.',
        },
        {
          word: 'moreover',
          role: 'Destekleyici ek argüman',
          example:
            'Street trees cool sidewalks during heatwaves; moreover, their roots help absorb sudden stormwater runoff.',
          tr: 'Sokak ağaçları sıcak hava dalgalarında kaldırımları serinletir; üstelik kökleri ani yağmur suyu akışını emmeye yardımcı olur.',
        },
        {
          word: 'by contrast',
          role: 'İki grup veya durum arasında keskin karşılaştırma',
          example:
            'Print subscribers tend to read full investigations; by contrast, social-media visitors often stop at the headline.',
          tr: 'Basılı yayın aboneleri araştırmaların tamamını okuma eğilimindedir; buna karşılık sosyal medya ziyaretçileri çoğu zaman başlıkta durur.',
        },
        {
          word: 'albeit',
          role: 'Daraltıcı ödün verme ("... olsa da / ... ile sınırlı olmakla birlikte")',
          example:
            'The treaty lowered industrial emissions, albeit far more slowly than climate scientists had urged.',
          tr: 'Antlaşma endüstriyel emisyonları düşürdü; gerçi bu iklim bilimcilerin çağrılarından çok daha yavaş gerçekleşti.',
        },
      ],
      commonTraps: [
        {
          trap: 'Aşırı Kesin Dil Çarpıtması',
          wrongApproach:
            'Konu kelimeleriyle eşleştiği için "always", "never", "solely" veya "completely" içeren bir seçeneği işaretlemek.',
          rightApproach:
            'Yazarın ifadesinin gücünü kontrol edin. B2 parçaları noktalarını genellikle "often", "tend to", "partially" veya "can" ile yumuşatır.',
        },
        {
          trap: 'Mantık Olmadan Kelime Avcılığı',
          wrongApproach:
            'Doğrudan paragraftan alınmış nadir ifadeleri tekrar ettiği için bir cevabı seçmek.',
          rightApproach:
            'Doğru B2 cevaplarının fikri farklı sözcüklerle yeniden kurmasını bekleyin; çeldiriciler ise çoğu zaman birebir kelimeleri tersine çevrilmiş veya çarpıtılmış bir iddiada yeniden kullanır.',
        },
        {
          trap: 'Karşı Argümanı Yazarın Görüşüyle Karıştırmak',
          wrongApproach:
            '"critics argue" veya "many assume" ile tanıtılan bir görüşü yazarın kendi sonucu sanmak.',
          rightApproach:
            'Bir sonraki cümlenin alıntılanan inancı onaylayıp onaylamadığını, inceltip inceltmediğini ya da çürütüp çürütmediğini her zaman doğrulayın.',
        },
        {
          trap: 'Dış Bilgiden Aşırı Çıkarım Yapmak',
          wrongApproach:
            'Parça hiç ima etmese bile gerçek hayatta doğru hissettiren olgusal olarak makul bir ifadeyi seçmek.',
          rightApproach:
            'Paragraftaki hangi kesin cümlenin bu sonucu zorunlu kıldığını sorun; hiçbiri kılmıyorsa seçeneği eleyin.',
        },
      ],
      proTips: [
        'Hızlı bir zihin haritası kurmak için sorulara dokunmadan önce ilk cümleyi, son cümleyi ve her zıtlık bağlacını okuyun.',
        'Üslup sorularında, parça gerçekten o yoğunluğu taşımıyorsa "furious" veya "ecstatic" gibi duygusal açıdan aşırı sıfatları eleyin.',
        'Her "NOT" veya "EXCEPT" sorusunu, yanlış seçeneklerin her birini metindeki destekleyici ifadesiyle birebir eşleştirerek doğrulayın.',
        'Bir cümle yoğun veya soyut geldiğinde zamirlerin karşıladığı kavramları ("it", "they", "this tendency") kontrol etmek için fazladan on saniye ayırın.',
      ],
    },
  },
  C1: {
    title: 'C1 — İleri Seviye Okuma',
    shortDesc:
      'Sözbilimsel kavrayış, temkinli dil analizi ve incelikli çıkarım gerektiren akademik ve gazetecilik metinleri.',
    lesson: {
      overview:
        'C1 seviyesinde anlama, açıkça belirtilen olguları bulmanın çok ötesine geçer: yazarın iddiaları nasıl sınırlandırdığını, rakip bakış açılarını nasıl müzakere ettiğini ve ince kelime seçimleriyle tutumunu nasıl hissettirdiğini izlemeniz gerekir. Akademik ve gazetecilik alanında yazanlar keskin yargılar yerine düzenli olarak temkinli dil, ödün verme ve adlaştırmaya başvurur. Bu sözbilimsel mekanizmalara hâkim olmak, bir metnin ihtiyatla ima ettiği şeyle çeldiricilerin abarttığı şeyi birbirinden ayırmanızı sağlar.',
      strategies: [
        {
          title: 'Temkinli İfadeleri ve Epistemik Gücü Denetleyin',
          explanation:
            'İleri seviye yazarlar yerleşik bir aksiyoma atıfta bulunmadıkça nadiren mutlak kesinlik iddia eder. Kip fiilleri, zarflar ve aktarma fiilleri yazarın bir önermeyi ne kadar kararlı benimsediğini ayarlar; bu yüzden parçanın kesinlik düzeyini seçenekle eşleştirmek abartma tuzaklarının çoğunu eler.',
          steps: [
            'tends to, arguably, appears to, remains provisional ve largely gibi yumuşatıcı ifadelerin altını çizin.',
            'Bir iddianın doğrudan yazar tarafından mı dile getirildiğine yoksa üçüncü bir tarafa mı atfedildiğine (critics contend, proponents insist) dikkat edin.',
            'Metin ihtiyatlı bir dil kullanırken invariably, proves beyond doubt veya solely gibi mutlak ifadeler içeren seçenekleri eleyin.',
            'Görünürdeki bir onayın, ardından gelen bir sınırlandırma cümleciğiyle aslında yumuşatılıp yumuşatılmadığını doğrulayın.',
          ],
          examples: [
            {
              en: 'The intervention appears to dampen short-term volatility, though its distributional effects remain contested.',
              tr: 'Müdahale kısa vadeli oynaklığı azaltıyor gibi görünse de bölüşüme dair etkileri tartışmalı olmaya devam etmektedir.',
            },
            {
              en: 'Proponents herald the statute as transformative; empirical audits, however, yield a decidedly more modest verdict.',
              tr: 'Savunucular yasayı dönüştürücü olarak överken ampirik denetimler belirgin biçimde daha mütevazı bir sonuç ortaya koymaktadır.',
            },
          ],
        },
        {
          title: 'Ödün Verme ve Eksen Değiştirme Mimarisi Çıkarın',
          explanation:
            'C1 paragrafları yazarın asıl tezini sunmadan önce çoğu zaman karşıt bir argümanın bir bölümünü kabul eder. Ödünleyici girişi ana iddiayla karıştıran okuyucular, yalnızca geride bırakılan öncülü yakalayan ama doğru gibi görünen çeldiricilere sık sık kanar.',
          steps: [
            'notwithstanding, albeit, granted that, while it is true that ve ostensibly gibi ödün verme yapılarını bulun.',
            'Kabul edilen yan cümleyi arka plan veya karşı nokta olarak etiketleyin, ardından dönüm noktasını (yet, nonetheless, however, paradoxically) saptayın.',
            'Dönüm noktasından sonra gelen cümleciği yazarın birincil vurgusu sayın ve paragrafın yönünü nasıl yeniden şekillendirdiğini kontrol edin.',
            'Amaç sorularını yalnızca kabul edilen cümlenin içeriğine değil, bütün dönüşün işlevine göre sınayın.',
          ],
          examples: [
            {
              en: 'Notwithstanding its formidable computational cost, the model outperforms classical baselines insofar as it captures rare boundary events.',
              tr: 'Yüksek hesaplama maliyetine rağmen model, nadir sınır olaylarını yakaladığı ölçüde klasik referans yöntemlerini geride bırakmaktadır.',
            },
            {
              en: 'Ostensibly a neutral efficiency audit, the report quietly reframes civic maintenance as a luxury expenditure.',
              tr: 'Görünüşte tarafsız bir verimlilik denetimi olan rapor, kamusal bakımı sessizce lüks bir harcama olarak yeniden çerçevelemektedir.',
            },
          ],
        },
        {
          title: 'Adlaştırmaları ve Kapsayıcı Gönderimleri Çözün',
          explanation:
            'Akademik düzyazı bütün yan cümleleri this asymmetry, such an arrangement veya the resulting shortfall gibi soyut isim öbeklerine sıkıştırır. Bu kapsayıcı isimlerin neyi topladığını çözmek gönderim, ayrıntı ve çıkarım sorularında kafa karışıklığını önler.',
          steps: [
            'Soyut isimlerle eşleşen işaret sıfatlarında durun (this tension, that concession, the phenomenon, these caveats).',
            'En yakın tekil ismi kapmak yerine özetlenen bütün yan cümleye, ilişkiye veya sürece geri dönün.',
            'Kesinliği sınamak için kapsayıcı isim öbeğini sade bir Özne + Fiil cümlesi olarak yeniden yazın.',
            'İsmin ayrıca değerlendirici bir eğilim taşıyıp taşımadığını kontrol edin (örneğin this oversight eleştiri, this refinement onay ima eder).',
          ],
          examples: [
            {
              en: 'Municipalities deferred routine pipe replacement to balance annual budgets, and this myopia later quadrupled emergency repair bills.',
              tr: 'Belediyeler yıllık bütçeleri dengelemek için rutin boru yenilemeyi erteledi ve bu dar görüşlülük daha sonra acil onarım faturalarını dört katına çıkardı.',
            },
            {
              en: 'The statute binds signatories without imposing verifiable penalties, an omission that weakens its deterrent force.',
              tr: 'Yasa, doğrulanabilir yaptırımlar öngörmeden imzacıları bağlamaktadır ki bu eksiklik caydırıcı gücünü zayıflatmaktadır.',
            },
          ],
        },
        {
          title: 'Yazarın Duruşunu Alıntılanan Görüşlerden Ayırın',
          explanation:
            'Karmaşık gazetecilik ve akademik metinler, yazarın kendi duruşunu belli etmeden önce tarihçiler, iktisatçılar veya eleştirmenler arasındaki tartışmaları düzenli olarak sahneler. İnce değerlendirici sıfatları ve aktarma fiillerini izlemek, açık bir birinci tekil görüş olmadan üslubu ortaya çıkarır.',
          steps: [
            'Her aktarma fiilini tarafsız (notes, observes), onaylayıcı (demonstrates, underscores) veya şüpheci (alleges, purports, assumes) olarak sınıflandırın.',
            'İronik tırnak işaretlerine veya ostensibly, purportedly ve supposedly gibi mesafe koyan zarflara dikkat edin.',
            'Paragrafın son cümlesini kontrol edin: yazarlar sessiz sentezlerini veya sınırlamalarını çoğu zaman kapanışa saklar.',
            'Üslubu iki eksende tanımlayın: duygusal sıcaklık (ölçülü / polemikçi) ve duruş (şüpheci, temkinli, takdirkâr, kararsız).',
          ],
          examples: [
            {
              en: 'The manifesto purports to democratize design, yet its steep subscription tier effectively excludes grassroots collectives.',
              tr: 'Manifesto tasarımı demokratikleştirdiğini öne sürmektedir; ne var ki yüksek abonelik ücreti taban kolektiflerini fiilen dışarıda bırakmaktadır.',
            },
            {
              en: 'Correspondingly, scholars who once dismissed oral testimony now treat its inconsistencies as diagnostic evidence rather than error.',
              tr: 'Buna paralel olarak bir zamanlar sözlü tanıklığı göz ardı eden akademisyenler, artık onun tutarsızlıklarını hatadan ziyade tanı koydurucu kanıt olarak görmektedir.',
            },
          ],
        },
      ],
      questionTypeGuide: [
        {
          type: 'inference',
          title: 'İncelikli Çıkarım',
          howToSpot:
            'Sorularda "can be inferred", "most strongly implies", "would most likely agree" veya "suggests about" ifadeleri yer alır.',
          howToSolve:
            'Savunulabilir en küçük mantıksal adımı kurmak için parça içindeki sıkı bağlı iki ipucunu birleştirin. Dış genel kültüre dayanan, yerel bir iddiayı evrenselleştiren veya varsayımsal bir olasılığı kanıtlanmış olgu gibi sunan seçenekleri eleyin.',
        },
        {
          type: 'purpose',
          title: 'Sözbilimsel Amaç',
          howToSpot:
            'Sorular "why does the author mention", "serves primarily to" veya "what is the function of" diye sorar.',
          howToSolve:
            'Alıntılanan ayrıntıdan hemen önceki ve sonraki cümleyi okuyun. Ayrıntının kelimesi kelimesine ne söylediğini yinelemek yerine yapısal işlevini belirleyin: bir şerh düşmek, bir varsayımı çürütmek, kapsamı daraltmak veya iki kuram arasında köprü kurmak.',
        },
        {
          type: 'tone',
          title: 'Tutum ve Üslup',
          howToSpot:
            'Sorular yazarın bir kavram veya öneriye yönelik "attitude", "stance", "tone" ya da "primary evaluation" değerlendirmesini sorar.',
          howToSolve:
            'Değerlendirici niteleyicileri (merely, formidable, fragile, overdue) yumuşatıcılarla (partially, arguably, though) birlikte tartın. C1 seviyesinde doğru cevaplar genellikle ayarlı ve dengelidir — temkinli biçimde açık, analitik olarak şüpheci veya koşullu biçimde eleştirel gibi — nadiren aşırı uçtadır.',
        },
        {
          type: 'vocabulary',
          title: 'Bağlamda Kelime Anlamı',
          howToSpot:
            'Sorular bir kelimeyi veya ifadeyi alıntılar ve hangi seçeneğin "closest in meaning" olduğunu ya da anlamını "best captures" ettiğini sorar.',
          howToSolve:
            'Önce kelimenin en yaygın sözlük anlamını bir kenara bırakın. Çevresindeki eşdizimlere, zıtlık ipuçlarına ve söylem kutupluluğuna bakın; ardından hem anlamı hem kullanım düzeyini doğrulamak için her adayı doğrudan cümleye yerleştirin.',
        },
        {
          type: 'reference',
          title: 'Kapsayıcı Gönderim',
          howToSpot:
            'Sorular bir zamirin, işaret ifadesinin veya soyut öbeğin (örneğin "this asymmetry", "such concessions", "it") neye gönderme yaptığını sorar.',
          howToSolve:
            'Önceki bir-iki cümle boyunca dil bilgisi uyumunu ve mantıksal uyuşmayı kontrol edin. İfadenin belirli bir varlığı mı, önceki bir önermenin tamamını mı, yoksa iki rakip konum arasındaki zıtlığı mı hedeflediğini ayırt edin.',
        },
        {
          type: 'true_false',
          title: 'Doğrulama ve İstisna (Doğru / Yanlış / Desteklenmiyor)',
          howToSpot:
            'Sorular hangi ifadenin metin tarafından "is supported by", "contradicts", "accurately reflects" veya "cannot be concluded from" olduğunu sorar.',
          howToSolve:
            'Seçeneğin her yan cümlesini metinle karşılaştırın; nicelik belirteçlerine (most, some, only), nedensellik yönüne (A, B\'ye neden olur / B, A ile ilişkilidir) ve zamansal kaymalara (tarihsel olarak / günümüzde) özel dikkat gösterin.',
        },
        {
          type: 'logical_next',
          title: 'Mantıksal Devam',
          howToSpot:
            'Sorular yazarın "most logically discuss next" neyi ele alacağını, hangi cümlenin "best continues" veya "most plausibly follow" olduğunu sorar.',
          howToSolve:
            'Son cümleyi çözülmemiş vaatler, açık şerhler, yeni tanıtılan zıtlıklar veya tematik dönüşler açısından inceleyin. Paragrafın kenarında asılı bırakılan tam gerilimi çözen devam seçeneğini tercih edin.',
        },
      ],
      workedExample: {
        title: 'Kent Ağaçları Üzerine Ödünleyici Bir İddiayı Denetlemek',
        text: 'Urban forestry initiatives are routinely justified through headline figures promising dramatic summertime cooling, and there is little doubt that mature canopies lower localized street temperatures by shading asphalt. Yet municipal planners increasingly caution that this metric obscures an equally consequential variable: irrigation demand during protracted droughts. Where drought-stressed cities plant moisture-hungry species solely to maximize near-term shade, the resulting water strain can ironically undermine the very resilience such programs purport to advance. A more defensible strategy, ecologists argue, pairs modest canopy targets with native, drought-tolerant flora, thereby trading spectacle for durability.',
        textTr:
          'Kent ormancılığı girişimleri genellikle yaz aylarında çarpıcı serinleme vaat eden manşet rakamlarla gerekçelendirilir ve olgun ağaç taçlarının asfaltı gölgeleyerek yerel sokak sıcaklıklarını düşürdüğüne şüphe yoktur. Ne var ki şehir plancıları giderek artan biçimde bu ölçütün aynı derecede önemli başka bir değişkeni gölgelediği konusunda uyarıyor: uzun süreli kuraklıklarda sulama talebi. Kuraklık stresi yaşayan kentler sırf yakın vadede gölgeyi en üst düzeye çıkarmak için neme bağımlı türler diktiğinde, ortaya çıkan su baskısı ironik biçimde bu programların geliştirdiğini öne sürdüğü dayanıklılığı zayıflatabilir. Ekologlar daha savunulabilir bir stratejinin, mütevazı ağaç örtüsü hedeflerini yerli ve kuraklığa dayanıklı bitki örtüsüyle eşleştirmek olduğunu, böylece gösteriş yerine kalıcılığın tercih edileceğini savunuyor.',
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
          '1. cümle gerçek bir faydayı kabul ediyor ("little doubt that mature canopies lower localized street temperatures"), bu da ağaçların serinletemediği (1. seçenek) ya da yalnızca estetik amaçlı olduğu (5. seçenek) iddialarını eliyor. "Yet" dönüm noktasından sonra yazar sulama talebini ve tür seçimini öne çıkararak dar kapsamlı bir optimizasyonun nasıl ters tepebileceğini gösteriyor. 2. seçenek "obscures an equally consequential variable" ifadesini "statistically fabricated" noktasına abartıyor. 4. seçenek son öneriyi ("native, drought-tolerant flora") tersine çeviriyor. 3. seçenek ödünleyici dönüşün her iki yarısını da yansıtıyor ve kip yumuşatmasını ("can erode") koruyor.',
      },
      keyLinkers: [
        {
          word: 'notwithstanding',
          role: 'Resmî ödün verme / rağmen',
          example:
            'Notwithstanding minor archival gaps, the ledger establishes a remarkably coherent chronology of maritime taxation.',
          tr: 'Küçük arşiv boşluklarına rağmen kayıt defteri, denizcilik vergilendirmesine dair dikkate değer ölçüde tutarlı bir kronoloji ortaya koymaktadır.',
        },
        {
          word: 'correspondingly',
          role: 'Paralel orantılılık / eşleşen değişim',
          example:
            'As sampling resolution improves, the uncertainty envelope shrinks, and correspondingly, competing models face stricter tests.',
          tr: 'Örnekleme çözünürlüğü arttıkça belirsizlik aralığı daralır ve buna paralel olarak rakip modeller daha sıkı testlerle karşılaşır.',
        },
        {
          word: 'paradoxically',
          role: 'Sezgiye aykırı çelişki',
          example:
            'Paradoxically, expanding highway capacity often intensifies peak-hour congestion by inducing latent commuter demand.',
          tr: 'Paradoksal biçimde otoyol kapasitesini genişletmek, gizli yolcu talebini tetikleyerek yoğun saatlerdeki tıkanıklığı çoğu zaman artırır.',
        },
        {
          word: 'insofar as',
          role: 'Koşullu kapsam sınırlayıcı / ... ölçüsünde',
          example:
            'The precedent remains binding only insofar as the factual contours of subsequent disputes mirror the original ruling.',
          tr: 'Emsal karar yalnızca sonraki uyuşmazlıkların olgusal hatları ilk kararla örtüştüğü ölçüde bağlayıcı kalır.',
        },
        {
          word: 'ostensibly',
          role: 'İfade edilen görünüşe yönelik şüphecilik bildirir',
          example:
            'Ostensibly drafted to simplify compliance, the revision introduced fourteen new reporting thresholds.',
          tr: 'Görünüşte uyumu basitleştirmek için hazırlanan revizyon, on dört yeni raporlama eşiği getirdi.',
        },
        {
          word: 'thereby',
          role: 'Bir eylemi doğrudan mantıksal sonucuna bağlar',
          example:
            'Translators preserved archaic syntax throughout the novel, thereby reminding readers of the text\'s historical distance.',
          tr: 'Çevirmenler roman boyunca arkaik sözdizimini korudu ve böylece okuyuculara metnin tarihsel mesafesini hatırlattı.',
        },
      ],
      commonTraps: [
        {
          trap: 'Temkinli İddiaların Abartılması',
          wrongApproach:
            'Bir seçenekte "may exacerbate", "largely stems from" veya "appears compatible with" ifadelerini evrensel kesinlik kanıtı saymak.',
          rightApproach:
            'Parçanın tam kiplik ve nicelik düzeyini eşleştirin; always, inevitably, solely veya proves koyan seçenekleri eleyin.',
        },
        {
          trap: 'Kapsam Kayması',
          wrongApproach:
            'Tek bir tarihsel dönem, alt grup veya laboratuvar çalışması için doğru olan ifadeyi bütün alanı veya nüfusu anlatıyormuş gibi seçmek.',
          rightApproach:
            'İsimleri ve niteleyicileri dikkatle kontrol edin: metin bu iddiayı kim için, ne zaman ve hangi koşullar altında dile getiriyor?',
        },
        {
          trap: 'Tersine Çevrilmiş Sebep ve Sonuç',
          wrongApproach:
            'Etken ile sonucu yer değiştiren veya salt korelasyonu doğrudan nedenselliğe çeviren tanıdık sesli bir seçeneği kabul etmek.',
          rightApproach:
            'Parçadaki nedensel iddialar için hızlı bir ok (A -> B) çizin ve seçeneğin hem yönü hem nedensel gücü koruduğunu doğrulayın.',
        },
        {
          trap: 'Belirtilmemiş Varsayım / Kabul Edilen Giriş',
          wrongApproach:
            'Ahlaki açıdan makul, entelektüel açıdan parlak görünen ya da yazarın reddetmeden önce yalnızca kabul ettiği bir görüşü doğru özetleyen çeldiriciyi seçmek.',
          rightApproach:
            'Doğru seçeneğin her unsuru için açık bir metinsel dayanak isteyin ve yazarın tezini alıntılanan karşı argümanlardan ayırın.',
        },
      ],
      proTips: [
        'Ana fikir veya üslup sorularına geçmeden önce paragrafın açılış ve kapanış cümlelerini birlikte okuyun; C1 yazarları çoğu zaman başta bir sorun koyar ve sonunda temkinli çözümünü açıklar.',
        'İki seçenek eşit derecede özenli görünüyorsa önce fiillerini ve nicelik belirteçlerini karşılaştırın; C1 sınavları doğru cevapları tuzaklardan konu kelimeleriyle değil derece kesinliğiyle ayırır.',
        'Tanımadığınız teknik terimleri çözülebilir bulmaca gibi görün: tahminden önce çevredeki sözdiziminin onları tanımlayıp tanımlamadığını, karşıtlık mı kurduğunu yoksa değerlendirdiğini mi belirleyin.',
        'Süreli metinlerde yüzeysel bilgileri ezberlemek yerine her cümleyi sözbilimsel göreviyle (iddia, ödün verme, kanıt, şerh, sentez) zihninizde etiketleyin.',
      ],
    },
  },
  C2: {
    title: 'C2 — Uzmanlık Seviyesi Okuma',
    shortDesc:
      'İnce ironiyi, sözbilimi ve örtük mantığı sınayan yoğun edebî, akademik ve eleştirel metinler.',
    lesson: {
      overview:
        'C2 seviyesinde anlama, önermeleri çekip çıkarmanın çok ötesine geçer: sözdiziminin, ödün vermenin, ironinin ve sözcüksel kullanım düzeyinin yazarın tam epistemik duruşunu nasıl ayarladığını izlemeniz gerekir. Yazarlar düzenli olarak karşıt çerçeveleri açıkça itiraz etmeden dillendirir, temkinli şerhleri yan cümlelerin içine gömer ve bir argümanı yalnızca süslemek için değil bizzat kurmak için mecazlı dil kullanır. Uzmanlık düzeyi okuma, bir metnin ileri sürdüğü şeyle yalnızca aktardığı, zımnen varsaydığı ve ölçülü eksiltme yoluyla alaya aldığı şeyi birbirinden ayırmayı gerektirir.',
      strategies: [
        {
          title: 'Yazarın Duruşunu Ödünç Alınan Seslerden Ayırın',
          explanation:
            'Akademik ve eleştirel düzyazı, çoğu zaman rakip bir tezi, yaygın bir varsayımı veya tarihsel bir zihniyeti akıcı ve görünüşte sempatik ifadelerle özetledikten sonra — bazen tek bir zarf veya kip fiiliyle — onu eleştirmeye döner. Akıcılığı ya da canlı anlatımı asla yazarın onayıyla bir tutmayın.',
          steps: [
            'Her atıf işaretini işaretleyin (ostensibly, supposedly, proponents contend, it is tempting to assume, one might imagine).',
            'Yazarı aktarılan iddiadan uzaklaştıran zaman ve kip kaymalarını (would, might, is said to) izleyin.',
            'Yazarın tartışmacı sesi geri aldığı dayanak kelimesini — çoğu zaman mütevazı bir yet, scarcely veya only — saptayın.',
            'Kapanıştaki değerlendirici ifadenin açılış öncülünü onaylayıp onaylamadığını, sınırladığını mı, yeniden çerçevelediğini mi yoksa sessizce aşındırdığını mı sorun.',
          ],
          examples: [
            {
              en: 'Proponents herald the rubric as a triumph of impartiality; that it measures only what bureaucrats already value scarcely troubles its architects.',
              tr: 'Savunucular bu değerlendirme ölçeğini tarafsızlığın bir zaferi olarak yüceltiyor; yalnızca bürokratların zaten değer verdiği şeyleri ölçmesi ise mimarlarını pek rahatsız etmiyor.',
            },
            {
              en: 'To read the memoir as a straightforward confession is to flatter its narrator with a candor she systematically refuses to grant.',
              tr: 'Anıyı dümdüz bir itiraf olarak okumak, anlatıcıyı sistematik biçimde vermeyi reddettiği bir samimiyetle pohpohlamaktır.',
            },
          ],
        },
        {
          title: 'Ödünleyici Mimariyi ve Kapsam Niteleyicilerini Çözümleyin',
          explanation:
            'Yoğun C2 cümlelerinde dil bilgisel çekirdek çoğu zaman üst üste binmiş ödün vermeler ve kısıtlayıcı niteleyiciler altında geciktirilir. Çeldiriciler sıklıkla bu hassas ayarlı niteleyicileri mutlak iddialara düzleştirir veya asıl tartışma ağırlığını hangi yan cümlenin taşıdığını tersine çevirir.',
          steps: [
            'Ana iddiayı yalıtmak için ödünleyici yan cümleleri (albeit, even granting that, however compelling) köşeli ayraç içine alın.',
            'Derece ve sıklık niteleyicilerini (largely, seldom, by no means, insofar as, scarcely) daire içine alın ve şık elerken koruyun.',
            'Her seçeneği sessiz kapsam kaymasına karşı sınayın: "rarely suffices" sessizce "never works" şekline mi dönüşmüş?',
            'Seçeneklere bakmadan önce iskelet cümleyi — özne, çekimli fiil ve niteleyici zarf — on sade kelimeyle yeniden yazın.',
          ],
          examples: [
            {
              en: 'Albeit indispensable as a diagnostic heuristic, the model offers little warrant for predicting institutional collapse.',
              tr: 'Tanı koymaya yarayan bir sezgi aracı olarak vazgeçilmez olsa da model, kurumsal çöküşü öngörmek için pek bir dayanak sunmaz.',
            },
            {
              en: 'The statute fails not because it neglects empirical nuance altogether, but because it codifies yesterday\'s anomalies as enduring norms.',
              tr: 'Yasa, ampirik ayrıntıları bütünüyle göz ardı ettiği için değil, dünün istisnalarını kalıcı normlar olarak kanunlaştırdığı için başarısız olur.',
            },
          ],
        },
        {
          title: 'Edimsel İroniyi, Litotes\'i ve Üslup Kaymalarını Çözün',
          explanation:
            'Üst düzey ironi kendini ünlem işaretleriyle veya açık alayla nadiren ilan eder. Bunun yerine yazarlar mesafeyi ölçülü olumsuzlama (litotes), uyumsuz sözcük düzeyi (yas için bürokratik bir isim kullanmak) veya yıkıcı bir ayrıntıyla eşleştirilmiş alaycı-cömert övgüyle hissettirir.',
          steps: [
            'Duygusal yoğunluğu tersine çeviren çift olumsuzluklara ve ölçülü niteleyicilere (not wholly implausible, less than reassuring, scarcely accidental) dikkat edin.',
            'Sözcük seçimindeki ani çatışmaları fark edin — örneğin yakın ilişkiler için klinik iktisat dili ya da ticaret için dindarlık sözlüğü.',
            'Metaforları yapısal argümanlar olarak okuyun: seçilen benzetmenin neyi vurguladığını ve neyi kurnazca dışarıda bıraktığını sorun.',
            'Övgünün uyumsuz bir niteleyici veya sona eklenen bir ara sözle sarsılıp sarsılmadığını kontrol edin.',
          ],
          examples: [
            {
              en: 'The committee greeted the catastrophic audit with an admirably brisk commitment to forming a further subcommittee.',
              tr: 'Komite, felaket niteliğindeki denetim raporunu yeni bir alt komite kurmaya yönelik takdire şayan ölçüde çevik bir kararlılıkla karşıladı.',
            },
            {
              en: 'Her apology was not entirely unencumbered by a keen awareness of the cameras assembled outside.',
              tr: 'Özrü, dışarıda toplanmış kameralara duyulan keskin bir farkındalıktan bütünüyle azade değildi.',
            },
          ],
        },
        {
          title: 'Örtük Mantık Köprülerini ve Anaforik Zincirleri Haritalandırın',
          explanation:
            'Uzmanlık düzeyi düzyazı açık yönlendirmeleri en aza indirir. Yazarlar, bütün önceki yan cümleleri tek bir dil bilgisel özneye sıkıştırmak için kavramsal isimlere (this asymmetry, such belated generosity, the foregoing paradox) yaslanır ve argümanı örtük çıkarımlarla ileri taşır.',
          steps: [
            'Bir işaret öbeğiyle (this concession, that sleight of hand) karşılaştığınızda uyumu sınamak için önceki tam önermeyi zihninizde yerine koyun.',
            'Özetleyici ismin kendi içine paketlenmiş değerlendirici rengi fark edin — bir iddiaya "manevra" demek tek başına zaten bir yargı bildirir.',
            'Son cümlenin gidişatını öngörün: çözülmemiş bir gerilim mi açıyor, yöntemsel bir uyarı mı veriyor, yoksa somut bir örneklemenin zeminini mi kuruyor?',
            'Paragrafın özgün analitik çerçevesini genelgeçer ahlakçılık uğruna aniden terk eden mantıksal devam adaylarını eleyin.',
          ],
          examples: [
            {
              en: 'By renaming deregulation as friction removal, the memo smuggled a normative preference into the vocabulary of engineering; that lexical pivot proved decisive.',
              tr: 'Kuralsızlaştırmayı sürtünme giderme olarak yeniden adlandıran genelge, değer yüklü bir tercihi mühendislik sözlüğüne gizlice soktu; bu sözcüksel manevra belirleyici oldu.',
            },
            {
              en: 'If archival completeness is unattainable in principle, the historian\'s candor must begin where the catalog falls silent.',
              tr: 'Arşivsel eksiksizlik ilkece ulaşılamaz olduğuna göre, tarihçinin dürüstlüğü kataloğun sustuğu yerde başlamalıdır.',
            },
          ],
        },
      ],
      questionTypeGuide: [
        {
          type: 'inference',
          title: 'Örtük Çıkarım ve Dile Getirilmemiş Öncül',
          howToSpot:
            'Sorular neyin çıkarılabileceğini, yazarın zımnen neyi varsaydığını veya kelimesi kelimesine söylenmeden hangi sonucun kesin biçimde dayanaklandığını sorar.',
          howToSolve:
            'İki somut metinsel ipucunu — çoğu zaman değerlendirici bir isimle eşleşen bir ödün vermeyi — sentezleyin ve yalnızca tek bir yan cümleyi yeniden yazan, dereceyi abartan veya parçada bulunmayan makul dış bilgileri ithal eden seçenekleri eleyin.',
        },
        {
          type: 'tone',
          title: 'Üslup, Tutum ve İroni',
          howToSpot:
            'Sorular yazarın bir konuya, kurama veya alıntılanan kişiye yönelik tutumunu, sözbilimsel duruşunu ya da tavrını sorar.',
          howToSolve:
            'Sıfatları, zarfları, fiil seçimlerini (claim / demonstrate, herald / observe) ve üslup çatışmalarını denetleyin. Soğukkanlı şüpheciliği açık düşmanlıktan, ihtiyatlı sempatiyi ise eleştirisiz onaydan ayırt edin.',
        },
        {
          type: 'purpose',
          title: 'Sözbilimsel Amaç ve Yapısal İşlev',
          howToSpot:
            'Sorular yazarın bir anekdot, benzetme, parantez içi not, ödün verme veya karşıt terimi neden getirdiğini sorar.',
          howToSolve:
            'İfadenin yüzeysel konusunu bir kenara bırakın ve çevreleyen cümleye göre yaptığı tartışma hamlesini belirleyin: bir itirazı önceden savuşturmak, bir paradoksu görünür kılmak, bir iddiayı daraltmak veya gizli bir varsayımı açığa çıkarmak.',
        },
        {
          type: 'vocabulary',
          title: 'Bağlamsal Kelime ve Mecazi İncelik',
          howToSpot:
            'Sorular bağlam içindeki bir kelimeyi veya ifadeyi alıntılayıp neyi en yakın biçimde aktardığını sorar; çoğu zaman çok anlamlı veya mecazi kullanımları hedefler.',
          howToSolve:
            'Sözlüğün birincil anlamından sakının. İki cümle dışarıya kadar okuyun, terimin sözdizimsel rolüne ve üslup yüküne dikkat edin; hem önermesel doğruluğu hem kullanım düzeyi uyumunu sınamak için her seçeneği yerine koyun.',
        },
        {
          type: 'reference',
          title: 'Anaforik ve Söylemsel Gönderim',
          howToSpot:
            'Sorular zamirleri veya "this asymmetry", "that conceit", "the latter" ya da "such diligence" gibi kapsayıcı isimleri ayırıp sorar.',
          howToSolve:
            'Yalnızca dil bilgisi açısından en yakın eşleşen isme değil, isim öbeğiyle sıkıştırılmış tam önermeye, yan cümleye veya gömülü tutuma geri dönün. Hem sayı/sözdizimi hem değerlendirici yan anlam uyumunu doğrulayın.',
        },
        {
          type: 'true_false',
          title: 'Doğru/Yanlış ve Kesinlik Doğrulaması',
          howToSpot:
            'Sorular hangi ifadenin parçanın iddialarını doğru yansıttığını — ya da onlarla çeliştiğini/uyuşmadığını — sorar.',
          howToSolve:
            'Her seçeneğin içindeki her niteleyiciyi (only, rarely, invariably, primarily, merely) ve nedensel bağı (because, thereby, in order to) denetleyin. Doğru cevaplar parçanın tam epistemik yumuşatmasını korur.',
        },
        {
          type: 'logical_next',
          title: 'Mantıksal Devam ve Argüman Gidişatı',
          howToSpot:
            'Sorular bir sonraki paragrafta veya hemen ardından gelen yan cümlede son cümleyi mantıken en iyi neyin izleyeceğini sorar.',
          howToSolve:
            'Kapanış cümlesinin bıraktığı tam çözülmemiş borcu saptayın — vaat edilmiş bir örnekleme, adı anılmış bir karşı örnek, incelenmemiş bir sonuç veya yöntemsel bir şerh — ve en sıkı yapısal devamı seçin.',
        },
      ],
      workedExample: {
        title: 'İyi Niyetli Endeks',
        text: 'Modern rankings of university prestige flatter themselves that they merely hold a mirror to merit, as though the act of measurement left the object measured serenely untouched. In practice, such indices operate less like mirrors than like gravitational fields: once institutional survival hinges on a handful of quantifiable proxies, scholarship bends discreetly toward whatever raises the score. Administrators seldom denounce curiosity outright; rather, they simply reward legible output, leaving the slower, unindexable forms of inquiry to wither without a formal decree.',
        textTr:
          'Modern üniversite prestij sıralamaları, ölçme eyleminin ölçülen nesneyi sakin biçimde el değmeden bıraktığını varsayarak liyakate yalnızca bir ayna tuttuklarıyla kendilerini pohpohlarlar. Uygulamada bu tür endeksler aynalardan çok yerçekimi alanları gibi işler: kurumsal hayatta kalma bir avuç ölçülebilir göstergeye bağlandığında, akademik üretim puanı yükselten her şeye usulca bükülür. Yöneticiler merakı nadiren açıkça kınar; bunun yerine yalnızca kolayca kayıt altına alınabilen çıktıları ödüllendirerek, daha yavaş ve endekslenemeyen sorgulama biçimlerini herhangi bir resmi kararnameye gerek kalmadan solmaya terk ederler.',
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
          'Anahtar ifade şudur: "seldom denounce curiosity outright; rather, they simply reward legible output, leaving... to wither without a formal decree." Bu doğrudan dolaylı bir aşındırma mekanizmasını açıklar ve ikinci seçenekle kusursuz biçimde örtüşür. 1. seçenek "without a formal decree" ile çelişir; 3. seçenek etkin ödüllendirmeyi güçsüzlüğe çevirir; 4. seçenek hiç anılmamış eski bir altın çağ uydurur; 5. seçenek ise "wither" fiilini "persist" yönüne tersine çevirir.',
      },
      keyLinkers: [
        {
          word: 'albeit',
          role: 'Bir ismi, sıfatı veya ortaç öbeğini olumsuzlamadan sınırlayan kısa bir ödün verme sunar.',
          example:
            'The translation preserves the cadence of the original, albeit at the cost of several lexical subtleties.',
          tr: 'Çeviri, birkaç sözcüksel incelik pahasına da olsa özgün metnin ritmini koruyor.',
        },
        {
          word: 'inasmuch as',
          role: 'Nitelikli bir iddianın hangi kesin bakımdan veya nedensel zeminde geçerli kaldığını belirtir.',
          example:
            'The treaty remains persuasive only inasmuch as both signatories fear the cost of visible defection.',
          tr: 'Antlaşma, yalnızca her iki imzacının da görünür bir ihlalin bedelinden korktuğu ölçüde ikna ediciliğini korur.',
        },
        {
          word: 'hitherto',
          role: 'Önceki uygulama veya bilgi ile yeni ortaya çıkan durum arasındaki sınırı işaretler.',
          example:
            'Digital collations exposed variants that had hitherto escaped three centuries of conscientious editors.',
          tr: 'Sayısal karşılaştırmalar, o güne dek üç yüzyıllık titiz editörlerin gözünden kaçmış nüshaları ortaya çıkardı.',
        },
        {
          word: 'ipso facto / by the same token',
          role: '"Ipso facto" bir sonucu doğrudan olgunun kendisinden türetir; "by the same token" paralel bir mantığı karşılık gelen bir duruma uzatır.',
          example:
            'A law is not just ipso facto because a majority enacted it; by the same token, minority dissent guarantees no moral superiority.',
          tr: 'Bir yasa sırf çoğunluk tarafından çıkarıldığı için kendiliğinden adil olmaz; aynı mantıkla, azınlık muhalefeti de ahlaki üstünlüğü garanti etmez.',
        },
        {
          word: 'paradoxically',
          role: 'Sezgisel beklentiye aykırı düşerken tam da betimlenen mekanizmadan doğan bir sonucu işaretler.',
          example:
            'Paradoxically, relentless transparency can deepen opacity by burying decisive facts beneath mountains of trivial filings.',
          tr: 'Çelişkili biçimde, amansız şeffaflık belirleyici olguları önemsiz dosya yığınlarının altına gömerek belirsizliği derinleştirebilir.',
        },
        {
          word: 'even so',
          role: 'Hemen önceki itiraza veya ödün vermeye tam ağırlığını verdikten sonra ana savı yeniden ileri sürer.',
          example:
            'The archive is undeniably fragmentary and partisan; even so, it supplies our sole contemporaneous window onto the dispute.',
          tr: 'Arşiv kuşkusuz parçalı ve yanlıdır; yine de anlaşmazlığa dair elimizdeki tek çağdaş pencereyi sunar.',
        },
      ],
      commonTraps: [
        {
          trap: 'Aktarılan Uzlaşıyı Yazarın Onayıyla Karıştırmak',
          wrongApproach:
            'Özenli akademik dille yazılmış akıcı bir açılış iddiasını yazarın kendi tezi varsaymak.',
          rightApproach:
            'İnce bir dönüş cümlesi onu sökmeden önce cümlenin bu görüşü yerleşik kanaat olarak ("it is axiomatic", "commentators routinely") çerçeveleyip çerçevelemediğini kontrol edin.',
        },
        {
          trap: 'Ayarlı Niteleyicileri Mutlaklara Düzleştirmek',
          wrongApproach:
            'Paragraftaki anahtar içerik isimlerini tekrar ettiği için "entirely", "never" veya "solely" içeren bir seçeneği seçmek.',
          rightApproach:
            'Epistemik gücü kelime kelime karşılaştırın: C2 yazarları "rarely", "chiefly", "scarcely" ve "in part" ifadelerini tercih eder ve bunları fark edip etmediğinizi sınar.',
        },
        {
          trap: 'Yapısal Metaforları Gerçek Anlamına İndirgemek',
          wrongApproach:
            '"gravitational field" veya "palimpsest" gibi çağrışımlı bir imgeyi düz bir iddia ya da salt süsleme olarak yorumlamak.',
          rightApproach:
            'Metaforu modellediği analitik ilişkiye çevirin: güç, katmanlaşma, gizleme, çarpıtma veya karşılıklılık.',
        },
        {
          trap: 'Makul Dünya Bilgisinden Aşırı Çıkarım Yapmak',
          wrongApproach:
            'Parça hiç dayanak vermese bile gerçek dünyada doğru, ilerici veya entelektüel açıdan parlak görünen bir ifadeyi kabul etmek.',
          rightApproach:
            'Her seçimi paragrafın doğrudan bir kesitine dayandırın; çıkarım dile getirilmemiş ek bir değer yargısı gerektiriyorsa eleyin.',
        },
      ],
      proTips: [
        'Ortayı taramadan önce yoğun bir paragrafın açılış ve kapanış cümlelerini yavaşça okuyun; C2 yazarları çoğu zaman başta çerçeveleyici bir gerilim duyurup belirleyici şerhi sona saklar.',
        'İki seçenek eşit derecede incelikli görünüyorsa metinden prestijli sözcükleri yalnızca geri dönüştüren şıkka kuşkuyla yaklaşın; doğru cevaplar çoğu zaman daha sade fiillerle soyut bir biçimde yeniden ifade eder.',
        'Noktalı virgülleri, iki noktaları ve uzun çizgileri mantık operatörleri gibi görün: neredeyse her zaman "however" veya "namely" yazmadan zıtlık, örnekleme veya keskin yeniden tanımlama sıkıştırırlar.',
        'Zor beş seçenekli sorularda işaretlemeden önce elenen dört şık için zihninizde tek satırlık bir ret etiketi yazın (fazla güçlü, ters özne, belirtilmemiş neden, yanlış gönderim).',
      ],
    },
  },
};

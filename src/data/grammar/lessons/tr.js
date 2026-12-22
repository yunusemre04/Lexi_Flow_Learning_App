export const GRAMMAR_LESSONS_TR = {
  'present-simple-continuous': {
    title: 'Geniş ve Şimdiki Zaman (Present Simple & Continuous)',
    shortDesc:
      'Günlük alışkanlıkları, gerçekleri ve rutinleri şu anda ya da geçici olarak gerçekleşen eylemlerle karşılaştırın.',
    lesson: {
      overview:
        'İngilizce şimdiki zamanı anlatmak için iki temel zaman kullanır. Present Simple (Geniş Zaman) zamanla değişmeyen alışkanlıklardan, rutinlerden, kalıcı gerçeklerden ve tarifelerden bahseder. Present Continuous (Şimdiki Zaman) ise tam şu anda devam eden eylemleri, geçici durumları ve günümüzde değişen eğilimleri ifade eder. Hangi zamanı ne zaman kullanacağınızı bilmek ve -ing almayan durum fiillerini (stative verbs) tanımak konuşmanızı anında çok daha net hale getirir.',
      whenToUse: [
        {
          title: 'Alışkanlıklar, Rutinler ve Kalıcı Gerçekler (Present Simple)',
          explanation:
            'Tekrarlanan eylemler, günlük rutinler, genel doğrular ve kalıcı durumlar için Present Simple kullanın. Olumlu cümlelerde he, she ve it özneleriyle fiile -s veya -es eklemeyi unutmayın.',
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
              tr: 'Kız kardeşim her sabah işe gitmeden önce yeşil çay içer.',
            },
            {
              en: 'Water boils at 100 degrees Celsius.',
              tr: 'Su 100 santigrat derecede kaynar.',
            },
            {
              en: 'We live in Izmir and work near the coast.',
              tr: 'İzmir’de yaşıyoruz ve sahile yakın bir yerde çalışıyoruz.',
            },
          ],
        },
        {
          title: 'Tam Şu Anda Olan Eylemler (Present Continuous)',
          explanation:
            'Tam konuşma anında sürmekte olan etkinlikler için Present Continuous (am/is/are + verb-ing) kullanın. Bu zaman eylemi henüz bitmemiş ve devam ediyor olarak sunar.',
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
              tr: 'Dinle! Yukarıda biri keman çalıyor.',
            },
            {
              en: 'I cannot talk right now because I am driving to the airport.',
              tr: 'Şu an konuşamam çünkü arabayla havaalanına gidiyorum.',
            },
            {
              en: 'The kids are doing their homework at the kitchen table.',
              tr: 'Çocuklar mutfak masasında ödevlerini yapıyorlar.',
            },
          ],
        },
        {
          title: 'Geçici Durumlar ve Değişen Eğilimler (Present Continuous)',
          explanation:
            'Eylem tam bu saniyede gerçekleşmese bile, şu günleri kapsayan kısa süreli durumlar veya hâlâ gelişmekte olan kademeli değişimler için Present Continuous kullanın.',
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
              tr: 'Dairesi boyanırken bu ay teyzesinde kalıyor.',
            },
            {
              en: 'Electric cars are becoming more affordable every year.',
              tr: 'Elektrikli arabalar her yıl daha ulaşılabilir hale geliyor.',
            },
            {
              en: 'I am reading a fascinating history book these days.',
              tr: 'Bu günlerde çok ilginç bir tarih kitabı okuyorum.',
            },
          ],
        },
        {
          title: 'Durum Fiilleri (Durumlar İçin -ing Kullanmaktan Kaçının)',
          explanation:
            'Düşünce, duygu, sahiplik veya algı bildiren fiiller (know, like, love, hate, want, need, believe, understand, belong, own, seem) genellikle eylem değil durum anlatır; bu yüzden tam şu an için bile Present Simple ile kullanılırlar.',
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
              tr: 'Talimatları şimdi net bir şekilde anlıyorum.',
            },
            {
              en: 'This backpack belongs to my older brother.',
              tr: 'Bu sırt çantası ağabeyime ait.',
            },
            {
              en: 'Do you know where the nearest pharmacy is?',
              tr: 'En yakın eczanenin nerede olduğunu biliyor musun?',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Present Simple (Eylem Fiilleri)',
          affirmative: 'I/You/We/They + V1  |  He/She/It + V1-s/-es',
          negative: "I/You/We/They + don't + V1  |  He/She/It + doesn't + V1",
          question: 'Do + I/you/we/they + V1?  |  Does + he/she/it + V1?',
          example: 'Does Deniz cycle to school? — No, he walks.',
        },
        {
          label: '"be" ile Present Simple',
          affirmative: 'I am  |  He/She/It is  |  You/We/They are + tümleç',
          negative: "I'm not  |  isn't  |  aren't + tümleç",
          question: 'Am I...?  |  Is he/she/it...?  |  Are you/we/they...?',
          example: 'Are they ready for the quiz? — Yes, they are.',
        },
        {
          label: 'Present Continuous (Şimdiki Zaman)',
          affirmative: 'am / is / are + V-ing',
          negative: "am not / isn't / aren't + V-ing",
          question: 'Am / Is / Are + Özne + V-ing?',
          example: 'Why is she wearing a heavy coat today?',
        },
      ],
      quickTable: {
        title: 'Bir Bakışta Present Simple ve Present Continuous',
        headers: ['Kullanım', 'Zaman', 'İşaret Kelimeleri', 'Örnek'],
        rows: [
          ['Günlük rutin', 'Present Simple', 'every day, usually', 'She wakes up at 7 a.m.'],
          ['Genel gerçek', 'Present Simple', 'always, never', 'The Earth orbits the Sun.'],
          ['Tam şu anki eylem', 'Present Continuous', 'now, Look!, Listen!', 'He is cooking dinner now.'],
          ['Geçici durum', 'Present Continuous', 'this week, these days', "I'm living in Ankara for a month."],
          ['Değişen eğilim', 'Present Continuous', 'more and more, nowadays', 'Prices are rising quickly.'],
          ['Zihinsel / duygu durumu', 'Present Simple', 'know, love, need, want', 'I need your help right now.'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'She work in a hospital downtown.',
          right: 'She works in a hospital downtown.',
          why: 'Üçüncü tekil şahıs özneleri (he, she, it) olumlu Present Simple cümlelerinde ana fiile -s/-es eki gerektirir.',
        },
        {
          wrong: "He doesn't likes spicy food.",
          right: "He doesn't like spicy food.",
          why: "does / doesn't kullandıktan sonra ana fiili her zaman yalın haline döndürün (likes değil, like).",
        },
        {
          wrong: 'I am knowing the answer to this question.',
          right: 'I know the answer to this question.',
          why: 'know zihinsel bir durum bildiren durum fiilidir; bu nedenle normalde sürekli (continuous) zamanlarda kullanılmaz.',
        },
        {
          wrong: 'Look! The bus coming around the corner.',
          right: 'Look! The bus is coming around the corner.',
          why: 'Present Continuous her zaman -ing ekli fiilden önce am, is veya are yardımcı fiiline ihtiyaç duyar.',
        },
        {
          wrong: 'Are you usually drinking coffee in the morning?',
          right: 'Do you usually drink coffee in the morning?',
          why: 'Alışkanlıklar ve usually gibi sıklık zarfları için Present Simple ile Do/Does kullanın.',
        },
      ],
      proTips: [
        'he/she/it yazım kuralları: -ch, -sh, -s, -x veya -o ile biten fiiller -es alır (watches, goes); ünsüz + -y ile bitenler ise -ies olur (studies, flies).',
        'Kalıcı eviniz için "live" ("I live in Bursa"), geçici bir konaklama için "am living" ("I am living in a dorm this semester") kullanın.',
        'Bazı fiillerin İKİ anlamı vardır! "I have a dog" (sahiplik = durum) ile "I am having lunch" (eylem = sürekli) gibi. Benzer şekilde "I think it is great" (görüş) ile "I am thinking about the exam" (zihinsel süreç) farklıdır.',
        'Sıklık zarflarını (always, usually, often, never) ana fiillerden ÖNCE ("She often reads"), ancak be fiilinden SONRA ("She is often late") getirin.',
      ],
    },
  },

  'past-simple-continuous': {
    title: 'Geçmiş ve Sürekli Geçmiş Zaman (Past Simple & Continuous)',
    shortDesc:
      'when ve while kullanarak tamamlanmış olaylarla arka planda süren eylemleri birleştirip net geçmiş hikâyeleri anlatın.',
    lesson: {
      overview:
        'Past Simple ve Past Continuous, hikâye anlatımında bir film kamerası gibi birlikte çalışır. Past Simple arka arkaya gerçekleşen ve tamamlanan eylemlerle hikâyeyi ilerletir. Past Continuous ise geçmişteki belirli bir anda hâlâ devam eden eylemlerle arka planı kurar ve bu eylem çoğu zaman daha kısa bir Past Simple olayıyla bölünür.',
      whenToUse: [
        {
          title: 'Tamamlanmış Geçmiş Eylemler ve Sıralı Olaylar (Past Simple)',
          explanation:
            'Geçmişte bilinen bir zamanda başlayıp biten eylemler veya arka arkaya gerçekleşen olaylar zinciri için Past Simple kullanın.',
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
              tr: 'Raporumu bitirdim, dizüstü bilgisayarımı kapattım ve yürüyüşe çıktım.',
            },
            {
              en: 'We visited Cappadocia last autumn and took hundreds of photos.',
              tr: 'Geçen sonbaharda Kapadokya’yı ziyaret ettik ve yüzlerce fotoğraf çektik.',
            },
            {
              en: 'Did you hear the thunder around midnight?',
              tr: 'Gece yarısı civarında gök gürültüsünü duydun mu?',
            },
          ],
        },
        {
          title: 'Geçmişte Belirli Bir Anda Devam Eden Eylemler (Past Continuous)',
          explanation:
            'Bir eylemin geçmişteki belirli bir anda sürmekte olduğunu (o andan önce başlayıp henüz bitmediğini) göstermek için Past Continuous (was/were + verb-ing) kullanın.',
          signalWords: [
            'at 8 p.m. last night',
            'at that moment',
            'this time yesterday',
            'all evening',
          ],
          examples: [
            {
              en: 'At 9 p.m. yesterday, we were having dinner with our neighbors.',
              tr: 'Dün akşam saat 9’da komşularımızla akşam yemeği yiyorduk.',
            },
            {
              en: 'What were you doing at this time last Sunday?',
              tr: 'Geçen pazar bu saatlerde ne yapıyordun?',
            },
            {
              en: 'It was raining softly outside all afternoon.',
              tr: 'Bütün öğleden sonra dışarıda hafifçe yağmur yağıyordu.',
            },
          ],
        },
        {
          title: '"when" ve "while" ile Bölünen Eylemler',
          explanation:
            'Daha uzun bir arka plan eylemini (Past Continuous) onu bölen daha kısa bir olayla (Past Simple) eşleştirin. Genel olarak "while" uzun -ing eylemini, "when" ise araya giren kısa eylemi başlatır.',
          signalWords: ['while', 'when', 'as', 'suddenly'],
          examples: [
            {
              en: 'While I was walking to the bus stop, I found a silver key.',
              tr: 'Otobüs durağına yürürken gümüş bir anahtar buldum.',
            },
            {
              en: 'They were watching a movie when the electricity went out.',
              tr: 'Elektrikler kesildiğinde bir film izliyorlardı.',
            },
            {
              en: 'He dropped his phone while he was running up the stairs.',
              tr: 'Merdivenlerden yukarı koşarken telefonunu düşürdü.',
            },
          ],
        },
        {
          title: 'Geçmişte Eş Zamanlı İki Eylem',
          explanation:
            'Geçmişte iki uzun eylem birbirini bölmeden aynı anda gerçekleşiyorsa, "while" ile bağlanan her iki cümlede de Past Continuous kullanın.',
          signalWords: ['while', 'at the same time', 'meanwhile'],
          examples: [
            {
              en: 'While my mom was baking bread, my dad was fixing the bicycle.',
              tr: 'Annem ekmek pişirirken babam bisikleti tamir ediyordu.',
            },
            {
              en: 'The teacher was explaining the chart while students were taking notes.',
              tr: 'Öğrenciler not alırken öğretmen grafiği açıklıyordu.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Past Simple (Düzenli ve Düzensiz Fiiller)',
          affirmative: 'Özne + V2 (-ed veya düzensiz geçmiş hal)',
          negative: "Özne + didn't + V1",
          question: 'Did + Özne + V1?',
          example: "Did she buy the tickets? — No, she didn't have time.",
        },
        {
          label: '"be" ile Past Simple',
          affirmative: 'I/He/She/It was  |  You/We/They were',
          negative: "wasn't  |  weren't",
          question: 'Was I/he/she/it...?  |  Were you/we/they...?',
          example: 'Were the shops open late yesterday? — Yes, they were.',
        },
        {
          label: 'Past Continuous (Sürekli Geçmiş Zaman)',
          affirmative: 'I/He/She/It was + V-ing  |  You/We/They were + V-ing',
          negative: "wasn't / weren't + V-ing",
          question: 'Was / Were + Özne + V-ing?',
          example: 'I was not listening when he asked the question.',
        },
      ],
      quickTable: {
        title: 'Past Simple ve Past Continuous Kalıpları',
        headers: ['Durum', 'Zaman Yapısı', 'Bağlaç', 'Örnek'],
        rows: [
          ['Bitmiş olay', 'Past Simple (V2)', 'yesterday, ago', 'She called me an hour ago.'],
          ['Olaylar dizisi', 'Past Simple → Past Simple', 'then, and', 'He stood up and left the room.'],
          ['Belirli andaki eylem', 'Past Continuous', 'at 7 p.m., this time yesterday', 'At 7 p.m. I was jogging.'],
          ['Bölünen eylem', 'Past Cont. + Past Simple', 'when', 'I was cooking when you knocked.'],
          ['Başka eylem sırasında olan olay', 'Past Simple + Past Cont.', 'while / as', 'My pen broke while I was writing.'],
          ['Eş zamanlı iki eylem', 'Past Cont. + Past Cont.', 'while', 'She was singing while he was playing guitar.'],
        ],
      },
      commonMistakes: [
        {
          wrong: "I didn't went to the cinema last night.",
          right: "I didn't go to the cinema last night.",
          why: "did veya didn't kullandıktan sonra her zaman fiilin yalın halini (go) kullanın, geçmiş halini (went) değil.",
        },
        {
          wrong: 'Did you saw the football match yesterday?',
          right: 'Did you see the football match yesterday?',
          why: 'Did ile kurulan sorular zaten geçmiş zaman anlamını taşır; bu yüzden ana fiil yalın kalır (see).',
        },
        {
          wrong: 'We was waiting for the ferry at noon.',
          right: 'We were waiting for the ferry at noon.',
          why: 'Çoğul öznelerle (we, you, they) "were" kullanın; "was" yalnızca I, he, she ve it içindir.',
        },
        {
          wrong: 'While I walked home, it started to hail.',
          right: 'While I was walking home, it started to hail.',
          why: '"While", kısa olay (started) tarafından bölünen ve arka planda süren Past Continuous eylemini (was walking) başlatır.',
        },
        {
          wrong: 'I was knowing the road, so we arrived fast.',
          right: 'I knew the road, so we arrived fast.',
          why: 'know, believe ve want gibi durum fiilleri normalde Past Continuous yerine Past Simple ile kullanılır.',
        },
      ],
      proTips: [
        'Düzenli -ed ekinin üç farklı telaffuzu vardır: ötümsüz seslerden sonra /t/ (worked, washed), ötümlü seslerden sonra /d/ (played, lived) ve YALNIZCA t veya d sesinden sonra /ɪd/ (wanted, decided).',
        'when ve while için hızlı test: "while"ı DAHA UZUN -ing eyleminin önüne ("while I was showering"), "when"i ise KISA bölünmenin önüne ("when the bell rang") koyun.',
        'Cümle when/while yan cümlesiyle başlıyorsa iki bölüm arasına virgül koyun ("When he arrived, we left."). Ortadaysa virgül kullanmayın ("We left when he arrived.").',
        '"was/were" ile asla "did" kullanmayın ("Did you be tired?" DEĞİL, "Were you tired?").',
      ],
    },
  },

  'present-perfect-vs-past': {
    title: 'Present Perfect ve Past Simple Karşılaştırması',
    shortDesc:
      'Geçmiş bir olayı şimdiki zamana bağlayacağınıza mı yoksa bitmiş bir geçmiş zamana kilitleyeceğinize mi karar verin.',
    lesson: {
      overview:
        'Present Perfect ile Past Simple arasındaki seçim tek bir temel soruya dayanır: zaman dilimi bitti mi, yoksa hâlâ şu anla bağlantılı mı? Eylem kapanmış bir geçmiş ana aitse (yesterday, last week, in 2019) Past Simple kullanın. Kesin zaman önemsizse, zaman dilimi hâlâ açıksa (today, this year, so far) veya geçmiş olayın şu anda net bir sonucu varsa Present Perfect kullanın.',
      whenToUse: [
        {
          title: 'Yaşam Deneyimleri ve Belirsiz Zaman (Present Perfect)',
          explanation:
            'Ne zaman gerçekleştiğini belirtmeden şu ana kadar edinilen deneyimlerden bahsetmek veya bunları sormak için Present Perfect (have/has + V3) kullanın.',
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
              tr: 'Hiç Japon rameni denedin mi?',
            },
            {
              en: 'She has visited twelve countries so far.',
              tr: 'Şu ana kadar on iki ülke ziyaret etti.',
            },
            {
              en: 'I have never seen such a bright rainbow.',
              tr: 'Hayatımda hiç bu kadar parlak bir gökkuşağı görmedim.',
            },
          ],
        },
        {
          title: 'Bitmiş Geçmiş Zaman İfadeleri (Past Simple)',
          explanation:
            'Bitmiş bir zaman belirttiğiniz anda — ister bir saniye önce ister geçen yıl olsun — Past Simple kullanın. Present Perfect kapalı geçmiş zaman damgalarıyla kullanılamaz.',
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
              tr: 'Dr. Kaya ile 2022’de bir konferansta tanıştım.',
            },
            {
              en: 'They bought their first apartment three months ago.',
              tr: 'İlk dairelerini üç ay önce satın aldılar.',
            },
            {
              en: 'We watched that documentary last Friday night.',
              tr: 'O belgeseli geçen cuma akşamı izledik.',
            },
          ],
        },
        {
          title: 'Şimdiki Sonuçlar ve Bitmemiş Süreç (for, since, yet, already, just)',
          explanation:
            'Geçmişte başlayıp bugün de süren eylemler için (for + süre, since + başlangıç noktası) ve şu anı etkileyen yakın geçmiş olayları için (just, already, yet) Present Perfect kullanın.',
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
              tr: '2019’dan beri Berlin’de yaşıyor.',
            },
            {
              en: 'We have already finished the group presentation.',
              tr: 'Grup sunumunu çoktan bitirdik.',
            },
            {
              en: 'Have you replied to the invitation email yet?',
              tr: 'Davet e-postasına henüz yanıt verdin mi?',
            },
          ],
        },
        {
          title: 'Present Perfect ile Başlayın, Past Simple ile Detay Verin',
          explanation:
            'Doğal konuşmada kişiler çoğu zaman bir haberi veya deneyimi Present Perfect ile açar, ardından belirli ayrıntıları (ne zaman, nerede, kim, nasıl) verir vermez Past Simple’a geçer.',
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
              tr: 'Güneş gözlüklerimi kaybettim! Onları kafe masasında bıraktım.',
            },
            {
              en: 'She has been to Rome twice. She went there in 2018 and 2023.',
              tr: 'Roma’da iki kez bulundu. Oraya 2018 ve 2023’te gitti.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Present Perfect',
          affirmative: 'I/You/We/They have + V3  |  He/She/It has + V3',
          negative: "haven't + V3  |  hasn't + V3",
          question: 'Have / Has + Özne + V3?',
          example: "Has Ozan sent the draft yet? — No, he hasn't finished it.",
        },
        {
          label: 'Present Perfect: for / since / just / already / yet',
          affirmative: 'have/has + just / already + V3  |  ... for 5 years / since 2021',
          negative: "haven't / hasn't + V3 + ... + yet",
          question: 'How long have/has + Özne + V3?  |  Have/Has ... yet?',
          example: 'How long have you known each other? — Since high school.',
        },
        {
          label: 'Past Simple (Karşılaştırma)',
          affirmative: 'Özne + V2 (bitmiş zaman)',
          negative: "Özne + didn't + V1",
          question: 'When did + Özne + V1?',
          example: 'When did you move here? — I moved here five years ago.',
        },
      ],
      quickTable: {
        title: 'Temel İpuçları: Present Perfect ve Past Simple',
        headers: ['Zaman İpucu', 'Zaman', 'Neden?', 'Örnek'],
        rows: [
          ['ever / never / before', 'Present Perfect', 'Yaşam deneyimi (kesin zaman yok)', 'Have you ever climbed a mountain?'],
          ['for + süre', 'Present Perfect', 'Şu anda hâlâ devam ediyor', "We've worked here for six years."],
          ['since + başlangıç noktası', 'Present Perfect', 'O zaman başladı, hâlâ geçerli', "She's taught math since 2018."],
          ['yet / already / just', 'Present Perfect', 'Şu anla ilgili sonuç', "I've just made fresh tea."],
          ['yesterday / last night', 'Past Simple', 'Kapalı geçmiş zaman', 'He left early yesterday.'],
          ['... ago / in 2015', 'Past Simple', 'Belirli bitmiş tarih', 'They opened the shop in 2015.'],
          ['When did ... ?', 'Past Simple', 'Kesin geçmiş tarihi sorma', 'When did you finish college?'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'I have seen that film yesterday.',
          right: 'I saw that film yesterday.',
          why: '"Yesterday" bitmiş bir geçmiş zaman ifadesidir; bu yüzden Present Perfect değil, her zaman Past Simple gerektirir.',
        },
        {
          wrong: 'She has worked at this bank since three years.',
          right: 'She has worked at this bank for three years.',
          why: 'Bir süre belirtirken (three years, two hours) "for", başlangıç noktası belirtirken (2022, Monday) "since" kullanın.',
        },
        {
          wrong: 'He has gone to London twice in his life.',
          right: 'He has been to London twice in his life.',
          why: '"Has been to" bir yere gidip geri dönüldüğünü anlatır; "has gone to" ise kişinin şu an hâlâ orada olduğu anlamına gelir.',
        },
        {
          wrong: 'I live in this neighborhood since 2020.',
          right: 'I have lived in this neighborhood since 2020.',
          why: 'Geçmişte başlayıp şimdiki zamana devam eden eylemler Present Simple değil, Present Perfect gerektirir.',
        },
        {
          wrong: 'Have you wrote the conclusion yet?',
          right: 'Have you written the conclusion yet?',
          why: 'Present Perfect her zaman Past Simple halini (V2: wrote) değil, fiilin üçüncü halini (V3: written) alır.',
        },
      ],
      proTips: [
        'Tamamlanmış geziler için "been to" ("She has been to Tokyo — she loved it"), kişi şu an hâlâ oradaysa "gone to" ("She has gone to Tokyo — she returns on Sunday") kullanın.',
        'Devam eden durumlar için Present Perfect ile "How long have you...?", bitmiş başlangıç anları için Past Simple ile "When did you...?" diye sorun.',
        '"for" ve "since" ayrımı: süreyi sayabiliyorsanız ("for 2 hours / 3 days / a long time") "for" seçin. Takvimde veya saatte bir noktayı gösteriyorsa ("since 9 a.m. / since June / since I was ten") "since" seçin.',
        'Not: Günlük Amerikan İngilizcesinde konuşmacılar bazen "just/already/yet" ile Past Simple kullanır ("Did you eat yet?"), ancak standart uluslararası dilbilgisi Present Perfect kullanır ("Have you eaten yet?").',
      ],
    },
  },

  'future-forms': {
    title: 'Gelecek Zaman Yapıları (Future Forms)',
    shortDesc:
      'Gelecekten bahsederken will, be going to, Present Continuous ve Present Simple arasında güvenle seçim yapın.',
    lesson: {
      overview:
        'İngilizcede tek bir gelecek zaman yoktur; kullanılacak yapı gelecekteki olaya NASIL baktığınıza göre seçilir. Anlık kararlar, sözler, teklifler ve kişisel tahminler için "will" kullanın. Önceden karar verilmiş planlar ve görünür kanıta dayanan tahminler için "be going to" kullanın. Kesinleşmiş kişisel düzenlemeler için Present Continuous, resmî tarifeler ve gelecek zaman yan cümleleri için ise Present Simple tercih edin.',
      whenToUse: [
        {
          title: 'Anlık Kararlar, Teklifler, Sözler ve Görüşler (will)',
          explanation:
            'Tam konuşma anında bir şey yapmaya karar verdiğinizde, söz verdiğinizde, teklifte bulunduğunuzda veya think, hope, probably, I am sure gibi kelimelerle kişisel tahmininizi paylaştığınızda will + yalın fiil kullanın.',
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
              tr: 'O bavul ağır görünüyor — senin için ben taşıyayım.',
            },
            {
              en: "I promise I won't tell anyone your secret.",
              tr: 'Sırrını kimseye söylemeyeceğime söz veriyorum.',
            },
            {
              en: 'I think our team will win the final match.',
              tr: 'Bence takımımız final maçını kazanacak.',
            },
          ],
        },
        {
          title: 'Önceden Yapılmış Planlar ve Görünür Kanıt (be going to)',
          explanation:
            'Planınıza konuşmadan ÖNCE karar verdiyseniz ya da bir şeyin olmak üzere olduğuna dair şu an güçlü bir kanıt GÖRÜYORSANIZ am/is/are going to + yalın fiil kullanın.',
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
              tr: 'Gelecek hafta sonu oturma odasını yeniden boyayacağız.',
            },
            {
              en: 'Look at those dark clouds — it is going to rain soon.',
              tr: 'Şu kara bulutlara bak — birazdan yağmur yağacak.',
            },
            {
              en: 'She is going to study architecture after high school.',
              tr: 'Liseden sonra mimarlık okumayı planlıyor.',
            },
          ],
        },
        {
          title: 'Kesinleşmiş Kişisel Planlar (Present Continuous)',
          explanation:
            'Geleceğe dair bir plan başka biriyle önceden ayarlandıysa, rezervasyonu yapıldıysa veya takviminize yazıldıysa (genellikle belirli saat ve yerle birlikte) Present Continuous kullanın.',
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
              tr: 'Yarın öğleden sonra saat 2.30’da Dr. Yılmaz’la buluşuyorum.',
            },
            {
              en: 'They are flying to Lisbon on Monday morning — the tickets are booked.',
              tr: 'Pazartesi sabahı Lizbon’a uçuyorlar — biletler alındı.',
            },
            {
              en: 'We are having dinner with my aunt this Saturday.',
              tr: 'Bu cumartesi teyzemle akşam yemeği yiyoruz.',
            },
          ],
        },
        {
          title: 'Tarifeler ve Gelecek Zaman Yan Cümleleri (Present Simple)',
          explanation:
            'Resmî programlar (trenler, uçuşlar, dersler, filmler) VE when, as soon as, before, after, until ile başlayan zaman yan cümlelerinde Present Simple kullanın — bu yan cümlelerin içine asla "will" koymayın.',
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
              tr: 'Eskişehir’e giden yüksek hızlı tren sabah 8.15’te kalkıyor.',
            },
            {
              en: 'I will call you as soon as I arrive at the hotel.',
              tr: 'Otele varır varmaz seni arayacağım.',
            },
            {
              en: 'The concert starts at nine, so let us leave early.',
              tr: 'Konser dokuzda başlıyor, o yüzden erken çıkalım.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Will (Gelecek Zaman)',
          affirmative: "Özne + will ('ll) + V1",
          negative: "Özne + won't (will not) + V1",
          question: 'Will + Özne + V1?',
          example: "Will you help me move this desk? — Sure, I'll grab that end.",
        },
        {
          label: 'Be Going To',
          affirmative: 'am / is / are + going to + V1',
          negative: "am not / isn't / aren't + going to + V1",
          question: 'Am / Is / Are + Özne + going to + V1?',
          example: 'Is he going to buy a hybrid car next year?',
        },
        {
          label: 'Gelecek İçin Present Continuous ve Present Simple',
          affirmative: 'Planlama: am/is/are + V-ing  |  Tarife: V1 / V1-s',
          negative: "isn't / aren't + V-ing  |  doesn't / don't + V1",
          question: 'Are you flying tomorrow?  |  When does the ferry leave?',
          example: "We're leaving once the movie ends at ten.",
        },
      ],
      quickTable: {
        title: 'Hangi Gelecek Zaman Yapısını Seçmeliyim?',
        headers: ['Durum', 'Gelecek Zaman Yapısı', 'Ana İpucu', 'Örnek'],
        rows: [
          ['Anlık karar / teklif', 'will + V1', 'Tam şu an karar verildi', "I'll answer the door!"],
          ['Söz / kişisel tahmin', 'will + V1', 'promise, think, probably', "I think she'll love the gift."],
          ['Önceden yapılan niyet / plan', 'be going to + V1', 'Zaten planlandı', "I'm going to learn Spanish."],
          ['Kanıta dayalı tahmin', 'be going to + V1', 'Look! Watch out!', "Watch out! You're going to slip."],
          ['Onaylanmış düzenleme', 'Present Continuous', 'Takvim / ayrılmış saat', "We're meeting at 6 tonight."],
          ['Tarife / zaman yan cümlesi', 'Present Simple', 'at 9:00, when, as soon as', 'Text me when you land.'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'I will text you when I will get home.',
          right: 'I will text you when I get home.',
          why: 'when, as soon as, before, after veya until bağlaçlarından sonraki gelecek zaman yan cümlesinde asla "will" kullanmayın; bunun yerine Present Simple kullanın.',
        },
        {
          wrong: 'Look! That stack of books going to fall.',
          right: 'Look! That stack of books is going to fall.',
          why: '"going to" öncesinde her zaman "be" fiilinin doğru biçimini (am, is veya are) ekleyin.',
        },
        {
          wrong: 'I think she will to pass the driving test easily.',
          right: 'I think she will pass the driving test easily.',
          why: '"will" kip fiilinden sonra doğrudan yalın fiil (pass) gelir, asla "to pass" gelmez.',
        },
        {
          wrong: 'The train to Izmir will probably leaves at 7:30 every day.',
          right: 'The train to Izmir leaves at 7:30 every day.',
          why: 'Düzenli resmî tarifeler Present Simple ("leaves") ile ifade edilir. Ayrıca "will" sonrasında da -s eki olmadan yalın fiil kullanılır.',
        },
        {
          wrong: 'Look at those black clouds — it is raining in five minutes.',
          right: 'Look at those black clouds — it is going to rain in five minutes.',
          why: 'Görünür kanıta dayalı tahminler için Present Continuous değil (ki o insanların ayarladığı planlar içindir), "be going to" kullanın.',
        },
      ],
      proTips: [
        '"Karar Anı" testini kullanın: konuşurken tam şu an mı karar verdiniz? "will" seçin. Bu konuşmadan önce zaten karar vermiş miydiniz? "be going to" seçin.',
        '"Takvim Testi"ni uygulayın: işin içinde başka bir kişi, rezervasyon veya belirli bir saat varsa ("meeting Sarah at 5", "flying on Tuesday"), Present Continuous en doğal seçenektir.',
        '"when", "before", "after", "until" ve "as soon as" ifadelerinden sonra gelecek olaylar için her zaman Present Simple kullanın ("as soon as the class finishes").',
        '"Gonna" hızlı günlük konuşmada, özellikle filmlerde ve şarkılarda yaygındır; ancak sınavlarda, makalelerde ve e-postalarda her zaman "going to" yazın.',
      ],
    },
  },

  'modal-verbs': {
    title: 'Kip Fiilleri (Modal Verbs)',
    shortDesc:
      'Yetenek, zorunluluk, yasak, tavsiye ve olasılık bildirmek için can, could, must, have to, should, may ve might yapılarını ustalıkla kullanın.',
    lesson: {
      overview:
        'Modal fiiller, ana fiile yetenek, izin, tavsiye, zorunluluk veya olasılık gibi anlamlar katan özel yardımcı fiillerdir. Saf modal fiiller (can, could, must, should, may, might) üçüncü tekil şahısta asla -s almaz, soru ve olumsuz cümlelerde asla do/does kullanmaz ve her zaman doğrudan "to" olmadan yalın fiille takip edilir. Yarı modal "have to" ise dışsal kuralları anlatır; zamana ve özneye göre çekimlenir (has to, had to, don’t have to).',
      whenToUse: [
        {
          title: 'Yetenek ve Kibar İstekler (can, could)',
          explanation:
            'Şu anki yetenek ve samimi istek/izinler için "can" kullanın. Geçmişteki genel yetenek ve daha kibar istek ya da teklifler için "could" tercih edin.',
          signalWords: ['now', 'when I was young', 'please', 'Excuse me'],
          examples: [
            {
              en: 'She can speak three languages fluently.',
              tr: 'Üç dili akıcı bir şekilde konuşabiliyor.',
            },
            {
              en: 'Could you open the window, please?',
              tr: 'Pencereyi açabilir misiniz lütfen?',
            },
            {
              en: 'When he was ten, he could swim across the pool.',
              tr: 'On yaşındayken havuzu boydan boya yüzebiliyordu.',
            },
          ],
        },
        {
          title: 'Zorunluluk ve Zorunlu Olmama (must, have to, don\'t have to)',
          explanation:
            'Güçlü içsel zorunluluk veya resmî yazılı kurallar için "must"; dışsal zorunluluklar, yasalar ve geçmiş/gelecek görevler için "have to" (had to / will have to) kullanın. Bir şeyin kesinlikle yasak olduğunu söylemek için "mustn’t", isteğe bağlı (gerekli değil) olduğunu belirtmek için "don’t have to" kullanın.',
          signalWords: ['mandatory', 'by law', 'forbidden', 'optional', 'rule'],
          examples: [
            {
              en: 'You must wear a seatbelt in the car.',
              tr: 'Arabada emniyet kemeri takmalısın.',
            },
            {
              en: "Visitors mustn't take photos inside the museum.",
              tr: 'Ziyaretçiler müze içinde fotoğraf çekmemelidir.',
            },
            {
              en: "Tomorrow is Sunday, so I don't have to wake up early.",
              tr: 'Yarın pazar, bu yüzden erken kalkmak zorunda değilim.',
            },
          ],
        },
        {
          title: 'Tavsiye ve Öneriler (should, shouldn\'t)',
          explanation:
            'Dostça tavsiye vermek, yapılması gereken doğru şey hakkında görüş paylaşmak veya pratik bir öneri sunmak için "should" ya da "shouldn’t" kullanın.',
          signalWords: ['I think', 'if you ask me', 'really', 'probably'],
          examples: [
            {
              en: 'You should see a doctor about that cough.',
              tr: 'O öksürük için bir doktora görünmelisin.',
            },
            {
              en: "We shouldn't leave our bags unattended.",
              tr: 'Çantalarımızı gözetimsiz bırakmamalıyız.',
            },
            {
              en: 'Should I bring anything to the dinner party?',
              tr: 'Akşam yemeği partisine bir şey getirmeli miyim?',
            },
          ],
        },
        {
          title: 'Olasılık ve Resmî İzin (may, might)',
          explanation:
            'Şu anki veya gelecekteki belirsiz olasılıklar için "may" ve "might" kullanın. "Might" genellikle "may"e göre biraz daha düşük bir kesinlik hissi verir; "may" ayrıca resmî izin istemek için de kullanılır.',
          signalWords: ['perhaps', 'maybe', 'not sure', 'possibly', 'it looks like'],
          examples: [
            {
              en: 'Take an umbrella; it might rain later.',
              tr: 'Yanına şemsiye al; daha sonra yağmur yağabilir.',
            },
            {
              en: 'She may arrive a few minutes late because of traffic.',
              tr: 'Trafik yüzünden birkaç dakika geç kalabilir.',
            },
            {
              en: 'May I sit here?',
              tr: 'Buraya oturabilir miyim?',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Saf Modallar (can / could / must / should / may / might)',
          affirmative: 'Özne + modal + yalın fiil (V1)',
          negative: 'Özne + modal + not + yalın fiil (V1)',
          question: 'Modal + Özne + yalın fiil (V1)?',
          example: "You should rest today. / You shouldn't work late. / Should I call him?",
        },
        {
          label: 'Yarı Modal: Have to (Şimdiki / Geniş Zaman)',
          affirmative: 'Özne + have/has to + yalın fiil (V1)',
          negative: "Özne + don't/doesn't have to + yalın fiil (V1)",
          question: 'Do/Does + Özne + have to + yalın fiil (V1)?',
          example: "He has to wear a badge. / He doesn't have to stay late. / Does he have to sign?",
        },
        {
          label: 'Geçmiş Zorunluluk (had to)',
          affirmative: 'Özne + had to + yalın fiil (V1)',
          negative: "Özne + didn't have to + yalın fiil (V1)",
          question: 'Did + Özne + have to + yalın fiil (V1)?',
          example: "We had to wait outside. / We didn't have to pay. / Did you have to leave early?",
        },
      ],
      quickTable: {
        title: 'Modal Anlamları Hızlı Rehberi',
        headers: ['Modal', 'Temel İşlev', 'Olumsuz Anlam', 'Örnek'],
        rows: [
          ['can', 'Yetenek / samimi istek', "cannot / can't (yapamama / izin verilmeme)", 'I can drive a manual car.'],
          ['could', 'Geçmiş yetenek / kibar istek', "couldn't (geçmişte yapamama)", 'Could you repeat that, please?'],
          ['must', 'Güçlü zorunluluk / kural', "mustn't (kesinlikle yasak)", "You mustn't park near the exit."],
          ['have to', 'Dışsal kural / gereklilik', "don't have to (gerekli değil)", 'She has to finish by Friday.'],
          ['should', 'Tavsiye / en iyi tercih', "shouldn't (kötü fikir)", 'You should drink more water.'],
          ['may', 'Olasılık / resmî izin', 'may not (olmama ihtimali / izin yok)', 'May I ask a quick question?'],
          ['might', 'Daha düşük olasılık', 'might not (olmama ihtimali)', 'He might join us tonight.'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'She must to leave early today.',
          right: 'She must leave early today.',
          why: 'Saf modal fiillerden (can, could, must, should, may, might) sonra asla "to" gelmez. Yalnızca yarı modal "have to", "to" kullanır.',
        },
        {
          wrong: 'He cans play the guitar very well.',
          right: 'He can play the guitar very well.',
          why: 'Saf modal fiiller üçüncü tekil şahısta (he/she/it) asla -s eki almaz.',
        },
        {
          wrong: "It's free, so you mustn't buy a ticket.",
          right: "It's free, so you don't have to buy a ticket.",
          why: '"Mustn\'t" bir şeyin yasak olduğu anlamına gelir. Gereksiz veya isteğe bağlı olduğunu belirtmek için "don\'t have to" kullanın.',
        },
        {
          wrong: 'Yesterday I must finish the report before noon.',
          right: 'Yesterday I had to finish the report before noon.',
          why: '"Must" fiilinin zorunluluk anlamında geçmiş zaman biçimi yoktur. Geçmiş gerekliliklerden söz ederken "had to" kullanın.',
        },
        {
          wrong: 'Do you can help me with this box?',
          right: 'Can you help me with this box?',
          why: 'Saf modal fiiller soru yaparken modal ile özneyi yer değiştirir — asla "do/does/did" eklemeyin.',
        },
      ],
      proTips: [
        '"mustn’t" ve "don’t have to" için kendinize şunu sorun: "Bunu yaparsam başım derde girer mi?" Yanıt evetse "mustn’t", hayırsa "don’t have to" kullanın.',
        'İngilizcenizin net kalması için aynı yan cümlede "maybe" ve "might"ı birlikte kullanmayın ("Maybe it might snow" yerine "It might snow" deyin).',
        'İzin sorularında "May I...?" kibar ve resmî duyulur; "Can I...?" arkadaşlar arasında doğaldır; "Could I...?" ise neredeyse her durumda sorunsuz çalışır.',
        '"can" ve "must"ın gelecek zaman biçimi olmadığını unutmayın: gelecekteki yetenek için "will be able to", zorunluluk için "will have to" kullanın.',
      ],
    },
  },

  'articles-quantifiers': {
    title: 'Tanımlıklar ve Miktar Belirteçleri (Articles & Quantifiers)',
    shortDesc:
      'a, an, the veya sıfır tanımlığı ne zaman kullanacağınızı bilin; some, any, much, many, a few ve a little arasında doğru seçim yapın.',
    lesson: {
      overview:
        'Tanımlıklar (a, an, the ve sıfır tanımlık), dinleyiciye bir ismin genel mi, ilk kez mi anıldığını, yoksa belirli ve zaten bilinir mi olduğunu söyler. Miktar belirteçleri (some, any, much, many, a few, a little) ise miktarı tarif eder ve ismin sayılabilir ya da sayılamaz olmasına göre değişir. Ses kurallarına ("an hour", "a university") ve sayılabilirliğe ("much advice", "many books") hâkim olmak, İngilizcedeki en sık yapılan hataların önüne geçer.',
      whenToUse: [
        {
          title: 'Belirsiz Tanımlıklar (a / an) — Yazılışa Değil, Sese Göre',
          explanation:
            '"a" veya "an" yalnızca tekil sayılabilir isimlerle, belirli olmayan ya da ilk kez bahsedilen bir şeyden söz ederken kullanılır. Ünsüz SES öncesinde "a", ünlü SES öncesinde "an" seçin.',
          signalWords: ['first mention', 'one of many', 'jobs', 'per/every'],
          examples: [
            {
              en: 'She bought a university sweatshirt and an umbrella.',
              tr: 'Bir üniversite sweatshirt’ü ve bir şemsiye satın aldı.',
            },
            {
              en: 'He waited for an hour outside the clinic.',
              tr: 'Kliniğin dışında bir saat bekledi.',
            },
            {
              en: 'My cousin is an engineer in Berlin.',
              tr: 'Kuzenim Berlin’de bir mühendis.',
            },
          ],
        },
        {
          title: 'Belirli Tanımlık (the) ve Sıfır Tanımlık (Ø)',
          explanation:
            'Hem konuşan hem dinleyen tam olarak hangi öğeden bahsedildiğini biliyorsa, ikinci kez anılıyorsa, tekil/eşsiz nesnelerde (the sun), en üstünlük derecelerinde (superlatives) ve müzik aletlerinde "the" kullanın. Genel anlamda kullanılan çoğul veya sayılamaz isimlerin, ayrıca sporların, dillerin ve çoğu ülkenin önünde ise tanımlık KULLANMAYIN (sıfır tanımlık).',
          signalWords: ['second mention', 'only one', 'superlatives (the best)', 'general plurals'],
          examples: [
            {
              en: 'I saw a cat in the garden. The cat looked very sleepy.',
              tr: 'Bahçede bir kedi gördüm. Kedi çok uykulu görünüyordu.',
            },
            {
              en: 'Music helps me focus while I study.',
              tr: 'Müzik, ders çalışırken odaklanmama yardımcı oluyor.',
            },
            {
              en: 'They traveled to Japan after visiting the United Kingdom.',
              tr: 'Birleşik Krallık’ı ziyaret ettikten sonra Japonya’ya seyahat ettiler.',
            },
          ],
        },
        {
          title: 'Some ve Any ile Much ve Many',
          explanation:
            'Olumlu cümlelerde ve kibar teklif ya da ricalarda "some"; olumsuz cümlelerde ve genel sorularda "any" kullanın. Çoğul sayılabilir isimlerle "many", sayılamaz isimlerle (özellikle olumsuz ve sorularda) "much" kullanın; "a lot of" ise her ikisiyle de rahatça kullanılır.',
          signalWords: ['Would you like...?', 'Do you have...?', 'not much', 'how many'],
          examples: [
            {
              en: 'Would you like some coffee?',
              tr: 'Biraz kahve ister misiniz?',
            },
            {
              en: "We don't have any milk left in the fridge.",
              tr: 'Buzdolabında hiç sütümüz kalmadı.',
            },
            {
              en: 'How many emails do you receive every day?',
              tr: 'Her gün kaç e-posta alıyorsun?',
            },
          ],
        },
        {
          title: 'A Few / Few ve A Little / Little',
          explanation:
            'Çoğul sayılabilir isimlerle "a few" / "few", sayılamaz isimlerle "a little" / "little" kullanın. "a" eklemek olumlu bir anlam verir ("az ama yeterli"), "a"yı düşürmek ise olumsuz bir anlam verir ("neredeyse hiç, yetersiz").',
          signalWords: ['a small number', 'some enough', 'almost none', 'hardly any'],
          examples: [
            {
              en: 'I have a few close friends who live nearby.',
              tr: 'Yakınlarda yaşayan birkaç yakın arkadaşım var.',
            },
            {
              en: 'We still have a little time before the bus arrives.',
              tr: 'Otobüs gelmeden önce hâlâ biraz vaktimiz var.',
            },
            {
              en: 'Very few people attended the early lecture.',
              tr: 'Sabahki derse çok az kişi katıldı.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Sayılabilir Çoğul İsimler (books, ideas, emails)',
          affirmative: 'some / a lot of / many / a few + çoğul isim',
          negative: 'not any / not many / few + çoğul isim',
          question: 'Are there any / How many + çoğul isim?',
          example: "She has a few questions. / We don't have many chairs. / How many chairs are there?",
        },
        {
          label: 'Sayılamaz İsimler (water, advice, traffic, money)',
          affirmative: 'some / a lot of / a little + sayılamaz isim',
          negative: 'not any / not much / little + sayılamaz isim',
          question: 'Is there any / How much + sayılamaz isim?',
          example: "He gave me some useful advice. / There isn't much sugar left. / How much time do we have?",
        },
        {
          label: 'Tanımlık Seçimi (Tekil Sayılabilir İsim)',
          affirmative: 'a / an + isim (genel, ilk anış) | the + isim (belirli)',
          negative: 'not a / an + isim | not the + isim',
          question: 'Do you have a / an + isim? | Where is the + isim?',
          example: 'I need a pen. / Pass me the blue pen on the desk.',
        },
      ],
      quickTable: {
        title: 'Bir Bakışta Tanımlıklar ve Miktar Belirteçleri',
        headers: ['Sözcük', 'İsim Türü', 'Temel Anlam / Ton', 'Örnek'],
        rows: [
          ['a / an', 'Tekil sayılabilir', 'Belirsiz (ses kuralına göre)', 'a uniform, an honest man'],
          ['the', 'Herhangi bir belirli isim', 'Bilinen, tekil/eşsiz veya ikinci anış', 'the moon, the tallest building'],
          ['Ø (yok)', 'Çoğul / sayılamaz', 'Genel fikirler, sporlar, diller', 'Coffee keeps me awake.'],
          ['some', 'Çoğul / sayılamaz', 'Olumlu cümleler, teklif/ricalar', 'Can I have some water?'],
          ['any', 'Çoğul / sayılamaz', 'Olumsuzlar ve genel sorular', 'Is there any bread left?'],
          ['many', 'Çoğul sayılabilir', 'Büyük sayı (çoğunlukla soru / olumsuz)', "There aren't many seats."],
          ['much', 'Sayılamaz', 'Büyük miktar (çoğunlukla soru / olumsuz)', 'How much luggage do you have?'],
          ['a few / a little', 'Sayılabilir / sayılamaz', 'Az ama olumlu / yeterli', 'a few minutes, a little salt'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'He is studying at an university in London.',
          right: 'He is studying at a university in London.',
          why: '"University" kelimesi /j/ ünsüz sesiyle ("yoo") başlar; bu yüzden "an" değil "a" alır. Yazılışa değil, sese göre seçin.',
        },
        {
          wrong: 'Thank you for giving me an useful advice.',
          right: 'Thank you for giving me some useful advice.',
          why: '"Advice" İngilizcede sayılamaz bir isimdir — asla "a/an" kullanmayın veya "-s" ("advices") eklemeyin.',
        },
        {
          wrong: 'How many money do you need for the trip?',
          right: 'How much money do you need for the trip?',
          why: '"Money" sayılamaz bir isimdir. Para için "much", dolar veya bozuk para gibi sayılabilir birimler için "many" kullanın.',
        },
        {
          wrong: 'I love the dogs because they are loyal animals.',
          right: 'I love dogs because they are loyal animals.',
          why: 'Çoğul isimlerden genel anlamda bahsederken "the" kullanmayın.',
        },
        {
          wrong: 'There are a little students waiting outside.',
          right: 'There are a few students waiting outside.',
          why: '"Students" çoğul sayılabilir bir isim olduğu için "a little" yerine "a few" kullanın.',
        },
      ],
      proTips: [
        'Başka dillerde sayılabilir görünen klasik sayılamaz İngilizce isimlere dikkat edin: information, advice, furniture, luggage, news, homework, traffic ve equipment.',
        '"a" ile "an"ı sesli test edin: ağzınızdan "y" veya "w" sesi çıkıyorsa (a European city, a one-way ticket) "a" kullanın; sessiz bir harften sonra ünlü sesi geliyorsa (an hour, an honest answer) "an" kullanın.',
        '"some" genellikle olumlu cümlelerde kalsa da teklif ve ricalarda en doğal kibar seçimdir: "Would you like some tea?" ifadesi "any tea"den daha sıcak duyulur.',
        'Olumlu cümlelerde güvenli ve doğal bir miktar belirteci istediğinizde "a lot of" kullanın — hem çoğul sayılabilir hem de sayılamaz isimlerle çalışır.',
      ],
    },
  },

  prepositions: {
    title: 'Edatlar: Zaman, Yer ve Hareket (Prepositions)',
    shortDesc:
      'Zaman ve konum için in, on, at kullanımında ustalaşın; into, across, through ve towards gibi temel hareket edatlarını doğru kullanın.',
    lesson: {
      overview:
        'Edatlar, isimleri zaman, yer ve yön bilgilerine bağlar. Hem zaman hem yer için İngilizce genelden ("in") orta ölçeğe ("on") ve kesin noktaya ("at") inen kullanışlı bir piramit izler. Hareket edatları ise birinin veya bir şeyin konumunu nasıl değiştirdiğini gösterir — içeri girme ("into"), düz bir yüzeyi karşıdan karşıya geçme ("across"), tünel ya da orman gibi bir alanın içinden geçme ("through") veya "home" önünde edat kullanmadan hareket etme gibi.',
      whenToUse: [
        {
          title: 'Zaman Edatları: IN, ON, AT (ve Sıfır Edat)',
          explanation:
            'Uzun dönemler ve günün bölümleri (aylar, yıllar, mevsimler, in the morning) için "in"; günler ve tarihler (on Monday, on June 5th, on Friday night) için "on"; kesin saatler ve belirli noktalar (at 7:30, at midnight, at night) için "at" kullanın. this, next, last, every, yesterday veya tomorrow ifadelerinden önce edat KULLANMAYIN.',
          signalWords: ['in 2026', 'on Tuesday', 'at noon', 'next week (no prep)'],
          examples: [
            {
              en: 'The conference starts at 9:00 a.m. on Thursday.',
              tr: 'Konferans perşembe günü sabah saat 9.00’da başlıyor.',
            },
            {
              en: 'We usually travel to the coast in July.',
              tr: 'Genellikle temmuz ayında sahile gideriz.',
            },
            {
              en: "Let's meet again next Friday.",
              tr: 'Gelecek cuma tekrar buluşalım.',
            },
          ],
        },
        {
          title: 'Yer Edatları: IN, ON, AT',
          explanation:
            'Kapalı alanlar, odalar, şehirler, ülkeler, arabalar ve taksiler için "in"; yüzeyler, katlar, caddeler, ekranlar ve toplu taşıma araçları (on the bus, on the train) için "on"; kesin noktalar, etkinlikler, kapı numaralı tam adresler ve "at home", "at work", "at the bus stop" gibi kalıp ifadeler için "at" kullanın.',
          signalWords: ['in Istanbul', 'on the table', 'at the station', 'in a taxi'],
          examples: [
            {
              en: 'Your keys are on the kitchen counter.',
              tr: 'Anahtarların mutfak tezgâhının üzerinde.',
            },
            {
              en: 'I left my jacket in the car.',
              tr: 'Ceketimi arabada bıraktım.',
            },
            {
              en: 'She is waiting for us at the main entrance.',
              tr: 'Ana girişte bizi bekliyor.',
            },
          ],
        },
        {
          title: 'Hareket Edatları',
          explanation:
            'Varış noktaları için "to" ("go home" hariç), kapalı bir alana girerken "into", çıkarken "out of", düz bir yüzeyin bir tarafından diğerine geçerken "across", üç boyutlu bir alanın içinden geçerken (tünel, kalabalık veya orman) "through" ve yol ya da nehir gibi bir çizgiyi takip ederken "along" kullanın.',
          signalWords: ['walk into', 'swim across', 'drive through', 'walk along'],
          examples: [
            {
              en: 'The cat jumped into the cardboard box.',
              tr: 'Kedi karton kutunun içine atladı.',
            },
            {
              en: 'They walked across the bridge to reach the old town.',
              tr: 'Eski şehre ulaşmak için köprüden karşıya yürüdüler.',
            },
            {
              en: 'The train passed through a long mountain tunnel.',
              tr: 'Tren uzun bir dağ tünelinden geçti.',
            },
          ],
        },
        {
          title: 'Süre ve Son Teslim Tarihleri (for, since, during, by, until)',
          explanation:
            'Bir zaman aralığı için "for" (for two weeks), başlangıç noktası için "since" (since 2021) ve adı belirtilen bir etkinlik ya da dönem için "during" (during the meeting) kullanın. Son teslim zamanı (en geç o anda veya öncesinde) için "by", belirli bir bitiş noktasına kadar kesintisiz süren eylem için "until" kullanın.',
          signalWords: ['for 3 hours', 'since Monday', 'during class', 'by Friday', 'until 6 p.m.'],
          examples: [
            {
              en: 'Please submit the form by Friday afternoon.',
              tr: 'Lütfen formu cuma öğleden sonraya kadar teslim edin.',
            },
            {
              en: "The library stays open until nine o'clock.",
              tr: 'Kütüphane saat dokuza kadar açık kalıyor.',
            },
            {
              en: 'She fell asleep during the movie.',
              tr: 'Film sırasında uyuyakaldı.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'IN → ON → AT Zaman Piramidi',
          affirmative: 'IN (aylar/yıllar/mevsimler/sabah) | ON (günler/tarihler) | AT (kesin saatler/gece)',
          negative: 'Edat KULLANILMAZ: this / next / last / every / tomorrow / yesterday',
          question: 'When / What time does the event start?',
          example: 'in winter / in the evening | on Monday morning / on April 2nd | at 6:30 / at midnight',
        },
        {
          label: 'Yer: Kapalı Alan, Yüzey ve Nokta',
          affirmative: 'IN (kutu, oda, şehir, araba) | ON (duvar, kat, otobüs, tren) | AT (köşe, kapı, etkinlik)',
          negative: '"arrive to" DEĞİL, "arrive at" (yer/bina) veya "arrive in" (şehir/ülke) kullanın.',
          question: 'Where are you? / Where did you leave it?',
          example: 'in Izmir / on the second floor / at the airport',
        },
        {
          label: 'Hareket Fiilleri + Edat',
          affirmative: 'Özne + hareket fiili + into / out of / across / through / along / towards + isim',
          negative: '"home" önünde "to" KULLANMAYIN: go home, drive home, arrive home.',
          question: 'Where did they run / walk / drive?',
          example: 'She walked along the river and went straight home.',
        },
      ],
      quickTable: {
        title: 'Edatlar Hızlı Özet Tablosu',
        headers: ['Kategori', 'Edat', 'Temel Fikir', 'Örnekler'],
        rows: [
          ['Zaman', 'in', 'Uzun dönemler ve günün bölümleri', 'in May, in 2025, in the afternoon'],
          ['Zaman', 'on', 'Belirli günler ve tarihler', 'on Sunday, on July 4th, on my birthday'],
          ['Zaman', 'at', 'Saatler ve kesin noktalar', 'at 8:15, at noon, at night, at midnight'],
          ['Yer', 'in', 'İçinde / sınırlı alan / araba', 'in the bag, in Rome, in a taxi'],
          ['Yer', 'on', 'Yüzey / kat / toplu taşıma', 'on the desk, on the bus, on the wall'],
          ['Yer', 'at', 'Nokta / istasyon / adres / etkinlik', 'at the door, at work, at the concert'],
          ['Hareket', 'across', 'Düz yüzeyde karşıdan karşıya', 'walk across the street / bridge'],
          ['Hareket', 'through', '3B alan (içinden girip çıkma)', 'drive through the tunnel / park'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'Our flight leaves in Monday morning.',
          right: 'Our flight leaves on Monday morning.',
          why: 'Günün bir bölümü belirli bir gün adıyla eşleştiğinde ("Monday morning") "in" değil "on" kullanın.',
        },
        {
          wrong: 'After the exam, I am going to go to home.',
          right: 'After the exam, I am going to go home.',
          why: '"Home" hareket fiillerinden sonra yön zarfı gibi davranır; bu yüzden önüne asla "to" koymayın.',
        },
        {
          wrong: 'We finally arrived to the hotel at midnight.',
          right: 'We finally arrived at the hotel at midnight.',
          why: 'Binalar ve yerler için "arrive at", şehirler ve ülkeler için "arrive in" kullanın — asla "arrive to" demeyin.',
        },
        {
          wrong: "Let's meet in the next Tuesday.",
          right: "Let's meet next Tuesday.",
          why: '"next", "last", "this" veya "every" ifadelerinden önce asla "in", "on" veya "at" kullanmayın.',
        },
        {
          wrong: 'She dropped her phone on the taxi.',
          right: 'She dropped her phone in the taxi.',
          why: 'İçine oturulan küçük kapalı araçlarda (car, taxi, van) "in", içinde yürüyebildiğiniz büyük toplu taşıma araçlarında (bus, train, plane) "on" kullanın.',
        },
      ],
      proTips: [
        'Ulaşım için "ayağa kalkıp yürü" kuralını kullanın: koridorda yürüyebiliyorsanız (bus, train, plane, ship) "on"; doğrudan koltuğa sığışıyorsanız (car, taxi) "in" seçin.',
        '"across"ı düz bir krep (cadde, nehir, tarla), "through"u ise bir pipet veya tünel (boru, ağaçlar, kapı aralığı, kalabalık) gibi hayal edin.',
        'Sabah, öğleden sonra ve akşamın hepsi "in the..." alsa da, genel alışkanlıklarda "at night" deyin ("in the night" değil).',
        '"by" ve "until" farkı: "by 5 p.m." saat 5’te veya öncesinde bitirin demektir (son tarih); "until 5 p.m." ise eylemi saat 5’e kadar aralıksız sürdürün anlamına gelir.',
      ],
    },
  },

  conditionals: {
    title: 'Koşul Cümleleri (Conditionals: Type 0, 1, 2 & 3)',
    shortDesc:
      'Dört temel if cümlesi yapısıyla gerçekleri, olası gelecek durumlarını, hayali şimdiki zamanı ve geçmiş pişmanlıkları ifade edin.',
    lesson: {
      overview:
        'Koşul cümleleri bir koşulu ("if" yan cümlesi) bir sonuca (ana cümle) bağlar. İngilizce bunları durumun ne kadar gerçekçi olduğuna ve ne zaman gerçekleştiğine göre dört klasik kalıba ayırır: Type 0 (her zaman doğru), Type 1 (gerçek gelecek), Type 2 (hayali şimdi/gelecek) ve Type 3 (imkânsız geçmiş/pişmanlık). Dört türde de geçerli altın bir kural vardır: "if" yan cümlesinin içine asla "will" veya "would" koymayın.',
      whenToUse: [
        {
          title: 'Zero Conditional (Type 0) — Gerçekler, Kurallar ve Alışkanlıklar',
          explanation:
            'Bilimsel doğrular, otomatik sonuçlar ve koşul her gerçekleştiğinde doğru olan rutinler için Zero Conditional kullanın. Çoğu zaman "if" yerine "when" kullanabilirsiniz.',
          signalWords: ['always', 'whenever', 'every time', 'if/when'],
          examples: [
            {
              en: 'If you heat ice, it melts.',
              tr: 'Buzu ısıtırsan erir.',
            },
            {
              en: "If I drink coffee after 6 p.m., I can't sleep.",
              tr: 'Akşam 6’dan sonra kahve içersem uyuyamıyorum.',
            },
            {
              en: "Plants die if they don't get enough sunlight.",
              tr: 'Bitkiler yeterli güneş ışığı almazsa ölür.',
            },
          ],
        },
        {
          title: 'First Conditional (Type 1) — Gerçek Gelecek Olasılıkları',
          explanation:
            'Gelecekteki gerçekçi durumlar ve bunların olası sonuçları için First Conditional kullanın. "if" yan cümlesinde Present Simple, sonuç cümlesinde ise "will / won’t / can / may" (veya emir kipi) kullanın. "Unless", "if ... not" (medikçe/mazsa) anlamına gelir.',
          signalWords: ['tomorrow', 'later', 'next week', 'unless', 'as soon as'],
          examples: [
            {
              en: 'If it rains tomorrow, we will cancel the picnic.',
              tr: 'Yarın yağmur yağarsa pikniği iptal edeceğiz.',
            },
            {
              en: "She won't catch the train unless she leaves now.",
              tr: 'Şimdi çıkmazsa treni yakalayamayacak.',
            },
            {
              en: 'Call me if you need any help with the luggage.',
              tr: 'Bagajlarla ilgili yardıma ihtiyacın olursa beni ara.',
            },
          ],
        },
        {
          title: 'Second Conditional (Type 2) — Gerçek Dışı veya Hayali Şimdi / Gelecek',
          explanation:
            'Şu anki veya gelecekteki varsayımsal, düşük ihtimalli ya da imkânsız durumlar ve tavsiye verirken ("If I were you...") Second Conditional kullanın. "if" yan cümlesinde Past Simple, sonuç cümlesinde "would / could / might + V1" kullanın.',
          signalWords: ['If I were you', 'imagine', 'right now (unreal)', 'dream'],
          examples: [
            {
              en: 'If I had more free time, I would learn Japanese.',
              tr: 'Daha fazla boş vaktim olsaydı Japonca öğrenirdim.',
            },
            {
              en: 'If I were you, I would accept that job offer.',
              tr: 'Senin yerinde olsam o iş teklifini kabul ederdim.',
            },
            {
              en: 'What would you do if you found a wallet on the bus?',
              tr: 'Otobüste bir cüzdan bulsan ne yapardın?',
            },
          ],
        },
        {
          title: 'Third Conditional (Type 3) — Hayali Geçmiş ve Pişmanlıklar',
          explanation:
            'Farklı bir geçmiş sonucu hayal etmek için — pişmanlık veya rahatlama gibi artık değiştirilmesi imkânsız durumlar için — Third Conditional kullanın. "if" yan cümlesinde Past Perfect ("had + V3"), sonuç cümlesinde ise "would/could/might have + V3" kullanın.',
          signalWords: ['yesterday', 'last year', 'regret', 'if only', 'back then'],
          examples: [
            {
              en: "If we had left earlier, we wouldn't have missed the flight.",
              tr: 'Daha erken çıksaydık uçağı kaçırmazdık.',
            },
            {
              en: 'She would have passed the exam if she had studied harder.',
              tr: 'Daha sıkı çalışsaydı sınavı geçerdi.',
            },
            {
              en: "If they hadn't warned us, we might have taken the wrong road.",
              tr: 'Bizi uyarmasalardı yanlış yola girebilirdik.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Zero ve First Conditional (Gerçek Koşullar)',
          affirmative: 'Tip 0: If + V1, V1  |  Tip 1: If + V1, will + V1',
          negative: "If + don't/doesn't + V1, won't + V1",
          question: 'Will + Özne + V1 + if + Özne + V1?',
          example: 'If you press this button, the screen turns on. / If she studies, she will pass.',
        },
        {
          label: 'Second Conditional (Hayali Şimdi / Gelecek)',
          affirmative: 'If + V2 (veya were), would/could/might + V1',
          negative: "If + didn't + V1 (veya weren't), wouldn't + V1",
          question: 'Would + Özne + V1 + if + Özne + V2?',
          example: 'If I lived by the sea, I would swim every morning.',
        },
        {
          label: 'Third Conditional (Hayali Geçmiş)',
          affirmative: 'If + had + V3, would/could/might + have + V3',
          negative: "If + hadn't + V3, wouldn't + have + V3",
          question: 'Would + Özne + have + V3 + if + Özne + had + V3?',
          example: "If he had saved the file, he wouldn't have lost his work.",
        },
      ],
      quickTable: {
        title: 'Dört Koşul Cümlesi Yan Yana',
        headers: ['Tür', 'If Yan Cümlesi', 'Sonuç Cümlesi', 'Gerçeklik / Zaman'],
        rows: [
          ['Tip 0 (Zero)', 'Present Simple (V1)', 'Present Simple (V1)', 'Her zaman doğru (gerçekler, kurallar)'],
          ['Tip 1 (First)', 'Present Simple (V1)', 'will / can / may + V1', 'Gerçek ve olası gelecek'],
          ['Tip 2 (Second)', 'Past Simple (V2 / were)', 'would / could / might + V1', 'Hayali şimdi veya gelecek'],
          ['Tip 3 (Third)', 'Past Perfect (had + V3)', 'would / could / might + have + V3', 'Hayali geçmiş / pişmanlık'],
          ['Unless (= if not)', 'unless sonrasında olumlu fiil', 'will / would + V1', '"not" olmadan olumsuz koşul'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'If it will snow tomorrow, the schools will close.',
          right: 'If it snows tomorrow, the schools will close.',
          why: 'First Conditional’da "if" yan cümlesinin içine ASLA "will" koymayın. "if" sonrasında Present Simple kullanın.',
        },
        {
          wrong: 'If I would have a car, I would drive to work.',
          right: 'If I had a car, I would drive to work.',
          why: 'Second Conditional’da "if" yan cümlesinde asla "would + fiil" değil, Past Simple ("had") kullanın.',
        },
        {
          wrong: 'If you had told me, I would help you yesterday.',
          right: 'If you had told me, I would have helped you yesterday.',
          why: 'Third Conditional’da geçmişe dair sonuç cümlesi "would + V1" değil, "would have + V3" kullanmalıdır.',
        },
        {
          wrong: "You won't succeed unless you don't try harder.",
          right: "You won't succeed unless you try harder.",
          why: '"Unless" zaten "if ... not" anlamına gelir. "don\'t" eklemek çift olumsuzluk yaratır ve anlamı tersine çevirir.',
        },
        {
          wrong: 'If I was you, I would apologize right away.',
          right: 'If I were you, I would apologize right away.',
          why: 'Standart yazılı İngilizcede ve sınavlarda tavsiye kalıbı "If I were you" içinde her zaman "were" biçimini kullanın.',
        },
      ],
      proTips: [
        'Virgülü YALNIZCA "if" yan cümlesi başa geldiğinde kullanın ("If it rains, we’ll stay home."). Ana cümle başta olduğunda virgülü kaldırın ("We’ll stay home if it rains.").',
        'Kısaltmalarda "would" ile "had" farkını ayırt edin: "\'d + V1" her zaman "would"dur (I’d go), "\'d + V3" ise "had" anlamına gelir (If I’d gone).',
        '2. ve 3. türü hızla ayırt etmek için zaman kelimesine bakın: hayali "now / tomorrow" → Second Conditional; hayali "yesterday / last year" → Third Conditional.',
        'Hem 2. hem 3. tür koşul cümlelerinde ince anlam farkı katmak için "would" yerine "could" (yetenek/olasılık) veya "might" (belirsizlik) kullanabilirsiniz.',
      ],
    },
  },

  'passive-voice': {
    title: 'Edilgen Çatı (Passive Voice)',
    shortDesc:
      'Tüm zamanlarda ve kip fiillerinde be + past participle (V3) yapısıyla eyleme ve eylemden etkilenene odaklanın.',
    lesson: {
      overview:
        'Eylem veya eylemden etkilenen kişi/nesne, eylemi kimin yaptığından daha önemli olduğunda edilgen çatı (passive voice) kullanın. Edilgen yapıyı "be" fiilinin doğru zaman çekimi ve ardından fiilin üçüncü hali (past participle / V3) ile kurun. Eylemi yapan kişi (fail/agent) önemli veya şaşırtıcı olduğunda onu cümlenin sonunda "by" ile ekleyin.',
      whenToUse: [
        {
          title: 'Bilinmeyen veya Önemsiz Fail',
          explanation:
            'Eylemi kimin yaptığını bilmediğinizde, bağlamdan açıkça anlaşıldığında veya eylemi yapanın önemi olmadığında edilgen çatıyı seçin.',
          signalWords: ['someone', 'people', 'police', 'in general', 'usually', 'every year'],
          examples: [
            {
              en: 'My bicycle was stolen outside the train station last night.',
              tr: 'Bisikletim dün gece tren istasyonunun dışında çalındı.',
            },
            {
              en: 'Spanish is spoken in more than twenty countries.',
              tr: 'İspanyolca yirmiden fazla ülkede konuşulur.',
            },
            {
              en: 'All parcels are delivered before 5 p.m. on weekdays.',
              tr: 'Tüm paketler hafta içi saat 17.00’den önce teslim edilir.',
            },
          ],
        },
        {
          title: 'Resmî, Bilimsel ve Haber Yazımı',
          explanation:
            'Akademik raporlar, haber başlıkları, resmî duyurular ve teknik talimatlar nesnel duyulduğu ve odağı olgular ile süreçlerde tuttuğu için edilgen çatıyı tercih eder.',
          signalWords: ['according to', 'research', 'official notice', 'required', 'prohibited', 'discovered'],
          examples: [
            {
              en: 'The samples were heated to 80 degrees Celsius for ten minutes.',
              tr: 'Örnekler on dakika boyunca 80 santigrat dereceye kadar ısıtıldı.',
            },
            {
              en: 'Smoking is not permitted inside the terminal building.',
              tr: 'Terminal binasının içinde sigara içilmesine izin verilmez.',
            },
            {
              en: 'Three new species have been discovered in the rain forest.',
              tr: 'Yağmur ormanında üç yeni tür keşfedildi.',
            },
          ],
        },
        {
          title: 'Eylemden Etkileneni Öne Çıkarma ("by" ile)',
          explanation:
            'Vurgulamak istediğiniz kişi, nesne veya sanat eseriyle başlayın; yaratıcısını ya da nedenini belirtmek önemli bir bilgi ekliyorsa "by + fail" ifadesini ekleyin.',
          signalWords: ['by', 'designed by', 'written by', 'built by', 'invented by'],
          examples: [
            {
              en: 'This historic bridge was designed by a local architect in 1924.',
              tr: 'Bu tarihi köprü 1924 yılında yerel bir mimar tarafından tasarlandı.',
            },
            {
              en: 'The novel was translated into Turkish by an award-winning poet.',
              tr: 'Roman, ödüllü bir şair tarafından Türkçeye çevrildi.',
            },
            {
              en: 'The power outage was caused by a severe winter storm.',
              tr: 'Elektrik kesintisine şiddetli bir kış fırtınası neden oldu.',
            },
          ],
        },
        {
          title: 'Süren, Tamamlanmış ve Modal Edilgen Yapılar',
          explanation:
            'Devam eden eylemler, güncel sonuçlar, kurallar veya olasılıkları ifade etmek için edilgen çatıyı continuous ("being + V3"), perfect ("been + V3") ya da modal fiillerle ("modal + be + V3") birleştirin.',
          signalWords: ['right now', 'currently', 'already', 'yet', 'must', 'should', 'can'],
          examples: [
            {
              en: 'The main road is being resurfaced this week, so expect delays.',
              tr: 'Ana yol bu hafta yeniden asfaltlanıyor, bu yüzden gecikme bekleyin.',
            },
            {
              en: 'The safety form must be signed before you enter the lab.',
              tr: 'Laboratuvara girmeden önce güvenlik formu imzalanmalıdır.',
            },
            {
              en: 'The flight had already been delayed twice before we arrived.',
              tr: 'Biz varmadan önce uçuş zaten iki kez ertelenmişti.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Basit Edilgen (Present / Past)',
          affirmative: 'Özne + am/is/are (was/were) + V3',
          negative: 'Özne + am/is/are (was/were) + not + V3',
          question: 'Am/Is/Are (Was/Were) + Özne + V3?',
          example: 'The orders are packed carefully. / Were the tickets sent yesterday?',
        },
        {
          label: 'Sürekli ve Perfect Edilgen',
          affirmative: 'Özne + is/was being + V3  |  has/have/had been + V3',
          negative: 'Özne + is/was not being + V3  |  has/have/had not been + V3',
          question: 'Is/Was + Özne + being + V3?  |  Has/Have/Had + Özne + been + V3?',
          example: 'The roof is being fixed. / Has the contract been signed yet?',
        },
        {
          label: 'Modal Edilgen',
          affirmative: 'Özne + modal + be + V3',
          negative: 'Özne + modal + not + be + V3',
          question: 'Modal + Özne + be + V3?',
          example: 'This medicine should be kept in a cool place.',
        },
      ],
      quickTable: {
        title: 'Etken Yapıdan Edilgen Yapıya Zaman Dönüşümü',
        headers: ['Zaman / Yapı', 'Etken Kalıp', 'Edilgen Kalıp', 'Edilgen Örnek'],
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
          why: 'Her edilgen fiil grubu, üçüncü halden (past participle) önce mutlaka "be" fiilinin bir biçimini (günlük konuşmada bazen "get") içermelidir.',
        },
        {
          wrong: 'The article was wrote by a science journalist.',
          right: 'The article was written by a science journalist.',
          why: 'Edilgen çatı her zaman düzensiz fiillerin Past Simple halini (V2) değil, üçüncü halini (V3) kullanır.',
        },
        {
          wrong: 'The accident was happened near the highway exit.',
          right: 'The accident happened near the highway exit.',
          why: '"happen", "occur", "arrive", "die" ve "sleep" gibi geçişsiz (nesne almayan) fiiller edilgen yapılamaz.',
        },
        {
          wrong: 'My laptop is repairing at the service center right now.',
          right: 'My laptop is being repaired at the service center right now.',
          why: 'Bir dizüstü bilgisayar kendini tamir edemez; Present Continuous edilgen yapısı "is/are being + V3" gerektirir.',
        },
        {
          wrong: 'The new museum has opened to the public last week.',
          right: 'The new museum was opened to the public last week.',
          why: '"last week" gibi bitmiş bir geçmiş zaman belirteci Present Perfect değil, Past Simple edilgen ("was opened") gerektirir.',
        },
      ],
      proTips: [
        'Eylemi yapan kişi veya güç için "by", kullanılan alet, malzeme ya da içerik için "with" kullanın (ör. "cut with a sharp knife", "made with olive oil").',
        'Edilgen yapmadan önce fiilin doğrudan nesne alıp almadığını kontrol edin: "The law was changed" diyebilirsiniz ama asla "He was arrived late" diyemezsiniz.',
        'Günlük konuşmada beklenmedik veya ani olaylarda "be + V3" yerine sıkça "get + V3" kullanılır (ör. "She got promoted", "My phone got soaked").',
        'Kısa bir etken cümle daha net ve doğalsa edilgen çatıyı gereğinden fazla kullanmayın ("The meeting was postponed by us" yerine "We postponed the meeting" tercih edin).',
      ],
    },
  },

  'reported-speech': {
    title: 'Dolaylı Anlatım (Reported Speech)',
    shortDesc:
      'İfadeleri, soruları ve emirleri zaman, zamir ve zaman zarfı kaymalarıyla doğru şekilde aktarın.',
    lesson: {
      overview:
        'Dolaylı anlatım (reported / indirect speech), birinin söylediğini tırnak içinde birebir alıntılamadan aktarmanızı sağlar. Aktarma fiili geçmiş zamandayken ("said", "told", "asked"), zamanlar genellikle bir adım geçmişe kayar; zamirler ve zaman ifadeleri yeni konuşmacıya ve ana uyacak biçimde değişir. Dolaylı sorular ise her zaman "do/does/did" olmadan düz cümle sözcük sırasını kullanır.',
      whenToUse: [
        {
          title: 'Zaman Kaymasıyla (Backshift) İfadeleri Aktarma',
          explanation:
            '"said (that)" veya "told me (that)" gibi geçmiş aktarma fiillerinden sonra şimdiki zamanları geçmiş zamanlara, Past Simple ve Present Perfect’i Past Perfect’e, "will/can" yapılarını ise "would/could"a kaydırın.',
          signalWords: ['said that', 'told me that', 'explained that', 'mentioned that', 'the next day', 'the day before'],
          examples: [
            {
              en: '"I am tired." → She said (that) she was tired.',
              tr: '“Yorgunum.” → Yorgun olduğunu söyledi.',
            },
            {
              en: '"We finished early." → They told us they had finished early.',
              tr: '“Erken bitirdik.” → Bize erken bitirdiklerini söylediler.',
            },
            {
              en: '"I will call you tomorrow." → He promised he would call me the next day.',
              tr: '“Yarın seni arayacağım.” → Ertesi gün beni arayacağına söz verdi.',
            },
          ],
        },
        {
          title: 'Evet/Hayır ve Wh- Sorularını Aktarma',
          explanation:
            'Evet/hayır sorularını "if" veya "whether" ile başlatın; wh- sorularında ise soru kelimesini koruyun. Her zaman düz cümle sırasına (Özne + Fiil) geçin ve cümleyi soru işareti değil, nokta ile bitirin.',
          signalWords: ['asked if', 'asked whether', 'wanted to know', 'wondered where', 'inquired when'],
          examples: [
            {
              en: '"Are you free tonight?" → She asked if I was free that night.',
              tr: '“Bu akşam müsait misin?” → O akşam müsait olup olmadığımı sordu.',
            },
            {
              en: '"Where do you live?" → He asked me where I lived.',
              tr: '“Nerede yaşıyorsun?” → Bana nerede yaşadığımı sordu.',
            },
            {
              en: '"When did the train leave?" → A passenger asked when the train had left.',
              tr: '“Tren ne zaman kalktı?” → Bir yolcu trenin ne zaman kalktığını sordu.',
            },
          ],
        },
        {
          title: 'Emir, Rica ve Tavsiyeleri Aktarma',
          explanation:
            'Emir cümlelerinin içindeki fiilleri geçmişe kaydırmayın. Bunun yerine "tell", "ask", "advise" veya "warn" gibi bir aktarma fiilinden sonra nesne ve "(not) to + yalın fiil" getirin.',
          signalWords: ['told us to', 'asked me not to', 'warned them to', 'advised her to', 'reminded him to'],
          examples: [
            {
              en: '"Close the window, please." → He asked me to close the window.',
              tr: '“Lütfen pencereyi kapat.” → Benden pencereyi kapatmamı istedi.',
            },
            {
              en: '"Don\'t touch that wire!" → She warned us not to touch that wire.',
              tr: '“O tele dokunmayın!” → Bizi o tele dokunmamamız konusunda uyardı.',
            },
            {
              en: '"Take your passport." → Mum reminded me to take my passport.',
              tr: '“Pasaportunu al.” → Annem pasaportumu almamı hatırlattı.',
            },
          ],
        },
        {
          title: 'Zaman Kayması YAPILMAYACAK Durumlar',
          explanation:
            'Aktarma fiili şimdiki/geniş zamandaysa ("says", "has told") ya da genel bir doğruyu veya konuşma anında hâlâ geçerli olan bir durumu aktarıyorsanız orijinal zamanı koruyun.',
          signalWords: ['says that', 'tells me', 'has said', 'always true', 'still'],
          examples: [
            {
              en: 'Lena says she loves working from home.',
              tr: 'Lena evden çalışmayı sevdiğini söylüyor.',
            },
            {
              en: 'Our teacher explained that water boils at 100 degrees Celsius.',
              tr: 'Öğretmenimiz suyun 100 santigrat derecede kaynadığını açıkladı.',
            },
            {
              en: 'He told me his sister still lives in Izmir.',
              tr: 'Kız kardeşinin hâlâ İzmir’de yaşadığını söyledi.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Dolaylı İfadeler (say ve tell)',
          affirmative: 'Özne + said (that) + yan cümle  |  Özne + told + nesne + (that) + yan cümle',
          negative: 'Özne + said (that) + olumsuz fiilli yan cümle',
          question: 'Did + Özne + say/tell + nesne + (that) + yan cümle?',
          example: "She told me (that) she wasn't coming. / He said (that) he needed help.",
        },
        {
          label: 'Dolaylı Sorular',
          affirmative: 'Özne + asked (+ nesne) + if/whether/wh-kelimesi + Özne + fiil',
          negative: 'Özne + asked (+ nesne) + if/wh-kelimesi + Özne + olumsuz fiil',
          question: 'Do you know + if/wh-kelimesi + Özne + fiil?',
          example: 'They asked whether the store opened on Sundays.',
        },
        {
          label: 'Dolaylı Emirler ve Ricalar',
          affirmative: 'Özne + told/asked + nesne + to + V1',
          negative: 'Özne + told/asked + nesne + not to + V1',
          question: 'Did + Özne + ask + nesne + to + V1?',
          example: 'The guard told visitors not to take photos.',
        },
      ],
      quickTable: {
        title: 'Zaman Kayması Başvuru Tablosu (Geçmiş Aktarma Fiili)',
        headers: ['Doğrudan Anlatım', 'Dolaylı Anlatım', 'Hızlı Örnek'],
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
          why: '"Tell" bir şahıs nesnesi gerektirir ("told me"); "say" ise "to" olmadan doğrudan bir kişiyi alamaz ("said to me").',
        },
        {
          wrong: 'He asked me where did I buy my jacket.',
          right: 'He asked me where I had bought my jacket.',
          why: 'Dolaylı sorular düz cümle sırası kullanır (özne fiilden önce gelir) ve "do/does/did" yardımcı fiilini asla tutmaz.',
        },
        {
          wrong: 'The clerk asked me was I paying by card.',
          right: 'The clerk asked me if I was paying by card.',
          why: 'Aktarılan evet/hayır soruları mutlaka "if" veya "whether" ile başlatılmalıdır.',
        },
        {
          wrong: "The doctor told me don't drink coffee at night.",
          right: 'The doctor told me not to drink coffee at night.',
          why: 'Olumsuz dolaylı emirler asla "don\'t" değil, "not to + yalın fiil" kullanır.',
        },
        {
          wrong: 'Yesterday she said she would submit the essay tomorrow.',
          right: 'Yesterday she said she would submit the essay the next day.',
          why: 'Gün değiştiğinde "tomorrow", "yesterday" ve "now" gibi zaman ifadeleri "the next day", "the day before" ve "then" olarak kayar.',
        },
      ],
      proTips: [
        'Hızlı ezber kuralı: "say something (to someone)" ile "tell someone something" farkını aklınızda tutun.',
        'Zaman/yer değişimleri: today → that day, yesterday → the day before, tomorrow → the next day / the following day, here → there, now → then, this → that.',
        'Basit "said" yerine daha net aktarma fiilleri kullanın: "suggest + -ing", "admit + -ing", "promise + to V1", "refuse + to V1", "warn + nesne + not to V1".',
        '"would", "could", "might", "should" ve "ought to" kip fiilleri dolaylı anlatımda daha fazla değişime uğramaz.',
      ],
    },
  },

  'relative-clauses': {
    title: 'İlgi Cümlecikleri (Relative Clauses)',
    shortDesc:
      'who, which, that, whose, where bağlaçlarıyla ve tanımlayıcı / tanımlayıcı olmayan virgül kullanımıyla fikirleri akıcı biçimde birleştirin.',
    lesson: {
      overview:
        'İlgi cümlecikleri (relative clauses) bir cümledeki ismi tanımlar veya niteler; böylece iki kısa cümleyi tek, net ve doğal bir cümlede birleştirmenizi sağlar. İlgi zamirleriyle ("who", "which", "that", "whose", "whom") veya ilgi zarflarıyla ("where", "when", "why") başlarlar. Tanımlayıcı cümlecikler (virgülsüz, temel anlam) ile tanımlayıcı olmayan cümlecikler (virgüllü, ek bilgi) arasında doğru seçim yapmak temel bir B1–B2 becerisidir.',
      whenToUse: [
        {
          title: 'İnsanlar, Nesneler ve Sahiplik',
          explanation:
            'İnsanlar için "who" (tanımlayıcı cümleciklerde "that" de olur), nesneler ve hayvanlar için "which" (tanımlayıcı cümleciklerde "that" de olur), hem insanlarda hem nesnelerde sahiplik göstermek için ise "whose" kullanın.',
          signalWords: ['who', 'which', 'that', 'whose', 'whom'],
          examples: [
            {
              en: 'The engineer who designed this bridge won an international award.',
              tr: 'Bu köprüyü tasarlayan mühendis uluslararası bir ödül kazandı.',
            },
            {
              en: 'I still have the notebook that you lent me last autumn.',
              tr: 'Geçen sonbaharda bana ödünç verdiğin defter hâlâ bende.',
            },
            {
              en: 'We spoke to a novelist whose latest book became a bestseller.',
              tr: 'Son kitabı çok satanlar listesine giren bir romancıyla konuştuk.',
            },
          ],
        },
        {
          title: 'Yerler ve Zamanlar (where / when)',
          explanation:
            'İsim, bir eylemin gerçekleştiği konumsa ("in/at which") "where", bir zaman dilimiyse "when" kullanın. Ancak yerin kendisi fiilin öznesi veya doğrudan nesnesiyse (ör. "opened", "we visited"), "where" yerine "which" veya "that" kullanın.',
          signalWords: ['where', 'when', 'the place where', 'the day when'],
          examples: [
            {
              en: 'That is the cafe where we first met three years ago.',
              tr: 'İşte üç yıl önce ilk kez tanıştığımız kafe.',
            },
            {
              en: 'The cafe that opened across the street serves amazing espresso.',
              tr: 'Karşı caddede açılan kafe harika espresso servis ediyor.',
            },
            {
              en: 'I will never forget the summer when I learned to sail.',
              tr: 'Yelken yapmayı öğrendiğim o yazı asla unutmayacağım.',
            },
          ],
        },
        {
          title: 'Tanımlayıcı İlgi Cümlecikleri (Temel Bilgi)',
          explanation:
            'Tanımlayıcı bir cümlecik (defining clause), tam olarak HANGİ kişi veya şeyden bahsettiğinizi belirler; bu yüzden virgül KULLANILMAZ. İnsanlar veya nesneler için "that" kullanabilirsiniz ve ilgi zamiri cümleciğin nesnesi olduğunda "who/which/that" düşürülebilir.',
          signalWords: ['no commas', 'identifies which one', 'that allowed', 'object pronoun optional'],
          examples: [
            {
              en: 'Students who hand in their essays late lose five points.',
              tr: 'Ödevlerini geç teslim eden öğrenciler beş puan kaybeder.',
            },
            {
              en: 'The movie (that) we watched yesterday was surprisingly funny.',
              tr: 'Dün izlediğimiz film şaşırtıcı derecede komikti.',
            },
            {
              en: 'Do you know the woman wearing the green coat who called earlier?',
              tr: 'Az önce arayan yeşil paltolu kadını tanıyor musun?',
            },
          ],
        },
        {
          title: 'Tanımlayıcı Olmayan İlgi Cümlecikleri (Ek Bilgi)',
          explanation:
            'Tanımlayıcı olmayan bir cümlecik (non-defining clause), zaten açıkça belli olan bir isim (özel ad veya benzersiz bir yer gibi) hakkında ek bilgi verir. Her zaman iki virgül arasına alın, ASLA "that" kullanmayın ve ilgi zamirini ASLA düşürmeyin.',
          signalWords: ['comma pair', 'never "that"', 'extra detail', 'proper nouns'],
          examples: [
            {
              en: 'My older brother, who lives in Canada, is visiting us next week.',
              tr: 'Kanada’da yaşayan ağabeyim gelecek hafta bizi ziyaret edecek.',
            },
            {
              en: 'Istanbul, which connects Europe and Asia, has a rich history.',
              tr: 'Avrupa ve Asya’yı birleştiren İstanbul zengin bir tarihe sahiptir.',
            },
            {
              en: 'He arrived twenty minutes late, which annoyed the interviewer.',
              tr: 'Yirmi dakika geç geldi, bu da görüşmeciyi sinirlendirdi.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Tanımlayıcı Özne Cümleciği',
          affirmative: 'İsim + who/which/that + Fiil + ... (virgülsüz)',
          negative: 'İsim + who/which/that + olumsuz Fiil + ...',
          question: 'Who is the person + who/that + Fiil + ...?',
          example: 'The bike that stands near the gate belongs to Sam.',
        },
        {
          label: 'Tanımlayıcı Nesne Cümleciği (Zamir İsteğe Bağlı)',
          affirmative: 'İsim + (who/which/that) + Özne + Fiil + ...',
          negative: 'İsim + (who/which/that) + Özne + olumsuz Fiil + ...',
          question: 'Is this the book + (which/that) + you wanted?',
          example: 'The restaurant (which) we chose had live jazz.',
        },
        {
          label: 'Tanımlayıcı Olmayan Cümlecik (Her Zaman Virgüllü)',
          affirmative: 'İsim, who/which/whose/where + yan cümle, ana cümle',
          negative: 'İsim, who/which + olumsuz yan cümle, ana cümle',
          question: 'Did you visit Kyoto, which is famous for its temples?',
          example: 'Mount Ararat, which is the highest peak in Turkey, attracts climbers.',
        },
      ],
      quickTable: {
        title: 'Bir Bakışta İlgi Zamirleri ve Zarfları',
        headers: ['Sözcük', 'Neye Gönderme Yapar?', 'Virgülden Sonra Kullanılır mı?', 'Örnek'],
        rows: [
          ['who', 'İnsanlar (özne/nesne)', 'Evet', 'Dr. Kaya, who teaches biology, retired.'],
          ['which', 'Nesneler / hayvanlar / tüm cümle', 'Evet', 'The laptop, which cost $900, crashed.'],
          ['that', 'İnsan veya nesne (yalnızca tanımlayıcı)', 'Hayır', 'The bus that stops here runs late.'],
          ['whose', 'Sahiplik (insan veya nesne)', 'Evet', 'A friend whose sister is a pilot called.'],
          ['where', 'Yerler ("in/at which")', 'Evet', 'Lisbon, where I studied, is sunny.'],
          ['when', 'Zamanlar ("in/on which")', 'Evet', '2020 was the year when we moved.'],
          ['why', 'Nedenler ("for which")', 'Hayır (yalnızca tanımlayıcı)', 'That is the reason why I left early.'],
          ['whom', 'İnsanlar (resmî nesne / edat sonrası)', 'Evet', 'The candidate to whom I spoke left.'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'London, that is the capital of the UK, gets a lot of rain.',
          right: 'London, which is the capital of the UK, gets a lot of rain.',
          why: 'Virgülden sonra gelen tanımlayıcı olmayan ilgi cümleciğinde asla "that" kullanmayın; nesneler ve yerler için "which" kullanın.',
        },
        {
          wrong: 'The book that I bought it yesterday is amazing.',
          right: 'The book that I bought yesterday is amazing.',
          why: 'İlgi zamiri zaten nesneyi temsil ettiği için nesne zamirini ("it", "him", "them") tekrar etmeyin.',
        },
        {
          wrong: "She is a designer who's work appears in major magazines.",
          right: 'She is a designer whose work appears in major magazines.',
          why: '"Who\'s", "who is" veya "who has" anlamına gelir; bir isimden önce sahiplik bildiren "whose" kullanın.',
        },
        {
          wrong: 'The museum where we visited last Sunday was free.',
          right: 'The museum that we visited last Sunday was free.',
          why: '"Visit" yer ifadesi değil doğrudan nesne alır ("visit a museum"); bu yüzden "where" yerine "which" veya "that" kullanın.',
        },
        {
          wrong: 'The students who lives nearby walk to school.',
          right: 'The students who live nearby walk to school.',
          why: 'Özne konumundaki ilgi cümleciğinin fiili, nitelediği isimle uyumlu olmalıdır ("students" → "live").',
        },
      ],
      proTips: [
        'Virgül gerekip gerekmediğini test edin: ilgi cümleciğini çıkarın. Cümle hâlâ ismi net biçimde tanımlıyorsa, bu tanımlayıcı olmayan bir cümleciktir ve virgül gerekir.',
        'Unutmayın: virgülden sonra gelen "which", önceki cümlenin TAMAMINA yorum yapabilir (ör. "She passed with honors, which surprised nobody.").',
        'Resmî yazıda edatlar "which" veya "whom" önüne taşınır ("the company for which I work", "the colleague with whom she traveled").',
        '"where"i yalnızca ayrı bir cümlede onun yerine "there" koyabiliyorsanız kullanın ("We met there" → "where we met").',
      ],
    },
  },

  'gerunds-infinitives': {
    title: 'Ulaçlar ve Mastarlar (Gerunds & Infinitives)',
    shortDesc:
      'verb-ing, to-infinitive, yalın mastar kalıplarında, edat kullanımında ve ileri düzey anlam değişimlerinde ustalaşın.',
    lesson: {
      overview:
        'İngilizcede iki fiil yan yana geldiğinde ikinci fiil ya gerund ("verb + -ing"), ya tam mastar ("to + yalın fiil") ya da yalın mastar ("yalın fiil") biçimini alır. Bazı fiiller kesin olarak tek bir kalıba izin verirken, "stop", "remember", "forget", "regret" ve "try" gibi ileri düzey fiiller kendilerinden sonra gelen yapıya göre anlam değiştirir. Edat kurallarına ve edilgen biçimlere ("being told", "to be invited") hâkim olmak İngilizcenizi C1 doğruluğuna taşır.',
      whenToUse: [
        {
          title: 'Gerund (-ing): Edatlar, Özneler ve -ing Alan Fiiller',
          explanation:
            'Her edattan sonra ("look forward to", "be used to" ve "object to" yapılarındaki "to" dâhil), cümlenin öznesi olarak ve "enjoy", "avoid", "mind", "suggest", "admit", "deny", "finish", "keep", "risk" gibi fiillerden sonra gerund (-ing) kullanın.',
          signalWords: ['enjoy', 'avoid', 'suggest', 'admit', 'mind', 'look forward to', 'instead of', 'good at'],
          examples: [
            {
              en: 'Swimming early in the morning boosts my energy all day.',
              tr: 'Sabah erken saatlerde yüzmek tüm gün enerjimi artırıyor.',
            },
            {
              en: 'She denied breaking the vase, despite the evidence.',
              tr: 'Kanıtlara rağmen vazoyu kırdığını inkâr etti.',
            },
            {
              en: 'I really look forward to meeting your family next month.',
              tr: 'Gelecek ay ailenle tanışmayı gerçekten dört gözle bekliyorum.',
            },
          ],
        },
        {
          title: 'Tam Mastar (to + V1): Amaç, Sıfatlar ve to Alan Fiiller',
          explanation:
            'Bir eylemin amacını belirtmek için, sıfatlardan sonra ("easy to read", "glad to help") ve "decide", "agree", "refuse", "promise", "afford", "manage", "plan", "hope", "seem", "pretend" gibi fiillerden sonra "to + yalın fiil" kullanın.',
          signalWords: ['decide', 'agree', 'refuse', 'manage', 'afford', 'hope', 'easy to', 'in order to'],
          examples: [
            {
              en: 'They managed to catch the very last ferry across the bay.',
              tr: 'Körfezi geçen en son vapura yetişmeyi başardılar.',
            },
            {
              en: 'I went to the bookstore to buy a dictionary for class.',
              tr: 'Ders için bir sözlük almak üzere kitapçıya gittim.',
            },
            {
              en: 'It is important not to interrupt speakers during a panel.',
              tr: 'Bir panel sırasında konuşmacıların sözünü kesmemek önemlidir.',
            },
          ],
        },
        {
          title: 'Anlam Değişimleri: stop, remember, forget, regret, try',
          explanation:
            'Bu sık kullanılan fiiller "-ing" ile daha önceki/gerçek bir deneyime, "to + V1" ile ise gelecekteki bir göreve, amaca ya da çabaya gönderme yapar. Bu karşıtlığa dikkat etmek ciddi yanlış anlamaları önler.',
          signalWords: ['stop', 'remember', 'forget', 'regret', 'try', 'go on', 'mean'],
          examples: [
            {
              en: 'He stopped smoking last year. / He stopped to buy coffee.',
              tr: 'Geçen yıl sigara içmeyi bıraktı. / Kahve almak için durdu.',
            },
            {
              en: 'I remember locking the door. / Please remember to lock the door.',
              tr: 'Kapıyı kilitlediğimi hatırlıyorum. / Lütfen kapıyı kilitlemeyi unutma.',
            },
            {
              en: 'We regret to inform you that the flight is canceled.',
              tr: 'Uçuşun iptal edildiğini size bildirmekten üzüntü duyarız.',
            },
          ],
        },
        {
          title: 'Yalın Mastarlar, "used to" ve Edilgen Biçimler (C1)',
          explanation:
            'Etken "make", "let" ve "had better" yapılarından sonra yalın mastar (to olmadan V1) kullanın. Geçmiş alışkanlık olan "used to + V1" yapısını, alışkın olma anlamındaki "be/get used to + -ing" ile karşılaştırın. Özne ikinci eylemden etkileniyorsa "being + V3" veya "to be + V3" kullanın.',
          signalWords: ['make', 'let', 'would rather', 'be used to', 'being + V3', 'to be + V3'],
          examples: [
            {
              en: 'Our trainer made us repeat the sprint three times.',
              tr: 'Antrenörümüz bize koşuyu üç kez tekrarlattı.',
            },
            {
              en: 'She is finally used to driving on the left side of the road.',
              tr: 'Sonunda yolun sol tarafından araba kullanmaya alıştı.',
            },
            {
              en: 'Nobody enjoys being ignored during an important meeting.',
              tr: 'Önemli bir toplantı sırasında görmezden gelinmekten kimse hoşlanmaz.',
            },
          ],
        },
      ],
      structures: [
        {
          label: 'Gerund Kalıbı (Fiil / Edat + -ing)',
          affirmative: 'Fiil/Edat + V-ing  |  Edilgen: Fiil/Edat + being + V3',
          negative: 'Fiil/Edat + not + V-ing',
          question: 'Do you mind + (my) + V-ing?',
          example: 'He avoided answering. / She hates not being consulted.',
        },
        {
          label: 'Tam Mastar Kalıbı (to + V1)',
          affirmative: 'Fiil/Sıfat + to + V1  |  Edilgen: Fiil + to be + V3',
          negative: 'Fiil/Sıfat + not to + V1',
          question: 'Did they agree + to + V1?',
          example: 'She hopes to be invited. / He promised not to reveal the secret.',
        },
        {
          label: 'Yalın Mastar ve Edilgen "make"',
          affirmative: 'Etken: make/let + nesne + V1  |  Edilgen: be made + to + V1',
          negative: "don't let + nesne + V1",
          question: 'Did they make you + V1?',
          example: 'They let us leave early. / We were made to wait outside.',
        },
      ],
      quickTable: {
        title: 'Anlamı Değişen Fiiller (-ing ve to + V1)',
        headers: ['Fiil', '-ing (Gerund) ile Anlamı', 'to + V1 (Infinitive) ile Anlamı'],
        rows: [
          ['stop', 'Süren bir alışkanlığı/eylemi bırakmak', 'Başka bir şey yapmak için durmak'],
          ['remember', 'Geçmiş bir anıyı hatırlamak', 'Bir görevi yapmayı unutmamak'],
          ['forget', 'Geçmiş bir deneyimi unutmak (nadir/olumsuz)', 'Yapılması gereken bir şeyi yapmayı ihmal etmek'],
          ['regret', 'Geçmiş bir eylem için pişman olmak', 'Kötü bir haberi bildirirken üzülmek (resmî)'],
          ['try', 'Olası bir çözümü denemek / test etmek', 'Başarmak için zor bir çaba göstermek'],
          ['go on', 'Aynı etkinliği sürdürmek', 'Yeni, farklı bir adıma/konuya geçmek'],
          ['mean', 'Sonuç olarak gerektirmek / içermek', 'Bir şey yapmayı amaçlamak veya planlamak'],
        ],
      },
      commonMistakes: [
        {
          wrong: 'I am looking forward to see you this weekend.',
          right: 'I am looking forward to seeing you this weekend.',
          why: '"look forward to" kalıbındaki "to" bir edattır; bu yüzden kendisinden sonra her zaman gerund (-ing) gelmelidir.',
        },
        {
          wrong: 'She suggested to take the coastal road instead.',
          right: 'She suggested taking the coastal road instead.',
          why: '"Suggest" asla to-infinitive almaz; gerund (-ing) veya "that"li yan cümle alır.',
        },
        {
          wrong: "My boss made me to stay until eight o'clock.",
          right: "My boss made me stay until eight o'clock.",
          why: 'Etken çatıda "make" ve "let" yalın mastar ("to" olmadan) alır. Yalnızca edilgen "be made" yapısı "to" ekler.',
        },
        {
          wrong: 'He is not used to live in such a cold climate.',
          right: 'He is not used to living in such a cold climate.',
          why: '"Be used to" (alışkın olmak) kalıbında "to" bir edattır ve ardından "-ing" gelir.',
        },
        {
          wrong: 'If the screen freezes, try to restart your computer.',
          right: 'If the screen freezes, try restarting your computer.',
          why: 'Basit bir test veya olası çözüm önerirken "try + -ing" kullanın; "try + to V1" zor bir çaba harcamayı ifade eder.',
        },
      ],
      proTips: [
        'Edat olan "to"ya dikkat edin: "look forward to", "be/get used to", "object to", "be committed to", "confess to" ve "adapt to" yapılarının HEPSİ "-ing" alır.',
        'Herhangi bir gerund veya mastarı olumsuz yapmak için doğrudan önüne "not" koyun ("regret not calling", "decide not to go").',
        '"advise", "allow", "encourage" ve "recommend" fiilleri nesne yokken "-ing" ("advise leaving early"), nesne VARKEN "to + V1" ("advise them to leave early") alır.',
        'Edilgen çatıda "make" fiili "to"yu geri kazanır: etken "They made him apologize" cümlesi edilgen "He was made to apologize." olur.',
      ],
    },
  },
};

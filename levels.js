/**
 * ============================================
 * ETİKET AVCISI - Seviye Tanımları
 * ============================================
 * Bu dosyada oyunun seviyeleri ve soruları tanımlanır.
 * Yeni seviye eklemek için bu dosyaya yeni bir nesne eklemeniz yeterlidir.
 *
 * Seviye Yapısı:
 * - id: Benzersiz seviye numarası
 * - name: Seviye adı
 * - description: Kısa açıklama
 * - icon: Emoji ikon
 * - tags: Öğretilen HTML etiketleri
 * - questions: Soru dizisi
 *
 * Soru Türleri:
 * - multiple-choice: Çoktan seçmeli (4 seçenek)
 * - code-fill: Kod içindeki boşlukları doldurma
 * - code-write: Sıfırdan HTML kod yazma
 * - code-fix: Hatalı kodu düzeltme
 * - predict: Kodun ekranda ne oluşturacağını tahmin etme
 */

const LEVELS = [
  // ==========================================
  // SEVİYE 1: "Kapıya Geldik"
  // HTML belgesinin temel yapısı
  // ==========================================
  {
    id: 1,
    name: "Kapıya Geldik",
    description: "HTML belgesinin temel yapısını öğren",
    icon: "🚪",
    tags: ["<!DOCTYPE html>", "<html>", "<head>", "<body>", "<title>"],
    questions: [
      {
        id: 1,
        type: "multiple-choice",
        question: "<!DOCTYPE html> bildiriminin amacı nedir?",
        code: null,
        options: [
          "Sayfaya başlık ekler",
          "Tarayıcıya HTML5 olduğunu söyler",
          "Sayfayı güzelleştirir",
          "JavaScript çalıştırır"
        ],
        correct: 1,
        hint: "Bu bildirim tarayıcıya sayfanın hangi HTML sürümüyle yazıldığını söyler.",
        explanation:
          "<!DOCTYPE html> tarayıcıya sayfanın HTML5 ile yazıldığını bildirir. Bu, sayfanın en başına yazılır."
      },
      {
        id: 2,
        type: "multiple-choice",
        question: "HTML sayfasının tüm içeriğini saran etiket hangisidir?",
        code: null,
        options: ["<body>", "<html>", "<head>", "<page>"],
        correct: 1,
        hint: "Bu etiket sayfanın en dış kabuğudur, her şey bu etiketin içinde yer alır.",
        explanation:
          "<html> etiketi tüm HTML belgesini sarar. <!DOCTYPE html>'den sonra, </html>'den önce gelir."
      },
      {
        id: 3,
        type: "multiple-choice",
        question: "<head> bölümü içinde aşağıdakilerden hangisi bulunur?",
        code: null,
        options: [
          "Ekranda görünen yazılar",
          "Sayfa hakkında bilgiler (başlık, meta)",
          "Görseller ve videolar",
          "Formlar ve butonlar"
        ],
        correct: 1,
        hint: "<head> bölümü görünmez, sayfa hakkında bilgi verir.",
        explanation:
          "<head> bölümü sayfa hakkında bilgi içerir. <title>, <meta>, <link> gibi etiketler burada yer alır."
      },
      {
        id: 4,
        type: "multiple-choice",
        question: "Tarayıcı sekmesinde görünen başlık hangi etiketle yazılır?",
        code: null,
        options: ["<header>", "<title>", "<heading>", "<meta>"],
        correct: 1,
        hint: "Bu etiket <head> bölümü içinde yer alır.",
        explanation:
          "<title> etiketi tarayıcı sekmesinde görünen başlığı belirler ve <head> bölümü içinde yer alır."
      },
      {
        id: 5,
        type: "code-fill",
        question: "Eksik HTML etiketlerini tamamlayın:",
        template: [
          "&lt;!DOCTYPE html&gt;",
          "&lt;html&gt;",
          "  &lt;____&gt;",
          "    &lt;title&gt;Benim Sayfam&lt;/title&gt;",
          "  &lt;/head&gt;",
          "  &lt;body&gt;",
          "    &lt;h1&gt;Merhaba Dunya&lt;/h1&gt;",
          "  &lt;/body&gt;",
          "&lt;/html&gt;"
        ],
        blanks: ["head"],
        hint: "Sayfa hakkında bilgi taşıyan bölüm hangisiydi?",
        explanation:
          "<head> bölümü, <title> gibi sayfa hakkında bilgi veren etiketleri barındırır."
      },
      {
        id: 6,
        type: "code-fill",
        question: "Eksik kapanış etiketini tamamlayın:",
        template: [
          "&lt;!DOCTYPE html&gt;",
          "&lt;html&gt;",
          "  &lt;head&gt;",
          "    &lt;title&gt;Benim Sayfam&lt;/title&gt;",
          "  &lt;/____&gt;",
          "  &lt;body&gt;",
          "    &lt;h1&gt;Merhaba&lt;/h1&gt;",
          "  &lt;/body&gt;",
          "&lt;/html&gt;"
        ],
        blanks: ["head"],
        hint: "Her açılan etiket kapanmalıdır. <head> ile açılan etiket nasıl kapanır?",
        explanation:
          "HTML'de her açılan etiket kapanmalıdır. <head> ile açılan etiket </head> ile kapanır."
      },
      {
        id: 7,
        type: "code-write",
        question:
          "En basit HTML sayfasını yazın. Sadece gerekli temel etiketleri kullanın:",
        requirements: [
          "<!DOCTYPE html> bildirimi olmalı",
          "<html> etiketi olmalı",
          "<head> ve <body> bölümleri olmalı",
          "<title> etiketi olmalı",
          "İçerik olarak 'Merhaba' yazmalı"
        ],
        validation: {
          mustContain: ["<!DOCTYPE html>", "<html>", "</html>"],
          mustContainOne: ["<head>", "<body>"],
          mustContainOneStrict: ["<title>"],
          contentCheck: "Merhaba"
        },
        hint: "Sırayla: DOCTYPE, html, head (içinde title), body (içinde içerik), html kapanış",
        explanation:
          "Temel HTML yapısı: <!DOCTYPE html> → <html> → <head> + <body> → </html>"
      },
      {
        id: 8,
        type: "predict",
        question: "Aşağıdaki kodun tarayıcıda nasıl göründüğünü tahmin edin:",
        code: [
          "<!DOCTYPE html>",
          "<html>",
          "<head>",
          "  <title>Test Sayfasi</title>",
          "</head>",
          "<body>",
          "  <h1>Merhaba Dunya</h1>",
          "</body>",
          "</html>"
        ],
        options: [
          "Sayfada 'Merhaba Dunya' başlık olarak görünür",
          "Tarayıcı sekmesinde 'Test Sayfasi' yazısı görünür",
          "Hem选项 1 hem选项 2 doğrudur",
          "Hiçbir şey görünmez"
        ],
        correct: 2,
        hint: " hem <title> tarayıcı sekmesinde, hem <h1> sayfada görünür.",
        explanation:
          "<title> tarayıcı sekmesinde, <h1> ise sayfanın kendisinde büyük başlık olarak görünür."
      },
      {
        id: 9,
        type: "code-write",
        question:
          "'Hosgeldiniz' başlıklı bir HTML sayfası oluşturun. Başlık tarayıcı sekmesinde görünsün:",
        requirements: [
          "Sayfa yapısı doğru olmalı (DOCTYPE, html, head, body)",
          "Tarayıcı sekmesinde 'Hosgeldiniz' yazmalı",
          "Sayfa içinde 'Hosgeldiniz' başlığı olmalı"
        ],
        validation: {
          mustContain: ["<!DOCTYPE html>", "<html>", "</html>"],
          mustContainOne: ["<head>", "<body>"],
          mustContainOneStrict: ["<title>"],
          contentCheck: "Hosgeldiniz"
        },
        hint: "<title> tarayıcı sekmesini, <h1> sayfadaki başlığı belirler.",
        explanation:
          "İki 'Hosgeldiniz' olmalı: biri <title> (sekme), biri <h1> (sayfa içeriği)."
      },
      {
        id: 10,
        type: "code-fix",
        question: "Aşağıdaki HTML kodunda hataları bulup düzeltin:",
        code: [
          "<!DOCTYPE html>",
          "<html>",
          "<head>",
          "  <title>Benim Sayfam</title>",
          "<body>",
          "  <h1>Merhaba</h1>",
          "</body>",
          "</html>"
        ],
        errors: [
          {
            line: 5,
            description: "<head> etiketi kapanmamış",
            fix: "</head> eklenecek"
          }
        ],
        hint: "Her açılan etiket kapanmalıdır. <head> etiketi ne zaman kapanıyor?",
        explanation:
          "5. satırda </head> etiketi eksik. Her açılan etiket kapanmalıdır."
      }
    ]
  },

  // ==========================================
  // SEVİYE 2: "Başlık Dağları"
  // h1-h6 başlık etiketleri
  // ==========================================
  {
    id: 2,
    name: "Baslik Daglari",
    description: "h1-h6 başlık etiketlerini öğren",
    icon: "🏔️",
    tags: ["<h1>", "<h2>", "<h3>", "<h4>", "<h5>", "<h6>"],
    questions: [
      {
        id: 1,
        type: "multiple-choice",
        question: "HTML'de en büyük başlık etiketi hangisidir?",
        code: null,
        options: ["<h6>", "<h1>", "<header>", "<title>"],
        correct: 1,
        hint: "Sayılar büyüdükçe başlık küçülür.",
        explanation:
          "<h1> en büyük, <h6> en küçük başlık etiketidir."
      },
      {
        id: 2,
        type: "multiple-choice",
        question: "Bir sayfada kaç tane <h1> etiketi bulunmalıdır?",
        code: null,
        options: [
          "Sınırsız",
          "En fazla 2",
          "Genellikle 1",
          "Hiç olmamalı"
        ],
        correct: 2,
        hint: "Sayfanın ana konusunu temsil eden bir tane başlık yeterlidir.",
        explanation:
          "Her sayfada genellikle tek bir <h1> bulunur. Bu sayfanın ana konusunu temsil eder."
      },
      {
        id: 3,
        type: "multiple-choice",
        question: "Başlık etiketlerinin doğru sıralaması nedir?",
        code: null,
        options: [
          "h1 → h3 → h2 → h4",
          "h1 → h2 → h3 → h4",
          "h6 → h5 → h4 → h3",
          "Sıralama önemli değil"
        ],
        correct: 1,
        hint: "Başlıklar hiyerarşik olmalıdır, büyükten küçüğe doğru.",
        explanation:
          "Başlıklar hiyerarşik sıralanmalıdır: h1 → h2 → h3 → h4 → h5 → h6"
      },
      {
        id: 4,
        type: "code-fill",
        question: "Eksik başlık etiketlerini tamamlayın:",
        template: [
          "&lt;h1&gt;Ana Baslik&lt;/h1&gt;",
          "____&lt;h2&gt;Alt Baslik&lt;/h2&gt;",
          "____&lt;h3&gt;Detay&lt;/h3&gt;",
          "____&lt;h4&gt;Kucuk Detay&lt;/h4&gt;"
        ],
        blanks: ["", "", ""],
        hint: "h2 ve h3 etiketlerinde '>' işareti eksik.",
        explanation:
          "Her başlık etiketinin hem açma hem de kapanış etiketi olmalıdır: <h2>...</h2>"
      },
      {
        id: 5,
        type: "code-write",
        question: "h1'den h3'e kadar başlıklar oluşturun:",
        requirements: [
          "<h1> ile 'Ana Baslik' yazın",
          "<h2> ile 'Alt Baslik 1' yazın",
          "<h3> ile 'Detay 1' yazın"
        ],
        validation: {
          mustContain: [
            "<h1>Ana Baslik</h1>",
            "<h2>Alt Baslik 1</h2>",
            "<h3>Detay 1</h3>"
          ]
        },
        hint: "Her başlık kendi etiketiyle sarılmalı: <h1>...</h1>",
        explanation:
          "Başlıklar hiyerarşik olmalı: h1 > h2 > h3"
      },
      {
        id: 6,
        type: "predict",
        question: "Bu kodun ekranda nasıl göründüğünü tahmin edin:",
        code: [
          "<h1>Buyuk Baslik</h1>",
          "<h2>Orta Baslik</h2>",
          "<h3>Kucuk Baslik</h3>"
        ],
        options: [
          "Üç başlık da aynı boyutta görünür",
          "h1 en büyük, h3 en küçük görünür",
          "h3 en büyük, h1 en küçük görünür",
          "Sadece h1 görünür"
        ],
        correct: 1,
        hint: "Sayılar büyüdükçe yazı boyutu küçülür.",
        explanation:
          "h1 en büyük, h2 orta, h3 en küçük başlık olarak görünür."
      },
      {
        id: 7,
        type: "code-write",
        question:
          "Bir 'Seyahat Rehberi' sayfası oluşturun. Başlıklar hiyerarşik olmalı:",
        requirements: [
          "<h1> ile 'Seyahat Rehberi' (ana başlık)",
          "<h2> ile 'Istanbul' (alt başlık)",
          "<h2> ile 'Ankara' (alt başlık)",
          "Her iki şehir altında <h3> ile 'Gezilecek Yerler'"
        ],
        validation: {
          mustContain: ["Seyahat Rehberi", "Istanbul", "Ankara", "Gezilecek Yerler"]
        },
        hint: "h1 ana başlık, h2 şehirler, h3 alt bölümler olmalı.",
        explanation:
          "Hiyerarşi: h1 (sayfa) > h2 (bölümler) > h3 (alt bölümler)"
      },
      {
        id: 8,
        type: "code-fix",
        question: "Aşağıdaki kodda hataları bulun ve düzeltin:",
        code: [
          "<h1>Ana Baslik</h1>",
          "<h3>Atlanmis Baslik</h3>",
          "<h2>h3'ten sonra h2</h2>",
          "<h7>Bu etiket yok</h7>"
        ],
        errors: [
          {
            line: 2,
            description: "h2 atlanmış, h3 kullanılmış",
            fix: "h2 kullanılmalı"
          },
          {
            line: 4,
            description: "h7 etiketi mevcut değil",
            fix: "h7 yerine h6 veya daha küçük bir etiket kullanılmalı"
          }
        ],
        hint: "h2 atlanmış ve h7 diye bir etiket yok.",
        explanation:
          "Başlıklar sırayla gitmeli: h1 → h2 → h3. h7 diye bir etiket yoktur."
      },
      {
        id: 9,
        type: "code-write",
        question:
          "Bir 'Yemek Menusu' sayfası oluşturun:",
        requirements: [
          "<h1> ile 'Yemek Menusu'",
          "<h2> ile 'Ana Yemekler'",
          "İki tane <h3> ile yemek adları (ör: 'Kuru fasulye', 'Pilav')",
          "<h2> ile 'Tatlilar'",
          "Bir tane <h3> ile tatlı adı (ör: 'Sutlac')"
        ],
        validation: {
          mustContain: ["Yemek Menusu", "Ana Yemekler", "Kuru fasulye", "Pilav", "Tatlilar", "Sutlac"]
        },
        hint: "h1 menü, h2 kategoriler, h3 yemekler olmalı.",
        explanation:
          "Menü yapısı: h1 (başlık) > h2 (kategori) > h3 (ürün)"
      },
      {
        id: 10,
        type: "code-fix",
        question: "Bu kodu hatalı kısımları bularak düzeltin:",
        code: [
          "<!DOCTYPE html>",
          "<html>",
          "<head><title>Baslik Ornegi</title></head>",
          "<body>",
          "  <h1>Ana Baslik</h1>",
          "  <h1>Baska Bir Ana Baslik</h1>",
          "  <h3>h2 Atlandi</h3>",
          "  <h5>cok kucuk</h5>",
          "  <h3>h4 Atlandi</h3>",
          "</body>",
          "</html>"
        ],
        errors: [
          {
            line: 6,
            description: "İki tane h1 var, biri h2 olmalı",
            fix: "İkinci h1 yerine h2 kullanılmalı"
          },
          {
            line: 7,
            description: "h2 atlanmış",
            fix: "h3 yerine h2 kullanılmalı"
          }
        ],
        hint: "Bir sayfada tek h1 olmalı ve başlıklar sırayla gitmeli.",
        explanation:
          "Tek h1, ardından h2 → h3 → h4 sıralaması doğru olanıdır."
      }
    ]
  },

  // ==========================================
  // SEVİYE 3: "Paragraf Çölü"
  // p, br ve hr etiketleri
  // ==========================================
  {
    id: 3,
    name: "Paragraf Colu",
    description: "p, br ve hr etiketlerini öğren",
    icon: "🏜️",
    tags: ["<p>", "<br>", "<hr>", "</p>"],
    questions: [
      {
        id: 1,
        type: "multiple-choice",
        question: "<p> etiketinin temel amacı nedir?",
        code: null,
        options: [
          "Sayfaya başlık ekler",
          "Paragraf oluşturur",
          "Satır atlar",
          "Yatay çizgi çizer"
        ],
        correct: 1,
        hint: "p kelimesi 'paragraph' (paragraf) kısaltmasıdır.",
        explanation:
          "<p> etiketi paragraf oluşturur. Her paragraf kendi satırında başlar ve biter."
      },
      {
        id: 2,
        type: "multiple-choice",
        question: "<br> etiketi ne yapar?",
        code: null,
        options: [
          "Paragraf başlatır",
          "Yeni satır oluşturur (satır atlar)",
          "Yatay çizgi çizer",
          "Metni kalın yapar"
        ],
        correct: 1,
        hint: "br kelimesi 'break' (kırılma) kısaltmasıdır.",
        explanation:
          "<br> etiketi mevcut satırı kırar ve içeriği yeni satıra taşır."
      },
      {
        id: 3,
        type: "multiple-choice",
        question: "<br> etiketinin kapanış etiketi var mıdır?",
        code: null,
        options: [
          "Evet, </br> yazılmalıdır",
          "Hayır, self-closing bir etikettir",
          "İsteğe bağlıdır",
          "Sadece XHTML'de gerekir"
        ],
        correct: 1,
        hint: "Bazı etiketler kendi kendini kapatır, içeriği yoktur.",
        explanation:
          "<br> self-closing bir etikettir. İçerik barındırmaz, sadece satır atlama komutu verir."
      },
      {
        id: 4,
        type: "multiple-choice",
        question: "<hr> etiketi ne işe yarar?",
        code: null,
        options: [
          "Sayfayı tamamen temizler",
          "Yatay bir çizgi (ayraç) çizer",
          "Yeni sayfa başlatır",
          "Resim ekler"
        ],
        correct: 1,
        hint: "hr kelimesi 'horizontal rule' (yatay kural) kısaltmasıdır.",
        explanation:
          "<hr> etiketi sayfada yatay bir ayraç çizgisi oluşturur. Genellikle bölüm ayırıcı olarak kullanılır."
      },
      {
        id: 5,
        type: "code-fill",
        question: "Eksik etiketleri tamamlayın:",
        template: [
          "&lt;h1&gt;Baslik&lt;/h1&gt;",
          "____Birinci paragraf burada yaziyor.____",
          "____",
          "____Ikinci paragraf burada yaziyor.____"
        ],
        blanks: ["<p>", "</p>", "<br>", "<p>", "</p>"],
        hint: "Her paragraf <p> ile açılıp </p> ile kapanır.",
        explanation:
          "Paragraflar <p> ile sarılır. <br> ise satır atlamak için kullanılır."
      },
      {
        id: 6,
        type: "code-write",
        question: "İki paragraf ve aralarında yatay çizgi olan bir kod yazın:",
        requirements: [
          "İlk paragraf: 'Bu birinci paragraftir.'",
          "Ardından <hr> ile yatay çizgi",
          "İkinci paragraf: 'Bu ikinci paragraftir.'"
        ],
        validation: {
          mustContain: [
            "<p>Bu birinci paragraftir.</p>",
            "<hr>",
            "<p>Bu ikinci paragraftir.</p>"
          ]
        },
        hint: "Sırayla: <p>...</p>, <hr>, <p>...</p>",
        explanation:
          "Paragraflar <p> ile sarılır, <hr> araya yatay çizgi ekler."
      },
      {
        id: 7,
        type: "predict",
        question: "Bu kodun ekranda nasıl göründüğünü tahmin edin:",
        code: [
          "<h1>Sayfa Basligi</h1>",
          "<p>Birinci paragraf.</p>",
          "<p>Ikinci paragraf.</p>",
          "<hr>",
          "<p>Ucuncu paragraf.</p>"
        ],
        options: [
          "Tüm metin tek satırda görünür",
          "Üç paragraf ayrı satırlarda, ortada yatay çizgi var",
          "Sadece başlık görünür",
          "Hata oluşur"
        ],
        correct: 1,
        hint: "<p> her paragrafı ayrı satıra, <hr> yatay çizgi çizer.",
        explanation:
          "<p> paragrafları ayrı satırlara yerleştirir, <hr> ise araya yatay çizgi ekler."
      },
      {
        id: 8,
        type: "code-write",
        question:
          "Bir 'Hayvanlar Hakkinda' sayfası oluşturun:",
        requirements: [
          "<h1> ile 'Hayvanlar Hakkinda'",
          "<hr> ile ayırıcı çizgi",
          "<p> ile 'Kediler sevimli hayvanlardir.'",
          "<p> ile 'Kopekler sadik hayvanlardir.'",
          "<hr> ile另一个 ayirici cizgi",
          "<p> ile 'Tum hayvanlara saygi duymaliyiz.'"
        ],
        validation: {
          mustContain: ["Hayvanlar Hakkinda", "Kediler", "Kopekler", "Tum hayvanlara"]
        },
        hint: "Başlık, ardından paragraflar ve ayırıcı çizgiler.",
        explanation:
          "Sayfa yapısı: başlık → içerik paragrafları → ayırıcılar → kapanış."
      },
      {
        id: 9,
        type: "code-fix",
        question: "Aşağıdaki koddaki hataları bulun ve düzeltin:",
        code: [
          "<h1>Paragraf Ornegi</h1>",
          "<p>Birinci paragraf",
          "Ikinci satir</p>",
          "<p>Ikinci paragraf</p>",
          "<br>",
          "Paragraf olmadan metin</p>",
          "<hr>"
        ],
        errors: [
          {
            line: 6,
            description: "Eksik <p> etiketi, kapanış etiketi var ama açma yok",
            fix: "<p> eklenecek"
          }
        ],
        hint: "6. satırda </p> var ama başlangıç <p> etiketi eksik.",
        explanation:
          "Her </p> kapanış etiketinin karşılığında <p> açma etiketi olmalıdır."
      },
      {
        id: 10,
        type: "code-write",
        question: "Tam bir sayfa oluşturun:",
        requirements: [
          "Temel HTML yapısı (DOCTYPE, html, head, body)",
          "<title> 'Paragraf Ornegi'",
          "<h1> ile 'Paragraf Ornegi'",
          "İki paragraf: 'Bu sayfa paragraf ornegi gostermek icin hazirlanmistir.' ve 'Paragraflar <p> etiketi ile olusturulur.'",
          "Aralarında <hr> ile ayırıcı",
          "<p> ile 'Sayfamizin sonuna geldik.'"
        ],
        validation: {
          mustContain: [
            "<!DOCTYPE html>",
            "<html>",
            "</html>",
            "<head>",
            "<body>",
            "<title>",
            "<h1>",
            "<p>",
            "<hr>"
          ]
        },
        hint: "Tüm bilgileri birleştirin: yapı + başlık + içerik + ayırıcı.",
        explanation:
          "HTML sayfası: yapı (DOCTYPE, html) → başlık (head/title) → içerik (body/h1/p/hr)."
      }
    ],
    summary: {
      title: "Ne Öğrendin?",
      items: [
        "<p> etiketinin paragraf oluşturduğunu",
        "<br> ile satır atlandığını (self-closing)",
        "<hr> ile yatay çizgi (ayraç) çizildiğini",
        "Paragrafların <p> ile sarılması gerektiğini",
        "Metin düzeninde bu üç etiketin birlikte kullanıldığını"
      ]
    }
  },

  // ==========================================
  // SEVİYE 4: "Köprüler Şehri"
  // a (bağlantı) etiketi
  // ==========================================
  {
    id: 4,
    name: "Kopru Sehri",
    description: "a baglanti etiketini ogren",
    icon: "🌉",
    tags: ["<a>", "href", "target", "</a>"],
    questions: [
      {
        id: 1,
        type: "multiple-choice",
        question: "<a> etiketinin temel amaci nedir?",
        code: null,
        options: [
          "Goster ekler",
          "Sayfalar arasi baglanti kurar",
          "Metni kalin yapar",
          "Satir atlar"
        ],
        correct: 1,
        hint: "a kelimesi 'anchor' (capa) kelimesinden gelir.",
        explanation: "<a> etiketi sayfalar arasi baglanti kurar."
      },
      {
        id: 2,
        type: "multiple-choice",
        question: "Baglantinin hedefini tanimlayan onnitelik hangisidir?",
        code: null,
        options: ["src", "href", "link", "url"],
        correct: 1,
        hint: "Bu onnitelik 'hypertext reference' kisalmasidir.",
        explanation: "href onniteligi baglantinin hedef URL'sini belirtir."
      },
      {
        id: 3,
        type: "multiple-choice",
        question: "Baglanti metni nereye yazilir?",
        code: null,
        options: [
          "href onniteligine",
          "<a> ve </a> arasina",
          "<a> etiketinden once",
          "Baska bir etiket icine"
        ],
        correct: 1,
        hint: "Kullanici tiklayacagi metni gorur, bu metin etiketin icinde olmali.",
        explanation: "Baglanti metni <a> ve </a> arasina yazilir."
      },
      {
        id: 4,
        type: "code-fill",
        question: "Eksik baglanti etiketini tamamlayin:",
        template: [
          "&lt;a ____=\"https://ornek.com\"&gt;Ornek Site&lt;/a&gt;"
        ],
        blanks: ["href"],
        hint: "Baglantinin hedefini belirten onnitelik?",
        explanation: "href onniteligi baglantinin hedefini belirtir."
      },
      {
        id: 5,
        type: "code-fill",
        question: "Yeni sekmede acan baglantiyi tamamlayin:",
        template: [
          "&lt;a href=\"https://ornek.com\" ____=\"_blank\"&gt;Tikla&lt;/a&gt;"
        ],
        blanks: ["target"],
        hint: "Hangi sekmede acilacagini belirtir.",
        explanation: "target=\"_blank\" baglantiyi yeni sekmede acar."
      },
      {
        id: 6,
        type: "code-write",
        question: "https://google.com adresine giden 'Google'a Git' baglantisi yazin:",
        requirements: [
          "<a> etiketi kullanilmali",
          "href onniteligi olmali",
          "Baglanti metni 'Google'a Git' olmali"
        ],
        validation: {
          mustContain: ["<a", "href", "Google'a Git", "</a>"]
        },
        hint: "Yapi: <a href=\"URL\">Baglanti Metni</a>",
        explanation: "Dogru yapi: <a href=\"https://google.com\">Google'a Git</a>"
      },
      {
        id: 7,
        type: "code-write",
        question: "Yeni sekmede acilan bir baglanti yazin:",
        requirements: [
          "href onniteligi olmali",
          "target=\"_blank\" olmali",
          "Herhangi bir URL ve metin kullanabilirsiniz"
        ],
        validation: {
          mustContain: ["<a", "href=", "target=\"_blank\"", "</a>"]
        },
        hint: "target=\"_blank\" yeni sekme acar.",
        explanation: "Yeni sekme icin target=\"_blank\" kullanilir."
      },
      {
        id: 8,
        type: "code-fix",
        question: "Asagidaki baglanti kodunda hatalari bulun:",
        code: [
          "<a href=\"https://ornek.com\">Ornek Site</a>",
          "<a>Baglanti Eksik</a>",
          "<a href=\"https://google.com\">Google</a>"
        ],
        errors: [
          {
            line: 2,
            description: "href onniteligi eksik",
            fix: "href eklenmeli"
          }
        ],
        hint: "Her <a> etiketinde href onniteligi olmali.",
        explanation: "2. satirda href onniteligi eksik."
      },
      {
        id: 9,
        type: "code-fix",
        question: "Asagidaki koddaki hatayi bulun ve duzeltin:",
        code: [
          "<a href=\"https://ornek.com\">Site</a>",
          "<a href=\"https://google.com\">Google</a>",
          "<a>Link</a>"
        ],
        errors: [
          {
            line: 3,
            description: "3. baglantida href eksik",
            fix: "href eklenmeli"
          }
        ],
        hint: "3. baglantida href onniteligi nerede?",
        explanation: "3. baglantida href onniteligi eksik."
      },
      {
        id: 10,
        type: "code-write",
        question: "Iki baglanti olusturun: biri google.com'a, digeri ornek.com'a gitsin:",
        requirements: [
          "Iki farkli <a> etiketi olmali",
          "Her birinin href onniteligi olmali",
          "Farkli baglanti metinleri olmali"
        ],
        validation: {
          mustContain: ["<a", "href=", "</a>"]
        },
        hint: "Iki satir baglanti yazin, her biri farkli URL'e gitsin.",
        explanation: "Her baglanti kendi <a> etiketi icinde olmali."
      }
    ],
    summary: {
      title: "Ne Öğrendin?",
      items: [
        "<a> etiketinin sayfalar arasi baglanti kurdugunu",
        "href onniteliginin baglantinin hedefini belirttigini",
        "Baglanti metninin <a> ve </a> arasina yazildigini",
        "target=\"_blank\" ile yeni sekmede acilabildigini",
        "Her <a> etiketinde href olmasi gerektigini"
      ]
    }
  },

  // ==========================================
  // SEVİYE 5: "Görsel Galeri"
  // img etiketi
  // ==========================================
  {
    id: 5,
    name: "Gorsel Galeri",
    description: "img etiketini ogren",
    icon: "🖼️",
    tags: ["<img>", "src", "alt", "width", "height"],
    questions: [
      {
        id: 1,
        type: "multiple-choice",
        question: "img etiketinin gorevi nedir?",
        code: null,
        options: [
          "Metin yazar",
          "Gorsel gosterir",
          "Baglanti kurar",
          "Tablo olusturur"
        ],
        correct: 1,
        hint: "img kelimesi 'image' (gorsel) kisalmasidir.",
        explanation: "<img> etiketi sayfaya gorsel ekler."
      },
      {
        id: 2,
        type: "multiple-choice",
        question: "Gorselin yolunu/URL'sini belirten onnitelik hangisidir?",
        code: null,
        options: ["href", "src", "alt", "link"],
        correct: 1,
        hint: "Bu onnitelik 'source' (kaynak) kelimesinden gelir.",
        explanation: "src onniteligi gorselin yolunu/URL'sini belirtir."
      },
      {
        id: 3,
        type: "multiple-choice",
        question: "<img> etiketinin kapanis etiketi var midir?",
        code: null,
        options: [
          "Evet, </img> yazilmalidir",
          "Hayir, self-closing bir etikettir",
          "Istee baglidir",
          "Sadece XHTML'de gerekir"
        ],
        correct: 1,
        hint: "Bazi etiketler icerik barindirmaz, kendi kendini kapatir.",
        explanation: "<img> self-closing bir etikettir, icerik barindirmaz."
      },
      {
        id: 4,
        type: "multiple-choice",
        question: "Gorsel yuklenemediginde gorunen metin hangi onnitelikle yazilir?",
        code: null,
        options: ["title", "alt", "description", "text"],
        correct: 1,
        hint: "Bu onnitelik 'alternative' (alternatif) kelisinin kisalmasidir.",
        explanation: "alt onniteligi gorsel yuklenemediginde gorunen alternatif metni belirtir."
      },
      {
        id: 5,
        type: "code-fill",
        question: "Eksik img etiketini tamamlayin:",
        template: [
          "&lt;img ____=\"foto.jpg\" alt=\"Fotograf\"&gt;"
        ],
        blanks: ["src"],
        hint: "Gorselin yolunu/URL'sini belirten onnitelik?",
        explanation: "src onniteligi gorselin yolunu belirtir."
      },
      {
        id: 6,
        type: "code-fill",
        question: "Alternatif metni ekleyin:",
        template: [
          "&lt;img src=\"kedi.jpg\" ____=\"Kucuk bir kedi\"&gt;"
        ],
        blanks: ["alt"],
        hint: "Gorsel yuklenemediginde gorunecek metin?",
        explanation: "alt onniteligi erisilebilirlik icin onemlidir."
      },
      {
        id: 7,
        type: "code-write",
        question: "manzara.jpg gorselini gosteren img etiketi yazin:",
        requirements: [
          "src onniteligi olmali",
          "alt onniteligi olmali",
          "Gorsel yolu 'manzara.jpg' olmali"
        ],
        validation: {
          mustContain: ["<img", "src=\"manzara.jpg\"", "alt="]
        },
        hint: "Yapi: <img src=\"yol\" alt=\"aciklama\">",
        explanation: "Dogru yapi: <img src=\"manzara.jpg\" alt=\"Manzara\">"
      },
      {
        id: 8,
        type: "code-write",
        question: "300x200 piksel boyutunda gorsel olusturun:",
        requirements: [
          "src onniteligi olmali",
          "alt onniteligi olmali",
          "width=\"300\" olmali",
          "height=\"200\" olmali"
        ],
        validation: {
          mustContain: ["<img", "src=", "alt=", "width=\"300\"", "height=\"200\""]
        },
        hint: "width ve height onnitelikleri boyutu belirtir.",
        explanation: "Boyut icin width ve height onnitelikleri kullanilir."
      },
      {
        id: 9,
        type: "code-fix",
        question: "Asagidaki img kodunda hatalari bulun:",
        code: [
          "<img src=\"foto.jpg\">",
          "<img src=\"kedi.jpg\" alt=\"Kedi\">",
          "<img alt=\"Gorsel\" >"
        ],
        errors: [
          {
            line: 1,
            description: "1. img'de alt onniteligi eksik",
            fix: "alt eklenmeli"
          },
          {
            line: 3,
            description: "3. img'de src onniteligi eksik",
            fix: "src eklenmeli"
          }
        ],
        hint: "Her <img>'de hem src hem de alt olmali.",
        explanation: "Her <img> etiketinde hem src hem de alt onniteligi olmalidir."
      },
      {
        id: 10,
        type: "code-fix",
        question: "Hatali gorsel kodunu duzeltin:",
        code: [
          "<img src=\"kedi.jpg\" alt=\"Kedi\">",
          "<img src=\"\">",
          "<img alt=\"Gorsel yok\">"
        ],
        errors: [
          {
            line: 2,
            description: "src degeri bos",
            fix: "Gorsel yolu eklenmeli"
          },
          {
            line: 3,
            description: "src onniteligi tamamen eksik",
            fix: "src eklenmeli"
          }
        ],
        hint: "Her <img>'de src onniteligi gorsel yolu icermeli.",
        explanation: "src onniteligi gorsel yolu icermeli, bos olamaz."
      }
    ],
    summary: {
      title: "Ne Öğrendin?",
      items: [
        "<img>'nin self-closing bir etiket oldugunu",
        "src onniteliginin gorselin yolunu/URL'sini belirttigini",
        "alt onniteliginin erisilebilirlik icin zorunlu oldugunu",
        "width ve height ile boyut ayarlama yapildigini",
        "Her <img>'de hem src hem alt olmasi gerektigini"
      ]
    }
  },

  // ==========================================
  // SEVİYE 6: "Sıralama Meydanı"
  // ul, ol, li listeleri
  // ==========================================
  {
    id: 6,
    name: "Siralam Meydani",
    description: "ul, ol ve li listelerini ogren",
    icon: "📋",
    tags: ["<ul>", "<ol>", "<li>", "</ul>", "</ol>", "</li>"],
    questions: [
      {
        id: 1,
        type: "multiple-choice",
        question: "<ul> ne turu bir liste olusturur?",
        code: null,
        options: [
          "Numarali liste",
          "Madde isareti (sirasiZ) liste",
          "Tablo",
          "Paragraf"
        ],
        correct: 1,
        hint: "ul kelimesi 'unordered list' (sirasiz liste) kisalmasidir.",
        explanation: "<ul> madde isareti ile sirasiZ liste olusturur."
      },
      {
        id: 2,
        type: "multiple-choice",
        question: "<ol> ne turu bir liste olusturur?",
        code: null,
        options: [
          "Madde isareti liste",
          "Numarali (sirali) liste",
          "Baglanti listesi",
          "Baslik listesi"
        ],
        correct: 1,
        hint: "ol kelimesi 'ordered list' (sirali liste) kisalmasidir.",
        explanation: "<ol> numarali sirali liste olusturur."
      },
      {
        id: 3,
        type: "multiple-choice",
        question: "Liste elemanlarini hangi etiketle tanimlariz?",
        code: null,
        options: ["<li>", "<list>", "<item>", "<el>"],
        correct: 0,
        hint: "li kelimesi 'list item' (liste elemani) kisalmasidir.",
        explanation: "<li> liste elemanini tanimlar."
      },
      {
        id: 4,
        type: "multiple-choice",
        question: "<li> etiketi nerede kullanilir?",
        code: null,
        options: [
          "Herhangi bir yerde",
          "Sadece <ul> icinde",
          "<ul> veya <ol> icinde",
          "Sadece <body> icinde"
        ],
        correct: 2,
        hint: "<li> her iki liste turunde de kullanilir.",
        explanation: "<li> hem <ul> hem de <ol> icinde kullanilir."
      },
      {
        id: 5,
        type: "code-fill",
        question: "Sirasiz listeyi tamamlayin:",
        template: [
          "&lt;ul&gt;",
          "  &lt;li&gt;Elma&lt;/li&gt;",
          "  &lt;li&gt;Armut&lt;/li&gt;",
          "&lt;/____&gt;"
        ],
        blanks: ["ul"],
        hint: "Liste basladigi etiketle kapanmali.",
        explanation: "<ul> ile baslayan liste </ul> ile kapanir."
      },
      {
        id: 6,
        type: "code-fill",
        question: "Sirali listeyi tamamlayin:",
        template: [
          "&lt;____&gt;",
          "  &lt;li&gt;Birinci&lt;/li&gt;",
          "  &lt;li&gt;Ikinci&lt;/li&gt;",
          "&lt;/ol&gt;"
        ],
        blanks: ["ol"],
        hint: "Numarali liste hangi etiketle baslar?",
        explanation: "Numarali liste <ol> ile baslar."
      },
      {
        id: 7,
        type: "code-write",
        question: "'Meyveler' baslikli sirasiZ liste olusturun:",
        requirements: [
          "h2 ile 'Meyveler' basligi",
          "<ul> ile sirasiZ liste",
          "En az 3 <li> elemani (Elma, Armut, Muz)"
        ],
        validation: {
          mustContain: ["<h2>", "<ul>", "<li>Elma</li>", "<li>Armut</li>", "<li>Muz</li>"]
        },
        hint: "Baslik h2, liste ul icinde li'ler ile.",
        explanation: "Yapi: <h2>Baslik</h2><ul><li>...</li></ul>"
      },
      {
        id: 8,
        type: "code-write",
        question: "Numarali 'Yapilacaklar' listesi olusturun:",
        requirements: [
          "<ol> etiketi kullanilmali",
          "En az 3 <li> elemani olmali",
          "Her eleman farkli bir gorev icermeli"
        ],
        validation: {
          mustContain: ["<ol>", "<li>", "</li>", "</ol>"]
        },
        hint: "Siralama icin <ol> kullanin.",
        explanation: "Numarali liste icin <ol> kullanilir."
      },
      {
        id: 9,
        type: "code-fix",
        question: "Asagidaki listedeki hatalari bulun:",
        code: [
          "<ul>",
          "  <li>Madde 1</li>",
          "  <li>Madde 2",
          "  <li>Madde 3</li>",
          "</ul>"
        ],
        errors: [
          {
            line: 3,
            description: "3. satirda </li> eksik",
            fix: "</li> eklenmeli"
          }
        ],
        hint: "Her <li> etiketi kapanmali.",
        explanation: "Her <li> etiketinin kapanis etiketi olmalidir."
      },
      {
        id: 10,
        type: "code-write",
        question: "Ic ice liste olusturun: Meyveler basligi altinda iki alt kategori:",
        requirements: [
          "<h3> ile 'Kirmizi Meyveler' ve 'Sari Meyveler'",
          "Her kategori icin ayri <ul> listesi",
          "Her listede en az 2 <li>"
        ],
        validation: {
          mustContain: ["<h3>", "<ul>", "<li>", "</ul>"]
        },
        hint: "Her alt kategori kendi <ul>'su icinde olmali.",
        explanation: "Ic ice listelerde her <ul> kendi elemanlarini icerir."
      }
    ],
    summary: {
      title: "Ne Öğrendin?",
      items: [
        "<ul>'ün sirasiZ (madde isareti) liste olusturduğunu",
        "<ol>'ün sirali (numarali) liste olusturduğunu",
        "<li>'nin her iki liste turunde de kullanildigini",
        "Her <li>'nin kapanis etiketi gerektigini",
        "Listelerin ic ice kullanilabildigini"
      ]
    }
  },

  // ==========================================
  // SEVİYE 7: "Tablo Çarşısı"
  // table, tr, th, td
  // ==========================================
  {
    id: 7,
    name: "Tablo Carsisi",
    description: "table, tr, th ve td etiketlerini ogren",
    icon: "📊",
    tags: ["<table>", "<tr>", "<th>", "<td>"],
    questions: [
      {
        id: 1,
        type: "multiple-choice",
        question: "<table> ne olusturur?",
        code: null,
        options: ["Baslik", "Tablo", "Liste", "Form"],
        correct: 1,
        hint: "table kelimesi 'tablo' anlamma gelir.",
        explanation: "<table> etiketi tablo olusturur."
      },
      {
        id: 2,
        type: "multiple-choice",
        question: "Tablodaki satirlari hangi etiketle tanimlariz?",
        code: null,
        options: ["<td>", "<tr>", "<th>", "<row>"],
        correct: 1,
        hint: "tr kelimesi 'table row' (tablo satiri) kisalmasidir.",
        explanation: "<tr> tablo satirini tanimlar."
      },
      {
        id: 3,
        type: "multiple-choice",
        question: "<th> ve <td> farki nedir?",
        code: null,
        options: [
          "Fark yok, ikisi ayni",
          "<th> baslik hucresi, <td> veri hucresi",
          "<th> satir basligi, <td> sutun basligi",
          "<th> icin renk gerekli"
        ],
        correct: 1,
        hint: "th kelimesi 'table header' (tablo basligi) kisalmasidir.",
        explanation: "<th> baslik hucresi (kalın), <td> veri hucresi olusturur."
      },
      {
        id: 4,
        type: "multiple-choice",
        question: "Tablonun dogru yapisi nasildir?",
        code: null,
        options: [
          "table > td > tr",
          "table > tr > td/th",
          "table > th > tr",
          "tr > table > td"
        ],
        correct: 1,
        hint: "Once tablo, sonra satir, sonra hucre gelir.",
        explanation: "Dogru yapi: <table> → <tr> → <th>/<td>"
      },
      {
        id: 5,
        type: "code-fill",
        question: "Tablo yapısini tamamlayin:",
        template: [
          "&lt;table&gt;",
          "  &lt;tr&gt;",
          "    &lt;____&gt;Isim&lt;/th&gt;",
          "    &lt;th&gt;Yas&lt;/th&gt;",
          "  &lt;/tr&gt;",
          "  &lt;tr&gt;",
          "    &lt;td&gt;Ali&lt;/td&gt;",
          "    &lt;td&gt;20&lt;/td&gt;",
          "  &lt;/tr&gt;",
          "&lt;/table&gt;"
        ],
        blanks: ["th"],
        hint: "Baslik hucresi hangi etiketle tanimlanir?",
        explanation: "Baslik hucreleri <th> ile tanimlanir."
      },
      {
        id: 6,
        type: "code-write",
        question: "2 sutunlu (Renk, Kod) 1 baslik satirli tablo olusturun:",
        requirements: [
          "<table> etiketi",
          "Baslik satiri: <tr> icinde <th>Renk</th> ve <th>Kod</th>",
          "Veri satiri: <tr> icinde <td>Kirmizi</td> ve <td>#FF0000</td>"
        ],
        validation: {
          mustContain: ["<table>", "<tr>", "<th>Renk</th>", "<th>Kod</th>", "<td>Kirmizi</td>", "<td>#FF0000</td>"]
        },
        hint: "Once baslik satiri, sonra veri satiri.",
        explanation: "Tablo: baslik satiri (th) + veri satiri (td)."
      },
      {
        id: 7,
        type: "code-write",
        question: "3 sutunlu (Ad, Soyad, Not) ve 2 veri satirli tablo olusturun:",
        requirements: [
          "Baslik satiri: Ad, Soyad, Not",
          "1. veri: Ali, Veli, 85",
          "2. veri: Ayse, Kaya, 90"
        ],
        validation: {
          mustContain: ["<table>", "<tr>", "<th>", "<td>", "</tr>", "</table>"]
        },
        hint: "Her satir kendi <tr>'si icinde.",
        explanation: "Her satir icin ayri <tr> etiketi kullanilir."
      },
      {
        id: 8,
        type: "code-fix",
        question: "Asagidaki tablo kodunda hatalari bulun:",
        code: [
          "<table>",
          "  <tr>",
          "    <th>Isim</th>",
          "    <th>Yas</th>",
          "  </tr>",
          "  <tr>",
          "    <td>Ali",
          "    <td>20</td>",
          "  </tr>",
          "</table>"
        ],
        errors: [
          {
            line: 7,
            description: "7. satirda </td> eksik",
            fix: "</td> eklenmeli"
          }
        ],
        hint: "Her <td> etiketi kapanmali.",
        explanation: "Her <td> etiketinin kapanis etiketi olmalidir."
      },
      {
        id: 9,
        type: "code-fix",
        question: "Hatali tablo yapisini duzeltin:",
        code: [
          "<table>",
          "  <td>Isim</td>",
          "  <td>Yas</td>",
          "  <tr>",
          "    <td>Ali</td>",
          "    <td>20</td>",
          "  </tr>",
          "</table>"
        ],
        errors: [
          {
            line: 2,
            description: "td etiketleri <tr> icinde degil",
            fix: "td'ler bir <tr> icine alinmali"
          },
          {
            line: 3,
            description: "Baslik hucreleri th olmali",
            fix: "td yerine th kullanilmali"
          }
        ],
        hint: "Baslik hucreleri <tr> icinde <th> ile tanimlanmali.",
        explanation: "Dogru yapi: <tr><th>Baslik</th></tr> seklinde olmali."
      },
      {
        id: 10,
        type: "code-write",
        question: "Gunlerin tablosunu olusturun: 2 sutunlu (Gun, Sayi), 3 veri satirli:",
        requirements: [
          "Baslik: Gun, Sayi",
          "Pazartesi, 1",
          "Sali, 2",
          "Carsamba, 3"
        ],
        validation: {
          mustContain: ["<table>", "<tr>", "<th>Gun</th>", "<th>Sayi</th>", "<td>Pazartesi</td>", "<td>Sali</td>", "<td>Carsamba</td>"]
        },
        hint: "Her gun kendi satirinda olmali.",
        explanation: "Her veri satiri kendi <tr>'si icinde olmalidir."
      }
    ],
    summary: {
      title: "Ne Öğrendin?",
      items: [
        "<table>'nun tablo olusturduğunu",
        "<tr>'nin satirlari, <td>'nin veri hucrelerini temsil ettigini",
        "<th>'nin baslik hucrelerini tanimladigini ve kalın gorundugunu",
        "Tablonun mantiksal yapisinin table → tr → th/td seklinde oldugunu",
        "Her satirin kendi <tr> etiketiyle sarilmasi gerektigini"
      ]
    }
  },

  // ==========================================
  // SEVİYE 8: "Birleştirme Atölyesi"
  // Tum etiketlerin birlikte kullanimi
  // ==========================================
  {
    id: 8,
    name: "Birlestirme Atolyesi",
    description: "HTML etiketlerini birlikte kullanmayi ogren",
    icon: "🔧",
    tags: ["<div>", "<span>", "<strong>", "iç içe yapı"],
    questions: [
      {
        id: 1,
        type: "multiple-choice",
        question: "Asagidaki kod kac farkli HTML etiketi icerir? <div><h1>Baslik</h1><p>Paragraf</p></div>",
        code: ["<div><h1>Baslik</h1><p>Paragraf</p></div>"],
        options: ["2", "3", "4", "5"],
        correct: 1,
        hint: "div, h1 ve p etiketlerini sayin.",
        explanation: "3 farkli etiket: div, h1, p."
      },
      {
        id: 2,
        type: "multiple-choice",
        question: "Ic ice etiket yapisi nasil olmali?",
        code: null,
        options: [
          "<p><b>Metin</b></p> (dogru)",
          "<p><b>Metin</p></b> (yanlis)",
          "<b><p>Metin</b></p> (yanlis)",
          "<b><p>Metin</p></b> (dogru)"
        ],
        correct: 0,
        hint: "Ic etiket once kapanmali, dis etiket sonra.",
        explanation: "Ic etiket once kapanir: <p><b>Metin</b></p>"
      },
      {
        id: 3,
        type: "code-fill",
        question: "Baslik ve paragraftan olusan bolumu tamamlayin:",
        template: [
          "&lt;div&gt;",
          "  &lt;h2&gt;Baslik&lt;/h2&gt;",
          "  &lt;____&gt;Bu bir paragraftir.&lt;/p&gt;",
          "&lt;/div&gt;"
        ],
        blanks: ["p"],
        hint: "Paragraf etiketi hangisi?",
        explanation: "Paragraf etiketi <p>'dir."
      },
      {
        id: 4,
        type: "code-fill",
        question: "Liste ve baglanti ic ice kullanimini tamamlayin:",
        template: [
          "&lt;ul&gt;",
          "  &lt;li&gt;&lt;a href=\"#\"&gt;Baglanti&lt;/____&gt;&lt;/li&gt;",
          "&lt;/ul&gt;"
        ],
        blanks: ["a"],
        hint: "Baglanti etiketi nasil kapanir?",
        explanation: "Baglanti etiketi </a> ile kapanir."
      },
      {
        id: 5,
        type: "code-write",
        question: "Baslik, paragraf ve baglanti iceren bir bolum olusturun:",
        requirements: [
          "<div> ile bolum",
          "<h2> ile baslik",
          "<p> ile paragraf",
          "<a> ile baglanti"
        ],
        validation: {
          mustContain: ["<div>", "<h2>", "<p>", "<a href=", "</div>"]
        },
        hint: "Tum etiketleri dogru iceriye yerlestirin.",
        explanation: "Her etiket kendi yerinde ve dogru kapanmali."
      },
      {
        id: 6,
        type: "code-write",
        question: "Baslik, liste ve tabloyu birlestiren sayfa olusturun:",
        requirements: [
          "<h1> ile ana baslik",
          "<hr> ile ayirici cizgi",
          "<ul> ile liste (2 elemanli)",
          "<table> ile tablo (1 baslik + 1 veri satiri)"
        ],
        validation: {
          mustContain: ["<h1>", "<hr>", "<ul>", "<li>", "<table>", "<tr>"]
        },
        hint: "Her etiket kendi alani icinde kullanilmali.",
        explanation: "Sayfa yapisi: baslik → ayirici → liste → tablo."
      },
      {
        id: 7,
        type: "code-fix",
        question: "Asagidaki koddaki ic ice hatalari bulun:",
        code: [
          "<div>",
          "  <h1>Baslik</h1>",
          "  <p>Metin</p>",
          "</div>",
          "<p><div>Ic ice hata</div></p>"
        ],
        errors: [
          {
            line: 5,
            description: "<p> icinde <div> var, bu hatali",
            fix: "<div> icine <p> alinmali"
          }
        ],
        hint: "Block elemanlar (div) inline elemanlarin (p) icine alinamaz.",
        explanation: "<p> icine <div> konulmaz, tersi dogrudur."
      },
      {
        id: 8,
        type: "code-write",
        question: "Hakkimda sayfasi olusturun:",
        requirements: [
          "<h1> ile isim",
          "<hr> ile ayirici",
          "<h2> ile 'Hakkimda' basligi",
          "<p> ile kisa tanim",
          "<h2> ile 'Ilgi Alanlari' basligi",
          "<ul> ile liste (2 eleman)"
        ],
        validation: {
          mustContain: ["<h1>", "<hr>", "<h2>", "<p>", "<ul>", "<li>"]
        },
        hint: "Basliklar, icerik ve liste sirayla gelmeli.",
        explanation: "Sayfa yapisi: baslik → ayirici → bolumler → liste."
      },
      {
        id: 9,
        type: "code-fix",
        question: "Hatali HTML yapısini duzeltin:",
        code: [
          "<html>",
          "<body>",
          "  <h1>Baslik</h1>",
          "  <p>Paragraf</p>",
          "  <p><strong>Vurgulu metin</p></strong>",
          "</body>",
          "</html>"
        ],
        errors: [
          {
            line: 5,
            description: "Etiket sirasi hatali: </p> once, </strong> sonra olmali",
            fix: "Ic etiket once kapanmali"
          }
        ],
        hint: "Ic etiket once kapanmali: <p><strong>...</strong></p>",
        explanation: "Dogru yapi: <p><strong>Metin</strong></p>"
      },
      {
        id: 10,
        type: "code-write",
        question: "Tam bir HTML sayfasi olusturun (temel yapi + baslik + icerik):",
        requirements: [
          "<!DOCTYPE html>",
          "<html> ve </html>",
          "<head> icinde <title>",
          "<body> icinde <h1>, <hr>, <p>"
        ],
        validation: {
          mustContain: ["<!DOCTYPE html>", "<html>", "</html>", "<head>", "<body>", "<title>", "<h1>", "<hr>", "<p>"]
        },
        hint: "Tum ogrendigin etiketleri bir arada kullan.",
        explanation: "Tam sayfa: yapı → baslık → icerik."
      }
    ],
    summary: {
      title: "Ne Öğrendin?",
      items: [
        "Farkli HTML etiketlerini birlikte kullanabilmeyi",
        "Dogru ic ice etiket yapısını (hiyerarsiyi) olusturmayi",
        "Etiketler arasi mantiksal iliski kurmayi",
        "Bir sayfa bolumunu <div> ile gruplamayi",
        "Menu, liste ve baglanti yapilarini birlestirmeyi"
      ]
    }
  },

  // ==========================================
  // SEVİYE 9: "Hata Avcısı"
  // Yaygin HTML hatalari
  // ==========================================
  {
    id: 9,
    name: "Hata Avcisi",
    description: "Yaygin HTML hatalarini tespit etmeyi ogren",
    icon: "🔍",
    tags: ["hata bulma", "dogru yapi", "ic ice kurallar"],
    questions: [
      {
        id: 1,
        type: "code-fix",
        question: "Asagidaki kodda kac eksik kapanis etiketi var?",
        code: [
          "<div>",
          "  <h1>Baslik</h1>",
          "  <p>Paragraf 1",
          "  <p>Paragraf 2</p>",
          "  <ul>",
          "    <li>Madde 1</li>",
          "    <li>Madde 2</li>",
          "</div>"
        ],
        errors: [
          {
            line: 3,
            description: "3. satirda </p> eksik",
            fix: "</p> eklenmeli"
          },
          {
            line: 7,
            description: "</ul> eksik",
            fix: "</ul> eklenmeli"
          }
        ],
        hint: "Her acilan etiket kapanmali.",
        explanation: "Eksik kapanis etiketleri: </p> ve </ul>."
      },
      {
        id: 2,
        type: "code-fix",
        question: "Hatali baglanti kodunu duzeltin:",
        code: [
          "<a href=\"https://google.com\">Google</a>",
          "<a href>Baglanti Eksik</a>",
          "<a>Link</a>"
        ],
        errors: [
          {
            line: 2,
            description: "href degeri bos",
            fix: "URL eklenmeli"
          },
          {
            line: 3,
            description: "href onniteligi tamamen eksik",
            fix: "href eklenmeli"
          }
        ],
        hint: "Her <a> etiketinde href onniteligi olmali.",
        explanation: "Her baglantida href onniteligi zorunludur."
      },
      {
        id: 3,
        type: "code-fix",
        question: "img etiketindeki hatalari bulun:",
        code: [
          "<img src=\"foto.jpg\">",
          "<img src=\"kedi.jpg\" alt=\"Kedi\">",
          "<img alt=\"Gorsel\">"
        ],
        errors: [
          {
            line: 1,
            description: "1. img'de alt eksik",
            fix: "alt eklenmeli"
          },
          {
            line: 3,
            description: "3. img'de src eksik",
            fix: "src eklenmeli"
          }
        ],
        hint: "Her <img>'de hem src hem alt olmali.",
        explanation: "Her <img>'de hem src hem de alt zorunludur."
      },
      {
        id: 4,
        type: "code-fix",
        question: "Tablo yapisindaki hatalari bulun:",
        code: [
          "<table>",
          "  <td>Isim</td>",
          "  <td>Yas</td>",
          "  <tr>",
          "    <td>Ali</td>",
          "    <td>20</td>",
          "  </tr>",
          "</table>"
        ],
        errors: [
          {
            line: 2,
            description: "td'ler <tr> icinde degil",
            fix: "td'ler bir <tr>'ye alinmali"
          },
          {
            line: 3,
            description: "Baslik hucreleri th olmali",
            fix: "td yerine th kullanilmali"
          }
        ],
        hint: "Baslik hucreleri <tr> icinde <th> ile tanimlanmali.",
        explanation: "Dogru yapi: <tr><th>Baslik</th></tr> seklinde olmali."
      },
      {
        id: 5,
        type: "code-fix",
        question: "Ic ice etiket hatalarini bulun:",
        code: [
          "<p><strong>Metin</strong></p>",
          "<p><em>Italic</p></em>",
          "<div><span>Metin</div></span>"
        ],
        errors: [
          {
            line: 2,
            description: "Etiket sirasi hatali",
            fix: "</em> once, </p> sonra olmali"
          },
          {
            line: 3,
            description: "Etiket sirasi hatali",
            fix: "</span> once, </div> sonra olmali"
          }
        ],
        hint: "Ic etiket once kapanmali.",
        explanation: "Ic etiket once kapanir: <p><em>...</em></p>"
      },
      {
        id: 6,
        type: "code-fix",
        question: "Tum hatalari bulup duzeltin:",
        code: [
          "<!DOCTYPE html>",
          "<html>",
          "<head><title>Sayfa</title></head>",
          "<body>",
          "  <h1>Başlik</h1>",
          "  <h1>Baska Baslik</h1>",
          "  <h3>h2 Atlandi</h3>",
          "  <p>Paragraf</p>",
          "</body>",
          "</html>"
        ],
        errors: [
          {
            line: 5,
            description: "Iki tane h1 var",
            fix: "Ikinci h1 yerine h2 kullanilmali"
          },
          {
            line: 7,
            description: "h2 atlanmis",
            fix: "h3 yerine h2 kullanilmali"
          }
        ],
        hint: "Bir sayfada tek h1 olmali ve basliklar sirayla gitmeli.",
        explanation: "Tek h1, ardindan h2 → h3 siralamasi dogrudur."
      },
      {
        id: 7,
        type: "code-write",
        question: "Hatali koddaki sorunlari aciklayarak dogru versiyonu yazin:",
        requirements: [
          "Eksik kapanis etiketlerini duzeltin",
          "img'ye alt ekleyin",
          "Basliklari siralayin (h1 → h2 → h3)"
        ],
        validation: {
          mustContain: ["</p>", "</li>", "alt="]
        },
        hint: "Her acilan etiket kapanmali, img'de alt olmali.",
        explanation: "Dogru HTML: etiketler kapanmali, img'de alt olmali."
      },
      {
        id: 8,
        type: "code-write",
        question: "Kusursuz bir HTML sayfasi olusturun:",
        requirements: [
          "<!DOCTYPE html> baslamali",
          "Tek <h1> olmali",
          "Basliklar sirayla gitmeli (h1 → h2)",
          "Tum etiketler kapanmali",
          "<img>'de alt onniteligi olmali"
        ],
        validation: {
          mustContain: ["<!DOCTYPE html>", "<html>", "</html>", "<head>", "<body>"]
        },
        hint: "Tum kurallara dikkat edin.",
        explanation: "Kusursuz HTML: dogru yapi, sirali basliklar, acik etiketler."
      },
      {
        id: 9,
        type: "code-fix",
        question: "Asagidaki kodu tamamen duzeltin:",
        code: [
          "<html>",
          "<head><title>Sayfa</title>",
          "<body>",
          "  <h1>Başlik</h1>",
          "  <h1>Baska Baslik</h1>",
          "  <p>Paragraf<p>",
          "  <img src=\"resim.jpg\">",
          "  <ul>",
          "    <li>Madde 1",
          "    <li>Madde 2</li>",
          "</body>",
          "</html>"
        ],
        errors: [
          {
            line: 2,
            description: "</head> eksik",
            fix: "</head> eklenmeli"
          },
          {
            line: 5,
            description: "Iki tane h1",
            fix: "Ikinci h1 h2 olmali"
          },
          {
            line: 6,
            description: "</p> eksik",
            fix: "</p> eklenmeli"
          },
          {
            line: 7,
            description: "img'de alt eksik",
            fix: "alt eklenmeli"
          },
          {
            line: 9,
            description: "1. li'de </li> eksik",
            fix: "</li> eklenmeli"
          }
        ],
        hint: "Her acilan etiket kapanmali, basliklar sirayla gitmeli.",
        explanation: "Cok sayida hata: eksik kapanis, kopya baslik, eksik alt."
      },
      {
        id: 10,
        type: "code-write",
        question: "Hatalardan arinmis ornek bir web sayfasi yazin:",
        requirements: [
          "Temel HTML yapisi (DOCTYPE, html, head, body)",
          "<title> etiketi",
          "Tek <h1>",
          "h2 alt basliklar",
          "<p> paragraflar",
          "<ul> liste",
          "<img> gorsel (alt ile)",
          "Tum etiketler kapanmali"
        ],
        validation: {
          mustContain: ["<!DOCTYPE html>", "<html>", "</html>", "<head>", "<body>", "<title>"]
        },
        hint: "Tum ogrendigin kurallari uygula.",
        explanation: "Kusursuz sayfa: dogru yapi, tek h1, sirali basliklar, acik etiketler."
      }
    ],
    summary: {
      title: "Ne Öğrendin?",
      items: [
        "Yaygin HTML hatalarini hizlica tespit edebilmeyi",
        "Eksik kapanis etiketi sorunlarini bulabilmeyi",
        "Self-closing etiketlerin dogru kullanimini",
        "Ic ice etiket siralamasi hatalarini duzeltebilmeyi",
        "Eksik onnitelik sorunlarini tanuyabilmeyi"
      ]
    }
  },

  // ==========================================
  // SEVİYE 10: "Ustalık Sınavı"
  // Kapsamli test - tum konular
  // ==========================================
  {
    id: 10,
    name: "Ustalik Sinaavi",
    description: "Tum ogrendiklerini test et",
    icon: "🏆",
    tags: ["tum konular", "kapsamli test"],
    questions: [
      {
        id: 1,
        type: "code-fix",
        question: "Asagidaki HTML kodunda tum hatalari bulun:",
        code: [
          "<!DOCTYPE html>",
          "<html>",
          "<head><title>Sayfa</title>",
          "<body>",
          "  <h1>Baslik</h1>",
          "  <h3>h2 Atlandi</h3>",
          "  <p>Paragraf<p>",
          "  <img src=\"foto.jpg\">",
          "  <a>Link</a>",
          "  <ul>",
          "    <li>Madde 1",
          "    <li>Madde 2</li>",
          "</body>",
          "</html>"
        ],
        errors: [
          {
            line: 3,
            description: "</head> eksik",
            fix: "</head> eklenmeli"
          },
          {
            line: 6,
            description: "h2 atlanmis",
            fix: "h3 yerine h2 kullanilmali"
          },
          {
            line: 7,
            description: "</p> eksik",
            fix: "</p> eklenmeli"
          },
          {
            line: 8,
            description: "img'de alt eksik",
            fix: "alt eklenmeli"
          },
          {
            line: 9,
            description: "a'da href eksik",
            fix: "href eklenmeli"
          },
          {
            line: 11,
            description: "</li> eksik",
            fix: "</li> eklenmeli"
          },
          {
            line: 12,
            description: "</ul> eksik",
            fix: "</ul> eklenmeli"
          }
        ],
        hint: "Her acilan etiket kapanmali, basliklar sirayla gitmeli, img'de alt olmali.",
        explanation: "7 farkli hata: eksik kapanis, atlanan baslik, eksik onnitelik."
      },
      {
        id: 2,
        type: "code-write",
        question: "Tam bir web sayfasi olusturun (baslik, paragraf, gorsel, baglanti, liste, tablo):",
        requirements: [
          "<!DOCTYPE html> ile baslamali",
          "<head> icinde <title>",
          "<h1> ile ana baslik",
          "<p> ile paragraf",
          "<img> ile gorsel (src ve alt ile)",
          "<a> ile baglanti (href ile)",
          "<ul> ile liste (en az 2 <li>)",
          "<table> ile tablo (en az 1 baslik + 1 veri satiri)"
        ],
        validation: {
          mustContain: [
            "<!DOCTYPE html>",
            "<html>",
            "</html>",
            "<head>",
            "<body>",
            "<title>",
            "<h1>",
            "<p>",
            "<img",
            "<a href=",
            "<ul>",
            "<li>",
            "<table>",
            "<tr>"
          ]
        },
        hint: "Tum etiketleri dogru yere ve dogru sirayla yerlestirin.",
        explanation: "Kapsamli sayfa: tum ogrenilen etiketleri bir arada kullanma."
      },
      {
        id: 3,
        type: "code-fix",
        question: "Tablo ve listeyi iceren koddaki hatalari bulun:",
        code: [
          "<h1>Urunler</h1>",
          "<ul>",
          "  <li>Urun 1</li>",
          "  <li>Urun 2</li>",
          "</ul>",
          "<table>",
          "  <tr>",
          "    <th>Urun</th>",
          "    <th>Fiyat</th>",
          "  </tr>",
          "  <tr>",
          "    <td>Kitap</td>",
          "    <td>50 TL</td>",
          "  </tr>",
          "</table>"
        ],
        errors: [],
        hint: "Kodu inceleyin, hata var mi?",
        explanation: "Bu kod dogru! Tum etiketler kapanmis ve dogru kullanilmis."
      },
      {
        id: 4,
        type: "code-write",
        question: "Hakkinda sayfasi olusturun:",
        requirements: [
          "<h1> ile isim",
          "<hr> ile ayirici",
          "<h2> ile 'Hakkimda'",
          "<p> ile tanim",
          "<h2> ile 'Ilgi Alanlari'",
          "<ul> ile liste (2 eleman)",
          "<h2> ile 'Iletisim'",
          "<a> ile e-posta baglantisi",
          "<img> ile profil gorseli"
        ],
        validation: {
          mustContain: ["<h1>", "<hr>", "<h2>", "<p>", "<ul>", "<li>", "<a href=", "<img"]
        },
        hint: "Her bolum kendi basligiyla baslamali.",
        explanation: "Tam sayfa: baslik → ayirici → bolumler → iletisim."
      },
      {
        id: 5,
        type: "code-fix",
        question: "Ic ice liste ve baglanti iceren koddaki hatalari bulun:",
        code: [
          "<ul>",
          "  <li><a href=\"https://google.com\">Google</a></li>",
          "  <li><a href=\"https://ornek.com\">Ornek</a></li>",
          "  <li><a>Baglantisiz</a></li>",
          "</ul>"
        ],
        errors: [
          {
            line: 4,
            description: "3. baglantida href eksik",
            fix: "href eklenmeli"
          }
        ],
        hint: "Her <a> etiketinde href olmali.",
        explanation: "Her baglantida href onniteligi zorunludur."
      },
      {
        id: 6,
        type: "code-write",
        question: "Yemek menu sayfasi olusturun:",
        requirements: [
          "<h1> ile 'Yemek Menusu'",
          "<hr> ile ayirici",
          "<h2> ile 'Ana Yemekler'",
          "2 tane <h3> ile yemek adlari",
          "<h2> ile 'Tatlilar'",
          "1 tane <h3> ile tatli adi",
          "<table> ile fiyat tablosu (1 baslik + 2 veri satiri)"
        ],
        validation: {
          mustContain: ["<h1>", "<hr>", "<h2>", "<h3>", "<table>", "<tr>", "<th>", "<td>"]
        },
        hint: "Menunun her bolumunu ayri basliklarla olusturun.",
        explanation: "Menü yapisi: baslik → kategoriler → tablo."
      },
      {
        id: 7,
        type: "code-fix",
        question: "Tum hatalari bulup duzeltin:",
        code: [
          "<html>",
          "<head><title>Test</title>",
          "<body>",
          "  <h1>Baslik</h1>",
          "  <img src=\"resim.jpg\">",
          "  <a>Baglanti</a>",
          "  <ul>",
          "    <li>Madde 1</li>",
          "</body>",
          "</html>"
        ],
        errors: [
          {
            line: 2,
            description: "</head> eksik",
            fix: "</head> eklenmeli"
          },
          {
            line: 5,
            description: "img'de alt eksik",
            fix: "alt eklenmeli"
          },
          {
            line: 6,
            description: "a'da href eksik",
            fix: "href eklenmeli"
          },
          {
            line: 7,
            description: "</ul> eksik",
            fix: "</ul> eklenmeli"
          }
        ],
        hint: "Her acilan etiket kapanmali, img'de alt, a'da href olmali.",
        explanation: "4 hata: eksik kapanis, eksik onnitelik."
      },
      {
        id: 8,
        type: "code-write",
        question: "Kutuphanesi sayfasi olusturun:",
        requirements: [
          "<!DOCTYPE html> baslangic",
          "<head> icinde <title>",
          "<h1> ile 'Kutuphanesi'",
          "<hr>",
          "<h2> ile 'Kitap Kategorileri'",
          "<ol> ile sirali liste (3 kategori)",
          "<h2> ile 'Populer Kitaplar'",
          "<table> ile kitap tablosu (3 sutunlu: Ad, Yazar, Sayfa - 2 veri satiri)",
          "<h2> ile 'Uyelik Formu'",
          "<form> icinde input ve button"
        ],
        validation: {
          mustContain: [
            "<!DOCTYPE html>",
            "<html>",
            "</html>",
            "<head>",
            "<body>",
            "<title>",
            "<h1>",
            "<hr>",
            "<h2>",
            "<ol>",
            "<li>",
            "<table>",
            "<tr>",
            "<th>",
            "<td>",
            "<form>",
            "<input",
            "<button"
          ]
        },
        hint: "Tum ogrendigin etiketleri bir sayfada kullan.",
        explanation: "Kapsamli sayfa: tum etiket turlerini icerir."
      },
      {
        id: 9,
        type: "code-fix",
        question: "Tablo, form ve gorsel iceren koddaki hatalari bulun:",
        code: [
          "<h1>Urun Ekle</h1>",
          "<form>",
          "  <label>Urun Adi:</label>",
          "  <input type=\"text\">",
          "  <button>Gonder</button>",
          "</form>",
          "<table>",
          "  <tr>",
          "    <td>Urun</td>",
          "    <td>Fiyat</td>",
          "  </tr>",
          "  <tr>",
          "    <td>Kitap</td>",
          "    <td>50</td>",
          "  </tr>",
          "</table>",
          "<img src=\"logo.jpg\">"
        ],
        errors: [
          {
            line: 3,
            description: "label'da for onniteligi eksik",
            fix: "for eklenmeli"
          },
          {
            line: 4,
            description: "input'da id eksik",
            fix: "id eklenmeli"
          },
          {
            line: 9,
            description: "td'ler baslik olmali, th kullanilmali",
            fix: "td yerine th kullanilmali"
          },
          {
            line: 17,
            description: "img'de alt eksik",
            fix: "alt eklenmeli"
          }
        ],
        hint: "label-for eslesmesi, th/td farki, img'de alt.",
        explanation: "4 hata: eksik for, eksik id, yanlis th/td, eksik alt."
      },
      {
        id: 10,
        type: "code-write",
        question: "Kisisel web sayfasi olusturun (tum bilgileri birlestirin):",
        requirements: [
          "<!DOCTYPE html>",
          "<html> + <head> + <title>",
          "<h1> ile isim",
          "<hr>",
          "<p> ile tanim",
          "<h2> + <ul> ile ilgi alanlari",
          "<h2> + <table> ile yetenekler",
          "<h2> + <form> ile iletisim formu",
          "<img> ile profil gorseli",
          "<a> ile sosyal medya baglantisi",
          "Tum etiketler kapanmali"
        ],
        validation: {
          mustContain: [
            "<!DOCTYPE html>",
            "<html>",
            "</html>",
            "<head>",
            "<body>",
            "<title>",
            "<h1>",
            "<hr>",
            "<p>",
            "<h2>",
            "<ul>",
            "<li>",
            "<table>",
            "<tr>",
            "<form>",
            "<input",
            "<button",
            "<img",
            "<a href="
          ]
        },
        hint: "Tum ogrendigin her seyi bir sayfada kullan.",
        explanation: "Final sayfasi: tum HTML bilgisini birlestirme."
      }
    ],
    summary: {
      title: "Ne Öğrendin?",
      items: [
        "Tum HTML etiketlerini kapsamli ve dogru kullanabilmeyi",
        "Karmasik sayfa yapilarini bagimsiz olarak olusturabilmeyi",
        "Gercek dunya web sayfasi gereksinimlerini HTML'e donusturebilmeyi",
        "Hatali kodlari hizlica tespit edip duzeltebilmeyi",
        "HTML'in temel yapisi, semantic yapisi ve erisilebilirlik ilkelerini kavramis olmayi"
      ]
    }
  },

  // ==========================================
  // CSS BOLUMU - SEVİYE 11: "CSS Kapısı"
  // CSS'e giris: secici, ozellik, deger
  // ==========================================
  {
    id: 11,
    name: "CSS Kapisi",
    description: "CSS'in temel yapisi ve yazim bicimi",
    icon: "🎨",
    section: "CSS",
    tags: ["<style>", "secici", "ozellik", "deger", "<link>"],
    questions: [
      {
        id: 1,
        type: "multiple-choice",
        question: "CSS'in temel gorevi nedir?",
        code: null,
        options: [
          "HTML etiketlerini olusturur",
          "Sayfanin gorunumunu ve duzenini belirler",
          "Veritabanina veri yazar",
          "Sayfayi baska dile cevirir"
        ],
        correct: 1,
        hint: "HTML icerigi kurar, digeri onu nasil gorunecegini soyler.",
        explanation:
          "HTML icerik ve yapiyi, CSS ise gorunumu ve duzeni belirler."
      },
      {
        id: 2,
        type: "multiple-choice",
        question: "CSS kurallari <style> etiketine en dogru nereye yazilir?",
        code: null,
        options: [
          "<body> etiketinin icine",
          "<head> bolumune",
          "HTML disina, ayri bir metin dosyasina",
          "Yorum satirlarinin arasina"
        ],
        correct: 1,
        hint: "Sayfa hakkinda bilgilerin bulundugu gizli bolum.",
        explanation:
          "<style> etiketi <head> bolumunde yazilir; boylece stiller sayfa yuklenirken hemen uygulanir."
      },
      {
        id: 3,
        type: "multiple-choice",
        question: "Asagidaki CSS kuralinda 'secici' olan kisim hangisidir?",
        code: ["h1 {", "  color: red;", "}"],
        options: ["h1", "color", "red", "{ }"],
        correct: 0,
        hint: "CSS kurali uc parcadan olusur: secici, ozellik ve deger.",
        explanation:
          "h1 secicidir; color ozelligin adi, red ise degeridir."
      },
      {
        id: 4,
        type: "multiple-choice",
        question:
          "Sayfayi harici bir CSS dosyasina baglamak icin hangi etiket kullanilir?",
        code: null,
        options: ["<css>", "<link>", "<style-file>", "<import>"],
        correct: 1,
        hint: "Bu etiket <head> icinde yazilir ve 'rel' niteligi ister.",
        explanation:
          "<link rel=\"stylesheet\" href=\"stiller.css\"> ile harici CSS dosyasi baglanir."
      },
      {
        id: 5,
        type: "code-fill",
        question: "CSS kuralindaki eksik ozelligi tamamlayin:",
        template: [
          "&lt;style&gt;",
          "  h1 {",
          "    ____: red;",
          "  }",
          "&lt;/style&gt;"
        ],
        blanks: ["color"],
        hint: "Yazi (metin) rengini belirleyen CSS ozelligi.",
        explanation:
          "color ozelligi metin rengini belirler; deger olarak renk adi veya kodu yazilir."
      },
      {
        id: 6,
        type: "code-fill",
        question: "CSS kodlarinin yazildigi etiketi tamamlayin:",
        template: [
          "&lt;!DOCTYPE html&gt;",
          "&lt;html&gt;",
          "&lt;head&gt;",
          "  &lt;title&gt;Renkli&lt;/title&gt;",
          "  &lt;____&gt;",
          "    h1 { color: blue; }",
          "  &lt;/style&gt;",
          "&lt;/head&gt;",
          "&lt;body&gt;",
          "  &lt;h1&gt;Merhaba&lt;/h1&gt;",
          "&lt;/body&gt;",
          "&lt;/html&gt;"
        ],
        blanks: ["style"],
        hint: "CSS kurallarinin yazildigi etiketin adi.",
        explanation:
          "CSS kodlari <style> ... </style> arasina yazilir ve <head> bolumunde tutulur."
      },
      {
        id: 7,
        type: "predict",
        question: "Asagidaki kod tarayicida nasil gorunur?",
        code: [
          "<style>",
          "  h1 { color: red; }",
          "  p { font-size: 24px; }",
          "</style>",
          "<h1>Baslik</h1>",
          "<p>Metin</p>"
        ],
        options: [
          "Baslik kirmizi, paragraf normal boyutta",
          "Baslik normal, paragraf kirmizi",
          "Baslik kirmizi, paragraf metni 24 piksel",
          "Hicbir sey gorunmez, cunku <style> body'de gecersiz"
        ],
        correct: 2,
        hint: "Her kural kendi secicisine uygulanir.",
        explanation:
          "h1 kirmizi olur; p etiketindeki metin font-size sayesinde 24 piksel olur."
      },
      {
        id: 8,
        type: "code-fix",
        question: "Asagidaki CSS kac hatali satir iceriyor?",
        code: [
          "<style>",
          "  h1 {",
          "    colour: red",
          "    font-size 20px",
          "  }",
          "</style>"
        ],
        errors: [
          {
            line: 3,
            description: "colour yazim hatasi, dogrusu color",
            fix: "color: red;"
          },
          {
            line: 4,
            description: "Iki nokta ve noktali virgul eksik",
            fix: "font-size: 20px;"
          }
        ],
        hint: "CSS yazim bicimini hatirla: ozellik : deger ;",
        explanation:
          "Renk ozelligi 'color' olarak yazilmali ve her kural noktali virgulle bitmelidir."
      },
      {
        id: 9,
        type: "style-fix",
        question:
          "Sayfadaki baslik ve paragrafin rengini duzeltin. Yanlis yazilan ifadeyi kaldirin:",
        starter: [
          "<!DOCTYPE html>",
          "<html>",
          "<head>",
          "  <style>",
          "    h1 { colour: blue; }",
          "    p { colour: green; }",
          "  </style>",
          "</head>",
          "<body>",
          "  <h1>Bolum Adi</h1>",
          "  <p>Aciklama metni</p>",
          "</body>",
          "</html>"
        ],
        requirements: [
          "Renk ozelligi 'color' olarak yazilmali",
          "h1 mavi, p yesil olmali",
          "Yanlis yazilan 'colour' ifadesi kalmamali"
        ],
        validation: {
          mustContain: ["color: blue", "color: green"],
          mustNotContain: ["colour"]
        },
        hint: "CSS'te renk ozelligi 'color' yazilir (Ingilizce yazimina dikkat).",
        explanation:
          "colour bir yazim hatasidir; dogru CSS ozelliginin adi color'dir."
      },
      {
        id: 10,
        type: "code-write",
        question:
          "Basligi kirmizi, parografi 20 piksel ve sayfanin arka planini krem yapan CSS kodunu yazin:",
        requirements: [
          "CSS kodunu <style> etiketi icinde yazin",
          "h1 rengi kirmizi olmali (color: red)",
          "p font-size 20px olmali",
          "body arka plani background-color ile ayarlanmali"
        ],
        validation: {
          mustContain: [
            "<style>",
            "</style>",
            "color: red",
            "20px",
            "background-color"
          ]
        },
        hint: "Once <style> etiketini ac, sonra her eleman icin ayri kural yaz.",
        explanation:
          "Secici { ozellik: deger; } bicimiyle h1, p ve body elemanlarina ayri kurallar yazildi."
      }
    ],
    summary: {
      title: "Ne Öğrendin?",
      items: [
        "HTML ile CSS'in gorev ayrimini",
        "Secici, ozellik ve deger bicimini (selector { property: value; })",
        "<style> ve <link> ile CSS nasil eklendigini",
        "CSS yazim hatalarini (yanlis ozellik adi, eksik noktali virgul) tespit etmeyi"
      ]
    }
  },

  // ==========================================
  // CSS BOLUMU - SEVİYE 12: "Renk Paleti"
  // Renkler, arka plan ve saydamlik
  // ==========================================
  {
    id: 12,
    name: "Renk Paleti",
    description: "Renkler, arka plan ve saydamlik",
    icon: "🌈",
    section: "CSS",
    tags: ["color", "background-color", "hex", "rgb()", "opacity"],
    questions: [
      {
        id: 1,
        type: "multiple-choice",
        question: "CSS'de '#ff0000' renk kodu hangi rengi ifade eder?",
        code: null,
        options: ["Kirmizi", "Yesil", "Mavi", "Sari"],
        correct: 0,
        hint: "Hex renkte ilk iki hane kirmigi, sonraki iki yesili, son iki maviyi gosterir.",
        explanation: "#ff0000 -> R=ff, G=00, B=00, yani kirmizi."
      },
      {
        id: 2,
        type: "multiple-choice",
        question: "Bir elemani yari saydam yapmak icin hangi ozellik kullanilir?",
        code: null,
        options: ["opacity", "transparent", "alpha-value", "visibility"],
        correct: 0,
        hint: "0 ile 1 arasinda bir deger alir.",
        explanation:
          "opacity: 0.5 yazdiginda eleman yari saydam olur. visibility: hidden ise yerini korur."
      },
      {
        id: 3,
        type: "multiple-choice",
        question: "rgb(0, 128, 0) renk kodu hangi renktir?",
        code: null,
        options: ["Acik mavi", "Koyu yesil", "Mor", "Turuncu"],
        correct: 1,
        hint: "Ilk sayi kirmigi, ikinci sayi yesili, ucuncu sayiyi belirler (0-255).",
        explanation: "R=0, G=128, B=0 -> koyu yesil."
      },
      {
        id: 4,
        type: "multiple-choice",
        question: "Bir elemanin tum metin rengini beyaz yapmak icin hangi kural gecerlidir?",
        code: null,
        options: [
          "text-color: white;",
          "font-color: white;",
          "color: white;",
          "text: white;"
        ],
        correct: 2,
        hint: "Metin rengi icin tek bir kisa ozellik vardir.",
        explanation: "color ozelligi metin rengini belirler."
      },
      {
        id: 5,
        type: "code-fill",
        question: "Sayfanin arka planini beyaz yapmak icin hex kodunu tamamlayin:",
        template: [
          "&lt;style&gt;",
          "  body {",
          "    background-color: ____;",
          "  }",
          "&lt;/style&gt;"
        ],
        blanks: ["#ffffff"],
        hint: "Hex renkler # ile baslar ve 6 hanelidir. Beyazin tum kanallari 255'tir (ff).",
        explanation: "#ffffff beyaz, #000000 siyahtir."
      },
      {
        id: 6,
        type: "code-fill",
        question: "Sari renk icin yesil kanalini tamamlayin: rgb(255, ____, 0)",
        template: [
          "&lt;style&gt;",
          "  h1 {",
          "    color: rgb(255, ____, 0);",
          "  }",
          "&lt;/style&gt;"
        ],
        blanks: ["255"],
        hint: "Kirmizi ve yesil tam acikken, mavi kapaliyken sari olusur.",
        explanation: "rgb(255, 255, 0) rengi sari olusturur."
      },
      {
        id: 7,
        type: "predict",
        question: "Asagidaki kod nasil gorunur?",
        code: [
          "<style>",
          "  h1 { color: #00ff00; }",
          "  p { background-color: rgba(0, 0, 0, 0.3); }",
          "</style>",
          "<h1>Baslik</h1>",
          "<p>Aciklama</p>"
        ],
        options: [
          "Baslik yesil, paragraf arka plani tamamen siyah",
          "Baslik mavi, paragraf arka plani seffaf",
          "Baslik yesil, paragraf arka plani yari saydam siyah",
          "Ikisi de renksiz gorunur"
        ],
        correct: 2,
        hint: "rgba'nin son degeri saydamliktir (0 tam seffaf, 1 tam opak).",
        explanation:
          "#00ff00 yesildir; rgba(0, 0, 0, 0.3) %30 opakliginda, yani acik gri bir arka plan verir."
      },
      {
        id: 8,
        type: "code-fix",
        question: "Asagidaki CSS kac hatali satir iceriyor?",
        code: [
          "<style>",
          "  h1 {",
          "    color: #GGG;",
          "    background-colour: yellow;",
          "  }",
          "</style>"
        ],
        errors: [
          {
            line: 3,
            description: "#GGG gecerli bir hex degil",
            fix: "Gecerli hex kodu kullan (ornegin #999999)"
          },
          {
            line: 4,
            description: "background-colour diye bir ozellik yok",
            fix: "background-color: yellow;"
          }
        ],
        hint: "Hex haneleri yalnizca 0-9 ve a-f arasinda olabilir.",
        explanation:
          "Hex renk 0-9 ve a-f karakterlerinden olusur; ayrica ozellik adi background-color'dir."
      },
      {
        id: 9,
        type: "style-fix",
        question:
          "Arka plan ve metin rengi kurallarindaki yazim hatalarini duzeltin:",
        starter: [
          "<!DOCTYPE html>",
          "<html>",
          "<head>",
          "  <style>",
          "    body {",
          "      backgound-color: #f0f0f0;",
          "    }",
          "    h1 {",
          "      text-colour: navy;",
          "    }",
          "  </style>",
          "</head>",
          "<body>",
          "  <h1>Hosgeldiniz</h1>",
          "</body>",
          "</html>"
        ],
        requirements: [
          "Arka plani background-color ile verin",
          "Metin rengini color ile verin",
          "Yazim hatalarini tamamen kaldirin"
        ],
        validation: {
          mustContain: ["background-color", "color: navy"],
          mustNotContain: ["backgound", "text-colour", "text-color"]
        },
        hint: "Iki ozelligin de adini harf harf kontrol et.",
        explanation:
          "background-color arka plani, color metni belirler; ikisi de dogru yazilmalidir."
      },
      {
        id: 10,
        type: "code-write",
        question:
          "Beyaz zeminli, siyah metinli ve basligi #ff6600 olan bir sayfa CSS'i yazin:",
        requirements: [
          "CSS kodunu <style> icinde yazin",
          "body arka plani #ffffff olmali",
          "body metin rengi #000000 olmali",
          "h1 rengi #ff6600 olmali"
        ],
        validation: {
          mustContain: ["<style>", "</style>", "#ffffff", "#000000", "#ff6600"]
        },
        hint: "Her eleman icin ayri kural yaz: body iki ozellik, h1 bir ozellik.",
        explanation:
          "Beyaz #ffffff, siyah #000000, turuncu-kirmizi #ff6600 hex renk kodlariyla verildi."
      }
    ],
    summary: {
      title: "Ne Öğrendin?",
      items: [
        "Renk adlari, hex ve rgb() ile renk tanimlayabilmeyi",
        "background-color ile arka plan, color ile metin rengi ayarlayabilmeyi",
        "opacity ve rgba() ile saydamlik verebilmeyi",
        "Gecersiz hex kodlarini ve yanlis ozellik adlarini tespit edebilmeyi"
      ]
    }
  },

  // ==========================================
  // CSS BOLUMU - SEVİYE 13: "Yazi Dunyasi"
  // Tipografi ozellikleri
  // ==========================================
  {
    id: 13,
    name: "Yazi Dunyasi",
    description: "Yazi tipi, boyut ve hizalama",
    icon: "🔤",
    section: "CSS",
    tags: [
      "font-family",
      "font-size",
      "font-weight",
      "text-align",
      "text-decoration"
    ],
    questions: [
      {
        id: 1,
        type: "multiple-choice",
        question: "CSS'de yazi boyutunu belirleyen ozellik hangisidir?",
        code: null,
        options: ["font-size", "text-size", "font-height", "size-style"],
        correct: 0,
        hint: "Yazi ile ilgili ozelliklerin adi 'font' ile baslar.",
        explanation: "font-size 14px, 1.2rem gibi degerler alir."
      },
      {
        id: 2,
        type: "multiple-choice",
        question: "Yaziyi kalin gostermek icin hangi kural yazilir?",
        code: null,
        options: [
          "font-style: bold",
          "font-weight: 700",
          "font-bold: true",
          "text-thick: bold"
        ],
        correct: 1,
        hint: "Kalnlik 100 ile 900 arasindaki sayilarla belirlenir.",
        explanation: "font-weight: 700 (veya bold) yaziyi kalin yapar."
      },
      {
        id: 3,
        type: "multiple-choice",
        question: "Metni sayfanin ortasina hizalamak icin hangi kural gecerlidir?",
        code: null,
        options: [
          "align: center;",
          "text-align: center;",
          "justify: middle;",
          "position: center;"
        ],
        correct: 1,
        hint: "Metin hizalama ile ilgili tek bir ozellik vardir.",
        explanation: "text-align: center metni yatay olarak ortalar."
      },
      {
        id: 4,
        type: "multiple-choice",
        question:
          "Asagidaki hangi kural alti cizili metin olusturur?",
        code: null,
        options: [
          "text-decoration: underline;",
          "text-style: underline;",
          "font-decoration: line;",
          "underline: true;"
        ],
        correct: 0,
        hint: "Bu ozellik 'dekorasyon' anlamina gelir.",
        explanation: "text-decoration: underline metnin altini cizer."
      },
      {
        id: 5,
        type: "code-fill",
        question: "Yazi tipini Arial yapin:",
        template: [
          "&lt;style&gt;",
          "  p {",
          "    font-family: ____;",
          "    font-size: 18px;",
          "  }",
          "&lt;/style&gt;"
        ],
        blanks: ["Arial"],
        hint: "Yazi ailesi dogrudan adiyla yazilabilir.",
        explanation: "font-family: Arial ile yazi tipi belirlenir."
      },
      {
        id: 6,
        type: "code-fill",
        question: "Basligi kalin yapin:",
        template: [
          "&lt;style&gt;",
          "  h1 {",
          "    font-weight: ____;",
          "  }",
          "&lt;/style&gt;"
        ],
        blanks: ["700"],
        hint: "Kalinlik 100-900 arasindaki bir sayidir.",
        explanation: "font-weight: 700 kalin, 400 normal yazi demektir."
      },
      {
        id: 7,
        type: "predict",
        question: "Asagidaki kod nasil gorunur?",
        code: [
          "<style>",
          "  h1 { text-align: center; }",
          "  p { font-weight: 700; text-decoration: underline; }",
          "</style>",
          "<h1>Basligim</h1>",
          "<p>Aciklama</p>"
        ],
        options: [
          "Baslik solda, paragraf normal yazi",
          "Baslik ortada, paragraf kalin ve alti cizili",
          "Her ikisi de ortada ve alti cizili",
          "Her ikisi de kalin yazi"
        ],
        correct: 1,
        hint: "Her ozellik yalnizca kendi secicisine uygulanir.",
        explanation:
          "text-align: center basligi ortalar; paragraf font-weight ve text-decoration sayesinde kalin ve alti cizilidir."
      },
      {
        id: 8,
        type: "code-fix",
        question: "Asagidaki CSS kac hatali satir iceriyor?",
        code: [
          "<style>",
          "  h1 {",
          "    font-size: 24pt",
          "    text-algin: center;",
          "  }",
          "</style>"
        ],
        errors: [
          {
            line: 3,
            description: "Satir sonunda noktali virgul yok",
            fix: "font-size: 24pt;"
          },
          {
            line: 4,
            description: "text-algin yazim hatasi",
            fix: "text-align: center;"
          }
        ],
        hint: "CSS kurallari noktali virgulle biter; ozellik adlarini dikkatli oku.",
        explanation:
          "Noktali virgul eksikligi ve text-align yazim hatasi olmak uzere 2 hata var."
      },
      {
        id: 9,
        type: "style-fix",
        question: "Tipografi kurallarindaki yazim hatalarini duzeltin:",
        starter: [
          "<!DOCTYPE html>",
          "<html>",
          "<head>",
          "  <style>",
          "    h1 {",
          "      font-size: 32px",
          "      text-algin: center;",
          "    }",
          "    p {",
          "      font-wieght: bold;",
          "    }",
          "  </style>",
          "</head>",
          "<body>",
          "  <h1>Baslik</h1>",
          "  <p>Metin</p>",
          "</body>",
          "</html>"
        ],
        requirements: [
          "Baslik ortalanmali (text-align: center)",
          "Paragraf kalin yapilmali (font-weight: bold)",
          "font-size kurali noktali virgulle bitmeli"
        ],
        validation: {
          mustContain: ["text-align: center", "font-weight: bold", "32px;"],
          mustNotContain: ["text-algin", "font-wieght"]
        },
        hint: "Once yazim hatalarini, sonra eksik noktali virgulleri bul.",
        explanation:
          "text-align ve font-weight dogru yazilmali; ayrica font-size kurali ';' ile bitirilmelidir."
      },
      {
        id: 10,
        type: "code-write",
        question:
          "Sayfanin basligini 28 piksel, ortali ve alti cizili yapan CSS kodunu yazin:",
        requirements: [
          "CSS kodunu <style> icinde yazin",
          "h1 font-size 28px olmali",
          "h1 text-align center olmali",
          "h1 alti cizili olmali (underline)"
        ],
        validation: {
          mustContain: [
            "<style>",
            "</style>",
            "28px",
            "text-align: center",
            "underline"
          ]
        },
        hint: "Ayni secici icinde uc ozelligi virgulsuz, sirayla yaz.",
        explanation:
          "font-size, text-align ve text-decoration ozellikleri tek bir h1 kuralinda birlikte kullanildi."
      }
    ],
    summary: {
      title: "Ne Öğrendin?",
      items: [
        "font-family, font-size ve font-weight ile yazi bicimi vermeyi",
        "text-align ile metni hizalamayi",
        "text-decoration ile alti cizili, ustü cizili metin olusturmayi",
        "Tipografi kurallarindaki yazim hatalarini ve eksik noktali virgulleri bulmayi"
      ]
    }
  },

  // ==========================================
  // CSS BOLUMU - SEVİYE 14: "Kutu Modeli"
  // Olcu, bosluk, cerceve
  // ==========================================
  {
    id: 14,
    name: "Kutu Modeli",
    description: "Olcu, bosluk ve cerceve",
    icon: "📦",
    section: "CSS",
    tags: ["width", "height", "padding", "margin", "border", "box-sizing"],
    questions: [
      {
        id: 1,
        type: "multiple-choice",
        question:
          "CSS kutu modeline gore bir elemanin ici disari dogru sirasi nedir?",
        code: null,
        options: [
          "content -> padding -> border -> margin",
          "padding -> content -> margin -> border",
          "margin -> border -> padding -> content",
          "content -> border -> padding -> margin"
        ],
        correct: 0,
        hint: "En icte metin, en diste dis bosluk bulunur.",
        explanation:
          "content (icerik), padding (ic bosluk), border (cerceve), margin (dis bosluk)."
      },
      {
        id: 2,
        type: "multiple-choice",
        question: "Icerik ile cerceve arasindaki boslugu hangi ozellik verir?",
        code: null,
        options: ["margin", "padding", "spacing", "gap"],
        correct: 1,
        hint: "Bu bosluk elemanin icinde kalir.",
        explanation: "padding icerik ile cerceve arasindaki boslugu belirler."
      },
      {
        id: 3,
        type: "multiple-choice",
        question:
          "Bir eleman ile diger elemanlar arasindaki mesafeyi belirleyen ozellik hangisidir?",
        code: null,
        options: ["margin", "padding", "border-spacing", "indent"],
        correct: 0,
        hint: "Elemanin disindaki bosluk.",
        explanation:
          "margin elemanin disindaki bosluktur; komsu elemanlardan ayirir."
      },
      {
        id: 4,
        type: "multiple-choice",
        question: "box-sizing: border-box ne ise yarar?",
        code: null,
        options: [
          "Padding ve border'i genislige dahil eder",
          "Genisligi tamamen yok sayar",
          "Yalnizca renkli kutularda calisir",
          "Elemani ekranin disina tasir"
        ],
        correct: 0,
        hint: "Genislik hesabini kolaylastiran ozellik.",
        explanation:
          "border-box ile width: 200px yazdiginda padding ve border da 200px icine sigar."
      },
      {
        id: 5,
        type: "code-fill",
        question: "Kutunun yuksekligini 100 piksel yapin:",
        template: [
          "&lt;style&gt;",
          "  div {",
          "    width: 300px;",
          "    height: ____px;",
          "    padding: 10px;",
          "  }",
          "&lt;/style&gt;"
        ],
        blanks: ["100"],
        hint: "Yukseklik ozelligi 'height' ile yazilir.",
        explanation: "width ve height bir kutunun olculerini belirler."
      },
      {
        id: 6,
        type: "code-fill",
        question:
          "Cerceveyi siyah, kutunun dis boslugunu 20 piksel yapin:",
        template: [
          "&lt;style&gt;",
          "  div {",
          "    border: 2px solid ____;",
          "    margin: ____px;",
          "  }",
          "&lt;/style&gt;"
        ],
        blanks: ["black", "20"],
        hint: "border kalinlik-stil-renk bicimindedir; margin elemanin disindadir.",
        explanation:
          "border: 2px solid black cerceveyi, margin: 20px komsulardan olan mesafeyi belirler."
      },
      {
        id: 7,
        type: "predict",
        question: "Asagidaki kutunun toplam genisligi kac piksel olur?",
        code: [
          "<style>",
          "  .kutu {",
          "    width: 200px;",
          "    padding: 20px;",
          "    border: 5px solid black;",
          "    box-sizing: content-box;",
          "  }",
          "</style>",
          "<div class=\"kutu\">Metin</div>"
        ],
        options: [
          "Tam 200 piksel",
          "250 piksel",
          "240 piksel",
          "210 piksel"
        ],
        correct: 1,
        hint: "content-box'ta padding ve border genislige eklenir; ust ve alt da sayilir.",
        explanation:
          "200 + (20 x 2) + (5 x 2) = 250 piksel. border-box olsaydi 200 kalirdi."
      },
      {
        id: 8,
        type: "code-fix",
        question: "Asagidaki CSS kac hatali satir iceriyor?",
        code: [
          "<style>",
          "  div {",
          "    whith: 100px;",
          "    margin: 10px",
          "    padding: 5px;",
          "  }",
          "</style>"
        ],
        errors: [
          {
            line: 3,
            description: "width yazim hatasi",
            fix: "width: 100px;"
          },
          {
            line: 4,
            description: "Noktali virgul eksik",
            fix: "margin: 10px;"
          }
        ],
        hint: "Kutu modeli ozelliklerinin yazimina dikkat et.",
        explanation:
          "width yazim hatasi ile margin satirindaki eksik noktali virgul olmak uzere 2 hata var."
      },
      {
        id: 9,
        type: "style-fix",
        question: "Kutunun olcu ve bosluk hatalarini duzeltin:",
        starter: [
          "<!DOCTYPE html>",
          "<html>",
          "<head>",
          "  <style>",
          "    .kart {",
          "      whith: 250px;",
          "      hight: 150px;",
          "      pedding: 16px;",
          "      border: 1px solid #cccccc;",
          "      box-sizing: border-box;",
          "    }",
          "  </style>",
          "</head>",
          "<body>",
          "  <div class=\"kart\">Icerik</div>",
          "</body>",
          "</html>"
        ],
        requirements: [
          "width, height ve padding ozellikleri dogru yazilmali",
          "box-sizing: border-box korunmali"
        ],
        validation: {
          mustContain: [
            "width: 250px",
            "height: 150px",
            "padding: 16px",
            "box-sizing: border-box"
          ],
          mustNotContain: ["whith", "hight", "pedding"]
        },
        hint: "Her ozellik adini harf harf dogrula.",
        explanation:
          "Kutu modelinin uc temel ozelligi: width, height ve padding; hepsi dogru yazilmalidir."
      },
      {
        id: 10,
        type: "code-write",
        question:
          "200x100 piksel olcusunde, 10px ic bosluk, 15px dis bosluk ve 3px cerceveli bir kutu yazin:",
        requirements: [
          "CSS kodunu <style> icinde yazin",
          "width: 200px ve height: 100px",
          "padding: 10px ve margin: 15px",
          "border: 3px ile cerceve verin",
          "box-sizing: border-box kullanin"
        ],
        validation: {
          mustContain: [
            "<style>",
            "</style>",
            "width: 200px",
            "height: 100px",
            "padding: 10px",
            "margin: 15px",
            "box-sizing: border-box"
          ]
        },
        hint: "Tek bir secici icinde alti ozelligi sirayla yaz.",
        explanation:
          "Kutu modeli: olcu, ic bosluk, dis bosluk, cerceve ve box-sizing birlikte ayarlandi."
      }
    ],
    summary: {
      title: "Ne Öğrendin?",
      items: [
        "Kutu modelinin katmanlarini: content, padding, border, margin",
        "width ve height ile olcu vermeyi",
        "padding ile ic bosluk, margin ile dis bosluk ayirmayi",
        "box-sizing: border-box ile olcu hesabini kolaylastirmayi"
      ]
    }
  },

  // ==========================================
  // CSS BOLUMU - SEVİYE 15: "Seciciler ve Durumlar"
  // class, id, grup secicileri, :hover
  // ==========================================
  {
    id: 15,
    name: "Seciciler ve Durumlar",
    description: "class, id ve durum secicileri",
    icon: "🎯",
    section: "CSS",
    tags: [".class", "#id", "grup secici", ":hover", "oncelik"],
    questions: [
      {
        id: 1,
        type: "multiple-choice",
        question: "Sinif (class) secicisi CSS'de nasil yazilir?",
        code: null,
        options: [".kart", "#kart", "*kart", "::kart"],
        correct: 0,
        hint: "Sinif secicisi tek bir isaretle baslar.",
        explanation: ".kart yazimi class=\"kart\" olan tum elemanlari secer."
      },
      {
        id: 2,
        type: "multiple-choice",
        question: "Id secicisi CSS'de nasil yazilir?",
        code: null,
        options: [".baslik", "#baslik", "baslik", "*baslik"],
        correct: 1,
        hint: "Id secicisi kare isareti ile baslar.",
        explanation: "#baslik yazimi id=\"baslik\" olan elemani secer."
      },
      {
        id: 3,
        type: "multiple-choice",
        question:
          "Ayni anda hem h1 hem p elemanlarini secen kural hangisidir?",
        code: null,
        options: ["h1 p", "h1, p", "h1 + p", "h1.p"],
        correct: 1,
        hint: "Seciciler arasina virgul konur.",
        explanation: "h1, p yazimi her iki seciciyi de ayni kurala uygular."
      },
      {
        id: 4,
        type: "multiple-choice",
        question:
          "Fare bir elemanın ustune geldiginde stil uygulamak icin hangi secici kullanilir?",
        code: null,
        options: ["h1:active", "h1:hover", "h1:focus", "h1:last"],
        correct: 1,
        hint: "Bu durumun Ingilizce adi 'uzerine gelmek' demektir.",
        explanation:
          "h1:hover, fare elemanin ustune geldiginde calisan durum secicisidir."
      },
      {
        id: 5,
        type: "code-fill",
        question:
          "class=\"kutu\" olan elemanlarin secicisini tamamlayin:",
        template: [
          "&lt;style&gt;",
          "  .____ {",
          "    color: teal;",
          "  }",
          "&lt;/style&gt;"
        ],
        blanks: ["kutu"],
        hint: "Nokta zaten sablonda yaziyor; yalnizca sinif adini yaz.",
        explanation: ".kutu, class niteligi kutu olan tum elemanlari secer."
      },
      {
        id: 6,
        type: "code-fill",
        question:
          "id=\"baslik\" olan elemanin secicisini tamamlayin:",
        template: [
          "&lt;style&gt;",
          "  #____ {",
          "    color: crimson;",
          "  }",
          "&lt;/style&gt;"
        ],
        blanks: ["baslik"],
        hint: "Kare isareti zaten sablonda yaziyor.",
        explanation: "#isareti id secicisini belirtir; id sayfada tektir."
      },
      {
        id: 7,
        type: "predict",
        question: "Asagidaki kodda metin hangi renkte gorunur?",
        code: [
          "<style>",
          "  p { color: black; }",
          "  .ozel { color: blue; }",
          "  #tek { color: green; }",
          "</style>",
          "<p class=\"ozel\" id=\"tek\">Metin</p>"
        ],
        options: [
          "Metin siyah olur",
          "Metin mavi olur",
          "Metin yesil olur",
          "Renk secilemez, hata olusur"
        ],
        correct: 2,
        hint: "Id, sinifin onunde gelir.",
        explanation:
          "Oncelik sirasi: id > class > etiket. #tek en yuksek oncelige sahip oldugu icin yesil gorunur."
      },
      {
        id: 8,
        type: "code-fix",
        question: "Asagidaki CSS kac hatali satir iceriyor?",
        code: [
          "<style>",
          "  kart {",
          "    color: red;",
          "  }",
          "  #tek:",
          "    background: blue;",
          "</style>"
        ],
        errors: [
          {
            line: 2,
            description: "Sinif secicisinde nokta eksik",
            fix: ".kart {"
          },
          {
            line: 5,
            description: "Seciciden sonra { acilmamis",
            fix: "#tek {"
          }
        ],
        hint: "Sinif nokta, id kare isaretiyle baslar ve kural { } icinde olmalidir.",
        explanation:
          ".kart yazilmali ve #tek secicisinden sonra { acilip } ile kapatilmalidir."
      },
      {
        id: 9,
        type: "style-fix",
        question:
          "Sinif secicisindeki ve renk ozelligindeki hatalari duzeltin:",
        starter: [
          "<!DOCTYPE html>",
          "<html>",
          "<head>",
          "  <style>",
          "    kart {",
          "      color: red;",
          "    }",
          "    #bilgi {",
          "      text-colour: blue;",
          "    }",
          "    .kart:hover {",
          "      background: yellow;",
          "    }",
          "  </style>",
          "</head>",
          "<body>",
          "  <div class=\"kart\" id=\"bilgi\">Kutu</div>",
          "</body>",
          "</html>"
        ],
        requirements: [
          "Sinif secicisi nokta ile baslamali (.kart)",
          "Metin rengi 'color' ozelligi ile verilmeli"
        ],
        validation: {
          mustContain: [".kart {", "color: blue"],
          mustNotContain: ["text-colour"]
        },
        hint: "Secici turunu ve renk ozelliginin adini kontrol et.",
        explanation:
          "Sinif secicisi nokta ile baslar; renk ozelliginin adi ise color'dir."
      },
      {
        id: 10,
        type: "code-write",
        question:
          "class=\"kutu\" olan elemanlari secip cerceve verin, ustune gelince de arka plani sari olsun:",
        requirements: [
          "CSS kodunu <style> icinde yazin",
          ".kutu sinif secicisi kullanilmali",
          "border ile cerceve verilmeli",
          ".kutu:hover kurali ile arka plan sari olmali"
        ],
        validation: {
          mustContain: [
            "<style>",
            "</style>",
            ".kutu",
            "border",
            ":hover"
          ]
        },
        hint: "Ilk kural .kutu, ikinci kural .kutu:hover olmali.",
        explanation:
          "Sinif secicisi ile eleman secildi, :hover durum secicisi ile fare ustune gelince stil uygulandi."
      }
    ],
    summary: {
      title: "Ne Öğrendin?",
      items: [
        ".class ve #id secicilerinin yazimini",
        "Grup secicisi (virgul) ile birden fazla elemani secmeyi",
        ":hover gibi durum secicilerini",
        "id > class > etiket onceligini"
      ]
    }
  },

  // ==========================================
  // CSS BOLUMU - SEVİYE 16: "Gorunum ve Konum"
  // display, position, z-index
  // ==========================================
  {
    id: 16,
    name: "Gorunum ve Konum",
    description: "display, position ve katmanlar",
    icon: "📍",
    section: "CSS",
    tags: ["display", "position", "z-index", "overflow", "visibility"],
    questions: [
      {
        id: 1,
        type: "multiple-choice",
        question: "display: none ne yapar?",
        code: null,
        options: [
          "Elemani gorunmez yapar ama yerini bos birakir",
          "Elemani saydam yapar ve yerini korur",
          "Elemani gorunmez yapar, yer kaplamaz",
          "Yalnizca metni gizler"
        ],
        correct: 2,
        hint: "Bu ozellik eleman hem gorunmez hem de duzen disi birakir.",
        explanation:
          "display: none elemanin yerini tamamen bos birakir; visibility: hidden ise yerini korur."
      },
      {
        id: 2,
        type: "multiple-choice",
        question:
          "Bir elemanin konumunu goreli hale getirmek icin hangi deger kullanilir?",
        code: null,
        options: [
          "position: relative",
          "position: static",
          "position: inline",
          "position: absolute"
        ],
        correct: 0,
        hint: "Konum ayarinda 'goreli' anlamina gelen deger.",
        explanation:
          "position: relative ile eleman normal akisindaki yerine gore konumlanir."
      },
      {
        id: 3,
        type: "multiple-choice",
        question:
          "position: absolute ile position: fixed arasindaki fark nedir?",
        code: null,
        options: [
          "fixed ekranin kendisine gore konumlanir, absolute sayfayla birlikte kayar",
          "Ikisi de tamamen ayni islevdedir",
          "absolute yalnizca yatay konumda calisir",
          "fixed yalnizca div elemaninda calisir"
        ],
        correct: 0,
        hint: "Sayfanin ust kisminda sabit kalan menu butonlarini dusun.",
        explanation:
          "fixed, ekran sabittir (sayfa kaysa da yerinde kalir); absolute ise en yakin position'li atasina gore konumlanir."
      },
      {
        id: 4,
        type: "multiple-choice",
        question:
          "Ustteki elemanin alttakini ortmesini saglayan ozellik hangisidir?",
        code: null,
        options: ["z-index", "order", "layer", "stack"],
        correct: 0,
        hint: "Yigin sirasi anlamina gelir.",
        explanation:
          "z-index degeri buyuk olan eleman ustte gorunur (position ozelligi gerektirir)."
      },
      {
        id: 5,
        type: "code-fill",
        question:
          "Elemanin goreli konumlanmasi icin position degerini tamamlayin:",
        template: [
          "&lt;style&gt;",
          "  .katman {",
          "    position: ____;",
          "    z-index: 10;",
          "  }",
          "&lt;/style&gt;"
        ],
        blanks: ["relative"],
        hint: "Konum ayarinda 'goreli' anlamina gelen deger.",
        explanation:
          "position: relative ile eleman normal akisindaki yerine gore konumlanir."
      },
      {
        id: 6,
        type: "code-fill",
        question:
          "Sol kenardan 50 piksel mesafe verin:",
        template: [
          "&lt;style&gt;",
          "  .kart {",
          "    position: absolute;",
          "    top: 20px;",
          "    left: ____;",
          "  }",
          "&lt;/style&gt;"
        ],
        blanks: ["50px"],
        hint: "Soldan olan mesafe 'left' ozelligi ile verilir.",
        explanation:
          "top ve left degerleri elemanin ust ve sol kenarindan olan mesafeyi belirler."
      },
      {
        id: 7,
        type: "predict",
        question: "Asagidaki kodda 'Ustte' yazisi nerede gorunur?",
        code: [
          "<style>",
          "  .ust { position: relative; }",
          "  .alt { position: absolute; top: 0; left: 0; }",
          "</style>",
          "<div class=\"ust\">",
          "  <div class=\"alt\">Ustte</div>",
          "</div>"
        ],
        options: [
          ".ust kutusunun icinde, sol ust koseye yaslanir",
          "Tarayici penceresinin sol ust kosesine yapisir",
          "Her iki kutu da normal akista alt alta siralanir",
          "Sayfada hicbir sey gorunmez"
        ],
        correct: 0,
        hint: "absolute, en yakin 'position' degeri atanmis atasini referans alir.",
        explanation:
          ".ust position: relative oldugu icin .alt ona gore konumlanir ve kutunun icindeki sol ust koseye yapismis olur."
      },
      {
        id: 8,
        type: "code-fix",
        question: "Asagidaki CSS kac hatali satir iceriyor?",
        code: [
          "<style>",
          "  .bilgi {",
          "    posotion: absolute;",
          "    z-index;",
          "  }",
          "</style>"
        ],
        errors: [
          {
            line: 3,
            description: "position yazim hatasi",
            fix: "position: absolute;"
          },
          {
            line: 4,
            description: "z-index icin deger verilmemis",
            fix: "z-index: 1;"
          }
        ],
        hint: "Konum ve yigin ozelliklerinin yazimina bak.",
        explanation:
          "position yazim hatasi ile z-index icin deger eksikligi olmak uzere 2 hata var."
      },
      {
        id: 9,
        type: "style-fix",
        question:
          "Konum ve katman ozelliklerindeki yazim hatalarini duzeltin:",
        starter: [
          "<!DOCTYPE html>",
          "<html>",
          "<head>",
          "  <style>",
          "    .ana {",
          "      posotion: relative;",
          "    }",
          "    .ustte {",
          "      posotion: absolute;",
          "      z-indez: 5;",
          "    }",
          "  </style>",
          "</head>",
          "<body>",
          "  <div class=\"ana\">",
          "    <div class=\"ustte\">Bilgi</div>",
          "  </div>",
          "</body>",
          "</html>"
        ],
        requirements: [
          "position yazimi duzeltilmeli",
          "z-index yazimi duzeltilmeli"
        ],
        validation: {
          mustContain: [
            "position: relative",
            "position: absolute",
            "z-index: 5"
          ],
          mustNotContain: ["posotion", "z-indez"]
        },
        hint: "Her iki ozelligin de adini harf harf kontrol et.",
        explanation:
          "Dogru yazimlar: position ve z-index; ikisi de ayni kuralda kullanilmalidir."
      },
      {
        id: 10,
        type: "code-write",
        question:
          "Sayfanin sag ust kosesinde sabit duran 200 piksel genisliginde ve z-index'i 100 olan bir kutu yazin:",
        requirements: [
          "CSS kodunu <style> icinde yazin",
          "position: fixed kullanilmali",
          "top: 0 ve right: 0 ile sag ust kose",
          "width: 200px ve z-index: 100 olmali"
        ],
        validation: {
          mustContain: [
            "<style>",
            "</style>",
            "position: fixed",
            "top: 0",
            "right: 0",
            "width: 200px",
            "z-index: 100"
          ]
        },
        hint: "fixed konumunda top ve right birlikte kullanilir.",
        explanation:
          "position: fixed + top: 0 + right: 0 elemani ekranin sag ust kosesine sabitler."
      }
    ],
    summary: {
      title: "Ne Öğrendin?",
      items: [
        "display: none ile visibility: hidden farkini",
        "position degerlerini: relative, absolute, fixed",
        "En yakin konumlu atayi referans almayi",
        "z-index ile katman sirasi vermeyi"
      ]
    }
  },

  // ==========================================
  // CSS BOLUMU - SEVİYE 17: "Flexbox Duzeni"
  // flex kutusu ve hizalama
  // ==========================================
  {
    id: 17,
    name: "Flexbox Duzeni",
    description: "Esyalari yan yana dizme ve hizalama",
    icon: "🧩",
    section: "CSS",
    tags: ["display:flex", "justify-content", "align-items", "gap", "flex-direction"],
    questions: [
      {
        id: 1,
        type: "multiple-choice",
        question: "Flexbox'i etkinlestiren ozellik hangisidir?",
        code: null,
        options: ["display: flex", "flex: 1", "position: flex", "align: flex"],
        correct: 0,
        hint: "Bu ozellik kutuya (container) uygulanir.",
        explanation:
          "display: flex yazan elemanin cocuklari flex ogeleri olarak dizilir."
      },
      {
        id: 2,
        type: "multiple-choice",
        question:
          "Esyalari ana eksende ortaya hizalamak icin hangi deger kullanilir?",
        code: null,
        options: [
          "align-items: center",
          "justify-content: center",
          "align-content: center",
          "flex-align: center"
        ],
        correct: 1,
        hint: "Varsayilan ana eksendir (yatay).",
        explanation:
          "justify-content ana eksende hizalama yapar; center degeriyle ortalanir."
      },
      {
        id: 3,
        type: "multiple-choice",
        question: "flex-direction: column neyi degistirir?",
        code: null,
        options: [
          "Esyalarin dikey siralanmasini saglar",
          "Esyalarin boyutunu buyutur",
          "Esyalari gizler",
          "Yalnizca mobil cihazlarda calisir"
        ],
        correct: 0,
        hint: "Ana ekseni yataydan dikeyye cevirir.",
        explanation: "flex-direction: column ile esyalar alt alta dizilir."
      },
      {
        id: 4,
        type: "multiple-choice",
        question: "Flex kutusunda esyalar arasindaki boslugu hangi ozellik verir?",
        code: null,
        options: ["margin", "gap", "padding", "space"],
        correct: 1,
        hint: "Tum bosluklari tek seferde ayarlayan yeni ozellik.",
        explanation: "gap, flex ogeleri arasindaki mesafeyi tek komutla verir."
      },
      {
        id: 5,
        type: "code-fill",
        question: "Kutuyu flex kutusuna cevirin:",
        template: [
          "&lt;style&gt;",
          "  .satir {",
          "    display: ____;",
          "    justify-content: space-between;",
          "  }",
          "&lt;/style&gt;"
        ],
        blanks: ["flex"],
        hint: "Bu ozellik kutuya yazilir, esyaya degil.",
        explanation:
          "display: flex ile kutunun cocuklari flex dizilisine gecer."
      },
      {
        id: 6,
        type: "code-fill",
        question: "Esyalari dikeyde ortala:",
        template: [
          "&lt;style&gt;",
          "  .kutu {",
          "    display: flex;",
          "    align-items: ____;",
          "    gap: 10px;",
          "  }",
          "&lt;/style&gt;"
        ],
        blanks: ["center"],
        hint: "Karsilikli eksende (cross axis) hizalama yapar.",
        explanation:
          "align-items: center esyalari dikeyde ortalar; justify-content ise yatayda hizalar."
      },
      {
        id: 7,
        type: "predict",
        question: "Asagidaki kodda iki paragraf nasil dizilir?",
        code: [
          "<style>",
          "  .kutu {",
          "    display: flex;",
          "    justify-content: space-between;",
          "  }",
          "</style>",
          "<div class=\"kutu\">",
          "  <p>Sol</p>",
          "  <p>Sag</p>",
          "</div>"
        ],
        options: [
          "Iki paragraf alt alta dizilir",
          "Iki paragraf yanyana, aralari acik sekilde iki uca yaslanir",
          "Sadece 'Sag' yazisi gorunur",
          "Paragraflar ekranin ortasinda ustuste durur"
        ],
        correct: 1,
        hint: "flex varsayilan olarak yatay yonde calisir.",
        explanation:
          "justify-content: space-between esyalari ana eksende iki uca yaslar."
      },
      {
        id: 8,
        type: "code-fix",
        question: "Asagidaki CSS kac hatali satir iceriyor?",
        code: [
          "<style>",
          "  .kutu {",
          "    display: flexs;",
          "    justify-content; center;",
          "    align-items: center",
          "  }",
          "</style>"
        ],
        errors: [
          {
            line: 3,
            description: "display: flexs yazim hatasi",
            fix: "display: flex;"
          },
          {
            line: 4,
            description: "Iki nokta yerine noktali virgul kullanilmis",
            fix: "justify-content: center;"
          },
          {
            line: 5,
            description: "Noktali virgul eksik",
            fix: "align-items: center;"
          }
        ],
        hint: "Her satirda 'ozellik : deger ;' bicimini ara.",
        explanation:
          "display, justify-content ve align-items satirlarinin ucunde de yazim hatasi var."
      },
      {
        id: 9,
        type: "style-fix",
        question: "Flex kutusundaki yazim hatalarini duzeltin:",
        starter: [
          "<!DOCTYPE html>",
          "<html>",
          "<head>",
          "  <style>",
          "    .menu {",
          "      display: flex;",
          "      justify-contnet: space-around;",
          "      align-tems: center;",
          "      gap: 12px;",
          "    }",
          "  </style>",
          "</head>",
          "<body>",
          "  <div class=\"menu\">",
          "    <p>Ana Sayfa</p>",
          "    <p>Iletisim</p>",
          "  </div>",
          "</body>",
          "</html>"
        ],
        requirements: [
          "justify-content dogru yazilmali",
          "align-items dogru yazilmali",
          "display: flex ve gap korunmali"
        ],
        validation: {
          mustContain: [
            "display: flex",
            "justify-content: space-around",
            "align-items: center",
            "gap: 12px"
          ],
          mustNotContain: ["justify-contnet", "align-tems"]
        },
        hint: "Ozellik adlarinin yazimini harf harf kontrol et.",
        explanation:
          "justify-content ve align-items dogru yazilmalidir; display ve gap zaten dogrudur."
      },
      {
        id: 10,
        type: "code-write",
        question:
          "Yanyana iki kutu yazin: esyalari dikeyde ortalayin, aralarinda 20px bosluk olsun ve her kutu esit genislikte paylasilsin (flex: 1):",
        requirements: [
          "CSS kodunu <style> icinde yazin",
          "display: flex kullanilmali",
          "align-items: center ile dikey ortlama",
          "gap: 20px ile bosluk",
          "Kutulara flex: 1 verilmeli"
        ],
        validation: {
          mustContain: [
            "<style>",
            "</style>",
            "display: flex",
            "gap: 20px",
            "flex: 1",
            "center"
          ]
        },
        hint: "flex: 1 yazilan ogeler kalan genisligi esit paylasir.",
        explanation:
          "display: flex + align-items: center + gap: 20px + flex: 1 birlesimi istenen duzeni saglar."
      }
    ],
    summary: {
      title: "Ne Öğrendin?",
      items: [
        "display: flex ile flex kutusu olusturmayi",
        "justify-content ile ana eksende hizalamayi",
        "align-items ile karsilikli eksende hizalamayi",
        "gap ve flex: 1 ile bosluk ve genislik paylasimini"
      ]
    }
  },

  // ==========================================
  // CSS BOLUMU - SEVİYE 18: "Hareket ve Uyum"
  // media sorgulari, gecis ve animasyon
  // ==========================================
  {
    id: 18,
    name: "Hareket ve Uyum",
    description: "Ekran uyarlamasi, gecis ve animasyon",
    icon: "🎬",
    section: "CSS",
    tags: ["@media", "transition", "transform", "@keyframes"],
    questions: [
      {
        id: 1,
        type: "multiple-choice",
        question:
          "Cihaz ekranina gore farkli stiller uygulamak icin hangi ifade kullanilir?",
        code: null,
        options: ["@media", "@screen", "if-css", "respond:"],
        correct: 0,
        hint: "Sorgu ifadesi '@' isareti ile baslar.",
        explanation:
          "@media (max-width: 600px) gibi sorgularla ekran boyutuna gore stil verilir."
      },
      {
        id: 2,
        type: "multiple-choice",
        question:
          "transition: background 0.3s; kurali ne yapar?",
        code: null,
        options: [
          "Arka plan rengini 0.3 saniyede yumusak degistirir",
          "Arka plani aninda degistirir",
          "Sayfayi 0.3 saniye boyunca gizler",
          "Yeni bir sayfa acar"
        ],
        correct: 0,
        hint: "Gecis (transition) degisimi zamana yayar.",
        explanation:
          "transition ozelligi deger degisimini belirtilen sure boyunca yumusak hale getirir."
      },
      {
        id: 3,
        type: "multiple-choice",
        question: "transform: rotate(45deg) ne yapar?",
        code: null,
        options: [
          "Elemani 45 derece dondurur",
          "Elemani 45 piksel kaydirir",
          "Elemani %45 saydam yapar",
          "Elemani 45 piksel buyutur"
        ],
        correct: 0,
        hint: "Dondurme, cevirme, olcekleme bu ozellikle yapilir.",
        explanation:
          "transform: rotate() elemani belirtilen aci kadar dondurur."
      },
      {
        id: 4,
        type: "multiple-choice",
        question: "@keyframes ne icin kullanilir?",
        code: null,
        options: [
          "Kendi animasyonunu tanimlamak icin",
          "Renk kodlarini saklamak icin",
          "Sayfa basliklarini duzenlemek icin",
          "Hata mesajlarini gizlemek icin"
        ],
        correct: 0,
        hint: "Hazir animasyon degil, kendin yazdigın animasyon icin.",
        explanation:
          "@keyframes ile animasyon adimlari tanimlanir, animation ile calistirilir."
      },
      {
        id: 5,
        type: "code-fill",
        question: "Gecis suresini 0.3 saniye yapin:",
        template: [
          "&lt;style&gt;",
          "  .dugme {",
          "    transition: background 0.____s;",
          "  }",
          "&lt;/style&gt;"
        ],
        blanks: ["3"],
        hint: "Ondalik kismi icin tek rakam yaz: 0.3",
        explanation:
          "transition suresi saniye cinsinden verilir; 0.3s yarimdan kisa bir suredir."
      },
      {
        id: 6,
        type: "code-fill",
        question:
          "600 pikselden kucuk ekranlar icin medya sorgusunu tamamlayin:",
        template: [
          "&lt;style&gt;",
          "  @media (max-width: ____px) {",
          "    h1 { font-size: 16px; }",
          "  }",
          "&lt;/style&gt;"
        ],
        blanks: ["600"],
        hint: "Sorgu bir piksel degeri ister.",
        explanation:
          "@media (max-width: 600px) sorgusu, ekrani 600 pikselden dar olan cihazlarda calisir."
      },
      {
        id: 7,
        type: "predict",
        question: "Fare kutunun ustune geldiginde ne olur?",
        code: [
          "<style>",
          "  .kutu {",
          "    background: red;",
          "    transition: background 0.5s;",
          "  }",
          "  .kutu:hover { background: blue; }",
          "</style>",
          "<div class=\"kutu\">Uzerine gel</div>"
        ],
        options: [
          "Kutu aninda maviye doner",
          "Arka plan yarim saniyede kirmizidan maviye yumusak gecis yapar",
          "Kutu hic renk degistirmez",
          "Kutu surekli yanip soner"
        ],
        correct: 1,
        hint: "transition + :hover birlikte kullanildiginda renk degisimi zaman yayilir.",
        explanation:
          "transition: background 0.5s sayesinde renk degisimi 0.5 saniyeye yayilir."
      },
      {
        id: 8,
        type: "code-fix",
        question: "Asagidaki CSS kac hatali satir iceriyor?",
        code: [
          "<style>",
          "  .kart {",
          "    transation: all 0.3s;",
          "    transform: rotete(10deg);",
          "  }",
          "  @medya (max-width: 600px) {",
          "    .kart { width: 100%; }",
          "  }",
          "</style>"
        ],
        errors: [
          {
            line: 3,
            description: "transition yazim hatasi",
            fix: "transition: all 0.3s;"
          },
          {
            line: 4,
            description: "rotate yazim hatasi",
            fix: "transform: rotate(10deg);"
          },
          {
            line: 6,
            description: "@media yazim hatasi",
            fix: "@media (max-width: 600px) {"
          }
        ],
        hint: "Ozellik adlarini ve atif ifadelerini harf harf oku.",
        explanation:
          "transition, rotate ve @media ifadelerinin ucunde de yazim hatasi var."
      },
      {
        id: 9,
        type: "style-fix",
        question:
          "Gecis ve ekran sorgusundaki yazim hatalarini duzeltin:",
        starter: [
          "<!DOCTYPE html>",
          "<html>",
          "<head>",
          "  <style>",
          "    .dugme {",
          "      transation: all 0.3s;",
          "      backgound: blue;",
          "    }",
          "    @medya (max-width: 600px) {",
          "      .dugme { font-size: 14px; }",
          "    }",
          "  </style>",
          "</head>",
          "<body>",
          "  <button class=\"dugme\">Gonder</button>",
          "</body>",
          "</html>"
        ],
        requirements: [
          "transition dogru yazilmali",
          "background dogru yazilmali",
          "@media dogru yazilmali"
        ],
        validation: {
          mustContain: [
            "transition: all 0.3s",
            "background: blue",
            "@media (max-width: 600px)"
          ],
          mustNotContain: ["transation", "backgound", "@medya"]
        },
        hint: "Uc ifadenin de yazimini tek tek kontrol et.",
        explanation:
          "transition, background ve @media ifadeleri dogru yazilmalidir."
      },
      {
        id: 10,
        type: "code-write",
        question:
          "Ustune gelince 0.4 saniyede donme efekti alan bir kutu yazin; ayrica dar ekranlarda kutu tam gecsin (width: 100%):",
        requirements: [
          "CSS kodunu <style> icinde yazin",
          "transition ile sure verilmeli (0.4s)",
          ":hover kuralinda transform: rotate(...) kullanilmali",
          "@media ile dar ekran kurali olmali"
        ],
        validation: {
          mustContain: [
            "<style>",
            "</style>",
            "transition",
            ":hover",
            "rotate",
            "@media",
            "100%"
          ]
        },
        hint: "Uc ayri kural yazman gerekiyor: normal, :hover ve @media.",
        explanation:
          "transition yumusak gecisi, :hover durum degisimini, @media ise ekran uyarlamasini saglar."
      }
    ],
    summary: {
      title: "Ne Öğrendin?",
      items: [
        "@media sorgulari ile ekranlara gore stil vermeyi",
        "transition ile degisimleri zamana yaymayi",
        "transform ile dondurme ve olcekleme yapmayi",
        "@keyframes ile kendi animasyonunu tanimlayabilmeyi"
      ]
    }
  },
];

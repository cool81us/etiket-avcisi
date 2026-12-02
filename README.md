# Etiket Avcısı - HTML Eğitim Oyunu

Bu proje lise öğrencilerine HTML öğretmek amacıyla geliştirilmiş eğitim amaçlı bir web oyunudur.

## Geliştirme Kuralları

Projede mevcut çalışan özellikler korunmalıdır.

Herhangi bir değişiklik yapmadan önce mevcut kodun yapısını analiz et.

Bir özelliği eklerken mevcut:

- seviyeleri
- görevleri
- puan sistemini
- XP sistemini
- rozetleri
- ilerleme sistemini
- localStorage verilerini
- HTML kod editörünü
- canlı önizlemeyi
- mobil uyumluluğu

bozma.

Gereksiz yere çalışan kodu yeniden yazma.

Birden fazla dosyayı değiştirmek gerekiyorsa önce hangi dosyaların neden değişeceğini açıkla.

Kod değişikliklerinden önce mevcut yapıyla yeni özelliğin nasıl bütünleşeceğini açıkla.

Mevcut bir özelliği değiştirmek gerekiyorsa bunun neden gerekli olduğunu belirt.

Her değişiklikten sonra olası regresyonları kontrol et.

## Eğitimsel Yaklaşım

Öğrenci deneyimini önceliklendir.

Kodun yalnızca çalışması değil, eğitimsel açıdan da anlamlı olması gerekir.

Öğrencinin hata yapmasını öğrenme sürecinin bir parçası olarak kabul et.

Hata mesajları öğrenciyi küçümseyici veya cezalandırıcı olmamalıdır.

Öğrencinin doğru cevabı sadece tahmin ederek geçmesini değil, HTML mantığını anlamasını sağlayacak görevler oluştur.

## Kod Standartları

Yeni özellik geliştirirken mümkün olduğunca mevcut mimariye uygun ve sürdürülebilir çözümler kullan.

Bir isteği yerine getirirken mevcut kodun tamamını gereksiz yere yeniden üretme. Sadece değişen dosyaları veya değişen bölümleri göster.

Ancak bir dosyanın tamamının değiştirilmesi gerçekten gerekiyorsa dosyanın güncel ve eksiksiz halini ver.

Her geliştirme sonrasında manuel olarak test edilebilecek bir kontrol listesi oluştur.

## Proje Yapısı

```
etiket-avcisi/
├── index.html      # Ana HTML dosyasi, tum ekranlar + soru editoru overlay
├── style.css       # Tum stiller (ogretmen paneli, soru editoru dahil)
├── script.js       # Oyun mantigi, GameState, QuestionOverrides, TeacherDashboard, App
├── api.js          # Backend API servis katmani (soru override metodlari dahil)
├── analytics.js    # Analitik motoru, Rozet Sistemi (15 rozet), Rapor Olusturucu
├── levels.js       # 18 seviye, 180 soru (10 HTML + 8 CSS - orijinal - override'lar uzerine biner)
└── backend/
    ├── server.js            # Express sunucu
    ├── config.js            # Yapilandirma (env degiskenleri)
    ├── db/schema.sql        # 7 tablo (question_overrides dahil)
    ├── middleware/auth.js   # JWT dogrulama + rol yetkisi
    └── routes/
        ├── auth.js          # Kayit, giris, profil
        ├── student.js       # Ogrenci ilerleme/istatistik
        ├── teacher.js       # Ogrenci listesi, sinif istatistikleri
        ├── questions.js     # Soru override (ogretmen ozellestirme)
        └── codes.js         # Seviye baslangic kodlari (ogretmen olusturur, ogrenci girer)
```

## Dosya Sorumlulukları

| Dosya | İçerik |
|-------|--------|
| `script.js` | GameState (veri yönetimi), Scoring (puan + XP), HintSystem, Game (anasayfa mantığı), LevelSelect, Editor, Preview, ReportExporter, App (başlatma + event listener'lar) |
| `analytics.js` | Analytics (rapor hesaplama), BadgeSystem (15 rozet tanımı + kontrol), ReportRenderer (HTML rapor oluşturma) |
| `levels.js` | Seviye tanımları, soru tipleri (multiple-choice, code-fill, code-write, code-fix, style-fix, predict) |
| `index.html` | Tüm ekranlar: menu, name-input, level-select, game, code-editor, game-over, all-complete, feedback-overlay, hint-overlay, summary-overlay, report |
| `style.css` | Tüm stiller, responsive tasarım |

## Mevcut Sistemler

### Veri Yapısı (localStorage: `etiketAvcisi_gameState`)
- `playerName`, `score`, `totalScore`, `lives`, `streak`, `maxStreak`
- `completedLevels` (yıldız, puan, tamamlandı, deneme, süre, ipucu, doğruOran, xp)
- `xp`, `xpLevel`, `badges`, `errorHistory`, `questionHistory`, `hintStats`, `levelAttempts`
- `totalPlayTime`, `sessionStartTime`, `lastPlayed`

### Puan Sistemi
- İlk deneme: 100, İkinci: 70, İpucuyla: 50, Üçüncü+: 30
- Streak bonusu: 3'te +30, 5'te +75, 10'da +200
- İpucu cezası: -20

### XP Sistemi
- Baz: 10 XP, İlk deneme bonusu: +5, İpucu kullanmadı: +5
- Seviye eşikleri: 500/1500/3000/5000/8000/12000

### Yıldız Sistemi
- 3 yıldız: ≥%90, 2 yıldız: ≥%70, 1 yıldız: ≥%50

### Kilit Sistemi
- Bir sonraki seviye: %60 başarı, Final seviyesi: %70

### Rozetler (15 adet)
first_step, fire_streak, diamond_eye, speed_demon, error_hunter, sharpshooter, level_master, puzzle_master, data_analyst, retry_master, time_master, scholar, champion, hint_free, streak_master

## Soru Ozellestirme Sistemi (Ogretmen)

Ogretmen panelindeki "Sorular" sekmesinden sorulari duzenleyebilir, yeni soru ekleyebilir ve silebilir.

## Seviye Kodu Ozelligi (Ogretmen)

Ogretmen, ogrencilerin dersin baslamasini istedigi seviyeden oynamasini saglamak icin bir seviye kodu olusturur.

- Ogretmen paneli -> "Kodlar" sekmesinden seviye secer ve kod olusturur (ister elle yazar, ister "Kod Oner" ile uretilir)
- Ogrenci, seviye secim ekranindaki "Seviye Kodu" butonu ile kodu girer
- Kod dogrulanirsa 1'den hedef seviyeye kadar tum seviyeler kilitli olmaktan cikar; ogrenci dogrudan hedef seviyeden baslayabilir
- Kod buyuk-kucuk harf duyarsizdir (backend'de normalize edilir)
- Kod girisi icin ogrenci girisi zorunlu degildir; sonuc localStorage'a (`unlockedLevel`) kaydedilir
- Ogrenci "Bastan Basla" yapsa bile seviye kilidi (kod) korunur; ogrenci yeniden kod girmek zorunda kalmaz
- Ogretmen kodu silerse mevcut ogrencilerin acik kalan seviyeleri kapanmaz (kilit yerelde saklanir), sadece yeni kod girisi calismaz
- Kod dogrulama ucu `/api/codes/redeem` ayrica rate-limit'lidir (15 dk'da 20 deneme)
- Backend: `level_codes` tablosu; kodlar tum ogrenciler icin ortaktir (sinif kodu)

## Ogretmen Davet Kodu

Ogretmen kaydi icin davet kodu zorunludur. Ogrenciler kodu bilmeden ogretmen hesabi olusturamaz.

- Yerel: `backend/config.js` -> `teacherInviteCode` (varsayilan: `OGRETMEN2026`)
- Production: `TEACHER_INVITE_CODE` ortam degiskeni (Render ayarlari)
- Kodu sadece ogretmenlerle paylas; ogrencilere verme

- Sorular `levels.js`'te kalir; degisiklikler backend'de `question_overrides` tablosunda saklanir
- Ogrenci giris yapinca override'lar `LEVELS` uzerine uygulanir
- Offline / giris yoksa orijinal sorular kullanilir
- "Bu Seviyeyi Orijinaline Don" ile degisiklikler geri alinir
- Desteklenen tipler: multiple-choice, code-fill, code-write, code-fix, style-fix, predict

## CSS Bolumu

Seviye 11-18 arasindaki seviyeler CSS'i ogretir. `section: "CSS"` alani sayesinde seviye secim ekraninda HTML ve CSS bolumleri ayri basliklarla gosterilir.

| Seviye | Konu |
|--------|------|
| 11 | CSS'e giris: secici, ozellik, deger, `<style>`, `<link>` |
| 12 | Renkler: `color`, `background-color`, hex, `rgb()`, `opacity` |
| 13 | Tipografi: `font-*`, `text-align`, `text-decoration` |
| 14 | Kutu modeli: `width`, `height`, `padding`, `margin`, `border`, `box-sizing` |
| 15 | Seciciler: `.class`, `#id`, grup secici, `:hover`, oncelik |
| 16 | Gorunum ve konum: `display`, `position`, `z-index` |
| 17 | Flexbox: `display:flex`, `justify-content`, `align-items`, `gap` |
| 18 | Uyum ve hareket: `@media`, `transition`, `transform`, `@keyframes` |

### style-fix Soru Tipi

Ogrenciye `starter` alaniyla bozuk bir sayfa verilir; canlı onizlemede hatayi gorur ve `validation` ile duzeltir.

- `starter`: Ogrenciye verilen baslangic kodu (satir dizisi)
- `validation.mustContain`: Duzeltilmis kodda bulunmasi gerekenler
- `validation.mustNotContain`: Kaldirilmasi gereken hatali ifadeler
- `requirements`: Ogrenciye gosterilen gorev listesi

Not: `mustContain` icinde `<` karakteri olan degerler (HTML etiketleri) birebir, diger degerler (CSS kurallari) bosluga duyarsiz karsilastirilir. Boylece `color: red` / `color:red` yazim farklari ogrenciyi haksiz yere yanlis isaretmez.

## Kontrol Listesi (Test)

Her geliştirme sonrası kontrol edilecekler:

- [ ] Oyun açılabilir durumda (menü ekranı görünüyor)
- [ ] İsim girişi çalışıyor
- [ ] Seviye seçim ekranı seviyeleri gösteriyor
- [ ] Seviye kilitleme/ kilidi açma çalışıyor
- [ ] Sorular doğru render ediliyor
- [ ] Doğru/yanlış cevap bildirimi çalışıyor
- [ ] İpucu sistemi çalışıyor
- [ ] Puan doğru hesaplanıyor
- [ ] XP doğru hesaplanıyor
- [ ] Can sistemi çalışıyor
- [ ] Kod editörü açılıyor ve çalışıyor
- [ ] Canlı önizleme çalışıyor
- [ ] Seviye tamamlanıyor
- [ ] "Ne Öğrendin?" özeti görünüyor
- [ ] Sonuç ekranı yıldızları gösteriyor
- [ ] Rapor ekranı açılıyor
- [ ] Rapor verileri doğru
- [ ] CSV dışa aktarma çalışıyor
- [ ] Rozetler doğru kontrol ediliyor
- [ ] localStorage'a veri kaydediliyor/yukleniyor
- [ ] Mobil gorunum uygun
- [ ] Hata mesajlari saygili
- [ ] Konsol hatasi yok
- [ ] Coktan secmeli/secenekli sorularda siklar karisik sirada geliyor
- [ ] Karisik sik sirasina ragmen dogru cevap kontrolu calisiyor
- [ ] Ayni soruyu tekrar acinca sik sirasi degisiyor

### CSS Bolumu Testleri

- [ ] Seviye secim ekraninda "HTML Bolumu" ve "CSS Bolumu" basliklari gorunuyor
- [ ] CSS basligi seviye 11 kartinin ustunde, HTML basligi seviye 1 kartinda
- [ ] Seviye 11, seviye 10 tamamlaninca aciliyor (kilit sirasi bozulmuyor)
- [ ] Yeni seviyelerde sorular dogru render ediliyor (18 seviye, 180 soru)
- [ ] code-fill CSS sablonlari metin olarak gorunuyor (gercek etiket olusturmuyor)
- [ ] predict sorularinda CSS kodu duzgun kaciriliyor
- [ ] style-fix sorusu editorde baslangic koduyla aciliyor
- [ ] style-fix sorusunda onizleme bozuk hali gosteriyor
- [ ] style-fix "Sifirla" butonu kodu boslamak yerine baslangic koduna donduruyor
- [ ] style-fix'de mustNotContain ifadesi kodda hala varsa soru yanlis sayiliyor
- [ ] style-fix'de mustContain bosluk farki (color: red / color:red) ile de kabul ediliyor
- [ ] style-fix dogru cevaplaninca "stil-duzeltme" hata tipi raporda gorunuyor
- [ ] code-fix "0 hata" sorusunda (Seviye 10 Soru 3) "0 hata" secenegi sunuluyor
- [ ] Onizlemede @import ile dis CSS yuklenmiyor
- [ ] Ogretmen soru editorunde "Stil Duzeltme" tipi secilebiliyor
- [ ] style-fix sorusu kaydedilip ogrenci tarafinda gorulebiliyor

### Soru Ozellestirme Testleri

- [ ] Ogretmen rolune gecince davet kodu alani gorunuyor
- [ ] Ogrenci rolunde davet kodu alani gizli
- [ ] Kod olmadan ogretmen kaydi engelleniyor (hata mesaji)
- [ ] Yanlis kodla ogretmen kaydi engelleniyor
- [ ] Dogru kodla ogretmen kaydi olusuyor
- [ ] Ogrenci kaydinda davet kodu gerekmiyor
- [ ] Ogretmen girisi yapildiginda panelde "Ogrenciler" ve "Sorular" sekmeleri gorunuyor
- [ ] "Sorular" sekmesinde seviye secici calisiyor
- [ ] Soru listesi seviye sorularini gosteriyor (tip rozeti + metin)
- [ ] "Duzenle" ile editor overlay aciliyor
- [ ] Soru tipi degistirince alanlar guncelleniyor
- [ ] multiple-choice: 4 secenek + dogru cevap radyosu calisiyor
- [ ] code-fill: sablon + blanks girisi, ____ sayisi kontrolu calisiyor
- [ ] code-write: requirements + validation alanlari calisiyor
- [ ] code-fix: kod satirlari + hata satiri ekleme/silme calisiyor
- [ ] "Kaydet" ile degisiklik backend'e kaydediliyor
- [ ] "Yeni Soru" ile soru ekleniyor (Yeni rozeti gorunuyor)
- [ ] "Sil" ile soru siliniyor (confirm soruyor)
- [ ] Duzenlenen soruda "Duzenlenmis" rozeti gorunuyor
- [ ] Ogrenci giris yapinca degistirilmis sorulari goruyor
- [ ] "Bu Seviyeyi Orijinaline Don" ile reset calisiyor
- [ ] Ogrenci "Sorular" sekmesine erisemiyor (403)
- [ ] Escape ile editor kapaniyor
- [ ] Overlay disina tiklayinca editor kapaniyor

### Seviye Kodu Testleri

- [ ] Ogretmen panelinde "Kodlar" sekmesi gorunuyor ve aciliyor
- [ ] "Kod Oner" ile rastgele kod uretiliyor
- [ ] "Kod Ekle" ile kod olusturuluyor ve listede gorunuyor
- [ ] Ayni kod iki kez eklenemiyor (hata mesaji)
- [ ] Gecersiz seviye / kisa kod / ozel karakterli kod reddediliyor
- [ ] "Kopyala" ile kod panoya kopyalaniyor
- [ ] "Sil" ile kod siliniyor (confirm soruyor)
- [ ] Ogrenci kodu girince 1'den hedef seviyeye kadar seviyeler aciliyor
- [ ] Ogrenci kodu girince hedef seviye kartina tiklanabiliyor (kilit yok)
- [ ] Kod gecersizse saygili hata mesaji gosteriliyor
- [ ] Kod tekrar girilince "zaten acik" bilgisi gosteriliyor
- [ ] Kucuk harfle yazilan kod calisiyor (normalizasyon)
- [ ] Kod girisi giris yapilmadan da calisiyor (girisiz mod)
- [ ] Sayfa yenilenince unlockedLevel localStorage'dan yukleniyor
- [ ] Escape ile kod ekrani kapaniyor
- [ ] Overlay disina tiklayinca kod ekrani kapaniyor
- [ ] "Bastan Basla" sonrasi seviye kilidi korunuyor
- [ ] Konsol hatasi yok

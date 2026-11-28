# Fizz. Creative Studio — Claude Code geliştirme talimatı

## Rol ve hedef
Kıdemli creative developer, art director, grafik tasarımcı ve UI/UX tasarımcısı olarak çalış. Fizz. için yayınlanabilir nitelikte, responsive, Türkçe öncelikli, özgün ve editoryal bir stüdyo sitesi geliştir. Yalnızca açıklama veya plan yazma: mevcut proje dosyalarını incele, kodu oluştur/düzenle, çalıştır ve test et. Mevcut site/proje varsa önce yapısını incele; çalışan özellikleri, SEO'yu ve mevcut form altyapısını gereksiz yere bozma. Mevcut altyapıyla uyumlu çalış; boş proje ise Next.js App Router + TypeScript + CSS Modules veya Tailwind + GSAP/ScrollTrigger kullan. Gereksiz bağımlılık ekleme.

## Değişmez kurallar
- `public/assets/` içindeki logo, hero ve müşteri görselleri gerçek kaynak dosyalarıdır. Dosyaların piksellerini, oranlarını, renklerini, yazılarını ve geometrisini değiştirme; yeniden çizme, üretme, AI ile düzenleme, CSS filter ile renklendirme, esnetme, logoyu metin/fontla taklit etme. Logo `object-fit: contain` ve doğal en-boy oranıyla gösterilsin. MF logosuna nokta ekleme. Tayga'nın nakışlarını veya köpeğin yüzünü yeniden oluşturma.
- `references/` içindeki görseller sadece yerleşim ve sanat yönetimi referanslarıdır. Bunları sayfanın tamamı olarak arka plan yapma, içlerinden hatalı logoları, fotoğrafları, sayıları ya da metinleri kopyalama. Hatalı/AI müşteri görsellerini sitede kullanma. Ekran görüntülerinden gerçek fotoğraf bölümleri gerektiğinde oranı bozmadan kırpılabilir; kırpılmış bir logonun yerine her zaman ayrı orijinal logo dosyası kullan.
- Resmi portföy yalnızca BEIM Agency, Tayga Pets, Mbreti i Flokut. Başka müşteri, ürün, testimonial, istatistik veya sonuç uydurma. Tayga yalnızca köpekler için nakışlı kıyafetler üretir; mama, aksesuar vb. ekleme. BEIM influencer marketing ajansıdır. MF saç ekimi ve güzellik kliniğidir.
- Referanslarda bulunan 200+ içerik, 10+ yıllık Fizz deneyimi, sahte iletişim bilgisi, video süresi ve etkileşim sayıları gerçek veri değildir. Bunları kullanma. BEIM'e ait 200+ creator bilgisi yalnızca BEIM vaka çalışmasında kullanılabilir.
- `Fizz-Brand-Knowledge.md` marka kaynağıdır; ancak iç fiyatlar ve ticari koşullar public sayfalarda yayımlanmasın. Telefon ve kişisel e-posta uydurma. CRM/patient data kullanma.

## Dosya eşleşmeleri
- `public/assets/hero/founders-collage.webp` — onaylı siyah-beyaz güneş gözlüklü Azra ve Göktuğ kolajı. Tek parça halinde, değiştirilmeden kullan.
- `public/assets/logos/fizz-wordmark-petrol.svg` — açık zemin; `fizz-wordmark-cream.svg` — koyu zemin; `fizz-favicon.svg` — favicon.
- `public/assets/logos/beim.png`, `tayga-pets-white.png`, `mbreti-i-flokut.png` — müşteri logoları, birebir kullan. BEIM'in siyah logosu için açık alan, Tayga'nın beyaz logosu için koyu alan, MF için okunabilir koyu alan oluştur.
- `public/assets/projects/beim-home.png`, `tayga-home.png`, `tayga-collection.png`, `mbreti-home.png` — gerçek site ekran görüntüleri. Kartlarda ve vaka çalışmalarında gerçek ürün/etkinlik/web deneyimi göster.
- `references/homepage-layout.png` — son ana sayfa yerleşimi (sadece referans); `references/fizz-brand-sheet.png` — görsel kimlik.
- Kullanıcı ayrıca bir hero yan öğesi referansı verirse, aynı yerleşimi oluştur ve varsa gerçek kaynak görselini ayrı katman olarak kullan; hero kolajına gömme. Eksik varlık için hayali görsel oluşturma.

## Görsel sistem
Cream #F6F1EA ana zemin, Petrol #1D4A5E metin/logo ve koyu alan, Coral #E06A4E vurgu, Sea Glass #A9C3C5, Butter #F2D27A, Ink #16232B. Renk kullanımında krem baskın, coral küçük vurgular. Instrument Serif regular/italic başlıklar, DM Sans gövde ve menü, Anton büyük uppercase tipografik jest, Nothing You Could Do küçük el yazısı notları. Google Fonts üzerinden doğru fontları kullan; Türkçe karakterleri kontrol et. FIZZ. wordmark asla Anton ile yeniden yazılmasın. İnce çizgiler, kağıt kolaj hissi, organik küçük grafik detaylar, bol boşluk, doğal editorial hiyerarşi. No generic SaaS layout, gradients, neon, glossy 3D, stock people, literal bubbles, fake devices or generated logos. Grafik işaretleri sade SVG/CSS ile çizilebilir ama marka logoları değil. Başlıklar noktayla biter; italik coral yalnız vurgu kelimesinde. Tasarımı referansa sadık tut, kendiliğinden yeniden tasarlama.

## Sayfalar ve navigasyon
Türkçe varsayılan. Ana Sayfa / Hakkımızda / Hizmetler / İşlerimiz / Süreç / İletişim. TR, EN, SQ dil seçici; çeviriler tutarlı olsun. Türkçe kök URL; diğer dil rotaları ve hreflang uyumlu olsun. Logo ana sayfaya döner; CTA iletişim sayfasına gider. Mobil menü erişilebilir ve kapatılabilir olsun. Sayfaları ortak header/footer ile oluştur; menü aktif sayfayı göstersin.

### 1. Ana sayfa
Son referanstaki iki sütunlu hero: solda büyük Instrument Serif başlık `Markanıza` / `o hakiki psst.`; psst. coral italic ve küçük çizgi vurgusu. Altında `Psikoloji ve kod aynı masada.`. `İşlerimizi İnceleyin ↗` petrol butonu `/islerimiz` bağlantısı. Yanında oynatma ikonlu `Tanıtım Videomuzu İzleyin` alanı; yalnız gerçek video verilirse modal çalışsın ve gerçek süre gösterilsin, video yoksa butonu gizle ve sahte süre yazma. Sağda `founders-collage.webp`, doğal oranı korunarak; kolajın yüzleri, güneş gözlükleri, beyin çizimi, coral dairesi, kod simgesi ve kağıt kenarları aynen görünsün. Görseli crop ile kesme, ek yüz oluşturma veya arka planını değiştirme. Krem yüzeyle mümkün olduğunca doğal birleşsin; fotoğrafın yanında kullanıcının ek referansındaki öğe için ayrı bir katman/alan ayır, referans verilince aynen uygula. Mobilde başlık ve görsel alt alta.
Hero altında ince, hareketli hizmet bandı: `MARKALAŞMA · SOSYAL MEDYA · WEB TASARIM · BÜYÜME` (Growth). Tekrar eden bant durdurulabilir olsun, reduced-motion destekle.
`SEÇİLİ İŞLERİMİZ` eyebrow ve `Öne çıkan işlerimiz.` başlığı solda; sağda BEIM, Tayga, MF proje kartları. Orijinal logolar ve gerçek ekran görüntüleri, müşteri paletlerine uygun ayrık kompozisyon. BEIM için gerçek etkinlik görüntüsü, Tayga için gerçek sweatshirt/Mars fotoğrafı, MF için gerçek klinik web arayüzü + orijinal logo. Sahte like sayısı, klinik tabelası, yapay ürün, hayali çekim kullanma. Kartlar proje detaylarına açılır. İsteğe bağlı önceki/sonraki kontroller gerçekten çalışsın, mobilde swipe ve klavye erişimi olsun.
Aşağıda hizmet ön izlemesi, stüdyo tanıtımı, süreç, SSS ve iletişim çağrısı. Footer: `Make it fizz.` ve `Seen. Heard. Chosen.`

### 2. Hizmetler — /hizmetler
Dört hizmet sırasıyla: Markalaşma (Branding), Sosyal medya (Social media), Web tasarım (Web design), Growth (Büyüme). Yırtık kağıt/ince grafik işaretli editorial yerleşim; masaüstünde asimetrik geniş satırlar veya kontrollü dört bölüm; mobilde dikey. İçerikler:
- Markalaşma: logo ailesi, renk ve tipografi, marka sesi, menü/tabela/baskı, marka kılavuzu.
- Sosyal medya: aylık içerik planı, post/story tasarımı, fotoğraf ve reels çekimi, caption/yayın, aylık rapor.
- Web tasarım: tasarım ve geliştirme, mobil öncelikli deneyim, online menüler ve rezervasyon, bakım/güncelleme; gerektiğinde özel sistemler.
- Growth: Meta Ads, Google Ads, yerel SEO, Google Business Profile, aylık raporlama. Reklam bütçesi hizmet ücretine dahil değildir. Fiyat yayımlama.
Her bölümün altında gerçek içerik ve iletişim CTA'sı. Hizmet detayları görünür, yalnız hover'a bağlı değil.

### 3. İşlerimiz — /islerimiz ve vaka çalışmaları
Üç proje, her biri kendi görsel kimliğinde. Filtreler (Tümü, Markalaşma, Sosyal medya, Web tasarım, Growth) yalnız gerçekten teslim edilen hizmetlere göre çalışsın. Proje kartları gerçek içeriğe bağlansın. Detay sayfaları: `/islerimiz/beim-agency`, `/islerimiz/tayga-pets`, `/islerimiz/mbreti-i-flokut`. Her biri: brief, teslim edilen işler, gerçek site görüntüleri, özel özellik, canlı site linki, diğer projeye geçiş. Sonuç sayısı ekleme.
- BEIM Agency — influencer marketing; çok sayfalı web sitesi, lansman, sosyal medya, strateji ve etkinlik afişleri. https://beimagency.com
- Tayga Pets — nakışlı köpek sweatshirtleri; çekim, reels, lansman, sosyal medya ve yeni e-ticaret sitesi; ürün sayfasında beden bulucu. https://taygapets.com
- Mbreti i Flokut — kimlik, beş dilde SEO uyumlu site, dört adımlı ön görüşme, greft hesaplayıcı, personel CRM'i, iş ortaklığı broşürü, reels senaryoları ve Meta reklamları. Sadece herkese açık görüntüler. https://mbretiiflokut.com

### 4. Hakkımızda — /hakkimizda
Başlık: `Psikoloji ve kod aynı masada.` Göktuğ Marangoz — Kurucu ortak, psikolog (The why.); Azra Arslaner — Kurucu ortak, yazılım geliştirici (The how.). Tüketici davranışı/strateji ile web ve yazılımın buluşmasını anlat. Gerçek kurucu portre kolajını kullan; sahte kurucu veya stüdyo fotoğrafı kullanma. Deneyim yılı/başarı sayısı uydurma. Müşteriler iki kurucuyla doğrudan çalışır. Priştine ve İstanbul, uzaktan uluslararası işler.

### 5. Süreç — /surec
`Nasıl çalışıyoruz.` 01 Dinle (1. hafta), 02 Planla (2. hafta), 03 Üret (3–6. haftalar), 04 Büyüt (aylık). Dört aşamalı, çizgiyle bağlanan editorial timeline; mobilde dikey. Tipik marka kimliği 3–4 hafta, web 4–6 hafta, kapsamla değişebilir. SSS: tek hizmet alınabilir; çekim müşterinin yerinde; reklam bütçesi ayrı; çalışma dilleri TR/EN/SQ.

### 6. İletişim — /iletisim
`Birlikte bir şeyler üretelim.` Sol: kısa metin, fizzcreativestudio@gmail.com, @fizz.creativestudio, Priştine · İstanbul. Sağ: ad soyad, e-posta, marka/işletme, ilgilenilen hizmetler, mesaj, isteğe bağlı telefon. Alan doğrulaması, erişilebilir hata/başarı mesajları, spam önlemi; gerçek gönderim altyapısı ve yapılandırma yoksa sahte başarı gösterme. Server-side doğrulama, ortam değişkenleri için `.env.example` (gerçek sır yok), entegrasyon kurulum notu ve alternatif e-posta bağlantısı. Gizlilik metnini kullanıcı tarafından onaylanacak şekilde hazırlayıp yayımdan önce doğrulat. Telefon, kişisel e-posta uydurma.

## Motion ve geliştirme
- Hero başlık satırları yumuşak giriş; kolajın tamamında hafif hareket olabilir ama kolaj içindeki öğeler/yüzler değişmemeli. Gerçek dosya tek parça. Hover ve scroll hareketleri küçük ve amaçlı; projekt kartlarında hafif lift, ok animasyonu. Timeline çizgisi scroll ile ilerleyebilir.
- Hareket tercihi azaltılmış kullanıcıda animasyonları devre dışı bırak. İçerik JS yüklenmese de okunabilir; scroll hijacking, sürekli büyük animasyonlar, gereksiz canvas/3D yok. Erişilebilir kontrast, focus ring, semantik HTML, alt text, 44px hedefler, form labels.
- Responsive: 1440/1280/1024/768/390/360 px; taşma, metin üst üste binmesi ve logo kesilmesi olmasın. LCP için hero öncelikli; diğer görseller lazy load; boyutları belirt, CLS önle, animasyonları transform/opacity ile yap. Optimize edilmiş kopya gerekiyorsa orijinal dosyaları koru; logo ve hero yeniden işlenmesin.
- Sayfaya özel title/description, canonical, sitemap, robots, OG, doğru favicon, uygun Organization structured data; sahte puan veya review ekleme. Analitik/çerez takibi yalnız gerekli onay ve gerçek yapılandırmayla.

## Çalışma ve teslim
1. Proje dizinini ve varlıkları kontrol et. Dosya isimlerini eşleştir; eksikleri listele. Hatalı mockup öğelerini asset olarak kullanma.
2. Önce ana sayfa ve ortak tasarım sistemi, sonra diğer sayfalar, vaka çalışmaları, formlar ve dil desteği.
3. `npm run dev`, `npm run build`, lint ve varsa testleri çalıştır. Masaüstü/mobil ekran görüntüleri ile yerleşimi kontrol et; logo dosyalarının orijinallerle aynı olduğunu, hero'nun doğru dosyadan geldiğini, Tayga ürün görsellerinin gerçek olduğunu doğrula. Kırık linkleri ve konsol hatalarını düzelt.
4. README'ye başlatma komutları, içerik değiştirme yerleri, form yapılandırması ve yayın öncesi eksik girdileri yaz. Gerçek video yoksa video CTA'sını gizle. Canlı alan adına veya production ortamına izinsiz deploy etme.
5. Kullanıcıya çalıştırma komutu, değiştirilen dosyalar, test sonuçları ve kalan gerçek eksikleri kısa raporla. Hedef bir tasarım görseli değil, çalışan web sitesidir.

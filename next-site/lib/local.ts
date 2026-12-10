import { t, tl, type Tri, type TriList } from "./i18n";

/* Sakarya landing pages (local SEO). Same copy rules as content.ts:
   no prices, no invented clients, results or office addresses. */

export type LocalFaq = { q: Tri; a: Tri };
export type LocalCard = { name: Tri; line: Tri; items: TriList };
export type LocalPage = {
  slug: string;
  serviceKey: "branding" | "social" | "web" | "growth";
  schemaService: string;
  footerLabel: Tri;
  title: Tri;
  desc: Tri;
  eyebrow: Tri;
  h1: Tri;
  intro: Tri;
  cardsTitle: Tri;
  cards: LocalCard[];
  whoTitle: Tri;
  who: Tri;
  faq: LocalFaq[];
};

export const localCommon = {
  moreTitle: t("Sakarya için diğer hizmetler", "More for Sakarya", "Më shumë për Sakarya"),
  faqTitle: t("Sakarya işletmelerinin sorduğu sorular.", "Questions Sakarya businesses ask.", "Pyetjet e bizneseve në Sakarya."),
  allServices: t("Tüm hizmetlerimiz", "All our services", "Të gjitha shërbimet"),
  crumbHome: t("Ana Sayfa", "Home", "Ballina"),
};

const commonFaq: LocalFaq[] = [
  {
    q: t("Sakarya'da ofisiniz var mı?", "Do you have an office in Sakarya?", "A keni zyrë në Sakarya?"),
    a: t(
      "Hayır, Sakarya'da ofisimiz yok. Sakarya'daki işletmelerle çevrimiçi toplantılarla ve gerektiğinde çekim ve görüşmeler için yerinizde buluşarak çalışıyoruz.",
      "No, we do not have an office in Sakarya. We work with Sakarya businesses through online calls and, when needed, meet at your place for shoots and meetings.",
      "Jo, nuk kemi zyrë në Sakarya. Punojmë me bizneset e Sakaryas përmes takimeve online dhe, kur duhet, takohemi te ju për xhirime dhe takime.",
    ),
  },
  {
    q: t("Fiyatlar nasıl belirleniyor?", "How is pricing decided?", "Si caktohet çmimi?"),
    a: t(
      "Fiyatı işin kapsamına göre belirliyoruz. Kısa bir görüşmeden sonra neyi neye göre yaptığımızı yazılı bir teklifle gönderiyoruz. Reklam bütçesi ücrete dahil değildir.",
      "We price by scope. After a short call we send a written proposal that says what is included. Ad budget is not part of our fee.",
      "Çmimin e caktojmë sipas punës. Pas një bisede të shkurtër dërgojmë një ofertë me shkrim. Buxheti i reklamave nuk përfshihet në tarifë.",
    ),
  },
  {
    q: t("Bir işe başlamak için ne kadar sürede dönüyorsunuz?", "How fast do you reply?", "Sa shpejt ktheni përgjigje?"),
    a: t(
      "Formu doldurduğunuzda bir iş günü içinde dürüst bir ilk fikirle dönüyoruz.",
      "When you send the form, we reply within one working day with an honest first idea.",
      "Kur dërgoni formularin, përgjigjemi brenda një dite pune me një ide të parë të sinqertë.",
    ),
  },
];

export const localPages: LocalPage[] = [
  {
    slug: "sakarya-reklam-ajansi",
    footerLabel: t("Sakarya Reklam Ajansı", "Sakarya advertising agency", "Agjenci reklamash Sakarya"),
    serviceKey: "growth",
    schemaService: "Advertising agency services",
    title: t(
      "Sakarya Reklam Ajansı: Meta ve Google Reklam Yönetimi, Marka | Fizz.",
      "Advertising Agency for Sakarya Businesses: Meta and Google Ads, Branding | Fizz.",
      "Agjenci reklamash për bizneset në Sakarya: Meta dhe Google Ads, brendim | Fizz.",
    ),
    desc: t(
      "Sakarya'daki işletmeler için reklam ajansı: marka kimliği, Meta ve Google reklamları, sosyal medya ve web sitesi tek stüdyoda. Teklif için yazın.",
      "An advertising agency for businesses in Sakarya: brand identity, Meta and Google ads, social media and a website from one studio.",
      "Agjenci reklamash për bizneset në Sakarya: identitet brendi, reklama Meta dhe Google, rrjete sociale dhe faqe në një studio.",
    ),
    eyebrow: t("SAKARYA", "SAKARYA", "SAKARYA"),
    h1: t("Sakarya'daki işletmeler için reklam ajansı", "An advertising agency for Sakarya businesses", "Agjenci reklamash për bizneset në Sakarya"),
    intro: t(
      "Fizz., Sakarya'daki kafe, restoran, klinik, güzellik salonu ve butiklerle çalışan küçük bir reklam ve yaratıcı ajans. Önce markanızı ve işinizi dinliyoruz, sonra reklamı, içeriği ve web sitesini aynı plana bağlıyoruz.",
      "Fizz. is a small advertising and creative agency working with cafés, restaurants, clinics, beauty salons and boutiques in Sakarya. We listen to your brand first, then tie ads, content and website into one plan.",
      "Fizz. është një agjenci e vogël reklamash dhe kreative që punon me kafene, restorante, klinika, salone dhe butikë në Sakarya. Fillimisht dëgjojmë markën tuaj, pastaj lidhim reklamën, përmbajtjen dhe faqen në një plan.",
    ),
    cardsTitle: t("Reklam ajansı olarak yaptıklarımız.", "What we do as your ad agency.", "Çfarë bëjmë si agjenci reklamash."),
    cards: [
      {
        name: t("Reklam yönetimi", "Ad management", "Menaxhim reklamash"),
        line: t("Meta (Instagram, Facebook) ve Google reklamlarını kurar, izler ve düzeltiriz.", "We set up, monitor and tune Meta (Instagram, Facebook) and Google ads.", "Ngrejmë, ndjekim dhe rregullojmë reklamat në Meta (Instagram, Facebook) dhe Google."),
        items: tl(
          ["Hedef kitle ve kampanya planı", "Reklam görselleri ve metinleri", "Aylık raporlama", "Reklam bütçesi sizin hesabınızdan harcanır"],
          ["Audience and campaign plan", "Ad creative and copy", "Monthly reporting", "Ad budget is spent from your own account"],
          ["Audienca dhe plani i fushatës", "Pamje dhe tekste reklamash", "Raportim mujor", "Buxheti shpenzohet nga llogaria juaj"],
        ),
      },
      {
        name: t("Marka kimliği", "Brand identity", "Identitet brendi"),
        line: t("Reklamın güçlü görünmesi için önce marka net olmalı.", "Ads work better when the brand is clear first.", "Reklamat funksionojnë më mirë kur marka është e qartë."),
        items: tl(
          ["Logo ve logo ailesi", "Renk ve tipografi", "Menü, tabela ve baskı işleri", "Marka kılavuzu"],
          ["Logo and logo family", "Colour and type", "Menus, signage and print", "Brand guidelines"],
          ["Logo dhe familja e logos", "Ngjyra dhe tipografia", "Menu, tabela dhe printime", "Udhëzues brendi"],
        ),
      },
      {
        name: t("Sosyal medya", "Social media", "Rrjete sociale"),
        line: t("Reklamın gittiği profil de düzenli ve canlı olmalı.", "The profile your ads point to should look alive too.", "Profili ku shkojnë reklamat duhet të duket i gjallë."),
        items: tl(
          ["Aylık içerik planı", "Post, story ve reels", "Fotoğraf ve video çekimi", "Yayın ve aylık rapor"],
          ["Monthly content plan", "Posts, stories and reels", "Photo and video shoots", "Publishing and monthly report"],
          ["Plan mujor përmbajtjeje", "Postime, story dhe reels", "Xhirime foto dhe video", "Publikim dhe raport mujor"],
        ),
      },
      {
        name: t("Web sitesi", "Website", "Faqe web"),
        line: t("Reklamdan gelen kişi hızlı, mobil uyumlu bir sayfaya düşmeli.", "People clicking your ads should land on a fast, mobile-first page.", "Njerëzit që klikojnë reklamën duhet të shkojnë në një faqe të shpejtë për celular."),
        items: tl(
          ["Tasarım ve geliştirme", "Mobil öncelikli deneyim", "Menü, rezervasyon ve form", "Yerel SEO ve Google Business Profile desteği"],
          ["Design and development", "Mobile-first experience", "Menus, booking and forms", "Local SEO and Google Business Profile help"],
          ["Dizajn dhe zhvillim", "Përvojë së pari për celular", "Menu, rezervime dhe formularë", "SEO lokale dhe ndihmë me Google Business Profile"],
        ),
      },
    ],
    whoTitle: t("Sakarya'da kimlerle çalışıyoruz?", "Who we work with in Sakarya", "Me kë punojmë në Sakarya"),
    who: t(
      "İnsanların kapısından girdiği işletmelerle: kafe, restoran, klinik, güzellik salonu, butik. Sakarya'da bir işletmeniz varsa ve Instagram'da, Google'da ya da kendi sitenizde daha net görünmek istiyorsanız bize yazın. İki kurucuyla doğrudan çalışırsınız.",
      "With places people walk into: cafés, restaurants, clinics, beauty salons and boutiques. If you run a business in Sakarya and want to look clearer on Instagram, Google or your own site, write to us. You work directly with both founders.",
      "Me vendet ku njerëzit hyjnë: kafene, restorante, klinika, salone dhe butikë. Nëse keni një biznes në Sakarya dhe doni të dukeni më qartë në Instagram, Google ose faqen tuaj, na shkruani. Punoni drejtpërdrejt me të dy themeluesit.",
    ),
    faq: [
      {
        q: t("Sakarya'da bir reklam ajansı ne yapar?", "What does an advertising agency do for a Sakarya business?", "Çfarë bën një agjenci reklamash për një biznes në Sakarya?"),
        a: t(
          "Markanızı netleştirir, Meta ve Google reklamlarını yönetir, sosyal medya içeriğini üretir ve web sitenizi bunlara bağlar. Fizz. bunların hepsini tek stüdyoda yapar; isterseniz yalnızca birini alabilirsiniz.",
          "It clarifies your brand, runs Meta and Google ads, makes your social content and ties your website to it. Fizz. does all of it in one studio, or just one part if that is all you need.",
          "Qartëson markën, menaxhon reklamat në Meta dhe Google, prodhon përmbajtje dhe e lidh faqen me to. Fizz. i bën të gjitha në një studio, ose vetëm një pjesë nëse ju duhet vetëm kjo.",
        ),
      },
      ...commonFaq,
    ],
  },
  {
    slug: "sakarya-sosyal-medya-ajansi",
    footerLabel: t("Sakarya Sosyal Medya Ajansı", "Sakarya social media agency", "Agjenci rrjetesh sociale Sakarya"),
    serviceKey: "social",
    schemaService: "Social media management",
    title: t(
      "Sakarya Sosyal Medya Ajansı: İçerik, Çekim ve Reels Yönetimi | Fizz.",
      "Social Media Agency for Sakarya Businesses: Content, Shoots and Reels | Fizz.",
      "Agjenci rrjetesh sociale për bizneset në Sakarya: përmbajtje, xhirime, reels | Fizz.",
    ),
    desc: t(
      "Sakarya'daki işletmeler için sosyal medya ajansı: aylık içerik planı, post, story, reels, fotoğraf ve video çekimi, raporlama. Teklif için yazın.",
      "A social media agency for Sakarya businesses: monthly content plan, posts, stories, reels, photo and video shoots and reporting.",
      "Agjenci rrjetesh sociale për bizneset në Sakarya: plan mujor, postime, story, reels, xhirime dhe raportim.",
    ),
    eyebrow: t("SAKARYA", "SAKARYA", "SAKARYA"),
    h1: t("Sakarya'daki işletmeler için sosyal medya ajansı", "A social media agency for Sakarya businesses", "Agjenci rrjetesh sociale për bizneset në Sakarya"),
    intro: t(
      "Instagram'ınızı düzenli, tutarlı ve sizin gibi gösteren bir sosyal medya ajansı arıyorsanız Fizz. bunu yapar. İçeriği planlıyor, çekiyor, tasarlıyor, yayınlıyor ve her ay ne olduğunu size gösteriyoruz.",
      "If you want a social media agency that keeps your Instagram regular, consistent and true to you, that is Fizz. We plan, shoot, design and publish, and show you each month what happened.",
      "Nëse kërkoni një agjenci rrjetesh sociale që e mban Instagramin tuaj të rregullt dhe të vërtetë, kjo është Fizz. Planifikojmë, xhirojmë, dizajnojmë, publikojmë dhe ju tregojmë çdo muaj çfarë ndodhi.",
    ),
    cardsTitle: t("Sosyal medya hizmetimiz.", "Our social media service.", "Shërbimi ynë i rrjeteve sociale."),
    cards: [
      {
        name: t("Plan", "Plan", "Plani"),
        line: t("Ne paylaşacağınızı, ne zaman paylaşacağınızı baştan netleştiririz.", "We fix what to post and when, up front.", "E caktojmë që në fillim çfarë dhe kur do të postohet."),
        items: tl(
          ["Aylık içerik planı", "Marka sesi ve caption dili", "Yayın takvimi"],
          ["Monthly content plan", "Brand voice and caption style", "Publishing calendar"],
          ["Plan mujor përmbajtjeje", "Zëri i markës dhe stili i caption", "Kalendar publikimi"],
        ),
      },
      {
        name: t("Çekim", "Shoots", "Xhirime"),
        line: t("Çekimi sizin mekanınızda, ürününüz ve ekibinizle yaparız.", "We shoot in your place, with your product and your people.", "Xhirojmë në vendin tuaj, me produktin dhe njerëzit tuaj."),
        items: tl(
          ["Fotoğraf ve video çekimi", "Reels", "Post ve story tasarımı"],
          ["Photo and video shoots", "Reels", "Post and story design"],
          ["Xhirime foto dhe video", "Reels", "Dizajn postimesh dhe story"],
        ),
      },
      {
        name: t("Yayın", "Publishing", "Publikimi"),
        line: t("Hazır içeriği caption ile birlikte yayınlarız; siz görmeden bir şey çıkmaz.", "We publish with captions, and nothing goes out before you see it.", "Publikojmë me caption dhe asgjë nuk del pa e parë ju."),
        items: tl(
          ["Caption ve hashtag", "Onay akışı", "Zamanlanmış yayın"],
          ["Captions and hashtags", "Approval flow", "Scheduled publishing"],
          ["Caption dhe hashtag", "Rrjedhë miratimi", "Publikim i planifikuar"],
        ),
      },
      {
        name: t("Rapor ve büyüme", "Reports and growth", "Raporte dhe rritje"),
        line: t("Ay sonunda neyin işe yaradığını gösterir, istenirse reklamla büyütürüz.", "We show what worked each month and can grow it with ads.", "Në fund të muajit tregojmë çfarë funksionoi dhe, nëse doni, e rritim me reklama."),
        items: tl(
          ["Aylık rapor", "Meta reklam yönetimi", "Reklam bütçesi sizin hesabınızdan harcanır"],
          ["Monthly report", "Meta ad management", "Ad budget is spent from your own account"],
          ["Raport mujor", "Menaxhim reklamash Meta", "Buxheti shpenzohet nga llogaria juaj"],
        ),
      },
    ],
    whoTitle: t("Sakarya'da kimlerle çalışıyoruz?", "Who we work with in Sakarya", "Me kë punojmë në Sakarya"),
    who: t(
      "Kafe, restoran, klinik, güzellik salonu ve butik gibi insanların kapısından girdiği işletmelerle. Tek seferlik değil, aylık düzenle çalışıyoruz; istediğiniz zaman kapsamı değiştirebilirsiniz.",
      "With places people walk into: cafés, restaurants, clinics, beauty salons and boutiques. We work monthly, not as a one-off, and you can change the scope whenever you like.",
      "Me vendet ku njerëzit hyjnë: kafene, restorante, klinika, salone dhe butikë. Punojmë mujor, jo një herë, dhe mund ta ndryshoni kapsën kur të doni.",
    ),
    faq: [
      {
        q: t("Sakarya'da sosyal medya yönetimi neleri kapsar?", "What does social media management cover?", "Çfarë përfshin menaxhimi i rrjeteve sociale?"),
        a: t(
          "Aylık içerik planı, post, story ve reels tasarımı, gerekirse fotoğraf ve video çekimi, yayın ve aylık rapor. Aylık adetleri işletmenize göre birlikte belirleriz.",
          "A monthly content plan, post, story and reels design, photo and video shoots when needed, publishing and a monthly report. We agree the monthly volume together.",
          "Plan mujor, dizajn postimesh, story dhe reels, xhirime kur duhet, publikim dhe raport mujor. Sasinë mujore e caktojmë bashkë.",
        ),
      },
      ...commonFaq,
    ],
  },
  {
    slug: "sakarya-web-tasarim",
    footerLabel: t("Sakarya Web Tasarım", "Sakarya web design", "Dizajn web Sakarya"),
    serviceKey: "web",
    schemaService: "Web design",
    title: t(
      "Sakarya Web Tasarım: Hızlı, Mobil Uyumlu Web Sitesi Yapımı | Fizz.",
      "Web Design for Sakarya Businesses: Fast, Mobile-first Websites | Fizz.",
      "Dizajn web për bizneset në Sakarya: faqe të shpejta për celular | Fizz.",
    ),
    desc: t(
      "Sakarya'daki işletmeler için web tasarım: hızlı, mobil uyumlu, yerel SEO'ya hazır web siteleri, menü ve rezervasyon sistemleri. Teklif için yazın.",
      "Web design for Sakarya businesses: fast, mobile-first, local-SEO-ready websites, menus and booking systems.",
      "Dizajn web për bizneset në Sakarya: faqe të shpejta, për celular, të gatshme për SEO lokale, me menu dhe rezervime.",
    ),
    eyebrow: t("SAKARYA", "SAKARYA", "SAKARYA"),
    h1: t("Sakarya'daki işletmeler için web tasarım", "Web design for Sakarya businesses", "Dizajn web për bizneset në Sakarya"),
    intro: t(
      "Sitenizi hem tasarlayan hem kodlayan iki kişiyle çalışırsınız. Fizz.'in kurucularından biri yazılım geliştirici olduğu için tasarım ve geliştirme aynı masadan çıkar; hızlı açılan, telefonda rahat kullanılan ve Google'ın okuyabildiği siteler yaparız.",
      "You work with the people who both design and code your site. One of our founders is a software developer, so design and build come from the same desk: fast, comfortable on a phone and readable by Google.",
      "Punoni me njerëzit që e dizajnojnë dhe e kodojnë faqen. Njëri nga themeluesit është zhvillues softuerësh, ndaj dizajni dhe zhvillimi dalin nga e njëjta tavolinë: faqe të shpejta, të rehatshme në celular dhe të lexueshme nga Google.",
    ),
    cardsTitle: t("Web tasarımda yaptıklarımız.", "What we build.", "Çfarë ndërtojmë."),
    cards: [
      {
        name: t("Tasarım ve geliştirme", "Design and development", "Dizajn dhe zhvillim"),
        line: t("Markanıza özel, şablon gibi görünmeyen bir site.", "A site made for your brand that does not look like a template.", "Një faqe e bërë për markën tuaj që nuk duket si shabllon."),
        items: tl(
          ["Markaya özel tasarım", "Temiz kod, hızlı yükleme", "Çok dilli site (TR, EN, SQ ve daha fazlası)"],
          ["Design made for your brand", "Clean code, fast loading", "Multilingual sites (TR, EN, SQ and more)"],
          ["Dizajn i bërë për markën", "Kod i pastër, ngarkim i shpejtë", "Faqe shumëgjuhëshe (TR, EN, SQ e më shumë)"],
        ),
      },
      {
        name: t("Mobil öncelikli", "Mobile first", "Së pari për celular"),
        line: t("Ziyaretçilerinizin çoğu telefondan gelir; siteyi önce telefonda tasarlarız.", "Most visitors come from a phone, so we design for the phone first.", "Shumica e vizitorëve vijnë nga celulari, ndaj dizajnojmë fillimisht për të."),
        items: tl(
          ["Telefonda rahat okunan yerleşim", "Tek dokunuşla arama ve yol tarifi", "Hızlı açılış"],
          ["Layouts that read well on a phone", "One-tap call and directions", "Fast opening"],
          ["Faqosje që lexohet mirë në celular", "Telefonim dhe udhëzime me një prekje", "Hapje e shpejtë"],
        ),
      },
      {
        name: t("Menü, rezervasyon, form", "Menus, booking, forms", "Menu, rezervime, formularë"),
        line: t("İşletmenize göre gerekeni ekleriz: online menü, rezervasyon, talep formu.", "We add what your business needs: online menu, booking, enquiry form.", "Shtojmë atë që i duhet biznesit: menu online, rezervime, formular kërkese."),
        items: tl(
          ["Online menü", "Rezervasyon ve talep formu", "Gerektiğinde özel panel ve sistemler"],
          ["Online menu", "Booking and enquiry forms", "Custom panels and systems when needed"],
          ["Menu online", "Rezervime dhe formularë", "Panele dhe sisteme të posaçme kur duhet"],
        ),
      },
      {
        name: t("Yerel SEO", "Local SEO", "SEO lokale"),
        line: t("Sitenin Google'da bulunabilmesi için temel işleri baştan yaparız.", "We do the groundwork so people can find the site on Google.", "Bëjmë bazën që faqja të gjendet në Google."),
        items: tl(
          ["Sayfa başlıkları ve açıklamalar", "Yapılandırılmış veri (schema)", "Site haritası ve Search Console kurulumu", "Google Business Profile desteği"],
          ["Page titles and descriptions", "Structured data (schema)", "Sitemap and Search Console setup", "Google Business Profile help"],
          ["Tituj dhe përshkrime faqesh", "Të dhëna të strukturuara (schema)", "Sitemap dhe Search Console", "Ndihmë me Google Business Profile"],
        ),
      },
    ],
    whoTitle: t("Sakarya'da kimlerle çalışıyoruz?", "Who we work with in Sakarya", "Me kë punojmë në Sakarya"),
    who: t(
      "Kafe, restoran, klinik, güzellik salonu ve butik gibi işletmelerle. Sitenizi yenilemek ya da sıfırdan kurmak istiyorsanız mevcut sitenizin linkini ve ne istediğinizi yazın, bir iş günü içinde dönelim.",
      "With cafés, restaurants, clinics, beauty salons and boutiques. If you want a new site or a rebuild, send your current link and what you need, and we reply within a working day.",
      "Me kafene, restorante, klinika, salone dhe butikë. Nëse doni faqe të re ose rindërtim, dërgoni lidhjen aktuale dhe çfarë ju duhet, dhe përgjigjemi brenda një dite pune.",
    ),
    faq: [
      {
        q: t("Web sitesi ne kadar sürede hazır olur?", "How long does a website take?", "Sa kohë duhet për një faqe?"),
        a: t(
          "Genelde 4–6 hafta. Kapsama göre değişir; tarihleri planda birlikte netleştiririz.",
          "Usually four to six weeks. It depends on scope; we fix dates together in the plan.",
          "Zakonisht 4–6 javë. Varet nga puna; datat i caktojmë bashkë në plan.",
        ),
      },
      {
        q: t("Sitem Google'da çıkar mı?", "Will my site show up on Google?", "A do të dalë faqja ime në Google?"),
        a: t(
          "Kimse sıralama garantisi veremez. Biz doğru başlıklar, hız, mobil uyum, site haritası ve yapılandırılmış veri gibi temelleri baştan yaparız; sıralama zamanla yorumlar, bağlantılar ve içerikle gelir.",
          "Nobody can guarantee rankings. We build the foundations up front: titles, speed, mobile layout, sitemap and structured data. Rankings then come with time, reviews, links and content.",
          "Askush nuk mund të garantojë renditjen. Ne bëjmë bazat që në fillim: tituj, shpejtësi, celular, sitemap dhe të dhëna të strukturuara. Renditja vjen me kohën, vlerësimet, lidhjet dhe përmbajtjen.",
        ),
      },
      ...commonFaq,
    ],
  },
];

export const localPaths = localPages.map((p) => `/${p.slug}`);
export const getLocalPage = (slug: string) => localPages.find((p) => p.slug === slug);

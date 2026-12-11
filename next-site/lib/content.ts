import { t, tl } from "./i18n";

/* ------------------------------------------------------------------
   All site copy lives here. Turkish is the source language; EN and SQ
   follow the same keys. Edit text in this file only.
------------------------------------------------------------------- */

export const EMAIL = "fizzcreativestudio@gmail.com";
export const INSTAGRAM = "fizz.creativestudio";
export const INSTAGRAM_URL = "https://www.instagram.com/fizz.creativestudio/";
export const PHONE = "0531 268 25 67";
export const PHONE_TEL = "+905312682567";
export const GOOGLE_REVIEW_URL = "https://g.page/r/CeSTldga15jmEBM/review";

export const common = {
  skip: t("İçeriğe geç", "Skip to content", "Kalo te përmbajtja"),
  nav: {
    home: t("Ana Sayfa", "Home", "Ballina"),
    about: t("Hakkımızda", "About", "Rreth nesh"),
    services: t("Hizmetler", "Services", "Shërbimet"),
    work: t("İşlerimiz", "Work", "Punët tona"),
    process: t("Süreç", "Process", "Procesi"),
    contact: t("İletişim", "Contact", "Kontakti"),
  },
  cta: t("Birlikte Çalışalım", "Let's work together", "Të punojmë bashkë"),
  menuOpen: t("Menüyü aç", "Open menu", "Hap menynë"),
  menuClose: t("Menüyü kapat", "Close menu", "Mbyll menynë"),
  mainNav: t("Ana menü", "Main navigation", "Menyja kryesore"),
  langLabel: t("Dil", "Language", "Gjuha"),
  home: t("Fizz. ana sayfa", "Fizz. home", "Fizz. ballina"),
  readMore: t("Projeyi incele", "View project", "Shiko projektin"),
  visitSite: t("Canlı siteyi ziyaret et", "Visit the live site", "Vizito faqen live"),
  footer: {
    line: t(
      "Markalaşma, sosyal medya, web ve growth: hepsi tek stüdyoda.",
      "Branding, social media, web and growth for the places people walk into.",
      "Brendim, rrjete sociale, web dhe growth për vendet ku njerëzit hyjnë.",
    ),
    studio: t("Stüdyo", "Studio", "Studio"),
    find: t("Bizi bulun", "Find us", "Na gjeni"),
    cities: t("Şehirler", "Cities", "Qytetet"),
    cityList: t("Priştine, Kosova\nİstanbul, Türkiye\nSakarya, Türkiye", "Prishtina, Kosovo\nIstanbul, Türkiye\nSakarya, Türkiye", "Prishtinë, Kosovë\nStamboll, Turqi\nSakarya, Turqi"),
    privacy: t("Gizlilik", "Privacy", "Privatësia"),
    email: t("E-posta", "Email", "Email"),
    rights: t("© 2026 Fizz. Creative Studio", "© 2026 Fizz. Creative Studio", "© 2026 Fizz. Creative Studio"),
    tagline: "Make it fizz.",
    seen: "Seen. Heard. Chosen.",
  },
};

export const services = [
  {
    key: "branding",
    n: "01",
    name: t("Markalaşma", "Branding", "Brendimi"),
    alt: t("Branding", "Branding", "Branding"),
    line: t(
      "Logo, renk, tipografi ve baskı işleri: işletmenizin tek bir dilde konuşması.",
      "Logo, colour, type and print: your business speaking in one voice.",
      "Logo, ngjyra, tipografi dhe printime: biznesi juaj që flet me një zë.",
    ),
    items: tl(
      ["Logo ve logo ailesi", "Renk ve tipografi", "Marka sesi ve slogan", "Menü, tabela ve baskı işleri", "Marka kılavuzu"],
      ["Logo and logo suite", "Colours and type", "Brand voice and tagline", "Menus, signage and print", "Brand guidelines"],
      ["Logo dhe familja e logos", "Ngjyra dhe tipografia", "Zëri i brendit dhe slogani", "Menu, tabela dhe printime", "Udhëzuesi i brendit"],
    ),
    note: t("", "", ""),
  },
  {
    key: "social",
    n: "02",
    name: t("Sosyal medya", "Social media", "Rrjetet sociale"),
    alt: t("Social media", "Social media", "Social media"),
    line: t(
      "Aylık plan, çekim, tasarım ve yayın: akışınız her ay düzenli dolu.",
      "Monthly plan, shoot, design and publishing: a feed that stays active every month.",
      "Plan mujor, xhirim, dizajn dhe publikim: një feed që mbetet aktiv çdo muaj.",
    ),
    items: tl(
      ["Aylık içerik planı", "Post ve story tasarımı", "Fotoğraf ve reels çekimi", "Caption yazımı ve yayın", "Aylık rapor"],
      ["Monthly content plan", "Post and story design", "Photo and reel shoots", "Captions and publishing", "Monthly report"],
      ["Plani mujor i përmbajtjes", "Dizajni i postimeve dhe story-ve", "Xhirime në vendin tuaj", "Caption dhe publikim", "Raporti mujor"],
    ),
    note: t("", "", ""),
  },
  {
    key: "web",
    n: "03",
    name: t("Web tasarım", "Web design", "Dizajn web"),
    alt: t("Web design", "Web design", "Web design"),
    line: t(
      "Hızlı, mobil uyumlu bir site; gerektiğinde menü, rezervasyon ve özel paneller.",
      "A fast, mobile-first site, with menus, booking and custom panels when needed.",
      "Faqe e shpejtë, fillimisht për celular, me menu, rezervime dhe panele të posaçme kur duhen.",
    ),
    items: tl(
      [
        "Tasarım ve geliştirme",
        "Mobil öncelikli, hızlı deneyim",
        "Online menü ve rezervasyon",
        "Bakım ve güncelleme",
        "Gerektiğinde özel sistemler",
      ],
      ["Design and build", "Mobile-first and fast", "Online menus and booking", "Care and updates", "Custom systems when you need them"],
      ["Dizajn dhe ndërtim", "Fillimisht për celular, i shpejtë", "Menu online dhe rezervime", "Mirëmbajtje dhe përditësime", "Sisteme të posaçme kur duhen"],
    ),
    note: t("", "", ""),
  },
  {
    key: "growth",
    n: "04",
    name: t("Growth", "Growth", "Growth"),
    alt: t("Büyüme", "Growth", "Rritje"),
    line: t(
      "Reklam ve yerel aramada görünürlük, aylık raporla.",
      "Ads and local search visibility, with a monthly report.",
      "Reklama dhe dukshmëri në kërkimin lokal, me raport mujor.",
    ),
    items: tl(
      ["Meta Ads", "Google Ads", "Yerel SEO", "Google Business Profile", "Aylık raporlama"],
      ["Meta Ads", "Google Ads", "Local SEO", "Google Business Profile", "Monthly reporting"],
      ["Meta Ads", "Google Ads", "SEO lokale", "Google Business Profile", "Raportim mujor"],
    ),
    note: t(
      "Reklam bütçesi hizmet ücretine dahil değildir. Doğrudan sizin Meta veya Google hesabınızdan harcanır.",
      "Ad budget is not part of our fee. It goes straight from your account to Meta or Google.",
      "Buxheti i reklamave nuk përfshihet në tarifë. Shkon direkt nga llogaria juaj te Meta ose Google.",
    ),
  },
] as const;

export const steps = [
  {
    n: "01",
    name: t("Dinle", "Listen", "Dëgjo"),
    when: t("1. hafta", "Week 1", "Java 1"),
    text: t(
      "Yerinize geliriz, can sıkıcı soruları sorarız, müşterilerinizin gerçekte nasıl karar verdiğini izleriz.",
      "We visit, ask the awkward questions and watch how your customers really decide.",
      "Vijmë te ju, bëjmë pyetjet e vështira dhe shohim si vendosin vërtet klientët tuaj.",
    ),
  },
  {
    n: "02",
    name: t("Planla", "Plan", "Planifiko"),
    when: t("2. hafta", "Week 2", "Java 2"),
    text: t(
      "Tek ve net bir plan: ne üreteceğiz, nerede yayınlanacak, ne zaman bitecek ve işe yaradığını nasıl anlayacağız.",
      "One clear plan: what we make, where it goes, when it is done and how we will know it worked.",
      "Një plan i qartë: çfarë bëjmë, ku publikohet, kur përfundon dhe si e kuptojmë që funksionoi.",
    ),
  },
  {
    n: "03",
    name: t("Üret", "Make", "Prodho"),
    when: t("3–6. haftalar", "Weeks 3–6", "Javët 3–6"),
    text: t(
      "Logo, çekim, içerik, web sitesi, rezervasyon sistemi. Her adımı size göstererek ilerleriz.",
      "Logo, shoot, posts, website, booking. You see every step before it goes out.",
      "Logo, xhirim, postime, faqe, rezervime. Çdo hap ua tregojmë para se të dalë.",
    ),
  },
  {
    n: "04",
    name: t("Büyüt", "Grow", "Rrit"),
    when: t("Her ay", "Every month", "Çdo muaj"),
    text: t(
      "Reklam, SEO ve yeni içerik. Her ay iki dakikada okunan bir rapor göndeririz.",
      "Ads, SEO and fresh content, with a report you can read in two minutes.",
      "Reklama, SEO dhe përmbajtje e re, me një raport që lexohet për dy minuta.",
    ),
  },
];

export const faq = [
  {
    q: t("Sadece tek bir iş için sizinle çalışabilir miyim?", "Can I hire you for just one thing?", "A mund t'ju punësoj vetëm për një gjë?"),
    a: t(
      "Evet. Yalnızca logo, yalnızca web sitesi ya da yalnızca sosyal medya olabilir. Diğerlerini istediğiniz zaman ekleyebilirsiniz.",
      "Yes. A logo, a website or only social media is fine. You can add the rest whenever you like.",
      "Po. Mund të jetë vetëm logo, vetëm faqe ose vetëm rrjete sociale. Të tjerat mund t'i shtoni kur të doni.",
    ),
  },
  {
    q: t("Çekimler için yerimize geliyor musunuz?", "Do you come to us for shoots?", "A vini te ne për xhirime?"),
    a: t(
      "Evet. Çekimi sizin mekanınızda, ürününüz ve ekibinizle yapıyoruz. Sonra aylık post, story ve reels'e dönüştürüyoruz.",
      "Yes. We shoot in your place with your product and your people, then turn it into posts, stories and reels.",
      "Po. Xhirojmë në vendin tuaj, me produktin dhe njerëzit tuaj, pastaj e kthejmë në postime, story dhe reels.",
    ),
  },
  {
    q: t("Reklam bütçesi ücrete dahil mi?", "Is ad budget included in your fee?", "A përfshihet buxheti i reklamave në tarifë?"),
    a: t(
      "Hayır. Reklam harcaması doğrudan sizin Meta veya Google hesabınızdan yapılır, ne harcandığını her zaman görürsünüz. Bizim ücretimiz planlama, kurulum ve optimizasyon içindir.",
      "No. Ad spend goes straight from your account to Meta or Google, so you always see what is spent. Our fee covers planning, setup and optimisation.",
      "Jo. Shpenzimi i reklamave shkon direkt nga llogaria juaj te Meta ose Google, kështu që e shihni gjithmonë. Tarifa jonë mbulon planifikimin, ngritjen dhe optimizimin.",
    ),
  },
  {
    q: t("Hangi dillerde çalışıyorsunuz?", "Which languages do you work in?", "Në cilat gjuhë punoni?"),
    a: t(
      "Türkçe, İngilizce ve Arnavutça. Hem içerik hem toplantılar için.",
      "Turkish, English and Albanian, for your content and for our calls.",
      "Turqisht, anglisht dhe shqip, për përmbajtjen dhe për takimet.",
    ),
  },
  {
    q: t("Bir marka kimliği ya da web sitesi ne kadar sürer?", "How long does a brand or a website take?", "Sa zgjat një identitet ose një faqe?"),
    a: t(
      "Marka kimliği genelde 3–4 hafta, web sitesi 4–6 hafta sürer. Kapsama göre değişir; tarihleri planda birlikte netleştiririz.",
      "A brand identity usually takes three to four weeks, a website four to six. It depends on scope; we fix dates together in the plan.",
      "Identiteti zakonisht zgjat 3–4 javë, faqja 4–6. Varet nga puna; datat i caktojmë bashkë në plan.",
    ),
  },
  {
    q: t("Kimlerle çalışıyorsunuz?", "Who do you work with?", "Me kë punoni?"),
    a: t(
      "İnsanların kapısından girdiği işletmelerle: kafe, restoran, klinik, güzellik salonu, butik. Priştine, İstanbul, Sakarya ve uzaktan başka şehirlerle.",
      "Businesses people walk into: cafés, restaurants, clinics, beauty salons, boutiques. In Prishtina, Istanbul, Sakarya and remotely elsewhere.",
      "Me biznese ku njerëzit hyjnë: kafene, restorante, klinika, salone, butikë. Në Prishtinë, Stamboll, Sakarya dhe në distancë kudo tjetër.",
    ),
  },
];

export const home = {
  h1a: t("Markalaşma,", "Branding,", "Brendim,"),
  h1b: t("sosyal medya ve", "social media and", "rrjete sociale dhe"),
  h1c: t("web tasarım.", "web design.", "dizajn web."),
  sub: t(
    "Sakarya, İstanbul ve Priştine'de psikolojiyi ve kodu aynı masada buluşturan yaratıcı reklam ve sosyal medya ajansı.",
    "A creative advertising and social media agency in Sakarya, Istanbul and Prishtina where psychology and code share one desk.",
    "Agjenci kreative reklamash dhe rrjetesh sociale në Sakarya, Stamboll dhe Prishtinë ku psikologjia dhe kodi ndajnë një tavolinë.",
  ),
  btnWork: t("İşlerimizi İnceleyin", "See our work", "Shihni punët tona"),
  collageAlt: t(
    "Göktuğ ve Azra, güneş gözlüklü siyah-beyaz bir portre kolajında; yanlarında beyin çizimi, kod simgesi ve turuncu bir daire.",
    "Göktuğ and Azra in a black and white collage with sunglasses, next to a brain drawing, a code symbol and a coral circle.",
    "Göktuğ dhe Azra në një kolazh bardhezi me syze dielli, pranë një vizatimi truri, simbolit të kodit dhe një rrethi koral.",
  ),
  marquee: tl(
    ["Markalaşma", "Sosyal medya", "Web tasarım", "Büyüme"],
    ["Branding", "Social media", "Web design", "Growth"],
    ["Brendim", "Rrjete sociale", "Dizajn web", "Rritje"],
  ),
  marqueePause: t("Bandı durdur", "Pause ticker", "Ndalo shiritin"),
  marqueePlay: t("Bandı oynat", "Play ticker", "Luaj shiritin"),
  workEyebrow: t("Seçili işlerimiz", "Selected work", "Punë të zgjedhura"),
  workA: t("Seçili marka ve web", "Selected brand and web", "Projekte të zgjedhura"),
  workB: t("projelerimiz.", "projects.", "brendi dhe web."),
  prev: t("Önceki proje", "Previous project", "Projekti i mëparshëm"),
  next: t("Sonraki proje", "Next project", "Projekti tjetër"),
  carousel: t("Öne çıkan projeler", "Featured projects", "Projektet kryesore"),
  servicesEyebrow: t("Ne yapıyoruz", "What we do", "Çfarë bëjmë"),
  servicesA: t("Markalaşma, sosyal medya,", "Branding, social media,", "Brendim, rrjete sociale,"),
  servicesB: t("web ve growth hizmetleri.", "web and growth services.", "web dhe shërbime growth."),
  servicesIntro: t(
    "Markalaşma, sosyal medya, web ve growth. Hepsini bir arada alabilir ya da yalnızca birini seçebilirsiniz.",
    "Branding, social media, web and growth. Take all four, or pick one.",
    "Brendim, rrjete sociale, web dhe growth. Merrni të katërta ose zgjidhni vetëm një.",
  ),
  servicesLink: t("Hizmetlerin tamamı", "All services", "Të gjitha shërbimet"),
  studioEyebrow: t("Stüdyo", "The studio", "Studioja"),
  studioA: t("Psikoloji ve kodla çalışan", "A creative studio run on", "Studio krijuese që punon me"),
  studioB: t("yaratıcı stüdyo.", "psychology and code.", "psikologji dhe kod."),
  studioP1: t(
    "Göktuğ insanların neden bir markayı seçtiğini bilir. Azra seçilen yeri kurar. İkisi bir araya gelince strateji ile uygulama arasında kopukluk kalmaz.",
    "Göktuğ knows why people choose a brand. Azra builds the place where they choose it. Put together, there is no gap between the idea and the thing that ships.",
    "Göktuğ e di pse njerëzit zgjedhin një brend. Azra ndërton vendin ku e zgjedhin. Bashkë, nuk mbetet hendek mes idesë dhe asaj që del.",
  ),
  studioP2: t(
    "Hesap yöneticisi katmanı yok. Siz doğrudan iki kurucuyla konuşursunuz.",
    "There is no account manager in between. You talk to the two founders directly.",
    "Nuk ka menaxher llogarie në mes. Flisni drejtpërdrejt me të dy themeluesit.",
  ),
  studioLink: t("Bizi tanıyın", "Meet the founders", "Njihuni me ne"),
  processEyebrow: t("Süreç", "Process", "Procesi"),
  processA: t("Marka ve web projelerinde", "How we run brand and web", "Si i drejtojmë projektet e"),
  processB: t("çalışma sürecimiz.", "projects.", "brendit dhe web."),
  processLink: t("Süreci ayrıntılı gör", "See the full process", "Shiko procesin e plotë"),
  faqEyebrow: t("SSS", "FAQ", "Pyetje"),
  faqA: t("Sık sorulan", "Frequently asked", "Pyetje"),
  faqB: t("sorular.", "questions.", "të shpeshta."),
  ctaA: t("Projeniz için", "Tell us about", "Na tregoni për"),
  ctaB: t("bizimle konuşun.", "your project.", "projektin tuaj."),
  ctaText: t(
    "İşletmenizi, şehrinizi ve henüz yürümeyen şeyi yazın. Bir iş gününde dürüst bir ilk fikirle dönelim.",
    "Tell us about your business, your city and what is not working yet. We come back within one working day with an honest first idea.",
    "Na shkruani për biznesin, qytetin dhe çka nuk po funksionon ende. Kthehemi brenda një dite pune me një ide të parë të sinqertë.",
  ),
};

export const servicesPage = {
  eyebrow: t("Neler yapıyoruz?", "What we do", "Çfarë bëjmë"),
  titleA: t("Markalaşma, sosyal medya, web tasarım ve growth hizmetleri", "Branding, social media, web design and growth services", "Shërbime brendimi, rrjetesh sociale, dizajni web dhe growth"),
  titleB: t("", "", ""),
  intro: t(
    "Dört hizmet, aynı masadan. Birini ya da hepsini alabilirsiniz. Fiyatı işin kapsamına göre birlikte netleştiririz.",
    "Four services from one desk. Take one or all of them. We agree on the price together, once we know the scope.",
    "Katër shërbime nga e njëjta tavolinë. Merrni një ose të gjitha. Çmimin e caktojmë bashkë, kur e dimë shtrirjen.",
  ),
  includes: t("Neler dahil", "What is included", "Çfarë përfshihet"),
  ask: t("Bu hizmet için yazın", "Ask about this", "Na shkruani për këtë"),
  customTitle: t("Özel sistem de kurarız.", "We also build custom tools.", "Ndërtojmë edhe mjete të posaçme."),
  customText: t(
    "Bazen bir sitenin yetmediği olur. Mbreti i Flokut için, web formlarından gelen her talebin düştüğü personel paneli kurduk.",
    "Sometimes a website is not enough. For Mbreti i Flokut we built a staff-only panel where every form request lands.",
    "Ndonjëherë një faqe nuk mjafton. Për Mbreti i Flokut ndërtuam një panel vetëm për stafin ku bien të gjitha kërkesat nga format.",
  ),
};

export const workPage = {
  eyebrow: t("Portföy", "Portfolio", "Portofoli"),
  titleA: t("Markalaşma, web tasarım ve sosyal medya projelerimiz", "Our branding, web design and social media projects", "Projektet tona të brendimit, dizajnit web dhe rrjeteve sociale"),
  titleB: t("", "", ""),
  intro: t(
    "Üç canlı proje. Her biri kendi kimliğinde, kendi renklerinde.",
    "Three live projects. Each one in its own identity and its own colours.",
    "Tre projekte live. Secili me identitetin dhe ngjyrat e veta.",
  ),
  filters: {
    all: t("Tümü", "All", "Të gjitha"),
    branding: t("Markalaşma", "Branding", "Brendim"),
    social: t("Sosyal medya", "Social media", "Rrjete sociale"),
    web: t("Web tasarım", "Web design", "Dizajn web"),
    growth: t("Growth", "Growth", "Growth"),
  },
  filterLabel: t("Projeleri filtrele", "Filter projects", "Filtro projektet"),
  empty: t("Bu filtrede proje yok.", "No projects in this filter.", "Nuk ka projekte në këtë filtër."),
  brief: t("Brief", "Brief", "Brifi"),
  delivered: t("Teslim edilenler", "What we delivered", "Çfarë dorëzuam"),
  special: t("Özel özellik", "The special part", "Pjesa e veçantë"),
  screens: t("Gerçek site görüntüleri", "From the live site", "Nga faqja live"),
  next: t("Sıradaki proje", "Next project", "Projekti tjetër"),
  back: t("Tüm işler", "All work", "Të gjitha punët"),
  yourNext: t("Sıradaki siz olabilirsiniz.", "Yours could be next.", "Tjetri mund të jeni ju."),
};

export type ServiceKey = "branding" | "social" | "web" | "growth";

export const projects = [
  {
    slug: "beim-agency",
    h1: t("BEIM Agency: web sitesi, lansman ve sosyal medya", "BEIM Agency: website, launch and social media", "BEIM Agency: faqe, lansim dhe rrjete sociale"),
    name: "BEIM Agency",
    url: "https://beimagency.com",
    services: ["social", "web"] as ServiceKey[],
    kind: t("Influencer marketing ajansı", "Influencer marketing agency", "Agjenci influencer marketing"),
    short: t(
      "Influencer marketing ajansı. Çok sayfalı web sitesi, lansman ve etkinlik afişleri.",
      "Influencer marketing agency. A multi-page website, launch and event posters.",
      "Agjenci influencer marketing. Faqe me shumë faqe, lansim dhe postera eventesh.",
    ),
    meta: t("İstanbul · Web, sosyal medya", "Istanbul · Web, social", "Stamboll · Web, rrjete sociale"),
    brief: t(
      "BEIM, İstanbul merkezli bir influencer marketing ajansı. 200'den fazla içerik üreticisiyle çalışıyor; iftarlar, lansmanlar ve kırmızı halı geceleri düzenliyor. Bu gecelerin dijitalde de sahnesi olsun istediler.",
      "BEIM is an influencer marketing agency in Istanbul. It works with more than 200 creators and runs iftars, launches and red-carpet nights. They wanted those nights to have a stage online too.",
      "BEIM është agjenci influencer marketing në Stamboll. Punon me mbi 200 krijues dhe organizon iftare, lansime dhe netë me tapet të kuq. Donin që edhe këto netë të kishin një skenë online.",
    ),
    delivered: tl(
      ["Çok sayfalı web sitesi", "Lansman kampanyası", "Sosyal medya", "Strateji", "Etkinlik afişleri"],
      ["Multi-page website", "Launch campaign", "Social media", "Strategy", "Event posters"],
      ["Faqe me shumë faqe", "Fushatë lansimi", "Rrjete sociale", "Strategji", "Postera eventesh"],
    ),
    specialTitle: t("Etkinlikler ön planda.", "Events up front.", "Eventet në plan të parë."),
    special: t(
      "Site, ajansın en güçlü yanını, yani gerçek etkinlikleri ve onların görüntülerini ana sayfanın merkezine koyuyor.",
      "The site puts the agency's strongest asset, its real events and the footage from them, at the centre of the home page.",
      "Faqja vendos në qendër pasurinë më të fortë të agjencisë: eventet e vërteta dhe pamjet prej tyre.",
    ),
    shots: [
      { src: "/assets/projects/beim-home.png", w: 1420, h: 823, alt: t("BEIM Agency ana sayfa", "BEIM Agency home page", "Ballina e BEIM Agency") },
    ],
    theme: { bg: "#1b1030", ink: "#f4f1f8", accent: "#8a3ffc" },
  },
  {
    slug: "mbreti-i-flokut",
    h1: t("Mbreti i Flokut: saç ekimi kliniği için kimlik, web sitesi ve CRM", "Mbreti i Flokut: identity, website and CRM for a hair transplant clinic", "Mbreti i Flokut: identitet, faqe dhe CRM për klinikë transplanti flokësh"),
    name: "Mbreti i Flokut",
    url: "https://mbretiiflokut.com",
    services: ["branding", "social", "web", "growth"] as ServiceKey[],
    kind: t("Saç ekimi ve güzellik kliniği", "Hair transplant and beauty clinic", "Klinikë për transplant flokësh dhe bukuri"),
    short: t(
      "Priştine'de saç ekimi ve güzellik kliniği. Kimlik, beş dilli site ve personel CRM'i.",
      "Hair transplant and beauty clinic in Prishtina. Identity, a five-language site and a staff CRM.",
      "Klinikë transplanti flokësh dhe bukurie në Prishtinë. Identitet, faqe në pesë gjuhë dhe CRM për stafin.",
    ),
    meta: t("Priştine · Kimlik, web, sosyal, growth", "Prishtina · Identity, web, social, growth", "Prishtinë · Identitet, web, social, growth"),
    brief: t(
      "Mbreti i Flokut, Priştine'de saç, sakal ve kaş ekimi yapan bir klinik. Hastaların çoğu Kosova'dan ve İsviçre ile Almanya'daki diasporadan geliyor. Markayı, siteyi ve gelen talepleri karşılayan sistemi baştan kurduk.",
      "Mbreti i Flokut is a clinic in Prishtina for hair, beard and eyebrow transplants. Most patients come from Kosovo and the diaspora in Switzerland and Germany. We built the brand, the website and the system that receives the enquiries.",
      "Mbreti i Flokut është klinikë në Prishtinë për transplant flokësh, mjekre dhe vetullash. Shumica e pacientëve vijnë nga Kosova dhe diaspora në Zvicër e Gjermani. Ndërtuam brendin, faqen dhe sistemin që merr kërkesat.",
    ),
    delivered: tl(
      [
        "Marka kimliği",
        "SEO uyumlu, beş dilli web sitesi",
        "Dört adımlı ön görüşme formu",
        "Greft hesaplayıcı",
        "Personel CRM'i",
        "İş ortaklığı broşürü",
        "Reels senaryoları",
        "Meta reklamları",
      ],
      [
        "Brand identity",
        "Five-language, SEO-ready website",
        "Four-step consultation form",
        "Graft calculator",
        "Staff CRM",
        "Partner brochure",
        "Reel scripts",
        "Meta ads",
      ],
      [
        "Identiteti i brendit",
        "Faqe në pesë gjuhë me SEO",
        "Formë konsultimi në katër hapa",
        "Llogaritës graftesh",
        "CRM për stafin",
        "Broshurë për partnerë",
        "Skenarë reels",
        "Reklama Meta",
      ],
    ),
    specialTitle: t("Dört adımlı ön görüşme.", "A four-step consultation.", "Konsultim në katër hapa."),
    special: t(
      "Site, ziyaretçiyi uzun bir form yerine dört kısa adımla ön görüşmeye götürüyor. Gelen her talep yalnızca personelin girebildiği bir panele düşüyor.",
      "Instead of one long form, visitors get four short steps to a consultation. Every request lands in a panel only the staff can open.",
      "Në vend të një forme të gjatë, vizitorët kalojnë katër hapa të shkurtër drejt konsultimit. Çdo kërkesë bie në një panel që e hap vetëm stafi.",
    ),
    shots: [
      { src: "/assets/projects/mbreti-home.png", w: 1420, h: 823, alt: t("Mbreti i Flokut ana sayfa ve ön görüşme formu", "Mbreti i Flokut home page and consultation form", "Ballina e Mbreti i Flokut dhe forma e konsultimit") },
    ],
    theme: { bg: "#0b241b", ink: "#f3ecdc", accent: "#c5a15a" },
  },

  {
    slug: "tayga-pets",
    h1: t("Tayga Pets: nakışlı köpek kıyafetleri için e-ticaret sitesi", "Tayga Pets: e-commerce site for embroidered dog clothing", "Tayga Pets: dyqan online për veshje të qëndisura për qen"),
    name: "Tayga Pets",
    url: "https://taygapets.com",
    services: ["social", "web", "growth"] as ServiceKey[],
    kind: t("Köpekler için nakışlı sweatshirtler", "Embroidered sweatshirts for dogs", "Duks të qëndisura për qen"),
    short: t(
      "Köpekler için nakışlı sweatshirtler. Çekim, reels ve yeni e-ticaret sitesi.",
      "Embroidered sweatshirts for dogs. Shoot, reels and a new e-commerce site.",
      "Duks të qëndisura për qen. Xhirim, reels dhe një dyqan online i ri.",
    ),
    meta: t("İstanbul · Web, sosyal medya, growth", "Istanbul · Web, social, growth", "Stamboll · Web, rrjete sociale, growth"),
    brief: t(
      "Tayga Pets, İstanbul'da köpekler için nakışlı sweatshirt üretiyor. Her şey Mars adında bir Cavalier ile başladı. Koleksiyonu çektik, reels'leri kurguladık ve lansmanı onun etrafında kurduk.",
      "Tayga Pets makes embroidered sweatshirts for dogs in Istanbul. It all started with one Cavalier called Mars. We shot the collection, cut the reels and built the launch around him.",
      "Tayga Pets prodhon duks të qëndisura për qen në Stamboll. Gjithçka nisi me një Cavalier me emrin Mars. Xhiruam koleksionin, montuam reels dhe e ndërtuam lansimin rreth tij.",
    ),
    delivered: tl(
      ["Çekim", "Reels", "Lansman", "Sosyal medya", "Yeni e-ticaret sitesi", "Growth"],
      ["Photo shoot", "Reels", "Launch", "Social media", "New e-commerce site", "Growth"],
      ["Xhirim", "Reels", "Lansim", "Rrjete sociale", "Dyqan online i ri", "Growth"],
    ),
    specialTitle: t("Beden bulucu.", "A built-in size finder.", "Gjetës i masës."),
    special: t(
      "Ürün sayfasında bir beden bulucu var. Köpeğin ölçüsünü giren kişi doğru bedeni görüyor.",
      "Product pages have a size finder. Enter your dog's measurements and the right size shows up.",
      "Faqet e produkteve kanë një gjetës mase. Fusni përmasat e qenit dhe del masa e duhur.",
    ),
    shots: [
      { src: "/assets/projects/tayga-home.png", w: 1437, h: 826, alt: t("Tayga Pets ana sayfa", "Tayga Pets home page", "Ballina e Tayga Pets") },
      { src: "/assets/projects/tayga-collection.png", w: 1350, h: 727, alt: t("Tayga Pets yeni ürünler", "Tayga Pets new products", "Produktet e reja të Tayga Pets") },
    ],
    theme: { bg: "#17424f", ink: "#fbf6ee", accent: "#e8602c" },
  },
] as const;

export const aboutPage = {
  eyebrow: t("Hakkımızda", "About", "Rreth nesh"),
  titleA: t("Priştine, İstanbul ve Sakarya'da", "A creative studio in", "Studio krijuese në"),
  titleB: t("yaratıcı stüdyo.", "Prishtina, Istanbul and Sakarya.", "Prishtinë, Stamboll dhe Sakarya."),
  intro: t(
    "Fizz., iki kurucunun işlettiği küçük bir yaratıcı stüdyo. Birimiz insanların neden seçtiğini, diğerimiz seçtikleri yeri nasıl kuracağımızı düşünüyor.",
    "Fizz. is a small creative studio run by two founders. One of us thinks about why people choose, the other about how to build the place where they do.",
    "Fizz. është një studio e vogël krijuese e drejtuar nga dy themelues. Njëri mendon pse njerëzit zgjedhin, tjetri si ndërtohet vendi ku zgjedhin.",
  ),
  people: [
    {
      name: "Göktuğ Marangoz",
      role: t("Kurucu ortak · Psikolog", "Co-founder · Psychologist", "Bashkëthemelues · Psikolog"),
      tag: t("The why.", "The why.", "The why."),
      text: t(
        "Tüketici davranışı, nöropazarlama ve marka stratejisi üzerine çalışır. Bir markanın neden seçildiğini ve neden seçilmediğini anlamaya odaklanır. Grafik tasarım, SEO ve reklam işlerini de kendisi yürütür.",
        "Works on consumer behaviour, neuromarketing and brand strategy, and on why a brand gets chosen or skipped. Also does the graphic design, SEO and paid ads.",
        "Punon me sjelljen e konsumatorit, neuromarketingun dhe strategjinë e brendit, dhe me pse një brend zgjidhet ose anashkalohet. Merret edhe me dizajnin grafik, SEO dhe reklamat.",
      ),
      tags: tl(
        ["Tüketici davranışı", "Nöropazarlama", "Marka stratejisi", "Grafik tasarım", "SEO", "Reklam"],
        ["Consumer behaviour", "Neuromarketing", "Brand strategy", "Graphic design", "SEO", "Paid ads"],
        ["Sjellja e konsumatorit", "Neuromarketing", "Strategji brendi", "Dizajn grafik", "SEO", "Reklama"],
      ),
    },
    {
      name: "Azra Arslaner",
      role: t("Kurucu ortak · Yazılım geliştirici", "Co-founder · Software developer", "Bashkëthemelues · Zhvilluese softuerësh"),
      tag: t("The how.", "The how.", "The how."),
      text: t(
        "Web siteleri, rezervasyon sistemleri ve özel yönetim panelleri geliştirir. Stratejiyi çalışan bir şeye çevirir: hızlı bir site, düzgün bir form, işi kolaylaştıran bir araç.",
        "Builds websites, booking systems and custom admin panels. Turns the strategy into something that works: a fast site, a form that behaves, a tool that saves time.",
        "Ndërton faqe, sisteme rezervimi dhe panele të posaçme. E kthen strategjinë në diçka që funksionon: faqe të shpejtë, formë që punon, mjet që kursen kohë.",
      ),
      tags: tl(
        ["Web geliştirme", "Mobil uygulama", "Rezervasyon sistemleri", "İçerik yönetimi", "Dijital pazarlama"],
        ["Web development", "Mobile apps", "Booking systems", "CMS", "Digital marketing"],
        ["Zhvillim web", "Aplikacione mobile", "Sisteme rezervimi", "CMS", "Marketing dixhital"],
      ),
    },
  ],
  howTitleA: t("Neden iki kişi", "Why two people", "Pse dy veta"),
  howTitleB: t("daha iyi.", "works better.", "funksionon më mirë."),
  howP1: t(
    "Çoğu marka işinde strateji bir yerde, uygulama başka bir yerde kalıyor. Bizde ikisi aynı konuşmada çözülüyor. Göktuğ müşterinin kafasındaki karar anını, Azra o anın yaşanacağı ekranı düşünüyor.",
    "In many brand projects the strategy sits in one place and the build in another. With us both are solved in the same conversation. Göktuğ thinks about the moment a customer decides, Azra about the screen where it happens.",
    "Në shumë projekte strategjia mbetet diku dhe ndërtimi diku tjetër. Te ne të dyja zgjidhen në të njëjtën bisedë. Göktuğ mendon për çastin kur vendos klienti, Azra për ekranin ku ndodh.",
  ),
  howP2: t(
    "Müşterilerimiz iki kurucuyla doğrudan çalışır. Priştine, İstanbul ve Sakarya'dayız, yurt dışındaki işleri uzaktan yürütüyoruz.",
    "Clients work directly with both founders. We are in Prishtina, Istanbul and Sakarya, and run international projects remotely.",
    "Klientët punojnë drejtpërdrejt me të dy themeluesit. Jemi në Prishtinë, Stamboll dhe Sakarya, dhe i drejtojmë projektet ndërkombëtare në distancë.",
  ),
  cities: t("Priştine · İstanbul · Sakarya", "Prishtina · Istanbul · Sakarya", "Prishtinë · Stamboll · Sakarya"),
  facts: [
    { n: "2", l: t("Kurucu ortak", "Co-founders", "Bashkëthemelues") },
    { n: "3", l: t("Şehir: Priştine, İstanbul ve Sakarya", "Cities: Prishtina, Istanbul and Sakarya", "Qytete: Prishtinë, Stamboll dhe Sakarya") },
    { n: "3", l: t("Çalışma dili: TR, EN, SQ", "Working languages: TR, EN, SQ", "Gjuhë pune: TR, EN, SQ") },
  ],
};

export const processPage = {
  eyebrow: t("Nasıl çalışıyoruz?", "How we work", "Si punojmë"),
  titleA: t("Marka ve web projelerinde çalışma sürecimiz", "How we run brand and web design projects", "Si i drejtojmë projektet e brendit dhe dizajnit web"),
  titleB: t("", "", ""),
  intro: t(
    "Dört aşama, her biri bir sonrakine bağlı. Süreler kapsama göre değişir.",
    "Four stages, each leading into the next. Timing depends on scope.",
    "Katër faza, secila çon te tjetra. Afatet varen nga shtrirja e punës.",
  ),
  timing: t(
    "Tipik bir marka kimliği 3–4 hafta, bir web sitesi 4–6 hafta sürer.",
    "A typical brand identity takes 3–4 weeks, a website 4–6.",
    "Një identitet zakonisht zgjat 3–4 javë, një faqe 4–6.",
  ),
  faqTitleA: t("Sık sorulanlar", "Common", "Pyetje"),
  faqTitleB: t("sorular.", "questions.", "të shpeshta."),
};

export const contactPage = {
  eyebrow: t("İletişim", "Contact", "Kontakti"),
  titleA: t("Marka, web veya sosyal medya projeniz için", "Contact us about your", "Na kontaktoni për"),
  titleB: t("bizimle iletişime geçin.", "brand, web or social media project.", "projektin tuaj të brendit, web ose rrjeteve."),
  text: t(
    "İşletmenizi, şehrinizi ve henüz yürümeyen şeyi yazın. Bir iş günü içinde dürüst bir ilk fikirle dönelim. Türkçe, İngilizce veya Arnavutça yazabilirsiniz.",
    "Tell us about your business, your city and what is not working yet. We will answer within one working day with an honest first idea. Write in Turkish, English or Albanian.",
    "Na shkruani për biznesin, qytetin dhe çka nuk po funksionon ende. Do t'ju përgjigjemi brenda një dite pune me një ide të parë të sinqertë. Mund të shkruani turqisht, anglisht ose shqip.",
  ),
  direct: t("Doğrudan yazın", "Write directly", "Shkruani direkt"),
  review: t("Google'da bizi değerlendirin", "Review us on Google", "Vlerësoni na në Google"),
  form: {
    name: t("Ad soyad", "Full name", "Emri dhe mbiemri"),
    email: t("E-posta", "Email", "Email"),
    brand: t("Marka / işletme", "Brand / business", "Brendi / biznesi"),
    services: t("İlgilendiğiniz hizmetler", "Services you are interested in", "Shërbimet që ju interesojnë"),
    message: t("Mesajınız", "Your message", "Mesazhi juaj"),
    phone: t("Telefon (isteğe bağlı)", "Phone (optional)", "Telefoni (opsionale)"),
    consent: t(
      "Gizlilik metnini okudum, bilgilerimin yanıt vermek için kullanılmasını kabul ediyorum.",
      "I have read the privacy notice and agree that my details are used to reply to me.",
      "E kam lexuar njoftimin e privatësisë dhe pranoj që të dhënat e mia përdoren për t'u përgjigjur.",
    ),
    send: t("Mesajı gönder", "Send message", "Dërgo mesazhin"),
    sending: t("Gönderiliyor…", "Sending…", "Po dërgohet…"),
    required: t("Bu alan gerekli.", "This field is required.", "Kjo fushë është e detyrueshme."),
    invalidEmail: t("Geçerli bir e-posta adresi girin.", "Enter a valid email address.", "Shkruani një email të vlefshëm."),
    consentRequired: t("Devam etmek için onay gerekli.", "Please tick this to continue.", "Duhet ta shënoni për të vazhduar."),
    tooShort: t("Mesaj en az 10 karakter olmalı.", "The message needs at least 10 characters.", "Mesazhi duhet të ketë të paktën 10 karaktere."),
    fixErrors: t("Lütfen işaretli alanları düzeltin.", "Please fix the highlighted fields.", "Ju lutem korrigjoni fushat e shënuara."),
    success: t(
      "Mesajınız bize ulaştı. Bir iş günü içinde dönüyoruz.",
      "Your message reached us. We will reply within one working day.",
      "Mesazhi juaj na arriti. Do t'ju përgjigjemi brenda një dite pune.",
    ),
    notConfigured: t(
      "Form şu an çalışmıyor. Mesajınızı doğrudan e-posta ile gönderebilirsiniz:",
      "The form is not connected yet. Please email us directly:",
      "Forma nuk është e lidhur ende. Ju lutem na shkruani direkt me email:",
    ),
    failed: t(
      "Mesaj gönderilemedi. Birkaç dakika sonra tekrar deneyin ya da e-posta gönderin:",
      "The message could not be sent. Try again in a few minutes, or email us:",
      "Mesazhi nuk u dërgua. Provoni pas disa minutash ose na shkruani me email:",
    ),
    mailFallback: t("E-posta ile yaz", "Email us instead", "Na shkruani me email"),
    interests: [
      { v: "branding", l: t("Markalaşma", "Branding", "Brendim") },
      { v: "social", l: t("Sosyal medya", "Social media", "Rrjete sociale") },
      { v: "web", l: t("Web tasarım", "Web design", "Dizajn web") },
      { v: "growth", l: t("Growth", "Growth", "Growth") },
      { v: "unsure", l: t("Emin değilim", "Not sure yet", "Nuk jam e sigurt") },
    ],
  },
};

export const privacyPage = {
  eyebrow: t("Gizlilik", "Privacy", "Privatësia"),
  title: t("Gizlilik bildirimi.", "Privacy notice.", "Njoftimi i privatësisë."),
  sections: [
    {
      h: t("Kimiz", "Who we are", "Kush jemi"),
      p: t(
        "Fizz. Creative Studio, Priştine, İstanbul ve Sakarya'da çalışan bir yaratıcı stüdyodur. Bize fizzcreativestudio@gmail.com adresinden ulaşabilirsiniz.",
        "Fizz. Creative Studio is a creative studio working in Prishtina, Istanbul and Sakarya. You can reach us at fizzcreativestudio@gmail.com.",
        "Fizz. Creative Studio është një studio krijuese që punon në Prishtinë, Stamboll dhe Sakarya. Na gjeni te fizzcreativestudio@gmail.com.",
      ),
    },
    {
      h: t("Hangi bilgileri alıyoruz", "What we collect", "Çfarë mbledhim"),
      p: t(
        "İletişim formunda yazdığınız bilgileri: ad soyad, e-posta, marka adı, ilgilendiğiniz hizmetler, mesajınız ve verdiyseniz telefon numaranız. Sitede şu anda analitik ya da reklam çerezi kullanmıyoruz. Form e-posta ile bize iletilir (FormSubmit hizmeti üzerinden) ve ekibimizin iç panelinde (Google Firebase) saklanır; yalnızca Fizz. ekibi erişebilir.",
        "Only what you type in the contact form: name, email, brand name, services you are interested in, your message and, if you give it, a phone number. The site currently uses no analytics or advertising cookies. The form is sent to us by email (through the FormSubmit service) and stored in our internal team panel (Google Firebase); only the Fizz. team can access it.",
        "Vetëm atë që shkruani në formën e kontaktit: emri, email, emri i brendit, shërbimet, mesazhi dhe, nëse e jepni, telefoni. Faqja aktualisht nuk përdor cookie analitike apo reklamash. Forma na dërgohet me email (përmes shërbimit FormSubmit) dhe ruhet në panelin tonë të brendshëm (Google Firebase); vetëm ekipi i Fizz. ka qasje.",
      ),
    },
    {
      h: t("Ne için kullanıyoruz", "What we use it for", "Për çfarë e përdorim"),
      p: t(
        "Yalnızca size yanıt vermek ve teklif hazırlamak için. Bilgilerinizi üçüncü kişilere satmıyor ya da pazarlama listelerine eklemiyoruz.",
        "Only to reply to you and prepare a proposal. We do not sell your details or add them to marketing lists.",
        "Vetëm për t'ju përgjigjur dhe përgatitur një ofertë. Nuk i shesim të dhënat dhe nuk i shtojmë në lista marketingu.",
      ),
    },
    {
      h: t("Ne kadar saklıyoruz", "How long we keep it", "Sa i ruajmë"),
      p: t(
        "İletişim talepleri en fazla 24 ay saklanır, sonra silinir. Birlikte çalışırsak, sözleşme ve fatura bilgileri yasal saklama süresi boyunca tutulur.",
        "Enquiries are kept for up to 24 months and then deleted. If we work together, contract and invoice details are kept for the legal retention period.",
        "Kërkesat ruhen deri në 24 muaj dhe pastaj fshihen. Nëse punojmë bashkë, të dhënat e kontratës dhe faturës ruhen sipas afatit ligjor.",
      ),
    },
    {
      h: t("Haklarınız", "Your rights", "Të drejtat tuaja"),
      p: t(
        "Bilgilerinize erişmek, düzeltmek ya da silmemizi istemek için yukarıdaki adrese yazabilirsiniz.",
        "You can write to the address above to see, correct or delete your details.",
        "Mund të shkruani në adresën më sipër për të parë, korrigjuar ose fshirë të dhënat tuaja.",
      ),
    },
  ],
};

export const seo = {
  home: {
    title: t(
      "Reklam, Sosyal Medya ve Web Tasarım Ajansı | Sakarya, İstanbul, Priştine | Fizz.",
      "Advertising, Social Media and Web Design Agency | Sakarya, Istanbul, Prishtina | Fizz.",
      "Agjenci Reklamash, Rrjetesh Sociale dhe Dizajni Web | Sakarya, Stamboll, Prishtinë | Fizz.",
    ),
    desc: t(
      "Sakarya, İstanbul ve Priştine'de reklam, markalaşma, sosyal medya, web tasarım ve growth hizmetleri veren butik ajans. İki kurucu, psikoloji ve kod aynı masada.",
      "A boutique agency serving Sakarya, Istanbul and Prishtina: advertising, branding, social media, web design and growth. Two founders, psychology and code at one desk.",
      "Agjenci butik për Sakarya, Stamboll dhe Prishtinë: reklama, brendim, rrjete sociale, dizajn web dhe growth. Dy themelues, psikologjia dhe kodi në një tavolinë.",
    ),
  },
  about: {
    title: t("Hakkımızda: Priştine, İstanbul ve Sakarya'da Yaratıcı Stüdyo | Fizz.", "About: Creative Studio in Prishtina, Istanbul and Sakarya | Fizz.", "Rreth nesh: Studio krijuese në Prishtinë, Stamboll dhe Sakarya | Fizz."),
    desc: t(
      "Göktuğ Marangoz (psikolog) ve Azra Arslaner (yazılım geliştirici) tarafından kurulan Fizz., strateji ile web ve yazılımı aynı masada buluşturur.",
      "Fizz. is run by Göktuğ Marangoz (psychologist) and Azra Arslaner (software developer), bringing strategy and software to the same table.",
      "Fizz. drejtohet nga Göktuğ Marangoz (psikolog) dhe Azra Arslaner (zhvilluese softuerësh) dhe i bashkon strategjinë dhe softuerin.",
    ),
  },
  services: {
    title: t("Reklam, Markalaşma, Sosyal Medya, Web Tasarım ve Growth Hizmetleri | Fizz.", "Branding, Social Media, Web Design and Growth Services | Fizz.", "Shërbime Brendimi, Rrjetesh Sociale, Dizajni Web dhe Growth | Fizz."),
    desc: t(
      "Reklam ajansı hizmetleri: markalaşma, sosyal medya, web tasarım ve growth. Logo, içerik planı, web sitesi, Meta ve Google reklamları, yerel SEO.",
      "Branding, social media, web design and growth: logos, content plans, websites, Meta and Google ads, local SEO.",
      "Brendim, rrjete sociale, dizajn web dhe growth: logo, plan përmbajtjeje, faqe, reklama Meta dhe Google, SEO lokale.",
    ),
  },
  work: {
    title: t("Projelerimiz: Marka, Web Tasarım ve Sosyal Medya İşleri | Fizz.", "Projects: Branding, Web Design and Social Media Work | Fizz.", "Projektet: Brendim, Dizajn Web dhe Rrjete Sociale | Fizz."),
    desc: t(
      "BEIM Agency, Tayga Pets ve Mbreti i Flokut için yaptığımız marka, web ve sosyal medya işleri.",
      "Brand, web and social media work for BEIM Agency, Tayga Pets and Mbreti i Flokut.",
      "Punë brendi, web dhe rrjetesh sociale për BEIM Agency, Tayga Pets dhe Mbreti i Flokut.",
    ),
  },
  process: {
    title: t("Çalışma Süreci: Marka ve Web Projeleri Nasıl İlerler | Fizz.", "Our Process: How Brand and Web Projects Run | Fizz.", "Procesi i punës: si ecin projektet e brendit dhe web | Fizz."),
    desc: t(
      "Dinle, planla, üret, büyüt. Fizz. ile çalışmanın dört aşaması ve tipik süreler.",
      "Listen, plan, make, grow. The four stages of working with Fizz. and typical timelines.",
      "Dëgjo, planifiko, prodho, rrit. Katër fazat e punës me Fizz. dhe afatet tipike.",
    ),
  },
  contact: {
    title: t("İletişim: Marka, Web ve Sosyal Medya Projeniz İçin | Fizz.", "Contact Fizz. About Your Brand, Web or Social Media Project", "Kontakti: projekti juaj i brendit, web ose rrjeteve sociale | Fizz."),
    desc: t(
      "Fizz. ile iletişime geçin. Bir iş günü içinde dürüst bir ilk fikirle dönüyoruz.",
      "Get in touch with Fizz. We reply within one working day with an honest first idea.",
      "Lidhuni me Fizz. Përgjigjemi brenda një dite pune me një ide të parë të sinqertë.",
    ),
  },
  privacy: {
    title: t("Gizlilik | Fizz. Creative Studio", "Privacy | Fizz. Creative Studio", "Privatësia | Fizz. Creative Studio"),
    desc: t("Fizz. gizlilik bildirimi.", "Fizz. privacy notice.", "Njoftimi i privatësisë i Fizz."),
  },
};

import type { Metadata, Viewport } from "next";
import { Anton, DM_Sans, Instrument_Serif, Nothing_You_Could_Do } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { HTML_LANG, LANGS, SITE_URL, isLang } from "@/lib/i18n";
import { EMAIL, INSTAGRAM_URL, common } from "@/lib/content";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RevealInit from "@/components/RevealInit";
import FxInit from "@/components/FxInit";

const serif = Instrument_Serif({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});
const sans = DM_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-sans", display: "swap" });
const anton = Anton({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-anton", display: "swap" });
const hand = Nothing_You_Could_Do({ subsets: ["latin"], weight: "400", variable: "--font-hand", display: "swap" });

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: [{ url: "/assets/logos/fizz-favicon.svg", type: "image/svg+xml" }] },
  applicationName: "Fizz. Creative Studio",
};
export const viewport: Viewport = { themeColor: "#F6F1EA" };

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Fizz. Creative Studio",
  url: SITE_URL,
  logo: `${SITE_URL}/assets/logos/fizz-wordmark-petrol.svg`,
  email: EMAIL,
  telephone: "+905312682567",
  sameAs: [INSTAGRAM_URL, "https://share.google/8zTbUbVhR0DgOOk4J"],
  slogan: "Make it fizz.",
  description: "Boutique creative and advertising agency serving Sakarya, Istanbul and Prishtina: branding, social media, web design and growth.",
  makesOffer: ["Branding", "Social media", "Web design", "Growth"].map((n) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: n } })),
  founder: [
    { "@type": "Person", name: "Göktuğ Marangoz", jobTitle: "Co-founder, Psychologist" },
    { "@type": "Person", name: "Azra Arslaner", jobTitle: "Co-founder, Software developer" },
  ],
  areaServed: [
    { "@type": "AdministrativeArea", name: "Sakarya" },
    { "@type": "City", name: "Istanbul" },
    { "@type": "City", name: "Prishtina" },
  ],
  knowsLanguage: ["tr", "en", "sq"],
};

export default async function RootLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={HTML_LANG[lang]} className={`${serif.variable} ${sans.variable} ${anton.variable} ${hand.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      </head>
      <body>
        <a className="skip" href="#main">
          {common.skip[lang]}
        </a>
        <Header lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        <RevealInit />
        <FxInit />
      </body>
    </html>
  );
}

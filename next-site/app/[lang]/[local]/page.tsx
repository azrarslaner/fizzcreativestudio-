import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LANGS, PATHS, SITE_URL, absoluteUrl, href, isLang } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { getLocalPage, localCommon, localPages } from "@/lib/local";
import { common } from "@/lib/content";
import { ArrowUR } from "@/components/Arrow";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import { Brush, Sparks } from "@/components/Art";

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.flatMap((lang) => localPages.map((p) => ({ lang, local: p.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; local: string }> }): Promise<Metadata> {
  const { lang, local } = await params;
  const page = getLocalPage(local);
  if (!isLang(lang) || !page) return {};
  return buildMetadata(lang, `/${page.slug}`, page.title, page.desc);
}

export default async function LocalPage({ params }: { params: Promise<{ lang: string; local: string }> }) {
  const { lang, local } = await params;
  const page = getLocalPage(local);
  if (!isLang(lang) || !page) notFound();
  const url = absoluteUrl(lang, `/${page.slug}`);
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: page.h1[lang],
        serviceType: page.schemaService,
        description: page.desc[lang],
        url,
        inLanguage: lang,
        provider: { "@type": "Organization", name: "Fizz. Creative Studio", url: SITE_URL },
        areaServed: { "@type": "AdministrativeArea", name: "Sakarya", containedInPlace: { "@type": "Country", name: "Türkiye" } },
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faq.map((f) => ({ "@type": "Question", name: f.q[lang], acceptedAnswer: { "@type": "Answer", text: f.a[lang] } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: localCommon.crumbHome[lang], item: absoluteUrl(lang, "/") },
          { "@type": "ListItem", position: 2, name: page.h1[lang], item: url },
        ],
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="page-head m-head">
        <div className="wrap m-head-grid">
          <div className="head-deco">
            <Brush color="butter" className="head-brush" />
            <Sparks color="coral" className="head-sparks" />
            <p className="eyebrow">{page.eyebrow[lang]}</p>
            <h1 className="m-title long wide">
              {page.h1[lang]}
              <span className="dotc">.</span>
            </h1>
          </div>
          <p className="m-intro" style={{ maxWidth: "48ch" }}>{page.intro[lang]}</p>
        </div>
      </section>

      <section className="section tight" style={{ paddingTop: 48 }} aria-labelledby="local-cards">
        <div className="wrap">
          <h2 className="h2" id="local-cards" style={{ marginBottom: 28 }}>{page.cardsTitle[lang]}</h2>
          <div className="scraps">
            {page.cards.map((c, i) => (
              <article key={i} className={`scrap s${i}`} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
                <h3 className="h3" style={{ marginBottom: 6 }}>{c.name[lang]}</h3>
                <p className="scrap-line">{c.line[lang]}</p>
                <ul style={{ marginTop: 14 }}>
                  {c.items[lang].map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight" aria-labelledby="local-who">
        <div className="wrap" style={{ display: "grid", gap: 14, maxWidth: 820 }}>
          <h2 className="h3" id="local-who">{page.whoTitle[lang]}</h2>
          <p className="lead">{page.who[lang]}</p>
          <p style={{ display: "flex", gap: 22, flexWrap: "wrap", marginTop: 10 }}>
            <Link className="link-arrow" href={href(lang, PATHS.contact)}>
              {common.cta[lang]} <ArrowUR />
            </Link>
            <Link className="link-arrow" href={href(lang, PATHS.work)}>
              {common.nav.work[lang]} <ArrowUR />
            </Link>
          </p>
        </div>
      </section>

      <section className="section" style={{ background: "var(--paper)" }} aria-labelledby="local-faq">
        <div className="wrap faq-grid">
          <div data-reveal>
            <h2 className="h2" id="local-faq">{localCommon.faqTitle[lang]}</h2>
          </div>
          <Faq lang={lang} items={page.faq} />
        </div>
      </section>

      <section className="section tight" aria-labelledby="local-more">
        <div className="wrap" style={{ display: "grid", gap: 12 }}>
          <h2 className="h3" id="local-more">{localCommon.moreTitle[lang]}</h2>
          <p style={{ display: "flex", gap: 22, flexWrap: "wrap" }}>
            {localPages
              .filter((p) => p.slug !== page.slug)
              .map((p) => (
                <Link key={p.slug} className="link-arrow" href={href(lang, `/${p.slug}`)}>
                  {p.h1[lang]} <ArrowUR />
                </Link>
              ))}
            <Link className="link-arrow" href={href(lang, PATHS.services)}>
              {localCommon.allServices[lang]} <ArrowUR />
            </Link>
          </p>
        </div>
      </section>
      <CtaBand lang={lang} />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PATHS, href, isLang } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { seo, services, servicesPage } from "@/lib/content";
import { ArrowUR } from "@/components/Arrow";
import Icon from "@/components/Icons";
import CtaBand from "@/components/CtaBand";
import Deco from "@/components/Deco";
import { ServiceArt, Brush, Sparks, HandArrow } from "@/components/Art";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return buildMetadata(lang, PATHS.services, seo.services.title, seo.services.desc);
}

const ICON = { branding: "branding", social: "social", web: "web", growth: "growth" } as const;

export default async function ServicesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const sp = servicesPage;
  return (
    <>
      <section className="page-head m-head">
        <div className="wrap m-head-grid">
          <div className="head-deco">
            <Brush color="butter" className="head-brush" />
            <Sparks color="coral" className="head-sparks" />
            <p className="eyebrow">{sp.eyebrow[lang]}</p>
            <h1 className="m-title long wide">
              {sp.titleA[lang]}
              <span className="dotc">.</span>
            </h1>
          </div>
          <p className="m-intro">{sp.intro[lang]}</p>
        </div>
      </section>

      <section className="section tight" style={{ paddingTop: 8 }} aria-label={sp.eyebrow[lang]}>
        <div className="wrap">
          <div className="scraps">
            {services.map((s, i) => (
              <article key={s.key} className={`scrap s${i}`} id={s.key} data-reveal style={{ ["--d" as string]: `${i * 80}ms` }}>
                <div className="scrap-icon"><Icon name={ICON[s.key]} size={72} /></div>
                <ServiceArt name={s.key} className="scrap-art" />
                <h2>{s.name[lang]}</h2>
                <p className="scrap-line">{s.line[lang]}</p>
                <p className="eyebrow" style={{ marginTop: 18, fontSize: 11 }}>{sp.includes[lang]}</p>
                <ul>
                  {s.items[lang].map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
                {s.note[lang] && <p className="scrap-note">{s.note[lang]}</p>}
                <Link className="link-arrow" href={href(lang, PATHS.contact) + `?service=${s.key}`}>
                  {sp.ask[lang]} <ArrowUR />
                </Link>
              </article>
            ))}
          </div>
          <svg className="doodle-arrow" viewBox="0 0 140 70" fill="none" aria-hidden="true">
            <path d="M4 6C30 52 90 64 132 36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M112 30 133 36 120 54" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </section>

      <section className="section custom-band studio torn-top torn-bottom">
        <div className="wrap custom-grid">
          <div data-reveal style={{ display: "grid", gap: 12, maxWidth: 820 }}>
            <h2 className="h3">{sp.customTitle[lang]}</h2>
            <p className="lead">{sp.customText[lang]}</p>
          </div>
          <Deco name="blob" className="custom-deco" px={0.06} sizes="(max-width: 700px) 120px, 280px" />
          <HandArrow variant={0} color="butter" className="custom-arrow" />
        </div>
      </section>
      <div style={{ height: 44 }} />
      <CtaBand lang={lang} />
    </>
  );
}

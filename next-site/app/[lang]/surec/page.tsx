import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PATHS, isLang } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { processPage, seo } from "@/lib/content";
import StepsIcons from "@/components/StepsIcons";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import Deco from "@/components/Deco";
import { Brush, Sparks } from "@/components/Art";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return buildMetadata(lang, PATHS.process, seo.process.title, seo.process.desc);
}

export default async function ProcessPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const p = processPage;
  return (
    <>
      <section className="page-head m-head">
        <div className="wrap m-head-grid">
          <div className="head-deco">
            <Brush color="butter" className="head-brush" />
            <Sparks color="coral" className="head-sparks" />
            <p className="eyebrow">{p.eyebrow[lang]}</p>
            <h1 className="m-title long wide">
              {p.titleA[lang]}
              <span className="dotc">.</span>
            </h1>
          </div>
          <div className="m-side"><Deco name="notebook" className="deco-side" px={0.08} /><p className="m-intro">{p.intro[lang]}</p></div>
        </div>
      </section>
      <section className="section steps-band studio torn-top torn-bottom" style={{ paddingTop: 70 }}>
        <div className="wrap">
          <StepsIcons lang={lang} />
          <p className="hand" style={{ marginTop: 44 }}>{p.timing[lang]}</p>
        </div>
      </section>
      <section className="section" style={{ background: "var(--paper)" }} aria-labelledby="pf">
        <div className="wrap faq-grid">
          <div data-reveal>
            <h2 className="h2" id="pf">
              {p.faqTitleA[lang]} <span className="it">{p.faqTitleB[lang]}</span>
            </h2>
          </div>
          <Faq lang={lang} />
        </div>
      </section>
      <CtaBand lang={lang} />
    </>
  );
}

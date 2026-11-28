import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PATHS, isLang } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { processPage, seo } from "@/lib/content";
import Steps from "@/components/Steps";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";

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
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow coral">{p.eyebrow[lang]}</p>
          <h1 className="display-h">
            {p.titleA[lang]} <span className="it">{p.titleB[lang]}</span>
          </h1>
          <p className="lead">{p.intro[lang]}</p>
        </div>
      </section>
      <section className="section tight" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <Steps lang={lang} />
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

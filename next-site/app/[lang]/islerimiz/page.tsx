import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PATHS, isLang } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { seo, workPage } from "@/lib/content";
import WorkList from "@/components/WorkList";
import Deco from "@/components/Deco";
import CtaBand from "@/components/CtaBand";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return buildMetadata(lang, PATHS.work, seo.work.title, seo.work.desc);
}

export default async function WorkPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <>
      <section className="page-head tint-coral">
        <div className="wrap work-head">
          <Deco name="arrow" className="deco-corner" />
          <p className="eyebrow">{workPage.eyebrow[lang]}</p>
          <h1 className="m-title long wide">
            {workPage.titleA[lang]}
            <span className="dotc">.</span>
          </h1>
          <p className="lead" style={{ marginTop: 18 }}>{workPage.intro[lang]}</p>
          <WorkList lang={lang} />
        </div>
      </section>
      <div style={{ height: 72 }} />
      <CtaBand lang={lang} />
    </>
  );
}

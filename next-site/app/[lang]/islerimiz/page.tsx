import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PATHS, isLang } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { seo, workPage } from "@/lib/content";
import WorkList from "@/components/WorkList";
import CtaBand from "@/components/CtaBand";
import Deco from "@/components/Deco";
import { Brush, HandArrow, Sparks } from "@/components/Art";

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
      <section className="page-head">
        <div className="wrap work-head">
          <Deco name="arrow" className="deco-corner" px={0.07} sizes="(max-width: 700px) 120px, 330px" />
          <Sparks color="coral" className="head-sparks" />
          <p className="eyebrow">{workPage.eyebrow[lang]}</p>
          <h1 className="m-title long wide">
            {workPage.titleA[lang]}
            <span className="dotc">.</span>
          </h1>
          <Brush color="butter" className="work-title-brush" />
          <p className="lead" style={{ marginTop: 18 }}>{workPage.intro[lang]}</p>
          <HandArrow variant={1} color="coral" className="work-hand" />
          <WorkList lang={lang} />
        </div>
      </section>
      <div style={{ height: 72 }} />
      <CtaBand lang={lang} />
    </>
  );
}

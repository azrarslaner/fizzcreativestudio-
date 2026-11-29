import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PATHS, isLang } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { privacyPage, seo } from "@/lib/content";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return buildMetadata(lang, PATHS.privacy, seo.privacy.title, seo.privacy.desc, { noindex: true });
}

export default async function PrivacyPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const p = privacyPage;
  return (
    <section className="page-head">
      <div className="wrap prose">
        <p className="eyebrow coral">{p.eyebrow[lang]}</p>
        <h1 className="display-h">{p.title[lang]}</h1>
        <p className="draft">{p.draft[lang]}</p>
        {p.sections.map((s) => (
          <div key={s.h.en}>
            <h2>{s.h[lang]}</h2>
            <p>{s.p[lang]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

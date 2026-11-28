import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PATHS, href, isLang } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { seo, services, servicesPage } from "@/lib/content";
import { ArrowUR } from "@/components/Arrow";
import CtaBand from "@/components/CtaBand";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return buildMetadata(lang, PATHS.services, seo.services.title, seo.services.desc);
}

export default async function ServicesPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const sp = servicesPage;
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="eyebrow coral">{sp.eyebrow[lang]}</p>
          <h1 className="display-h">
            {sp.titleA[lang]} <span className="it">{sp.titleB[lang]}</span>
          </h1>
          <p className="lead">{sp.intro[lang]}</p>
        </div>
      </section>

      {services.map((s, i) => (
        <section key={s.key} className={`svc-block${i % 2 === 0 ? " torn-top torn-bottom" : ""}`} id={s.key} aria-labelledby={`s-${s.key}`}>
          <div className="wrap svc-inner">
            <div data-reveal>
              <span className="num">{s.n}</span>
              <h2 className="h2" id={`s-${s.key}`}>
                {s.name[lang]}.
              </h2>
              <p className="alt">{s.alt[lang]}</p>
              <p className="lead">{s.line[lang]}</p>
              <p className="svc-big" aria-hidden="true" style={{ marginTop: 28 }}>
                {s.alt.en}
              </p>
            </div>
            <div data-reveal style={{ ["--d" as string]: "100ms" }}>
              <p className="eyebrow" style={{ marginBottom: 14 }}>{sp.includes[lang]}</p>
              <ul className="svc-items">
                {s.items[lang].map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
              {s.note[lang] && <p className="svc-note">{s.note[lang]}</p>}
              <div className="svc-actions">
                <Link className="btn" href={href(lang, PATHS.contact) + `?service=${s.key}`}>
                  {sp.ask[lang]} <ArrowUR />
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="section tight">
        <div className="wrap" data-reveal style={{ display: "grid", gap: 12, maxWidth: 820 }}>
          <h2 className="h3">{sp.customTitle[lang]}</h2>
          <p className="lead">{sp.customText[lang]}</p>
        </div>
      </section>
      <CtaBand lang={lang} />
    </>
  );
}

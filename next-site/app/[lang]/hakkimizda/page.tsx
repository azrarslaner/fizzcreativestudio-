import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PATHS, isLang } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { aboutPage, home, seo } from "@/lib/content";
import CtaBand from "@/components/CtaBand";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return buildMetadata(lang, PATHS.about, seo.about.title, seo.about.desc);
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const a = aboutPage;
  return (
    <>
      <section className="page-head" style={{ background: "var(--cream-hero)", paddingBottom: 0 }}>
        <div className="wrap">
          <p className="eyebrow coral">{a.eyebrow[lang]}</p>
          <h1 className="display-h">
            {a.titleA[lang]} <span className="it">{a.titleB[lang]}</span>
          </h1>
          <p className="lead">{a.intro[lang]}</p>
        </div>
        <div className="about-art" style={{ marginTop: 24 }}>
          <img src="/assets/hero/founders-collage.webp" alt={home.collageAlt[lang]} width={1666} height={944} decoding="async" />
        </div>
      </section>

      <section className="section" aria-label={a.eyebrow[lang]}>
        <div className="wrap people">
          {a.people.map((p) => (
            <article className="person" key={p.name} data-reveal>
              <span className="tag">{p.tag[lang]}</span>
              <h2>{p.name}</h2>
              <p className="role">{p.role[lang]}</p>
              <p>{p.text[lang]}</p>
              <ul className="chips">
                {p.tags[lang].map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="studio section torn-top torn-bottom">
        <div className="wrap studio-grid">
          <div data-reveal>
            <p className="eyebrow">{a.cities[lang]}</p>
            <h2 className="h2" style={{ marginTop: 18, fontSize: "clamp(44px,5.4vw,84px)" }}>
              {a.howTitleA[lang]} <span className="it">{a.howTitleB[lang]}</span>
            </h2>
          </div>
          <div className="stack" data-reveal>
            <p>{a.howP1[lang]}</p>
            <p>{a.howP2[lang]}</p>
          </div>
        </div>
      </section>
      <div style={{ height: 60 }} />
      <CtaBand lang={lang} />
    </>
  );
}

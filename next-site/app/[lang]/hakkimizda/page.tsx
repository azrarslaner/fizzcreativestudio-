import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PATHS, isLang } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { aboutPage, home, seo } from "@/lib/content";
import CtaBand from "@/components/CtaBand";
import { Brush, PaperTear, Sparks, Tape } from "@/components/Art";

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
      <section className="about-hero">
        <div className="wrap about-hero-grid">
          <div className="about-copy">
            <p className="eyebrow">{a.eyebrow[lang]}</p>
            <Brush color="butter" className="about-brush" />
            <Sparks color="coral" className="about-sparks" />
            <h1 className="m-title long it-title">
              {a.titleA[lang]} <span className="it">{a.titleB[lang]}</span>
            </h1>
            <p className="lead" style={{ marginTop: 22 }}>{a.intro[lang]}</p>
            <ul className="facts">
              {a.facts.map((f) => (
                <li key={f.l.en}>
                  <b>{f.n}</b>
                  <span>{f.l[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="about-frame">
            <span className="scrap-back" aria-hidden="true" />
            <span className="about-paper" data-px="0.06" aria-hidden="true"><PaperTear color="sea" variant={0} /></span>
            <Tape className="about-tape t1" />
            <Tape className="about-tape t2" color="coral" />
            <img src="/assets/hero/founders-collage.webp" alt={home.collageAlt[lang]} width={1666} height={944} decoding="async" fetchPriority="high" />
            <svg className="doodle-arrow about-doodle" viewBox="0 0 140 70" fill="none" aria-hidden="true">
              <path d="M4 6C30 52 90 64 132 36" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M112 30 133 36 120 54" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </section>

      <section className="section people-sec" aria-label={a.eyebrow[lang]}>
        <span className="people-paper" data-px="0.08" aria-hidden="true"><PaperTear color="butter" variant={1} /></span>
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

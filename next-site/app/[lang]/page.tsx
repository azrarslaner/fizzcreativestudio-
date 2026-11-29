import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PATHS, href, isLang } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { common, home, projects, seo, services } from "@/lib/content";
import { ArrowUR } from "@/components/Arrow";
import Marquee from "@/components/Marquee";
import ProjectCard from "@/components/ProjectCard";
import WorkCarousel from "@/components/WorkCarousel";
import Steps from "@/components/Steps";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import Deco from "@/components/Deco";
import Icon from "@/components/Icons";
import { Brush, Gouache, HandArrow, Sparks } from "@/components/Art";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return buildMetadata(lang, "/", seo.home.title, seo.home.desc);
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <>
      <section className="hero">
        <Gouache color="sea" variant={1} className="hero-paper" px={0.06}><span className="g-text">{common.footer.seen}</span></Gouache>
        <Gouache color="butter" variant={2} className="hero-paper hp2" px={-0.05}><Icon name="branding" size={64} /></Gouache>
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <svg className="hero-ticks" viewBox="0 0 54 54" aria-hidden="true" fill="none" strokeLinecap="round" strokeWidth="3">
              <path d="M24 4 30 18" stroke="#E06A4E" />
              <path d="M10 14 22 22" stroke="#E06A4E" />
              <path d="M3 30 18 31" stroke="#E06A4E" />
            </svg>
            <h1>
              <span className="line"><span>{home.h1a[lang]}</span></span>
              <span className="line"><span>{home.h1b[lang]}</span></span>
              <span className="line">
                <span>
                  <span className="psst">
                    {home.h1c[lang]}
                    <svg viewBox="0 0 200 18" preserveAspectRatio="none" aria-hidden="true" fill="none">
                      <path d="M2 12C40 4 110 2 198 8" stroke="#E06A4E" strokeWidth="3.5" strokeLinecap="round" />
                    </svg>
                  </span>
                </span>
              </span>
            </h1>
            <p className="hero-sub">{home.sub[lang]}</p>
            <div className="hero-actions">
              <Link className="btn" href={href(lang, PATHS.work)}>
                {home.btnWork[lang]} <ArrowUR />
              </Link>
              {/* "Watch our intro" is intentionally absent: no real video file was supplied. */}
            </div>
          </div>
          <div className="hero-art">
            <img src="/assets/hero/founders-collage.webp" alt={home.collageAlt[lang]} width={1666} height={944} fetchPriority="high" decoding="async" />
            <Deco name="statue" className="hero-statue" px={0.1} sizes="(max-width: 700px) 90px, 170px" />
            <HandArrow variant={1} className="hero-arrow" />
            <Sparks color="coral" className="hero-sparks" />
          </div>
        </div>
      </section>

      <Marquee items={home.marquee[lang]} pauseLabel={home.marqueePause[lang]} playLabel={home.marqueePlay[lang]} />

      <section className="section tight work-sea torn-top torn-bottom" aria-labelledby="work-h">
        <Gouache color="coral" variant={0} className="work-paper" px={0.07}><Icon name="social" size={64} /></Gouache>
        <Brush color="butter" className="work-brush" />
        <div className="wrap work-grid">
          <div className="work-side">
            <div className="titleblock" data-reveal>
              <p className="eyebrow">{home.workEyebrow[lang]}</p>
              <h2 className="h2" id="work-h" style={{ marginTop: 18 }}>
                {home.workA[lang]} <span className="it">{home.workB[lang]}</span>
              </h2>
            </div>
            <HandArrow variant={0} className="curve-arrow" />
          </div>
          <div className="work-main">
            <WorkCarousel prev={home.prev[lang]} next={home.next[lang]} label={home.carousel[lang]}>
              {projects.map((p) => (
                <ProjectCard key={p.slug} p={p} lang={lang} />
              ))}
            </WorkCarousel>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="svc-h" style={{ paddingTop: 24 }}>
        <div className="wrap">
          <Gouache color="butter" variant={1} className="svc-paper" px={0.07}><Icon name="growth" size={64} /></Gouache>
          <div className="sec-head" data-reveal>
            <p className="eyebrow coral">{home.servicesEyebrow[lang]}</p>
            <h2 className="h2" id="svc-h">
              {home.servicesA[lang]} <span className="it">{home.servicesB[lang]}</span>
            </h2>
            <p className="lead">{home.servicesIntro[lang]}</p>
          </div>
          <div className="svc-list">
            {services.map((s) => (
              <div className="svc-row" key={s.key} data-reveal>
                <span className="n">{s.n}</span>
                <h3>{s.name[lang]}.</h3>
                <p>{s.line[lang]}</p>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 28 }}>
            <Link className="link-arrow" href={href(lang, PATHS.services)}>
              {home.servicesLink[lang]} <span className="arr">→</span>
            </Link>
          </p>
        </div>
      </section>

      <section className="studio section torn-top torn-bottom" aria-labelledby="studio-h">
        <div className="wrap studio-grid">
          <div data-reveal>
            <p className="eyebrow">{home.studioEyebrow[lang]}</p>
            <h2 className="h2" id="studio-h" style={{ marginTop: 18, fontSize: "clamp(44px,5.4vw,84px)" }}>
              {home.studioA[lang]} <span className="it">{home.studioB[lang]}</span>
            </h2>
          </div>
          <div className="stack" data-reveal>
            <p>{home.studioP1[lang]}</p>
            <p>{home.studioP2[lang]}</p>
            <Link className="link-arrow" href={href(lang, PATHS.about)}>
              {home.studioLink[lang]} <span className="arr">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="proc-h" style={{ paddingTop: "clamp(80px,10vw,150px)" }}>
        <div className="wrap">
          <div className="sec-head" data-reveal style={{ marginBottom: 48 }}>
            <p className="eyebrow coral">{home.processEyebrow[lang]}</p>
            <h2 className="h2" id="proc-h">
              {home.processA[lang]} <span className="it">{home.processB[lang]}</span>
            </h2>
          </div>
          <Steps lang={lang} />
          <p style={{ marginTop: 40 }}>
            <Link className="link-arrow" href={href(lang, PATHS.process)}>
              {home.processLink[lang]} <span className="arr">→</span>
            </Link>
          </p>
        </div>
      </section>

      <section className="section" style={{ background: "var(--paper)" }} aria-labelledby="faq-h">
        <div className="wrap faq-grid">
          <div data-reveal>
            <p className="eyebrow coral">{home.faqEyebrow[lang]}</p>
            <h2 className="h2" id="faq-h" style={{ marginTop: 18 }}>
              {home.faqA[lang]} <span className="it">{home.faqB[lang]}</span>
            </h2>
          </div>
          <Faq lang={lang} />
        </div>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}

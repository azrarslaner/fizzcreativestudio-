import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LANGS, PATHS, href, isLang, t } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { common, projects, workPage } from "@/lib/content";
import { LOGO } from "@/components/logos";
import { ArrowUR } from "@/components/Arrow";
import CtaBand from "@/components/CtaBand";

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!isLang(lang) || !p) return {};
  return buildMetadata(lang, `${PATHS.work}/${slug}`, t(`${p.h1.tr} | Fizz.`, `${p.h1.en} | Fizz.`, `${p.h1.sq} | Fizz.`), p.short);
}

export default async function CasePage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const nx = projects[(i + 1) % projects.length];
  const logo = LOGO[p.slug];
  const wp = workPage;
  return (
    <>
      <section className="case-hero" style={{ background: p.theme.bg, color: p.theme.ink }}>
        <div className="wrap">
          <p className="eyebrow" style={{ color: p.theme.ink, opacity: 0.8 }}>
            <Link href={href(lang, PATHS.work)}>← {wp.back[lang]}</Link>
          </p>
          <div className="case-hero-grid" style={{ marginTop: 28 }}>
            <div>
              <h1 style={{ fontSize: "clamp(36px, 4.6vw, 70px)", lineHeight: 1.04, maxWidth: "20ch" }}>{p.h1[lang]}.</h1>
              <p className="kind">{p.kind[lang]} · {p.meta[lang]}</p>
              <p style={{ marginTop: 28 }}>
                <a className="btn" href={p.url} target="_blank" rel="noopener noreferrer" style={{ background: p.theme.accent, borderColor: p.theme.accent, color: "#16232B" }}>
                  {common.visitSite[lang]} <ArrowUR />
                </a>
              </p>
            </div>
            <div className={`case-logo${logo.chip ? " chip" : ""}`}>
              <img src={logo.src} alt={p.name} width={logo.w} height={logo.h} />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap case-body">
          <div>
            <div className="case-block" data-reveal>
              <h2>{wp.brief[lang]}</h2>
              <p className="big">{p.brief[lang]}</p>
            </div>
            <div className="case-block" data-reveal>
              <h2>{wp.delivered[lang]}</h2>
              <ul className="svc-items">
                {p.delivered[lang].map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <div className="case-block special" data-reveal style={{ background: p.theme.bg, color: p.theme.ink }}>
              <h2 style={{ color: p.theme.accent }}>{wp.special[lang]}</h2>
              <p className="big" style={{ color: p.theme.ink }}>{p.specialTitle[lang]}</p>
              <p style={{ marginTop: 14, opacity: 0.9 }}>{p.special[lang]}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <h2 className="eyebrow coral" style={{ marginBottom: 20 }}>{wp.screens[lang]}</h2>
          <div className="shots">
            {p.shots.map((s) => (
              <figure className="shot-frame" key={s.src} data-reveal>
                <Image src={s.src} alt={s.alt[lang]} width={s.w} height={s.h} sizes="(max-width: 1400px) 100vw, 1320px" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight">
        <div className="wrap">
          <Link className="next-case" href={href(lang, `${PATHS.work}/${nx.slug}`)} style={{ background: nx.theme.bg, color: nx.theme.ink }}>
            <span className="eyebrow" style={{ color: nx.theme.ink, opacity: 0.8 }}>{wp.next[lang]}</span>
            <p className="name">{nx.name}. →</p>
          </Link>
        </div>
      </section>
      <CtaBand lang={lang} />
    </>
  );
}

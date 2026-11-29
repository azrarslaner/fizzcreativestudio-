import Link from "next/link";
import { PATHS, href, type Lang } from "@/lib/i18n";
import { common, home } from "@/lib/content";
import { ArrowUR } from "./Arrow";
import { Gouache, Sparks } from "./Art";

export default function CtaBand({ lang }: { lang: Lang }) {
  return (
    <section className="cta section" aria-labelledby="cta-h">
      <Gouache color="coral" variant={2} className="cta-paper" px={0.06}><span className="g-text">Make it fizz.</span></Gouache>
      <Sparks color="coral" className="cta-sparks" />
      <div className="wrap cta-grid">
        <div data-reveal>
          <h2 className="h2" id="cta-h" style={{ fontSize: "clamp(44px,6vw,92px)" }}>
            {home.ctaA[lang]} <span className="it">{home.ctaB[lang]}</span>
          </h2>
          <p className="lead">{home.ctaText[lang]}</p>
        </div>
        <Link className="btn" href={href(lang, PATHS.contact)} data-reveal>
          {common.cta[lang]} <ArrowUR />
        </Link>
      </div>
    </section>
  );
}

import Link from "next/link";
import { PATHS, href, type Lang } from "@/lib/i18n";
import { common, home } from "@/lib/content";
import { ArrowUR } from "./Arrow";
import { PaperTear, Sparks } from "./Art";

export default function CtaBand({ lang }: { lang: Lang }) {
  return (
    <section className="cta section" aria-labelledby="cta-h">
      <span className="cta-paper" data-px="0.06" aria-hidden="true"><PaperTear color="coral" variant={2} /></span>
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

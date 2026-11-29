import Image from "next/image";
import Link from "next/link";
import { PATHS, href, type Lang } from "@/lib/i18n";
import { common, projects } from "@/lib/content";
import { ArrowR } from "./Arrow";
import { CARD, LOGO } from "./logos";

type P = (typeof projects)[number];


export default function ProjectCard({ p, lang }: { p: P; lang: Lang }) {
  const c = CARD[p.slug];
  const logo = LOGO[p.slug];
    const url = href(lang, `${PATHS.work}/${p.slug}`);
  return (
    <article className="pcard" aria-labelledby={`pc-${p.slug}`}>
      <div className="pcard-art">
        <div className="pcard-brand" style={{ background: p.theme.bg }}>
          {logo.chip ? (
            <div className="chip">
              <img src={logo.src} alt={p.name} width={logo.w} height={logo.h} loading="lazy" />
            </div>
          ) : (
            <img src={logo.src} alt={p.name} width={logo.w} height={logo.h} loading="lazy" />
          )}
        </div>
        <div className="pcard-shot">
          <Image src={c.src} alt={c.alt[lang]} width={c.w} height={c.h} sizes="260px" style={{ objectPosition: c.pos }} />
        </div>
      </div>
      <div className="pcard-body">
        <div>
          <h3 id={`pc-${p.slug}`}>{p.name}</h3>
          <p>{p.short[lang]}</p>
        </div>
        <span className="pill">
          {common.readMore[lang]} <ArrowR />
        </span>
      </div>
      <Link className="cover" href={url} aria-labelledby={`pc-${p.slug}`} />
    </article>
  );
}

"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PATHS, href, type Lang } from "@/lib/i18n";
import { common, projects, workPage, type ServiceKey } from "@/lib/content";
import { LOGO, CROP } from "./logos";
import { ArrowUR } from "./Arrow";

const ORDER: ("all" | ServiceKey)[] = ["all", "branding", "social", "web", "growth"];

export default function WorkList({ lang }: { lang: Lang }) {
  const [f, setF] = useState<"all" | ServiceKey>("all");
  const visible = projects.filter((p) => f === "all" || (p.services as readonly string[]).includes(f));
  return (
    <>
      <div className="filters" role="group" aria-label={workPage.filterLabel[lang]}>
        {ORDER.map((k) => (
          <button key={k} className="fbtn" aria-pressed={f === k} onClick={() => setF(k)}>
            {workPage.filters[k][lang]}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status" aria-live="polite" style={{ position: "absolute", left: -9999 }}>
        {visible.length}
      </p>
      <div className="work-rows">
        {visible.map((p) => {
          const logo = LOGO[p.slug];
          return (
            <article key={p.slug} className="wrow" style={{ background: p.theme.bg, color: p.theme.ink }} aria-labelledby={`wr-${p.slug}`}>
              <div className="wrow-art">
                <div className="wrow-brand">
                  {logo.chip ? (
                    <div className="chip">
                      <img src={logo.src} alt={p.name} width={logo.w} height={logo.h} loading="lazy" />
                    </div>
                  ) : (
                    <img src={logo.src} alt={p.name} width={logo.w} height={logo.h} loading="lazy" />
                  )}
                </div>
                <div className="wrow-shot">
                  <Image
                    src={p.shots[0].src}
                    alt={p.shots[0].alt[lang]}
                    width={p.shots[0].w}
                    height={p.shots[0].h}
                    sizes="(max-width: 860px) 100vw, 30vw"
                    style={{ objectPosition: CROP[p.slug].pos, ["--z" as string]: CROP[p.slug].z * 0.92, ["--o" as string]: CROP[p.slug].o }}
                  />
                </div>
              </div>
              <div className="wrow-text">
                <div>
                  <div className="tags">
                    {p.services.map((s) => (
                      <span className="tag" key={s}>
                        {workPage.filters[s][lang]}
                      </span>
                    ))}
                  </div>
                  <h2 id={`wr-${p.slug}`}>{p.name}.</h2>
                  <p>{p.short[lang]}</p>
                </div>
                <span className="go">
                  {common.readMore[lang]} <ArrowUR />
                </span>
              </div>
              <Link className="cover" href={href(lang, `${PATHS.work}/${p.slug}`)} aria-labelledby={`wr-${p.slug}`} />
            </article>
          );
        })}
        {visible.length === 0 && <p>{workPage.empty[lang]}</p>}
      </div>
    </>
  );
}

"use client";
import { useState } from "react";
import { type Lang } from "@/lib/i18n";
import { projects, workPage, type ServiceKey } from "@/lib/content";
import ProjectCard from "./ProjectCard";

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
      <div className="work-grid-cards">
        {visible.map((p) => (
          <div key={p.slug} className="wcell">
            <ProjectCard p={p} lang={lang} eager />
            <ul className="wtags" aria-label={workPage.delivered[lang]}>
              {p.services.map((s) => (
                <li key={s}>{workPage.filters[s][lang]}</li>
              ))}
            </ul>
          </div>
        ))}
        {visible.length === 0 && <p>{workPage.empty[lang]}</p>}
      </div>
    </>
  );
}

import type { Lang } from "@/lib/i18n";
import { steps } from "@/lib/content";
import { StepArt, Squiggle } from "./Art";

const ART = ["listen", "plan", "make", "grow"] as const;

export default function StepsIcons({ lang }: { lang: Lang }) {
  return (
    <div className="isteps-wrap">
    <Squiggle color="butter" className="isteps-line" />
    <ol className="isteps">
      {steps.map((s, i) => (
        <li key={s.n} className="istep" data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
          <div className="istep-top">
            <span className={`stepart-wrap sw${i}`}><StepArt name={ART[i]} /></span>
          </div>
          <span className="istep-n">{s.n}</span>
          <h3>{s.name[lang]}</h3>
          <span className="when">{s.when[lang]}</span>
          <p>{s.text[lang]}</p>
        </li>
      ))}
    </ol>
    </div>
  );
}

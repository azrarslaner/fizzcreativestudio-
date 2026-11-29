import type { Lang } from "@/lib/i18n";
import { steps } from "@/lib/content";
import Icon, { type IconName } from "./Icons";

const ICONS: IconName[] = ["listen", "plan", "make", "grow"];

export default function StepsIcons({ lang }: { lang: Lang }) {
  return (
    <ol className="isteps">
      {steps.map((s, i) => (
        <li key={s.n} className="istep" data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
          <div className="istep-top">
            <span className={`blob b${i}`}><Icon name={ICONS[i]} size={52} /></span>
            {i < steps.length - 1 && (
              <svg className="istep-arrow" viewBox="0 0 70 24" fill="none" aria-hidden="true">
                <path d="M2 12h62M54 3l12 9-12 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </div>
          <span className="istep-n">{s.n}</span>
          <h3>{s.name[lang]}</h3>
          <span className="when">{s.when[lang]}</span>
          <p>{s.text[lang]}</p>
        </li>
      ))}
    </ol>
  );
}

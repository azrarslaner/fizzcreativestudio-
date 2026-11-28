import type { Lang } from "@/lib/i18n";
import { steps } from "@/lib/content";
import Timeline from "./Timeline";

export default function Steps({ lang }: { lang: Lang }) {
  return (
    <Timeline>
      {steps.map((s, i) => (
        <li className="tl-step" key={s.n} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
          <div className="num" aria-hidden="true">{s.n}</div>
          <h3 className="h3">{s.name[lang]}.</h3>
          <span className="when">{s.when[lang]}</span>
          <p>{s.text[lang]}</p>
        </li>
      ))}
    </Timeline>
  );
}

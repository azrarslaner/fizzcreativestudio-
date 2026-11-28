import type { Lang } from "@/lib/i18n";
import { faq } from "@/lib/content";

export default function Faq({ lang }: { lang: Lang }) {
  return (
    <div className="faq-list">
      {faq.map((f, i) => (
        <details key={i} open={i === 0}>
          <summary>
            {f.q[lang]}
            <span className="pm" aria-hidden="true" />
          </summary>
          <p>{f.a[lang]}</p>
        </details>
      ))}
    </div>
  );
}

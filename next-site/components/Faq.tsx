import type { Lang } from "@/lib/i18n";
import { faq } from "@/lib/content";

export default function Faq({ lang, items = faq }: { lang: Lang; items?: typeof faq }) {
  return (
    <div className="faq-list">
      {items.map((f, i) => (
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

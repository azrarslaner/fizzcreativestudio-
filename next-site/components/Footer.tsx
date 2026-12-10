import Link from "next/link";
import { PATHS, href, type Lang } from "@/lib/i18n";
import { localPages } from "@/lib/local";
import { PHONE, PHONE_TEL, EMAIL, INSTAGRAM, INSTAGRAM_URL, common } from "@/lib/content";

export default function Footer({ lang }: { lang: Lang }) {
  const f = common.footer;
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="fgrid">
          <div>
            <img src="/assets/logos/fizz-wordmark-cream.svg" alt="Fizz. Creative Studio" width={105} height={50} loading="lazy" />
            <p style={{ marginTop: 18, maxWidth: "36ch" }}>{f.line[lang]}</p>
          </div>
          <div className="col">
            <h2 className="fh">{f.studio[lang]}</h2>
            <Link href={href(lang, PATHS.about)}>{common.nav.about[lang]}</Link>
            <Link href={href(lang, PATHS.services)}>{common.nav.services[lang]}</Link>
            <Link href={href(lang, PATHS.work)}>{common.nav.work[lang]}</Link>
            <Link href={href(lang, PATHS.process)}>{common.nav.process[lang]}</Link>
            {localPages.map((p) => (
              <Link key={p.slug} href={href(lang, `/${p.slug}`)}>
                {p.footerLabel[lang]}
              </Link>
            ))}
          </div>
          <div className="col">
            <h2 className="fh">{f.find[lang]}</h2>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              @{INSTAGRAM}
            </a>
            <a href={`mailto:${EMAIL}`}>{f.email[lang]}</a>
            <a href={`tel:${PHONE_TEL}`}>{PHONE}</a>
            <Link href={href(lang, PATHS.contact)}>{common.nav.contact[lang]}</Link>
          </div>
          <div>
            <h2 className="fh">{f.cities[lang]}</h2>
            <p>{f.cityList[lang]}</p>
          </div>
        </div>
        <p className="fbig" aria-hidden="true" lang="en">
          Make it fizz<span className="sq" />
        </p>
        <div className="legal">
          <span>{f.rights[lang]}</span>
          <span>{f.seen}</span>
          <Link href={href(lang, PATHS.privacy)}>{f.privacy[lang]}</Link>
        </div>
      </div>
    </footer>
  );
}

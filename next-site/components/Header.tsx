"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LANGS, PATHS, href, type Lang } from "@/lib/i18n";
import { common } from "@/lib/content";
import { ArrowUR } from "./Arrow";

const items = [
  ["home", PATHS.home],
  ["about", PATHS.about],
  ["services", PATHS.services],
  ["work", PATHS.work],
  ["process", PATHS.process],
  ["contact", PATHS.contact],
] as const;

function stripLang(p: string): string {
  const m = p.replace(/^\/(tr|en|sq)(?=\/|$)/, "");
  return m === "" ? "/" : m;
}

export default function Header({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const base = stripLang(pathname);
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const homeLike = [PATHS.home, PATHS.about, PATHS.services, PATHS.process, PATHS.contact].includes(base as never) || base.startsWith("/sakarya-");

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        burger.current?.focus();
      }
      if (e.key === "Tab" && menuRef.current) {
        const f = menuRef.current.querySelectorAll<HTMLElement>("a,button");
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const active = (p: string) => (p === "/" ? base === "/" : base === p || base.startsWith(p + "/"));
  const langSwitch = (
    <div className="lang" role="group" aria-label={common.langLabel[lang]}>
      {LANGS.map((l) => (
        <Link key={l} href={href(l, base)} hrefLang={l} lang={l} aria-current={l === lang ? "true" : undefined} aria-label={l.toUpperCase()}>
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );

  return (
    <header className={`header${homeLike ? "" : " on-cream"}`}>
      <div className="wrap header-in">
        <Link href={href(lang, "/")} className="logo-link" aria-label={common.home[lang]}>
          <img src="/assets/logos/fizz-wordmark-petrol.svg" alt="Fizz." width={92} height={44} />
        </Link>
        <nav className="nav" aria-label={common.mainNav[lang]}>
          {items.map(([k, p]) => (
            <Link key={k} href={href(lang, p)} aria-current={active(p) ? "page" : undefined}>
              {common.nav[k][lang]}
            </Link>
          ))}
        </nav>
        <div className="header-right">
          {langSwitch}
          <Link className="btn sm" href={href(lang, PATHS.contact)}>
            {common.cta[lang]} <ArrowUR />
          </Link>
          <button ref={burger} className="burger" aria-label={common.menuOpen[lang]} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
            <span />
          </button>
        </div>
      </div>
      {open && (
        <div className="menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label={common.mainNav[lang]} ref={menuRef}>
          <div className="menu-top">
            <img src="/assets/logos/fizz-wordmark-cream.svg" alt="Fizz." width={84} height={40} />
            <button ref={closeBtn} className="close" aria-label={common.menuClose[lang]} onClick={() => { setOpen(false); burger.current?.focus(); }}>
              <span aria-hidden="true">✕</span>
            </button>
          </div>
          <nav aria-label={common.mainNav[lang]}>
            {items.map(([k, p]) => (
              <Link key={k} href={href(lang, p)} aria-current={active(p) ? "page" : undefined} onClick={() => setOpen(false)}>
                {common.nav[k][lang]}
              </Link>
            ))}
          </nav>
          {langSwitch}
          <Link className="btn" href={href(lang, PATHS.contact)} onClick={() => setOpen(false)}>
            {common.cta[lang]} <ArrowUR />
          </Link>
        </div>
      )}
    </header>
  );
}

export const LANGS = ["tr", "en", "sq"] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = "tr";

export type Tri = Record<Lang, string>;
export type TriList = Record<Lang, string[]>;

export const t = (tr: string, en: string, sq: string): Tri => ({ tr, en, sq });
export const tl = (tr: string[], en: string[], sq: string[]): TriList => ({ tr, en, sq });

export const isLang = (v: string): v is Lang => (LANGS as readonly string[]).includes(v);

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://fizzcreativestudio.com").replace(/\/$/, "");

/** Route slugs are shared across languages (Turkish root, /en and /sq prefixes). */
export const PATHS = {
  home: "/",
  about: "/hakkimizda",
  services: "/hizmetler",
  work: "/islerimiz",
  process: "/surec",
  contact: "/iletisim",
  privacy: "/gizlilik",
} as const;

export function href(lang: Lang, path: string): string {
  const p = path === "/" ? "" : path;
  if (lang === DEFAULT_LANG) return p || "/";
  return `/${lang}${p}`;
}

export function absoluteUrl(lang: Lang, path: string): string {
  return `${SITE_URL}${href(lang, path)}`;
}

export const HTML_LANG: Record<Lang, string> = { tr: "tr", en: "en", sq: "sq" };
export const OG_LOCALE: Record<Lang, string> = { tr: "tr_TR", en: "en_US", sq: "sq_AL" };

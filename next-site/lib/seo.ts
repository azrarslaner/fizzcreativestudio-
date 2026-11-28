import type { Metadata } from "next";
import { LANGS, OG_LOCALE, SITE_URL, absoluteUrl, type Lang, type Tri } from "./i18n";

export function buildMetadata(
  lang: Lang,
  path: string,
  title: Tri,
  desc: Tri,
  opts: { noindex?: boolean } = {},
): Metadata {
  const languages: Record<string, string> = {};
  for (const l of LANGS) languages[l] = absoluteUrl(l, path);
  languages["x-default"] = absoluteUrl("tr", path);
  const og = `${SITE_URL}/og/fizz-og.png`;
  return {
    title: { absolute: title[lang] },
    description: desc[lang],
    alternates: { canonical: absoluteUrl(lang, path), languages },
    robots: opts.noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      type: "website",
      siteName: "Fizz. Creative Studio",
      title: title[lang],
      description: desc[lang],
      url: absoluteUrl(lang, path),
      locale: OG_LOCALE[lang],
      alternateLocale: LANGS.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
      images: [{ url: og, width: 1200, height: 630, alt: "Fizz. Creative Studio" }],
    },
    twitter: { card: "summary_large_image", title: title[lang], description: desc[lang], images: [og] },
  };
}

import { NextResponse, type NextRequest } from "next/server";

const LANGS = ["en", "sq"];

/**
 * Turkish lives at the root (/hizmetler). English and Albanian use /en and /sq.
 * Internally every route is /[lang]/..., so root paths are rewritten to /tr/...
 * and an explicit /tr/... is redirected back to the clean root URL.
 */
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const first = pathname.split("/")[1];

  if (first === "tr") {
    const url = req.nextUrl.clone();
    url.pathname = pathname.replace(/^\/tr/, "") || "/";
    return NextResponse.redirect(url, 308);
  }
  if (LANGS.includes(first)) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = `/tr${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!api|_next|assets|og|favicon|icon|robots\\.txt|sitemap\\.xml|.*\\..*).*)"],
};

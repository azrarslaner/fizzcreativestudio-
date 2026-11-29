import Link from "next/link";
import { PATHS, href, type Lang } from "@/lib/i18n";
import { projects } from "@/lib/content";
import { CARD } from "./logos";

type P = (typeof projects)[number];

/** The card artwork is a supplied, complete image; it is shown as delivered and only linked. */
export default function ProjectCard({ p, lang, eager = false }: { p: P; lang: Lang; eager?: boolean }) {
  const c = CARD[p.slug];
  return (
    <Link className="pcard" href={href(lang, `${PATHS.work}/${p.slug}`)}>
      <img src={c.src} alt={c.alt[lang]} width={c.w} height={c.h} loading={eager ? "eager" : "lazy"} decoding="async" />
    </Link>
  );
}

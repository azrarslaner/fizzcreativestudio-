import type { MetadataRoute } from "next";
import { LANGS, PATHS, absoluteUrl } from "@/lib/i18n";
import { projects } from "@/lib/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths: string[] = [
    PATHS.home,
    PATHS.about,
    PATHS.services,
    PATHS.work,
    ...projects.map((p) => `${PATHS.work}/${p.slug}`),
    PATHS.process,
    PATHS.contact,
  ];
  const now = new Date();
  return paths.flatMap((p) =>
    LANGS.map((l) => ({
      url: absoluteUrl(l, p),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: p === "/" ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries([...LANGS.map((x) => [x, absoluteUrl(x, p)]), ["x-default", absoluteUrl("tr", p)]]),
      },
    })),
  );
}

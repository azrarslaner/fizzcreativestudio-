import Image from "next/image";

const SRC = {
  statue: ["/assets/studio/scrap-statue.webp", 1254, 1254],
  arrow: ["/assets/studio/scrap-arrow.webp", 1254, 1254],
  notebook: ["/assets/studio/scrap-notebook.webp", 1254, 1254],
  blob: ["/assets/studio/scrap-blob.webp", 1254, 1254],
} as const;

/** Decorative paper-collage scrap (supplied artwork, used unmodified). */
export default function Deco({ name, className = "" }: { name: keyof typeof SRC; className?: string }) {
  const [src, w, h] = SRC[name];
  return <Image className={`deco ${className}`} src={src} width={w} height={h} alt="" aria-hidden="true" sizes="(max-width: 700px) 140px, 320px" />;
}

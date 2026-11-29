import Image from "next/image";

const SRC = {
  statue: "/assets/studio/scrap-statue.webp",
  arrow: "/assets/studio/scrap-arrow.webp",
  notebook: "/assets/studio/scrap-notebook.webp",
  blob: "/assets/studio/scrap-blob.webp",
} as const;

/** Supplied collage artwork, used unmodified and marked decorative. */
export default function Deco({ name, className = "", px, sizes = "(max-width: 700px) 120px, 300px" }: { name: keyof typeof SRC; className?: string; px?: number; sizes?: string }) {
  return (
    <span className={`deco-wrap ${className}`} data-px={px} aria-hidden="true">
      <Image className="deco" src={SRC[name]} width={1254} height={1254} alt="" sizes={sizes} />
    </span>
  );
}

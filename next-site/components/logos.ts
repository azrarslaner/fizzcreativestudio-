export const LOGO: Record<string, { src: string; w: number; h: number; chip?: boolean }> = {
  "beim-agency": { src: "/assets/logos/beim.png", w: 400, h: 131, chip: true },
  "tayga-pets": { src: "/assets/logos/tayga-pets-white.png", w: 500, h: 500 },
  "mbreti-i-flokut": { src: "/assets/logos/mbreti-i-flokut.png", w: 780, h: 800 },
};

/** Per-project crop of the real screenshot (object-position + zoom about an origin). Only crops, never alters pixels. */
export const CROP: Record<string, { pos: string; z: number; o: string }> = {
  "beim-agency": { pos: "97% 50%", z: 1.35, o: "50% 70%" },
  "tayga-pets": { pos: "100% 50%", z: 1.7, o: "50% 35%" },
  "mbreti-i-flokut": { pos: "100% 50%", z: 1.45, o: "50% 45%" },
};

/**
 * Complete project card images supplied by Azra (AI-generated, 2026-11-29), used exactly as delivered.
 * Each file already contains the card title, description and button; the site only adds the link.
 */
export const CARD: Record<string, { src: string; w: number; h: number; alt: { tr: string; en: string; sq: string } }> = {
  "beim-agency": { src: "/assets/projects/cards/beim-full.webp", w: 1448, h: 1086, alt: { tr: "BEIM Agency: influencer marketing, kreatif kampanyalar ve marka iş birlikleri. Projeyi incele", en: "BEIM Agency: influencer marketing, creative campaigns and brand partnerships. View project", sq: "BEIM Agency: influencer marketing, fushata kreative dhe bashkëpunime brendesh. Shiko projektin" } },
  "tayga-pets": { src: "/assets/projects/cards/tayga-full.webp", w: 1536, h: 1024, alt: { tr: "Tayga Pets: evcil dostlar için özel tasarım, nakışlı kıyafetler. Projeyi incele", en: "Tayga Pets: custom-designed embroidered clothes for pets. View project", sq: "Tayga Pets: veshje të qëndisura të dizajnuara posaçërisht për kafshët. Shiko projektin" } },
  "mbreti-i-flokut": { src: "/assets/projects/cards/mbreti-full.webp", w: 1448, h: 1086, alt: { tr: "Mbreti i Flokut: saç ekimi ve güzellik uygulamaları alanında uzman klinik. Projeyi incele", en: "Mbreti i Flokut: clinic specialising in hair transplants and beauty treatments. View project", sq: "Mbreti i Flokut: klinikë e specializuar në transplant flokësh dhe trajtime bukurie. Shiko projektin" } },
};

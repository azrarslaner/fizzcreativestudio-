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
 * Card photos supplied by Azra (AI-generated visuals, 2026-11-29). Cropped to the photo area only:
 * the baked-in logos, like badge and card text were cropped out, and the original logo files are overlaid instead.
 */
export const CARD: Record<string, { src: string; w: number; h: number; pos: string; alt: { tr: string; en: string; sq: string } }> = {
  "beim-agency": { src: "/assets/projects/cards/beim-card.webp", w: 550, h: 464, pos: "50% 40%", alt: { tr: "Mor ışıklı bir ortamda monitörde gülümseyen içerik üreticisi", en: "A creator smiling on a camera monitor under purple lights", sq: "Një krijuese që buzëqesh në monitor nën drita vjollcë" } },
  "tayga-pets": { src: "/assets/projects/cards/tayga-card.webp", w: 895, h: 637, pos: "22% 40%", alt: { tr: "Krem renkli sweatshirt giymiş bir Cavalier köpeği", en: "A Cavalier dog wearing a cream sweatshirt", sq: "Një qen Cavalier me duks krem" } },
  "mbreti-i-flokut": { src: "/assets/projects/cards/mbreti-card.webp", w: 490, h: 600, pos: "50% 50%", alt: { tr: "Bitkiler, ahşap ışıklı panel ve krem koltuklu bekleme alanı", en: "A waiting area with plants, a lit wood panel and a cream armchair", sq: "Një hapësirë pritjeje me bimë, panel druri me dritë dhe kolltuk krem" } },
};

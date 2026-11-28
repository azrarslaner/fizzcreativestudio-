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

import next from "eslint-config-next";

const config = [
  ...next,
  {
    rules: {
      // Originals (logos, hero collage) are intentionally served as-is, untouched by the image optimizer.
      "@next/next/no-img-element": "off",
    },
  },
  { ignores: [".next/**", "node_modules/**", "references/**"] },
];

export default config;

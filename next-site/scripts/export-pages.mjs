// Builds a fully static copy of the site for GitHub Pages into ./out
// Usage: node scripts/export-pages.mjs
// The Node-only pieces (proxy.ts rewrites, /api/contact) are set aside during the export and restored afterwards.
import { cpSync, existsSync, mkdirSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

const stash = ".export-stash";
const moved = [];
const set = (p) => {
  if (!existsSync(p)) return;
  mkdirSync(stash, { recursive: true });
  renameSync(p, `${stash}/${p.replaceAll("/", "__")}`);
  moved.push(p);
};
const restore = () => {
  for (const p of moved) renameSync(`${stash}/${p.replaceAll("/", "__")}`, p);
  rmSync(stash, { recursive: true, force: true });
};

try {
  set("app/api");
  set("proxy.ts");
  rmSync(".next", { recursive: true, force: true });
  rmSync("out", { recursive: true, force: true });
  const r = spawnSync("npx", ["next", "build"], {
    stdio: "inherit",
    env: {
      ...process.env,
      STATIC_EXPORT: "1",
      NEXT_PUBLIC_FORM_ENDPOINT: process.env.NEXT_PUBLIC_FORM_ENDPOINT || "https://formsubmit.co/ajax/fizzcreativestudio@gmail.com",
    },
  });
  if (r.status !== 0) throw new Error("next build failed");
} finally {
  restore();
}

// Turkish is served from the root: copy /tr/* to /, then drop /tr
cpSync("out/tr", "out", { recursive: true, force: true });
rmSync("out/tr", { recursive: true, force: true });
// the Turkish home page is exported as tr.html: make it the site root
renameSync("out/tr.html", "out/index.html");
if (existsSync("out/tr.txt")) renameSync("out/tr.txt", "out/index.txt");
writeFileSync("out/.nojekyll", "");
if (existsSync("CNAME")) cpSync("CNAME", "out/CNAME");
console.log("Static site ready in ./out:", readdirSync("out").join(", "));

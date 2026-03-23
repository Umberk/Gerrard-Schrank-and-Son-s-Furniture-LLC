import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const asserts = path.join(root, "asserts");
const outDir = path.join(root, "public", "asserts");

const pairs = [
  ["topSofa.jpg", "hero-sofa.jpg"],
  ["topBed.jpg", "hero-bed.jpg"],
];

fs.mkdirSync(outDir, { recursive: true });

for (const [fromName, toName] of pairs) {
  const src = path.join(asserts, fromName);
  const dest = path.join(outDir, toName);
  if (!fs.existsSync(src)) {
    console.warn(`[sync-assets] skip (missing): ${fromName}`);
    continue;
  }
  fs.copyFileSync(src, dest);
  console.log(`[sync-assets] ${fromName} -> public/asserts/${toName}`);
}

// main.ts — boost-x-daily-20261201-0600 entry program (Node 22, stdlib only).
//
// Reads POSTS.json from this script's own directory, checks it is
// {"posts": [...]} holding 1-4 distinct https://x.com/jonastama7/status/<digits>
// addresses, then copies the file byte-for-byte into the output directory
// ($MAKEFUN_OUTPUT_DIR, default "out"). Exits 0. No network, deterministic.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const postsPath = join(here, "POSTS.json");

const raw = (() => {
  try {
    return readFileSync(postsPath, "utf8");
  } catch {
    console.error("POSTS.json not found next to main.ts");
    process.exit(1);
  }
})();
let data;
try {
  data = JSON.parse(raw);
} catch {
  console.error("POSTS.json is not valid JSON");
  process.exit(1);
}

if (!data || typeof data !== "object" || Array.isArray(data)) {
  console.error('POSTS.json must be an object {"posts": [...]}');
  process.exit(1);
}

const posts = data.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error("posts must be a list of 1 to 4 addresses");
  process.exit(1);
}

const pattern = /^https:\/\/x\.com\/jonastama7\/status\/[0-9]+$/;
const seen = new Set();
for (const entry of posts) {
  if (typeof entry !== "string" || !pattern.test(entry)) {
    console.error(`invalid post address: ${String(entry)}`);
    process.exit(1);
  }
  if (seen.has(entry)) {
    console.error(`duplicate post address: ${entry}`);
    process.exit(1);
  }
  seen.add(entry);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
mkdirSync(outDir, { recursive: true });
copyFileSync(postsPath, join(outDir, "POSTS.json"));

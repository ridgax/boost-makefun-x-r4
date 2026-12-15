// Boost X entry, slug boost-x-daily-20261214-2000, play makefun-pebble-vase-puppet
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
const out = process.env.MAKEFUN_OUTPUT_DIR || "out";
const data = readFileSync(join(process.env.MAKEFUN_BOT_DIR || ".", "POSTS.json"), "utf8");
const parsed = JSON.parse(data);
if (!Array.isArray(parsed.posts) || parsed.posts.length !== 4 || new Set(parsed.posts).size !== 4) throw new Error("expected 4 distinct posts");
for (const p of parsed.posts) if (!/^https:\/\/x\.com\/lucidraint\/status\/\d+$/.test(p)) throw new Error("bad post " + p);
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "POSTS.json"), data);

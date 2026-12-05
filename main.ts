import { mkdirSync, writeFileSync } from "node:fs";

const tagline =
  "0 claimed, 100% settled: Nightshift counts real x402 agent payments on-chain, corrections public.";

// Gate: UTF-8 text of 1 to 100 characters; judge brief: under fifteen words.
if (tagline.length < 1 || tagline.length > 100) {
  throw new Error(`tagline is ${tagline.length} characters, outside 1-100`);
}
if (tagline.split(/\s+/).length >= 15) {
  throw new Error("tagline must stay under fifteen words");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tagline, "utf8");

// Real-Life Patch Notes: The Comedy Changelog
// Writes one patch-note line for a bug in real life / human biology
// to /output/entry.txt (gate: UTF-8, 1-160 chars, non-whitespace).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "v2.0.3: fixed a bug where the brain replayed your most embarrassing moment from 2014 at 3am, in HD, with no skip button.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);

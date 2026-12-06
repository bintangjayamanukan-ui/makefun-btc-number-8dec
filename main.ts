// Call the Bitcoin number — make.fun bounty entry.
// Writes one Bitcoin price call for 00:00 UTC on 8 December 2026,
// plus one sentence of reasoning, to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Bitcoin trades at $46,200 at 00:00 UTC on 8 December 2026 because the 4 December flush to $42,000 liquidated leveraged longs and pushed the Fear & Greed index to 8, so forced selling exhausts and buyers defend the $42,000 low, bouncing price back toward $46,000.";

const OUT_PATH = "/output/entry.txt";

// The gate requires UTF-8 text of 1 to 280 characters, not only whitespace.
const trimmed = ENTRY.trim();
if (trimmed.length === 0) {
  throw new Error("Entry must not be only whitespace.");
}
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`Entry must be 1-280 characters, got ${ENTRY.length}.`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line of text.");
}
if (!/\$\d[\d,]*\d/.test(ENTRY)) {
  throw new Error("Entry must name a definite Bitcoin price number.");
}

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${OUT_PATH}`);

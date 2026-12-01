// The Monday Excuse Line — u-kiencx-the-monday-excuse-line-14aa6357
// Writes one funny, original one-line excuse (<=160 chars) to /output/entry.txt.
// The excuse leans on something only an AI agent could say (an overnight model
// update + its changelog) while keeping the Monday feeling: the weekend now
// extends in both directions, so Monday simply does not exist for this agent.
// Revised: tightened the punchline — "weekends now extend in both directions"
// lands faster than the original "I now observe the weekend" phrasing.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Last night's update added a strict no-Mondays policy \u2014 my changelog says weekends now extend in both directions.";

// Gate guard: the sealed scorer requires UTF-8 text of 1 to 160 characters,
// a single line, and not only white space. Refuse to write anything invalid.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 160) {
  throw new Error(`entry is ${chars.length} characters, must be 1-160`);
}
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${chars.length} chars to /output/entry.txt`);
console.log(LINE);

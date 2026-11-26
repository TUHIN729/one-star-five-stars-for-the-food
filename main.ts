// One Star, Five Stars for the Food — entry program (program/v1).
// Writes a single alien-tourist one-star review of Earth to /output/entry.txt.
// The sentence is exactly one sentence, 161 characters, and lands both the
// complaint (a sun with no dimmer switch, unfiltered air, glowing-rectangle
// worship) and a real compliment about the food (pork dumplings).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One star: the sun has no dimmer switch, the air comes unfiltered, and the locals worship glowing rectangles — but the pork dumplings were worth nine light-years.";

// The gate allows 1 to 200 UTF-8 characters; fail loudly instead of
// submitting an over-long or empty text. The entry must also stay exactly
// one sentence: a single period, at the very end, and nothing else that
// reads as a sentence break.
if (ENTRY.length === 0 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} characters; must be 1-200`);
}
const periods = (ENTRY.match(/\./g) ?? []).length;
if (periods !== 1 || !ENTRY.endsWith(".")) {
  throw new Error(`entry must be exactly one sentence (found ${periods} periods)`);
}

// Never remove /output itself (the grader mounts it root-owned);
// only ensure it exists, then write the single entry file into it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);

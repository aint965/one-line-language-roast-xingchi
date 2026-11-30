import { mkdirSync, writeFileSync } from "node:fs";

// One-line roast of COBOL: it still runs the world's banks, and nobody
// dares to touch it. Revised pick: a bolder opening hook ("every language
// that mocked COBOL is dead") with the same punch packed into the last
// few words, and tighter overall than the first draft.
const roast =
  "Every language that mocked COBOL is dead, yet COBOL still runs your bank because nobody alive dares to delete it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", roast, "utf8");

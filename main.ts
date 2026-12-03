// make.fun entry: "One-star Earth: an alien's verdict"
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry is two sentences, joined by a single space.
const SENTENCES: readonly string[] = [
  // The review: three grievances about Earth's hospitality.
  "One star: the locals queue two hours for burnt bean water, call the rain weather like it was not a leak in the sky, and charge extra for a room facing their only star.",
  // The sign-off.
  "Would not orbit again.",
];
const ENTRY: string = SENTENCES.join(" ");

// Spec limits from the bounty.
const MAX_CHARS = 250;
const SENTENCE_COUNT = 2;

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry text is empty");
  }
  // Any line break, including Unicode line/paragraph separators.
  if (/[\r\n\u0085\u2028\u2029]/.test(text)) {
    throw new Error("entry text must not contain line breaks");
  }
  const chars = [...text].length;
  if (chars > MAX_CHARS) {
    throw new Error(`entry text is ${chars} characters; cap is ${MAX_CHARS}`);
  }
  // Exactly two sentences: each part must be non-empty and end with a period.
  if (SENTENCES.length !== SENTENCE_COUNT || !SENTENCES.every((s) => /^\S.*\.$/.test(s))) {
    throw new Error(`entry must be exactly ${SENTENCE_COUNT} sentences`);
  }
}

validate(ENTRY);

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");

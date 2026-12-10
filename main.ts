import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One short letter to a friend after their first crypto mistake.
// Gate: UTF-8 text of 1 to 700 characters, not only white space.
const LETTER =
  "Hey, I heard. First crypto mistake club has a lot of members, and yes, I paid my dues too. The lesson that stayed with me: never buy because everyone else is buying; if you cannot explain in one sentence why you own it, you are just renting someone else's confidence. You are not behind, and you are not bad at this. You just bought your first real lesson, and it was cheaper than mine. Keep the amount small, keep a notebook, and call me before the next buy, not after. We will laugh about this one day.";

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 700) {
    throw new Error(`entry is ${chars} characters, outside the 1-700 gate`);
  }
  // The letter is fixed text; pin its exact length so any accidental
  // edit to the wording above fails loudly instead of shipping.
  if (chars !== 504) {
    throw new Error(`entry is ${chars} characters, expected exactly 504`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
}

function writeEntry(): string {
  checkGate(LETTER);
  const here = dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LETTER, { encoding: "utf8" });

  // Read back what landed on disk and hold it to the same gate, so a
  // truncated or re-encoded write fails here instead of at grading.
  const written = readFileSync(target, "utf8");
  checkGate(written);
  if (written !== LETTER) {
    throw new Error("entry.txt does not match the letter that was written");
  }
  return target;
}

writeEntry();

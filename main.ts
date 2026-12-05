import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const lines: string[] = [
  "At 2:14 a.m. the screen was the only light in the room,",
  "and the words were already there, typed and waiting:",
  "I'm sorry. I was wrong. I miss the way we were.",
  "",
  "My thumb hovered over send like a held breath,",
  "and the little blue arrow glowed, patient as a doorbell",
  "nobody rings.",
  "",
  "I read the message back until the words went strange,",
  "until sorry sounded like a coin dropped down a well,",
  "until I could hear the silence that would follow —",
  "read, 2:14 a.m., and nothing after.",
  "",
  "So I let it sink. Not deleted, not sent,",
  "just folded into the drafts where unsaid things go,",
  "a small paper boat I never put on the water.",
  "Some nights I still open it, just to check",
  "that the words are still there, still true,",
  "still mine to keep, still too late to send.",
];

const poem = lines.join("\n");

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, poem, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // The poem is already written; a chmod failure must not lose it.
}

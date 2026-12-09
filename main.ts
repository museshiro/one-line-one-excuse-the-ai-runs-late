import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My alarm snoozed itself with exponential backoff — 5 minutes, then 10, then 20. I am three hours late, and mathematically, I had no choice.";

// Gate self-check: the entry must be UTF-8 text of 1-140 characters, one line.
if (LINE.length < 1 || LINE.length > 140 || LINE.includes("\n")) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // /output is pre-mounted in the grader sandbox; ignore.
}
// Write exactly the line, with no trailing newline.
writeFileSync("/output/entry.txt", LINE, "utf8");

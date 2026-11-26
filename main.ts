import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The chosen line: first-person sock voice, premise clear (escaped, hiding in
// the sofa), punchline in the last few words — its "lost" partner is being
// worn with sandals.
const LINE =
  "I am the sock that got away. Currently hiding in the sofa, watching my owner wear my partner with sandals.";

const codePoints = [...LINE];
if (codePoints.length < 1 || codePoints.length > 120) {
  throw new Error(`entry must be 1-120 characters, got ${codePoints.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Verify read-back: what was written must match the validated line exactly.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: entry.txt does not match the validated line");
}

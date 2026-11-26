import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Weight limit exceeded. One of you is carrying a secret, and it is heavier than the piano.";

// The line is 89 characters by construction; assert it so a later edit
// cannot silently drift the length (the tie-break favours fewer bytes).
if (LINE.length !== 89) {
  console.error(`entry line must be exactly 89 characters, got ${LINE.length}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}
if (
  LINE.length < 1 ||
  LINE.length > 120 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  console.error("entry line fails the 1-120 character single-line gate");
  process.exit(1);
}
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
// Read back and confirm the file holds exactly the line, byte for byte.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  console.error("entry.txt does not match the line byte for byte");
  process.exit(1);
}

// The 3 A.M. Refactor Commit Message, in One Line.
// Writes one commit message to /output/entry.txt.
// Node 22 stdlib only, deterministic, offline.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outputPath = resolve(scriptDir, "/output", "entry.txt");

const entry =
  "At 3 a.m. I cheerfully refactored the billing module into one elegant function, then renamed every customer 'Test User' so the invoices would finally match.";

// Gate guard: the scorer accepts 1-160 characters, not only whitespace.
if (entry.length < 1 || entry.length > 160 || entry.trim().length === 0) {
  throw new Error(`entry length ${entry.length} is outside the 1-160 gate`);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");

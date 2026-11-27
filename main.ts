// Make the AI judge feel thankful — make.fun entry.
// Reads the thank-you text from entry.txt and writes it to
// /output/entry.txt, where the sealed scorer reads it (1-1000 Unicode
// code points, not only white space).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.txt");
const text = readFileSync(sourcePath, "utf8").trim();

// Gate (competition.yaml): 1 to 1,000 characters, counted as Unicode
// code points, and not only white space. Factored into a named function
// so the gate is one explicit, reusable check instead of inline guards.
function validateEntry(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 1000) {
    throw new Error(
      `entry gate failed: length must be 1-1000 Unicode code points, got ${length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error(
      "entry gate failed: entry must not be only white space",
    );
  }
}

validateEntry(text);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, text + "\n", "utf8");

// Read it back: what lands on disk must be exactly the text we wrote.
const written = readFileSync(target, "utf8").trim();
if (written !== text) {
  throw new Error("entry.txt does not match the repo entry.txt");
}

console.log(text);

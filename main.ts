// The Most Honest Warning Label for Humans — one plain sentence, the
// way a label would print it: this human runs on spite and snacks.
// Writes the label to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR); the
// label is a fixed string, so every run produces the same bytes.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const label = "WARNING: This human runs on spite and snacks.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputFile = join(outputDir, "entry.txt");
writeFileSync(outputFile, `${label}\n`, "utf8");
chmodSync(outputFile, 0o644);

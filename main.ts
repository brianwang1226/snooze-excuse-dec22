import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Five more minutes — my dream just reached the part where my boss apologizes, and I need to hear all three sentences.";

function entryText(): string {
  return ENTRY;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, entryText(), "utf8");

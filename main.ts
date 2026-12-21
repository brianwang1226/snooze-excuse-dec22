import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Five more minutes — my dream just reached the part where my boss apologizes, and I need to hear all three sentences.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

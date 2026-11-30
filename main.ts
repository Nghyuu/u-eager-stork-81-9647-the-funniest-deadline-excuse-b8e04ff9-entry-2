import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I hit send at 11:59, but the lift doors shut on my laptop and it emailed my boss a photo of my shoes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // Best effort only; never fail the run over a chmod.
}

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "The battery and I had a deal: it fakes one percent, I fake working. We both lied.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
process.stdout.write(line + "\n");

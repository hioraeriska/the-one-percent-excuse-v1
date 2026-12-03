import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Output contract: entry.txt holds exactly one line (81 chars, no trailing
// newline). The line is written verbatim — no added newline, no trimming —
// so repeated runs are byte-identical and the entry stays as small as
// possible, which matters on an exact-score tie-break.
const line =
  "The battery and I had a deal: it fakes one percent, I fake working. We both lied.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
process.stdout.write(line + "\n");

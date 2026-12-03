import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original sentence about a night market, written for the
// "One Good Line: The Night Market" bounty on make.fun.
const line =
  "The last stallholder folds his awning over cold burners while woodsmoke drifts through the lantern light and the cleaners' brooms sweep the night's bargains into one grey pile.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");

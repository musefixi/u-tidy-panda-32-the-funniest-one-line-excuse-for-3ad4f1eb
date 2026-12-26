import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line excuse: cat in the warm shoe, meeting delayed.
const entry: string =
  "Sorry I'm late — my cat claimed my warm shoe as a throne, stared me down like the meeting could wait, and I wasn't brave enough to negotiate with royalty.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);

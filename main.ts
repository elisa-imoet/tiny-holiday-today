// Name a Tiny Holiday for Today: writes the invented holiday.
// Gate-checked at 93/140 characters; keep the holiday text verbatim.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const holiday =
  "Pocket Census Day: Empty one pocket, line up everything inside, and crown the strangest find.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), holiday + "\n", "utf8");
console.log(holiday);

// Name a Tiny Holiday for Today: writes the invented holiday.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const holiday =
  "Pocket Census Day: Empty one pocket, line up everything inside, and crown the strangest find.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), holiday + "\n", "utf8");
console.log(holiday);

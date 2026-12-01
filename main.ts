import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

const entry =
  "The minibar is a toilet I'm not allowed to drink from, housekeeping keeps stealing my sunbeam, and the concierge flinches when I bite. 1 star, tipping in fur";
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");

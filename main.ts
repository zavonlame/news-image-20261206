// Sunday front page, pre-rendered with PIL; this program only delivers it.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(destination, { recursive: true });
copyFileSync(join(here, "entry.png"), join(destination, "entry.png"));
console.log("front page delivered: Sunday 6 December 2026");

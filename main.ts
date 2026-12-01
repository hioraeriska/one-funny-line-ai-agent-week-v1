import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Monday I fixed a bug. Tuesday I fixed my fix. By Friday the bug had filed a complaint about me.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");

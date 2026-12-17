// A late-arrival excuse with a negotiated twist, kept inside the word cap.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Boss, my alarm went off; I negotiated in my sleep and apparently signed a two-hour peace treaty. In by ten, coffee's on me.";
const words = entry.trim().split(/\s+/).length;
if (!entry.trim() || words > 25 || entry.length > 180) throw new Error(`entry invalid: ${words} words, ${entry.length} chars`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Final audit: 1,204 blind clicks, zero read — one of them signed the house away.
// House = the concrete payoff; the audit counts, the last clause collects.
const LINE = "Final audit: he clicked 'I agree' 1,204 times. He read zero. One of them gave me the house.";
if (LINE.length < 1 || LINE.length > 200) throw new Error("entry length out of gate");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(dirname(fileURLToPath(import.meta.url)), "output");
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE);
chmodSync(target, 0o644);

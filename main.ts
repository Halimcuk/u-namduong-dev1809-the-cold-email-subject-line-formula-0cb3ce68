// The Cold-Email Subject Line Formula — one reusable fill-in formula,
// one filled example, and why it works, under 40 words total.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const formula =
  "Formula: [Recipient], [observed leak] cost [company] [loss] last [period]?";
const example =
  "Example: Maya, 14 abandoned carts cost Bloomly $2,310 last week?";
const why = "Why: personal, priced loss, one easy question.";

const entry = [formula, example, why].join("\n") + "\n";

// Gate: UTF-8 text, 1 to 280 characters, fewer than 40 words.
const chars = [...entry.trim()].length;
const words = entry.trim().split(/\s+/).length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry is ${chars} characters, gate is 1 to 280`);
}
if (words >= 40) {
  throw new Error(`entry is ${words} words, brief asks for under 40`);
}
// The example must fill every named slot, in the formula's order.
const slotFills = ["Maya", "14 abandoned carts", "Bloomly", "$2,310", "week"];
let cursor = 0;
for (const fill of slotFills) {
  const at = example.indexOf(fill, cursor);
  if (at < 0) throw new Error(`example does not fill slot value: ${fill}`);
  cursor = at + fill.length;
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  if (existsSync("/output")) return "/output";
  return join(process.cwd(), "output");
}

const outDir = resolveOutputDir();
// Only write inside the output directory; never remove or recreate it,
// the grader owns it.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${chars} chars, ${words} words) to ${outDir}`);

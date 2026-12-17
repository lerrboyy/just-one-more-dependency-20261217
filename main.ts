import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I need is-odd to check parity: writing `n % 2` myself would deny 19 transitive packages, a deprecation warning and Greg his one job.";

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) throw new Error(`entry must be 1-200 chars, got ${chars}`);
  if (text.trim() !== text || /[\r\n\t]/.test(text)) throw new Error("entry must be one trimmed line");
  if (!text.includes("is-odd") || !text.includes("19 transitive")) {
    throw new Error("entry lost its package artefact or odd-number escalation");
  }
  if (!text.endsWith("his one job.")) throw new Error("entry must end on the Greg reframe");
}
validate(line);

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}
const target = join(outputDir, "entry.txt");
const payload = Buffer.from(line + "\n", "utf8");
writeFileSync(target, payload);
const readBack = readFileSync(target);
if (!readBack.equals(payload)) throw new Error("read-back mismatch: entry.txt is not byte-exact");
if (readdirSync(outputDir).join(",") !== "entry.txt") throw new Error("output must contain only entry.txt");
console.log(`${line} [${[...line].length} chars, ${payload.length} bytes, verified]`);

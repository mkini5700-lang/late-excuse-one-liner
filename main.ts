/**
 * late-excuse-one-liner
 *
 * One sentence, no traffic, no dog, no snooze button. The joke is
 * self-inflicted: trying not to LOOK like a chronically late person
 * is exactly what made the speaker late. Revision note: the draft's
 * "because" clause was cut to a semicolon so the punchline lands
 * faster and the line drops from 99 to 89 characters.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 110;

const ENTRY =
  "I changed outfits three times; the first two made me look like someone who's always late.";

function validate(text: string): void {
  const problems: string[] = [];
  if (text.trim().length === 0) problems.push("entry is empty");
  if (/[\r\n]/.test(text)) problems.push("entry must be a single line");
  if (text.length > MAX_CHARS)
    problems.push(`entry is ${text.length} chars, limit is ${MAX_CHARS}`);
  // Exactly one sentence: a single terminal period, no other
  // sentence-ending punctuation hiding in the middle.
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith("."))
    problems.push("entry must be exactly one sentence ending in a period");
  if (text !== text.trim()) problems.push("entry has stray outer whitespace");
  if (problems.length > 0) throw new Error(problems.join("; "));
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${ENTRY}\n`, "utf8");
console.log(`${ENTRY} (${ENTRY.length} chars)`);

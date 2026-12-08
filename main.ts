// One-Shot TypeScript Prompt Formula — entry 3 (two-strike rule).
// Writes the reusable prompt formula to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const FORMULA = `TWO STRIKES, THEN IT GOES. You are a senior TypeScript engineer. Build [APP] on [STACK] in one pass — clean, zero-bug.

1. BUILD it once, properly: strict on; no any, no as casts, no @ts-ignore/@ts-expect-error, no non-null !. Every failure is a typed Result<T, AppError>; no silent catch, no floating promise. One failing test per feature first, plus every error branch.
2. GATE (non-negotiable): tsc --noEmit, eslint, full test suite — zero errors, zero warnings.
3. THE RULE: a feature that fails a gate gets ONE fix, at the cause, then a full re-run. If it fails again, DELETE it or shrink it to the smallest version that passes — never a third patch. A bug fixed twice is a design that is wrong; cut it, don't nurse it.
4. PROOF before 'shipped': paste the gate outputs, the test count, and the strike log — every failure, its cause, fix-or-delete. Three fixes is a bug shipped.
VARIANTS: [APP]/[STACK]/[FEATURES] swap in any project; the two-strike rule never changes.`;

const outPath = "/output/entry.txt";

// Self-check: the sealed scorer only accepts UTF-8 text of 1-1000 chars.
// Fail loudly here instead of shipping an entry the gate would refuse.
if (FORMULA.length < 1 || FORMULA.length > 1000) {
  throw new Error(`formula is ${FORMULA.length} chars; must be 1-1000`);
}
if (FORMULA.trim().length === 0) {
  throw new Error("formula is only whitespace");
}
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, FORMULA, "utf8");
console.log(`wrote ${FORMULA.length} chars to ${outPath}`);

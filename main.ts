// One Line, Anyone: Advice for a Fresh Start
// Entry: a single sentence of advice for someone starting over (<= 120 chars).
import { writeFileSync, mkdirSync, chmodSync } from "node:fs";

const ENTRY =
  "Make today small: one drawer, one meal, one walk — a life is rebuilt at that size.";

function checkGateLimits(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 120) {
    throw new Error(`entry length ${chars.length} outside 1..120`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  for (let i = 0; i < chars.length; i++) {
    const code = chars[i].codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      throw new Error(`control character at index ${i}`);
    }
  }
}

function main(): void {
  checkGateLimits(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = `${outDir}/entry.txt`;
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  chmodSync(outPath, 0o644);
}

main();

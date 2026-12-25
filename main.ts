import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { SENTENCE } from "./sentence.ts";

const outputPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

export function validate(text: string): void {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${text.length}`);
  }
}

function main(): void {
  validate(SENTENCE);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, SENTENCE + "\n", "utf8");
  console.log(SENTENCE);
  console.log(`length: ${SENTENCE.length}`);
}

main();
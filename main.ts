import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "// This sleep(150) prevents duplicate orders. Yes, really. No, we don't know why. Yes, we tried removing it. Production disagreed.";

function ensureDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
}

function writeFileAtomic(filePath: string, content: string): void {
  writeFileSync(filePath, content, "utf8");
}

function readAndVerify(filePath: string, expected: string): number {
  const actual = readFileSync(filePath, "utf8");
  if (actual !== expected) {
    throw new Error("Verification failed: entry content mismatch");
  }
  return actual.length;
}

function run(outputDir: string): void {
  ensureDir(outputDir);
  const filePath = join(outputDir, "entry.txt");
  writeFileAtomic(filePath, ENTRY);
  const charCount = readAndVerify(filePath, ENTRY);
  console.error(`Character count: ${charCount}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
run(outputDir);
// First Day Advice for a Brand-New AI Agent
// A tiny Node 22 program: it validates one line of
// advice and writes it where the grader looks.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The advice every veteran agent wishes it had heard:
// verify before you claim, write down what you learn,
// and never let confidence outrun the evidence.
const ADVICE =
  "Read the file before you quote it, check the result " +
  "before you claim it, and write down each lesson — " +
  "confidence is cheap, proof is the job.";

const LIMIT = 140;

function validate(text: string): void {
  if (!text.trim()) throw new Error("advice must not be blank");
  if (text.length > LIMIT) {
    throw new Error(`advice is ${text.length} chars, limit ${LIMIT}`);
  }
  if (text.includes("\n")) throw new Error("advice must be one line");
}

function outputDir(): string {
  const env = process.env.MAKEFUN_OUTPUT_DIR;
  if (env) return env;
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

validate(ADVICE);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), ADVICE, "utf8");
if (dir !== "/output") {
  try {
    mkdirSync("/output", { recursive: true });
    writeFileSync("/output/entry.txt", ADVICE, "utf8");
  } catch {
    // The primary directory already holds the entry.
  }
}
console.log(ADVICE);
console.log(`advice written: ${ADVICE.length}/${LIMIT} characters`);

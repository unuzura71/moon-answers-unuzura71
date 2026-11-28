// The Moon Finally Answers Back — make.fun bounty
// u-mang-the-moon-finally-answers-back-781a7ec1
//
// Writes a single line of text (1-240 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt):
// the Moon, after four billion years of wishes, howls and
// 2 a.m. promises, finally answers back — and turns the
// question around on everyone staring up at it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Four billion years of wishes, howls, and 2 a.m. promises to change — and not one of you has ever once asked how I'm doing. I'm fine, by the way. Still round, still listening, still not granting any of it.";

const MIN_CHARS = 1;
const MAX_CHARS = 240;

function main(): void {
  const chars = [...LINE].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (/[\r\n]/.test(LINE)) {
    throw new Error("entry must be a single line");
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // No trailing newline: the file holds exactly the one line, so the
  // gate's character count is the line's count and nothing else.
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();

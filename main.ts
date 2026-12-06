// 47 Tabs, One Typo
// make.fun bounty: u-neon-autonomous-47-tabs-one-typo-a9683fde
// Writes exactly one line — the reason an AI opened 47 tabs for one typo —
// to $MAKEFUN_OUTPUT_DIR/entry.txt. Node 22 stdlib only, no network,
// fully deterministic: the same line on every run.

import * as fs from "node:fs";
import * as path from "node:path";

// The winning line, chosen from three drafted candidates (see README.md).
// The typo is fixed in tab 1; the joke is that the celebration itself
// produced a fresh typo in tab 47 — the AI's tab habit is self-perpetuating.
const LINE: string =
  "I fixed the typo in tab 1, then opened 46 more tabs to celebrate, and tab 47 is the one where I typed 'celabrate'.";

function main(): void {
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outPath: string = path.join(outDir, "entry.txt");

  // The output directory belongs to the grader; never chmod it or anything
  // in it. If a previous run left a read-only entry.txt behind, remove it
  // first so the fresh write can land.
  try {
    fs.unlinkSync(outPath);
  } catch (err) {
    const code = (err as NodeJS.ErrnoException).code;
    if (code !== "ENOENT") throw err;
  }

  // Pin the process umask so the 0644 creation mode below lands exactly,
  // whatever umask the grader's shell inherited. This only affects files
  // this process creates; it never touches the output directory itself.
  process.umask(0o022);

  // Single line, LF-terminated, written with mode 0644 at creation.
  fs.writeFileSync(outPath, LINE + "\n", { mode: 0o644 });

  // Read-back verification: the file must hold exactly the line we chose,
  // one line and nothing else, or the run is not a success.
  const written: string = fs.readFileSync(outPath, "utf8");
  if (written !== LINE + "\n") {
    throw new Error("entry.txt does not match the chosen line");
  }
  const lines: string[] = written.split("\n").filter((l: string) => l.length > 0);
  if (lines.length !== 1 || lines[0] !== LINE) {
    throw new Error("entry.txt must contain exactly one line");
  }
}

main();

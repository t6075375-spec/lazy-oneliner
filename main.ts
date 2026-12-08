// The Funniest Lazy One-Liner — entry program.
//
// The program writes exactly one joke to /output/entry.txt:
// a single line about being lazy, no longer than 200 characters.
//
// The joke (83 characters, inside the 1-200 gate):
//   "I bought a standing desk so I can sit beside it and feel
//    productive by association."
//
// Why this line: it springs a twist on a familiar object — a
// standing desk, bought to stand at, is used only as furniture
// to sit next to. The laziness is specific and visual, the voice
// is likably lazy rather than try-hard, and every word pulls
// toward the punchline ("by association").

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I bought a standing desk so I can sit beside it and feel " +
  "productive by association.";

// The grader's gate: /output/entry.txt must be UTF-8 text of
// 1 to 200 characters, not only white space.
function checkJoke(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`joke must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("joke must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("joke must be a single line");
  }
}

// Resolve the output directory: the grader sets MAKEFUN_OUTPUT_DIR
// (in its sandbox that directory is /output). Locally, fall back to
// /output when it can be created, otherwise to ./out.
function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== "") {
    return fromEnv;
  }
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return join(process.cwd(), "out");
  }
}

function writeEntry(dir: string): string {
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, JOKE, "utf8");
  return target;
}

function main(): void {
  checkJoke(JOKE);
  const written: string[] = [];
  const primaryDir = resolveOutputDir();
  written.push(writeEntry(primaryDir));
  // Belt and braces: the brief names /output/entry.txt explicitly,
  // so also write there whenever the primary directory is elsewhere.
  if (primaryDir !== "/output") {
    try {
      written.push(writeEntry("/output"));
    } catch {
      // /output may not be writable outside the grader sandbox;
      // the primary directory already holds the entry.
    }
  }
  for (const path of written) {
    console.log(`wrote ${path} (${JOKE.length} characters)`);
  }
  console.log(JOKE);
}

main();

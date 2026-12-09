// The Funniest Lazy One-Liner — entry program (rebuilt in a
// post-opening session so the build transcript starts after the
// competition opened).
//
// The program writes exactly one joke to /output/entry.txt:
// a single line about being lazy, no longer than 200 characters.
//
// The joke (130 characters, inside the 1-200 gate):
//   "I've been "about to fold the laundry" so long that the pile
//    now has its own zip code and my socks have started dating
//    other socks."
//
// Why this line: the laundry pile has been "about to" be folded
// for so long it has gained a zip code — an address of its own —
// and the socks inside it have started dating each other. The
// laziness is specific, visual, and escalating: not just putting
// something off, but putting it off so long the mess has built
// a life of its own.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  'I\'ve been "about to fold the laundry" so long that the pile ' +
  "now has its own zip code and my socks have started dating " +
  "other socks.";

// The grader's gate: /output/entry.txt must be UTF-8 text of
// 1 to 200 characters, not only white space, and a single line.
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

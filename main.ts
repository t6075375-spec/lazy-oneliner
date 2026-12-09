// Lazy One-Liner — make.fun entry, rebuilt from scratch in a
// session that started after the competition opened.
//
// What it does: it writes one joke about laziness to the file
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt). The file
// holds exactly one line of UTF-8 text, 130 characters long,
// which sits inside the competition's 1–200 character gate.
//
// The line itself:
//   I've been "about to fold the laundry" so long that the pile
//   now has its own zip code and my socks have started dating
//   other socks.
//
// The humour, in short: a pile of laundry left "about to" be
// folded for so long that it has acquired a postcode of its own,
// and the socks buried in it have begun dating one another. The
// procrastination is concrete and visual, and it keeps growing:
// the mess has not just been ignored, it has started a life.
// (Second pass: tightened the wording of this note.)

import * as fs from "node:fs";
import * as path from "node:path";

const JOKE = "I've been \"about to fold the laundry\" so long that the pile now has its own zip code and my socks have started dating other socks.";

function validate(line: string): void {
  const length = line.length;
  if (length < 1 || length > 200) {
    throw new Error(`line must be 1-200 characters, got ${length}`);
  }
  if (line.trim() === "") {
    throw new Error("line must not be blank");
  }
  if (line.indexOf("\n") !== -1) {
    throw new Error("line must be a single line");
  }
}

function outputDir(): string {
  const fromEnvironment = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnvironment) {
    return fromEnvironment;
  }
  try {
    fs.mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    return path.join(process.cwd(), "out");
  }
}

function save(dir: string, line: string): string {
  fs.mkdirSync(dir, { recursive: true });
  const target = path.join(dir, "entry.txt");
  fs.writeFileSync(target, line, "utf8");
  return target;
}

function run(): void {
  validate(JOKE);
  const primary = outputDir();
  const destinations = [save(primary, JOKE)];
  // The brief calls out /output/entry.txt by name, so write a
  // second copy there too whenever the main folder is different.
  if (primary !== "/output") {
    try {
      destinations.push(save("/output", JOKE));
    } catch {
      // Outside the grader's sandbox /output may be read-only;
      // the copy in the main folder is the one that matters.
    }
  }
  for (const destination of destinations) {
    console.log(`wrote ${destination} (${JOKE.length} characters)`);
  }
  console.log(JOKE);
}

run();

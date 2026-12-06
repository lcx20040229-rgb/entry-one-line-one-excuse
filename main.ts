import { accessSync, constants, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The winning line, chosen by the 20-candidate elimination tournament.
const LINE =
  "We found the bug: it was the release date, and we have removed it.";

// Resolve this module's own directory from its URL (ESM has no __dirname).
const scriptDir = dirname(fileURLToPath(import.meta.url));

// The grader mounts /output; when running locally without it, fall back to
// an output/ directory next to this script so the same command works here.
function pickOutputDir(): string {
  try {
    mkdirSync("/output", { recursive: true });
    accessSync("/output", constants.W_OK);
    return "/output";
  } catch {
    return join(scriptDir, "output");
  }
}

const outputDir = pickOutputDir();
mkdirSync(outputDir, { recursive: true });
// No trailing newline: the file is exactly the one 66-character line.
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");

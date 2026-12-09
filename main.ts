// One line for the log a tired engineer reads at 5 PM on a Friday:
// what broke, that it is undone, and permission to leave.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "fix(checkout): revert 4:58 config double-charging cards; go home";

if (line.length < 1 || line.length > 100) {
  throw new Error(`commit line must be 1-100 characters, got ${line.length}`);
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  const here = dirname(fileURLToPath(import.meta.url));
  writeFileSync(join(here, "entry.txt"), line + "\n", "utf8");
}

console.log(line);

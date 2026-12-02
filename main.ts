// Adulthood, Reviewed in One Sentence — one-line product review entry.
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE = "Would not recommend: you pay rent to sleep somewhere you barely are, and the warranty expired the day you turned eighteen.";

const scriptDir = dirname(fileURLToPath(import.meta.url));

function resolveOutputPath(): string {
  if (process.env.MAKEFUN_OUTPUT_DIR) return join(process.env.MAKEFUN_OUTPUT_DIR, "entry.txt");
  if (process.env.OUTPUT_PATH) return process.env.OUTPUT_PATH;
  const arg = process.argv[2];
  if (arg) {
    if (existsSync(arg) && statSync(arg).isDirectory()) return join(arg, "entry.txt");
    if (existsSync(arg)) return arg;
    if (isAbsolute(arg)) return arg;
    return join(process.cwd(), arg);
  }
  return "/output/entry.txt";
}

const out = resolveOutputPath();
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE, "utf8");

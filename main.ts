// A one-line product-review entry about adulthood.
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SENTENCE =
  "Would not recommend: you pay rent to sleep somewhere you barely are, and the warranty expired the day you turned eighteen.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

function resolveOutputPath(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir) {
    return join(envDir, "entry.txt");
  }

  const envPath = process.env.OUTPUT_PATH;
  if (envPath) {
    return envPath;
  }

  const arg = process.argv[2];
  if (arg) {
    if (existsSync(arg)) {
      if (statSync(arg).isDirectory()) {
        return join(arg, "entry.txt");
      }
      return arg;
    }
    if (isAbsolute(arg)) {
      return arg;
    }
    return resolve(process.cwd(), arg);
  }

  return "/output/entry.txt";
}

const outputPath = resolveOutputPath();
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, SENTENCE, "utf8");

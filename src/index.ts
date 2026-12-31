import { readFileSync } from "node:fs";
const target = process.argv[2];
if (!target) process.exit(1);
const lines = readFileSync(target, "utf8").split("\n");
for (const [i, line] of lines.entries()) {
  if (line.includes("unsafe-inline")) {
    process.stdout.write(`@@ -${i + 1} +${i + 1} @@\n-${line}\n+${line.replace("unsafe-inline", "'none'")}\n`);
  }
}
// Fails the build if unfilled template placeholders such as {{CASE_STUDY_RESULT}}
// are left in page code, so they can never ship to the live site again.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const ROOTS = ["app", "components", "lib"];
const EXTENSIONS = new Set([".ts", ".tsx", ".js", ".jsx", ".md", ".mdx", ".json"]);
const PLACEHOLDER = /\{\{[A-Z0-9_]+\}\}/g;

const hits = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const stats = statSync(path);
    if (stats.isDirectory()) {
      walk(path);
    } else if (EXTENSIONS.has(extname(name))) {
      readFileSync(path, "utf8")
        .split("\n")
        .forEach((line, index) => {
          const found = line.match(PLACEHOLDER);
          if (found) hits.push(`${path}:${index + 1}  ${found.join(", ")}`);
        });
    }
  }
}

ROOTS.forEach(walk);

if (hits.length > 0) {
  console.error("\nUnfilled placeholders found. Replace them with real values or remove them:\n");
  hits.forEach((hit) => console.error(`  ${hit}`));
  console.error("");
  process.exit(1);
}

console.log("Placeholder check passed.");

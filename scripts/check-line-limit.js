const fs = require("fs");
const path = require("path");

const MAX_LINES = 350;
const SRC_DIR = path.resolve(__dirname, "..", "src");
const EXTENSIONS = new Set([".ts", ".tsx", ".css", ".json"]);

function walk(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath, results);
    } else if (EXTENSIONS.has(path.extname(entry.name))) {
      results.push(fullPath);
    }
  }
  return results;
}

const files = walk(SRC_DIR);
const offenders = [];

for (const file of files) {
  const content = fs.readFileSync(file, "utf8");
  const lines = content.length === 0 ? 0 : content.split(/\r?\n/).length;
  if (lines > MAX_LINES) {
    offenders.push({
      file: path.relative(path.resolve(__dirname, ".."), file),
      lines,
    });
  }
}

if (offenders.length > 0) {
  console.error(`Line limit check FAILED (max ${MAX_LINES} lines per file):`);
  for (const item of offenders) {
    console.error(`  ${item.file}: ${item.lines} lines`);
  }
  process.exit(1);
}

console.log(`Line limit check PASSED: ${files.length} files all <= ${MAX_LINES} lines.`);

import fs from "node:fs";

function readJsonFile(filePath: string): Record<string, string> {
  if (!fs.existsSync(filePath)) {
    console.error(`File not found: ${filePath}`);
    process.exit(1);
  }

  const raw = fs.readFileSync(filePath, "utf-8");

  try {
    return JSON.parse(raw);
  } catch {
    console.error(`Invalid JSON file: ${filePath}`);
    process.exit(1);
  }
}

export function locCheck(baseFile: string, targetFile: string): void {
  const base = readJsonFile(baseFile);
  const target = readJsonFile(targetFile);

  const baseKeys = Object.keys(base);
  const targetKeys = Object.keys(target);

  const missingKeys = baseKeys.filter((key) => !targetKeys.includes(key));
  const extraKeys = targetKeys.filter((key) => !baseKeys.includes(key));

  if (missingKeys.length === 0 && extraKeys.length === 0) {
    console.log("Localization check passed. Keys match.");
    return;
  }

  if (missingKeys.length > 0) {
    console.log("Missing keys in target file:");
    for (const key of missingKeys) {
      console.log(`- ${key}`);
    }
  }

  if (extraKeys.length > 0) {
    console.log("Extra keys in target file:");
    for (const key of extraKeys) {
      console.log(`- ${key}`);
    }
  }

  process.exit(1);
}
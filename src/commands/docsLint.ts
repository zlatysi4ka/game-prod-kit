import fs from "node:fs";

const requiredSections = [
  "Overview",
  "Core Loop",
  "Controls",
  "Mechanics",
  "UI/UX",
  "Art Requirements",
  "Sound Requirements",
  "Localization",
  "QA Notes",
  "Release Criteria"
];

export function docsLint(filePath: string): void {
  if (!fs.existsSync(filePath)) {
    console.error(`File not found: ${filePath}`);
    process.exit(1);
  }

  const content = fs.readFileSync(filePath, "utf-8");

  const missingSections = requiredSections.filter((section) => {
    return !content.includes(`# ${section}`) && !content.includes(`## ${section}`);
  });

  if (missingSections.length === 0) {
    console.log("Docs lint passed. All required sections are present.");
    return;
  }

  console.log("Docs lint found missing sections:");
  for (const section of missingSections) {
    console.log(`- ${section}`);
  }

  process.exit(1);
}
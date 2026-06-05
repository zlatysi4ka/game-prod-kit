#!/usr/bin/env node

import { Command } from "commander";
import { docsLint } from "./commands/docsLint.js";
import { locCheck } from "./commands/locCheck.js";
import { releaseCheck } from "./commands/releaseCheck.js";

const program = new Command();

program
  .name("game-prod-kit")
  .description("A lightweight production toolkit for indie game teams.")
  .version("0.1.0");

program
  .command("docs-lint")
  .description("Check whether a game design document contains required sections.")
  .argument("<file>", "Path to the markdown document")
  .action(docsLint);

program
  .command("loc-check")
  .description("Compare localization JSON files and detect missing keys.")
  .argument("<baseFile>", "Base localization file, for example en.json")
  .argument("<targetFile>", "Target localization file, for example ru.json")
  .action(locCheck);

program
  .command("release-check")
  .description("Print a simple release checklist for game projects.")
  .action(releaseCheck);

program.parse(process.argv);
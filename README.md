# Game Prod Kit

Game Prod Kit is a lightweight open-source CLI toolkit for indie game teams.

It helps small teams keep production files consistent before release:

- lint game design documents;
- validate localization files;
- generate release checklists;
- reduce repetitive production work.

The project is designed for indie teams that do not have dedicated producers, tools engineers, or internal pipeline systems.

## Features

### Docs Lint

Checks whether a game design document contains required production sections.

```bash
game-prod-kit docs-lint ./examples/sample-game/docs/gdd.md
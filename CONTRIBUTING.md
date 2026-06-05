# Contributing

Thank you for your interest in contributing to Game Prod Kit.

Game Prod Kit is an early-stage open-source CLI toolkit for indie game production workflows.

## Ways to contribute

You can help by:

- reporting bugs;
- suggesting new checks;
- improving documentation;
- adding examples;
- adding tests;
- improving CLI output.

## Development

Install dependencies:

```bash
npm install
```

Run the CLI locally:

```bash
npm run dev -- release-check
npm run dev -- docs-lint ./examples/sample-game/docs/gdd.md
npm run dev -- loc-check ./examples/sample-game/locales/en.json ./examples/sample-game/locales/ru.json
```

Build the project:

```bash
npm run build
```

## Pull requests

Please keep pull requests small and focused.

Good first contributions include:

- improving README examples;
- adding new required GDD sections;
- improving localization error messages;
- adding sample files;
- adding tests for existing commands.
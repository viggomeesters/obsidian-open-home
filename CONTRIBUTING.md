# Contributing

Open an issue first for anything larger than a small fix, so we can agree on the approach. Everyone taking part follows the [code of conduct](CODE_OF_CONDUCT.md).

## Check

One command runs everything a change must pass: the manifest and version rules, the build, the tests and the official Obsidian lint.

```bash
npm ci
./scripts/check.sh
```

The check builds `main.js`; `npm run build` does only that.

Enable the pre-push hook once per clone so the check runs before every push:

```bash
git config core.hooksPath .githooks
```

GitHub Actions is not in use for this repository. After pushing a branch, the maintainer runs:

```bash
./scripts/ci-local.sh
```

It clones the pushed commit into `~/.cache/obsidian-open-home/ci/`, runs `./scripts/check.sh` there and reports the result on the commit as the status `ci/local`. A pull request merges only when its head commit has that status green. The script runs the commit's own code on the maintainer's machine, so it only accepts the head of a branch in this repository. A pull request from a fork is read by the maintainer first, then pushed to a branch here and checked.

## Rules

- One purpose: a command that opens the home note in the active tab. No opening at startup, no default hotkey, no further settings; see [how it works](docs/how-it-works.md).
- The rules for the path live in `src/home.ts`, free of Obsidian, with tests in `test/`.
- TypeScript without `any`. No code taken from other plugins.
- UI text is English. No network access, no telemetry.

## Screenshots

The images in `docs/images/` are real captures from the demo vault in `docs/demo-vault/`, with made-up notes; see [docs/screenshots.md](docs/screenshots.md) to make them again.

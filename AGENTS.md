# Agent notes

- Obsidian plugin in TypeScript, bundled with esbuild into `main.js` (not tracked). No `styles.css`.
- The one check: `./scripts/check.sh` (shared `check-obsidian.sh`: manifest, versions, build, `node --test`, official lint). The pre-push hook runs it too.
- One purpose: the command `open-home:open` opens the note from the one setting in the active tab. Add no startup behaviour, default hotkey, view forcing or further settings; see `docs/how-it-works.md`.
- The rules for the path live in `src/home.ts`, free of Obsidian, and are tested in `test/`.
- TypeScript without `any`. Write no code over from other plugins.
- UI text in English. No network access, no telemetry.
- Work goes Issue → branch → pull request → merge. GitHub Actions is not in use: push the branch and run `./scripts/ci-local.sh`, which reports the `ci/local` status; merge on green. Add no workflows.
- Releases and the community submission only on the maintainer's instruction: `RELEASING.md`.

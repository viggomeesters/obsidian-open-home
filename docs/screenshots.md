# Screenshots

The images in `docs/images/` are captures of the running plugin in a demo vault with made-up notes, never of a personal vault.

| Image | Shows |
| --- | --- |
| `home.png` | Three tabs after the command ran in the third: it shows the home note, the other two kept theirs |
| `command.png` | The command palette with **Open Home: Open in the active tab** |
| `setting.png` | The **Home note** setting |

The hero at the top of the README is a drawing, not a capture: `assets/hero.svg`, rendered to `assets/hero.png` at 1280 × 640 with

```bash
google-chrome-stable --headless=new --hide-scrollbars --window-size=1280,640 --screenshot=assets/hero.png assets/hero.svg
```

## Make them again

1. Make an empty vault with a neutral name (it shows in the images) and copy the notes of [`docs/demo-vault/`](demo-vault/) into it. Build the plugin, copy `main.js` and `manifest.json` into the vault's `.obsidian/plugins/open-home/` and enable it. Use the default theme and no other plugins.
2. Start Obsidian on that vault with `--remote-debugging-port=<port>` (add `--ozone-platform=headless` and an own `--user-data-dir` to keep it off the desktop).
3. Run:

```bash
node scripts/screenshots.mjs <port>
```

The script arranges three tabs, runs the command from the command palette and captures the three images over the DevTools protocol. It changes no note and no setting, but it rearranges the open tabs. Look at the images before committing them.

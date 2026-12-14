# Screenshots

The images in `docs/images/` are captures of the running plugin in a test vault with made-up notes, never of a personal vault.

| Image | Shows |
| --- | --- |
| `home.png` | Three tabs after the command ran in the third: it shows the home note, the other two kept theirs |
| `command.png` | The command palette with **Open Home: Open home note** |
| `setting.png` | The **Home note** setting |

The hero at the top of the README is a drawing, not a capture: `assets/hero.svg`, rendered to `assets/hero.png` at 1280 × 640 with

```bash
google-chrome-stable --headless=new --hide-scrollbars --window-size=1280,640 --screenshot=assets/hero.png assets/hero.svg
```

## Make them again

1. Build the plugin, copy `main.js` and `manifest.json` into the test vault's `.obsidian/plugins/open-home/` and enable it there. The vault needs a `HOME.md` and two other notes. The tiles of the dashboard in `home.png` come from the test vault's own CSS snippets, not from this plugin.
2. Start Obsidian on that vault with `--remote-debugging-port=<port>` (add `--ozone-platform=headless` and an own `--user-data-dir` to keep it off the desktop).
3. Through the DevTools protocol: open two notes in their own tabs and a third in the active tab, open the command palette and type `open home note`, and capture the top 1200 × 560 px at scale 2 (`Emulation.setDeviceMetricsOverride`, then `Page.captureScreenshot`) for `command.png`. Choose the command and capture again for `home.png`.
4. Open *Settings → Open Home* and capture the row of the setting for `setting.png`.

Look at the images before committing them: only made-up notes, no names or paths of your own.

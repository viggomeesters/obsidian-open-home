<p align="center">
  <img src="assets/hero.png" alt="Open Home. One key takes you to your home note. Your other tabs stay open. A window with three tabs: two notes stay open and the active tab shows the home note, under it the command Open Home: Open home note" width="100%">
</p>

<p align="center">
  An Obsidian plugin with one command and one setting. Your home note is any note you choose; the plugin only takes you to it.
</p>

<p align="center">
  <a href="https://github.com/viggomeesters/obsidian-open-home/releases/latest"><strong>Download the latest release</strong></a> · <a href="#get-started">Get started</a> · <a href="docs/how-it-works.md">How it works</a>
</p>

![Obsidian with three tabs: Meeting notes and Reading list stay open and the third, active tab now shows the home note, a short list of links](docs/images/home.png)

> Install it by hand from the [latest release](https://github.com/viggomeesters/obsidian-open-home/releases/latest) ([Get started](#get-started)); it is not in the community plugin list. Needs Obsidian 1.15.1 or later. Tested on desktop (Linux, Obsidian 1.15.1); not tested on mobile.

## See it

![The command palette with the one command of the plugin: Open Home: Open home note](docs/images/command.png)

Run **Open Home: Open home note** from the command palette, or put it on a hotkey. The tab you are in shows the home note; the other tabs stay as they are.

![The one setting, Home note, with the path HOME.md](docs/images/setting.png)

One setting says which note is home. It starts as `HOME.md`.

## Who it is for

You have one note you keep going back to: a dashboard, an index, a start page. You want a key that takes you there from anywhere, and nothing else: no note that opens by itself at startup, no list of options to keep an eye on.

- **One key home.** Wherever you are, the tab you are in shows your home note.
- **Nothing closes.** Your other tabs stay open, and Back takes you to the note you came from.
- **Nothing to maintain.** One command and one setting.

## Get started

1. Download `main.js` and `manifest.json` from the [latest release](https://github.com/viggomeesters/obsidian-open-home/releases/latest).
2. Create the folder `<your vault>/.obsidian/plugins/open-home/`, put both files in it, restart Obsidian and turn on **Open Home** under *Settings → Community plugins*.
3. Give the command a hotkey: *Settings → Hotkeys*, search for **Open Home** and press the keys you want, for example Cmd/Ctrl+Shift+H.

The plugin sets no hotkey by itself. The id of the command is `open-home:open`; in `.obsidian/hotkeys.json` that is the key to put a hotkey on.

If your home note is not `HOME.md` in the vault root, set its path under *Settings → Open Home*.

## Under the hood

The command looks up the path from the setting and opens that file in the tab you are in. The view (reading or editing) is the one that tab already has. When the note does not exist, you get a notice and nothing is created.

- [How it works, the edge cases and coming from the Homepage plugin](docs/how-it-works.md)
- [Development and the check](CONTRIBUTING.md)
- [Screenshots](docs/screenshots.md)

## Status and privacy

Version 0.1.0 is the first release; see the [changelog](CHANGELOG.md). To build it yourself, see [Contributing](CONTRIBUTING.md).

No network access and no telemetry. The plugin reads its own setting and opens the note you chose. It writes nothing but that setting.

[Contributing](CONTRIBUTING.md) · [Code of conduct](CODE_OF_CONDUCT.md) · [Security](SECURITY.md) · [MIT license](LICENSE)

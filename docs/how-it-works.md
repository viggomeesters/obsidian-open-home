# How it works

Open Home has one command, **Open in the active tab** (id `open-home:open`), and one setting, **Home note** (default `HOME.md`).

| Situation | What happens |
| --- | --- |
| You run the command | The home note opens in the tab you are in. Other tabs are untouched; Back returns to the note that was there. |
| The focus is in a sidebar | The note opens in the tab you last used in the main area. |
| The active tab is pinned | Obsidian opens the note in a new tab; the pinned tab keeps its note. |
| The home note is already in the active tab | Nothing changes. |
| The note does not exist, or the path is a folder without a note of that name next to it | A notice *Home note not found: …*. Nothing is created and no tab changes. |
| The path has no `.md` | The path is tried as typed, then with `.md`: `HOME` finds `HOME.md`. |
| The path differs in capitals | Not found: `home.md` is not `HOME.md`. |
| The setting is empty | `HOME.md`. |

The plugin does nothing when Obsidian starts and sets no hotkey. It needs Obsidian 1.15.1 or later: that is the version it is tested on.

## Reading view or editing view

The plugin does not choose a view. The note opens in the view the tab already has; a new tab uses your default from *Settings → Editor*.

To always see the home note in reading view, let the note say so itself, with a plugin that sets the view from a note's properties. For example, with `obsidianUIMode: preview` in the properties of `HOME.md` and the plugin *Force note view mode* on, the home note opens in reading view and the next note in that tab is back in the editing view (tested that way). Without such a plugin the home note opens in whatever view the tab was in.

## Coming from the Homepage plugin

Open Home replaces one use of Homepage: its **Open homepage** command with *Keep open notes*.

- Put your hotkey on `open-home:open` instead of `homepage:open-homepage`.
- Homepage with *Keep open notes* opened the homepage in a **new** tab when the active tab held a note. Open Home uses the **active** tab, so the note you were in is one Back away and no tab is added.
- Homepage could force reading view for the homepage. Open Home leaves the view to the note, as described above.
- Opening at startup, opening on an empty workspace or new tab, creating a missing note, pinning and running commands after opening are not part of this plugin.

# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.1.1] - 2026-12-15

### Changed

- The command is now named **Open in the active tab**; the palette shows it as "Open Home: Open in the active tab". Its id `open-home:open` is the same, so hotkeys keep working (#17).
- The README gives the community plugin directory as the way to install (#17).

## [0.1.0] - 2026-12-14

### Added

- Command **Open home note** (`open-home:open`): opens the home note in the active tab and leaves the other tabs alone; a notice when the note does not exist (#1).
- Setting **Home note**: the path of the note, `HOME.md` by default (#1).
- Needs Obsidian 1.15.1 or later, the version it is tested on (#11).

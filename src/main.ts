import { normalizePath, Notice, Plugin, TFile } from "obsidian";
import { cleanHomePath, homeCandidates } from "./home.ts";
import {
	DEFAULT_SETTINGS,
	OpenHomeSettingTab,
	type OpenHomeSettings,
} from "./settings.ts";

export default class OpenHome extends Plugin {
	settings: OpenHomeSettings = { ...DEFAULT_SETTINGS };

	async onload(): Promise<void> {
		await this.loadSettings();
		this.addSettingTab(new OpenHomeSettingTab(this.app, this));
		this.addCommand({
			id: "open",
			name: "Open in the active tab",
			callback: () => void this.openHome(),
		});
	}

	/**
	 * Opens the home note in the active tab and leaves every other tab alone.
	 * A pinned active tab is not replaced: Obsidian then gives a new tab.
	 * A missing note is reported, never created.
	 */
	private async openHome(): Promise<void> {
		const file = this.findHome();
		if (!file) {
			new Notice(`Home note not found: ${this.settings.path}`);
			return;
		}
		try {
			await this.app.workspace.getLeaf(false).openFile(file);
		} catch (error) {
			console.error("Open Home: could not open the home note", error);
			new Notice(`Could not open home note: ${file.path}`);
		}
	}

	private findHome(): TFile | null {
		for (const candidate of homeCandidates(this.settings.path)) {
			const file = this.app.vault.getAbstractFileByPath(
				normalizePath(candidate),
			);
			if (file instanceof TFile) return file;
		}
		return null;
	}

	private async loadSettings(): Promise<void> {
		const data: unknown = await this.loadData();
		const path =
			typeof data === "object" && data !== null && "path" in data
				? data.path
				: undefined;
		this.settings = {
			path: typeof path === "string" ? cleanHomePath(path) : DEFAULT_SETTINGS.path,
		};
	}

	async saveSettings(): Promise<void> {
		await this.saveData(this.settings);
	}
}

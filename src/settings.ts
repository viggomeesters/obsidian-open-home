import {
	PluginSettingTab,
	Setting,
	type App,
	type SettingDefinitionItem,
} from "obsidian";
import { cleanHomePath, DEFAULT_HOME_PATH } from "./home.ts";
import type OpenHome from "./main.ts";

export interface OpenHomeSettings {
	/** Path of the home note, from the vault root. */
	path: string;
}

export const DEFAULT_SETTINGS: OpenHomeSettings = { path: DEFAULT_HOME_PATH };

const PATH_NAME = "Home note";
const PATH_DESC =
	"Path of the note to open, from the vault root, for example HOME.md or notes/start.md. Empty: HOME.md.";

/**
 * Obsidian 1.13 and later draw the tab from getSettingDefinitions(), which
 * also puts the setting in the settings search; older versions call display().
 */
export class OpenHomeSettingTab extends PluginSettingTab {
	constructor(
		app: App,
		private readonly plugin: OpenHome,
	) {
		super(app, plugin);
	}

	getSettingDefinitions(): SettingDefinitionItem[] {
		return [
			{ name: PATH_NAME, desc: PATH_DESC, render: (s) => this.pathField(s) },
		];
	}

	/** Before Obsidian 1.13 only. */
	display(): void {
		this.containerEl.empty();
		this.pathField(
			new Setting(this.containerEl).setName(PATH_NAME).setDesc(PATH_DESC),
		);
	}

	private pathField(setting: Setting): void {
		setting.addText((text) =>
			text
				.setPlaceholder(DEFAULT_HOME_PATH)
				.setValue(this.plugin.settings.path)
				.onChange(async (value) => {
					this.plugin.settings.path = cleanHomePath(value);
					await this.plugin.saveSettings();
				}),
		);
	}
}

/** The rules for the one setting, free of Obsidian so they can be tested. */

export const DEFAULT_HOME_PATH = "HOME.md";

/** The setting as it is stored: trimmed, and the default when left empty. */
export function cleanHomePath(input: string): string {
	return input.trim() || DEFAULT_HOME_PATH;
}

/**
 * The vault paths to look up for a setting, in order: the path as typed,
 * then with ".md" added, so "HOME" and "notes/start" find their note too.
 */
export function homeCandidates(setting: string): string[] {
	const path = cleanHomePath(setting).replace(/^\/+/, "");
	if (path === "") return [];
	return path.toLowerCase().endsWith(".md") ? [path] : [path, `${path}.md`];
}

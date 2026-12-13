import assert from "node:assert/strict";
import { test } from "node:test";
import {
	cleanHomePath,
	DEFAULT_HOME_PATH,
	homeCandidates,
} from "../src/home.ts";

test("the default home note is HOME.md", () => {
	assert.equal(DEFAULT_HOME_PATH, "HOME.md");
	assert.deepEqual(homeCandidates(""), ["HOME.md"]);
	assert.deepEqual(homeCandidates("   "), ["HOME.md"]);
});

test("an empty setting is stored as the default, other input trimmed", () => {
	assert.equal(cleanHomePath(""), "HOME.md");
	assert.equal(cleanHomePath("  notes/start.md "), "notes/start.md");
});

test("a path with .md is looked up as typed only", () => {
	assert.deepEqual(homeCandidates("HOME.md"), ["HOME.md"]);
	assert.deepEqual(homeCandidates("notes/Start.MD"), ["notes/Start.MD"]);
});

test("a path without .md is tried as typed, then as a note", () => {
	assert.deepEqual(homeCandidates("HOME"), ["HOME", "HOME.md"]);
	assert.deepEqual(homeCandidates("boards/work.canvas"), [
		"boards/work.canvas",
		"boards/work.canvas.md",
	]);
});

test("a leading slash still means the vault root", () => {
	assert.deepEqual(homeCandidates("/notes/start"), [
		"notes/start",
		"notes/start.md",
	]);
	assert.deepEqual(homeCandidates("/"), []);
});

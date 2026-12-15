// Remakes docs/images/ from a running Obsidian that has the demo vault open
// and this plugin enabled. See docs/screenshots.md.
//
//   node scripts/screenshots.mjs <remote debugging port>
//
// It talks to Obsidian over the DevTools protocol: arranges three tabs, runs
// the command from the command palette and captures home.png, command.png and
// setting.png. It changes no note and no setting; it does rearrange the open tabs.
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const port = process.argv[2];
if (!port) {
	console.error("usage: node scripts/screenshots.mjs <remote debugging port>");
	process.exit(1);
}
const out = join(dirname(fileURLToPath(import.meta.url)), "..", "docs", "images");
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Connects to the main window (app://) or to the settings window (about:blank). */
async function connect(prefix) {
	const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
	const page = targets.find((t) => t.type === "page" && t.url.startsWith(prefix));
	if (!page) throw new Error(`no Obsidian window with a ${prefix} address`);
	const socket = new WebSocket(page.webSocketDebuggerUrl);
	await new Promise((resolve, reject) => {
		socket.onopen = resolve;
		socket.onerror = reject;
	});
	let id = 0;
	const send = (method, params = {}) =>
		new Promise((resolve, reject) => {
			const mine = ++id;
			const onMessage = (event) => {
				const message = JSON.parse(event.data);
				if (message.id !== mine) return;
				socket.removeEventListener("message", onMessage);
				if (message.error) reject(new Error(message.error.message));
				else resolve(message.result);
			};
			socket.addEventListener("message", onMessage);
			socket.send(JSON.stringify({ id: mine, method, params }));
		});
	return {
		async run(expression) {
			const result = await send("Runtime.evaluate", {
				expression: `(async () => { ${expression} })()`,
				awaitPromise: true,
				returnByValue: true,
			});
			if (result.exceptionDetails)
				throw new Error(result.exceptionDetails.exception?.description ?? "evaluate failed");
			return result.result.value;
		},
		async size(width, height) {
			await send("Emulation.setDeviceMetricsOverride", {
				width,
				height,
				deviceScaleFactor: 2,
				mobile: false,
			});
			await wait(800);
		},
		async capture(name, clip) {
			const { data } = await send("Page.captureScreenshot", {
				format: "png",
				...(clip ? { clip: { ...clip, scale: 1 } } : {}),
			});
			writeFileSync(join(out, name), Buffer.from(data, "base64"));
			console.log(`wrote docs/images/${name}`);
		},
		close: () => socket.close(),
	};
}

const main = await connect("app://");
await main.size(1200, 560);
const ready = await main.run(`
	const need = ["HOME.md", "Meeting notes.md", "Reading list.md", "Projects/Garden shed.md"];
	return !!app.commands.commands["open-home:open"] && need.every((p) => app.vault.getAbstractFileByPath(p));
`);
if (!ready) {
	console.error("needs: the demo vault (docs/demo-vault) open, with the Open Home plugin enabled");
	process.exit(1);
}

// Three tabs: two notes, and a third, active one that the command will replace.
await main.run(`
	const ws = app.workspace;
	const file = (p) => app.vault.getAbstractFileByPath(p);
	app.setting.close();
	const leaves = ws.getLeavesOfType("markdown").filter((l) => l.getRoot() === ws.rootSplit);
	for (const leaf of leaves.slice(1)) leaf.detach();
	const first = leaves[0] ?? ws.getLeaf(false);
	await first.openFile(file("Meeting notes.md"));
	await ws.getLeaf("tab").openFile(file("Reading list.md"));
	const third = ws.getLeaf("tab");
	await third.openFile(file("Projects/Garden shed.md"));
	ws.setActiveLeaf(third, { focus: true });
	await sleep(800);
	app.commands.executeCommandById("command-palette:open");
	await sleep(500);
	const input = document.querySelector(".prompt-input");
	input.value = "open in the active tab";
	input.dispatchEvent(new Event("input", { bubbles: true }));
	await sleep(500);
	return document.querySelector(".suggestion-item.is-selected")?.innerText;
`).then((selected) => {
	if (!selected?.includes("Open in the active tab")) throw new Error(`the palette selected ${selected}`);
});
await main.capture("command.png");

const opened = await main.run(`
	document.querySelector(".suggestion-item.is-selected").click();
	await sleep(1500);
	return app.workspace.getActiveFile()?.path;
`);
if (opened !== "HOME.md") throw new Error(`the command opened ${opened}, not HOME.md`);
await main.capture("home.png");

// The settings live in their own window.
await main.run(`app.setting.open(); app.setting.openTabById("open-home"); await sleep(1500);`);
const settings = await connect("about:");
await settings.size(1000, 300);
const row = await settings.run(`
	const r = document.querySelector(".vertical-tab-content .setting-item").getBoundingClientRect();
	return { x: r.x - 20, y: r.y - 20, width: r.width + 40, height: r.height + 40 };
`);
await settings.capture("setting.png", row);
settings.close();
await main.run(`app.setting.close();`);
main.close();

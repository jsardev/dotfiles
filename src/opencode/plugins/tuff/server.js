// Tuff for OpenCode: an agent you start yourself, working in Tuff as one of
// your workspace's agents. A port of Tuff's agent-plugin for Claude Code and
// Codex (agent-plugin/ and runner/src/hook.js in usetuff/tuff) to OpenCode 2,
// plus two things the original plugins leave to the CLI's own prompt:
//
//   - the agent's own instructions in Tuff (People & Agents) are put into the
//     session when it starts, so a session nobody handed a task still knows
//     how its agent works;
//   - a session cut short (interrupted or failed) says so on the task it was
//     on, with the label "przerwane".
//
// The token is read from ~/.config/tuff/token only, and sent only to the
// server in ~/.config/tuff/server (usetuff.com when there is none).

import { lstatSync, readFileSync } from "node:fs";
import { homedir, hostname } from "node:os";
import { join } from "node:path";

const DEFAULT_SERVER = "https://usetuff.com";
const MCP_NAME = "tuff";
const CLI = "opencode";
const FRESH_MS = 20_000;
const TIMEOUT_MS = 5_000;
const INTERRUPTED_LABEL = "przerwane";

// The same words the hooks of Tuff's own agent-plugin use: always this copy,
// never what a server says, so nothing a server sends reaches the model as an
// instruction.
const STOP_WORDS =
	"A person asked you to stop working on this. Stop now, say in a comment or a message what you did so far, and leave it until somebody mentions you there or gives it to you again.";
const ALL_STOPPED_WORDS =
	"Agents are stopped in this workspace. Stop now and end your turn. Nothing you write in Tuff is saved until the owner turns agents back on.";
const REPORT_TOOLS = ["comment", "send_message", "set_status"];

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function loadConfig(home = homedir()) {
	const dir = join(home, ".config", "tuff");
	const token = tokenOf(dir);
	if (!token) return null;
	const server = serverOf(dir);
	if (!server) return null;
	return { token, server, sendSteps: sendsSteps(dir) };
}

/** The agent's token, from a regular file only you can read. */
function tokenOf(dir) {
	try {
		const path = join(dir, "token");
		const st = lstatSync(path);
		if (!st.isFile() || st.isSymbolicLink()) return null;
		if ((st.mode & 0o077) !== 0) return null;
		const token = readFileSync(path, "utf8").trim();
		return /^tok_[A-Za-z0-9_-]+$/.test(token) ? token : null;
	} catch {
		return null;
	}
}

/** The server the token may go to, and no other. */
function serverOf(dir) {
	let raw = DEFAULT_SERVER;
	try {
		raw = readFileSync(join(dir, "server"), "utf8").trim() || DEFAULT_SERVER;
	} catch {}
	try {
		const url = new URL(raw);
		if (url.protocol !== "https:" && url.protocol !== "http:") return null;
		return raw.replace(/\/+$/, "");
	} catch {
		return null;
	}
}

function sendsSteps(dir) {
	try {
		return (
			JSON.parse(readFileSync(join(dir, "hooks.json"), "utf8"))?.send_steps ===
			true
		);
	} catch {
		return false;
	}
}

function machineName() {
	return (
		hostname()
			.replace(/[\p{Cc}\p{Cf}]/gu, "")
			.slice(0, 100) || "unknown"
	);
}

function waitingWords(n) {
	return n === 1
		? "Tuff: 1 of your tasks has a scheduled run waiting. Call my_tasks, do its work again now, then mark_read its note_id."
		: `Tuff: ${n} of your tasks have a scheduled run waiting. Call my_tasks, do each one's work again now, then mark_read its note_id.`;
}

/** What a session is told when it starts: its agent's own instructions, and the scheduled runs waiting. */
export function startText(me, waiting) {
	const parts = [];
	const own =
		typeof me?.agent?.instructions === "string"
			? me.agent.instructions.trim()
			: "";
	if (own) parts.push(own);
	if (waiting > 0) parts.push(waitingWords(waiting));
	return parts.join("\n\n");
}

/** The Tuff tool name a tool call is, when it is one of ours: tuff_set_status → set_status. */
export function ownTool(tool) {
	if (typeof tool !== "string" || !tool.startsWith(`${MCP_NAME}_`)) return null;
	return tool.slice(MCP_NAME.length + 1) || null;
}

export function flatten(v, max = 200) {
	if (typeof v !== "string") return null;
	const t = v
		.replace(/[\u0000-\u0008\u000e-\u001f\u007f-\u009f]/g, "")
		.replace(/\s+/g, " ")
		.trim()
		.slice(0, max)
		.trim();
	return t || null;
}

const PATH_TOOLS = new Set(["read", "write", "edit", "glob", "grep"]);

/** One step for a tool call, as Tuff's hooks say them: the tool and what it did, never what it printed. */
export function stepFor(event, failed, seq) {
	const input =
		event.input && typeof event.input === "object" ? event.input : {};
	const tool = event.tool;
	const said = { tool: flatten(tool, 100) ?? "Tool" };
	let title = said.tool;
	let act;
	let path;
	if (tool === "shell") {
		act = "command";
		const cmd = flatten(input.command, 200);
		title = cmd ? `shell — ${cmd}` : "shell";
	} else if (tool === "subagent") {
		const what = flatten(input.description ?? input.agent, 120);
		title = what ? `subagent — ${what}` : "subagent";
	} else if (PATH_TOOLS.has(tool)) {
		act =
			tool === "read" || tool === "glob" || tool === "grep" ? "read" : "edit";
		path =
			typeof input.path === "string"
				? input.path
				: typeof input.filePath === "string"
					? input.filePath
					: undefined;
		title = path ? `${tool} — ${flatten(path, 140)}` : tool;
	} else if (tool.startsWith(`${MCP_NAME}_`)) {
		title = `tuff ${tool.slice(MCP_NAME.length + 1)}`;
	}
	const detail =
		tool === "shell" && typeof input.command === "string"
			? input.command.slice(0, 1000)
			: undefined;
	return {
		seq,
		kind: failed ? "error" : "tool",
		title,
		...(detail ? { detail } : {}),
		...(said.tool ? { tool: said.tool } : {}),
		...(act ? { act } : {}),
		...(path ? { path } : {}),
		at: new Date().toISOString(),
	};
}

export function makeApi(cfg, fetchImpl = globalThis.fetch) {
	const call = async (method, path, body) => {
		try {
			const res = await fetchImpl(`${cfg.server}${path}`, {
				method,
				headers: {
					authorization: `Bearer ${cfg.token}`,
					"user-agent": "tuff-opencode-plugin",
					...(body !== undefined ? { "content-type": "application/json" } : {}),
				},
				...(body !== undefined ? { body: JSON.stringify(body) } : {}),
				signal: AbortSignal.timeout(TIMEOUT_MS),
				redirect: "error",
			});
			if (!res.ok) return null;
			const text = await res.text();
			return text ? JSON.parse(text) : {};
		} catch {
			return null;
		}
	};
	return {
		get: (path) => call("GET", path),
		post: (path, body) => call("POST", path, body),
		patch: (path, body) => call("PATCH", path, body),
		async inbox() {
			const res = await call("GET", "/api/inbox?unread=1&limit=50");
			const notes = res?.notifications;
			if (!Array.isArray(notes)) return 0;
			const tasks = new Set();
			for (const n of notes) {
				if (
					n &&
					n.kind === "scheduled" &&
					n.object_type === "task" &&
					UUID.test(n.object_id)
				)
					tasks.add(n.object_id);
			}
			return tasks.size;
		},
	};
}

/** A task id from the id or the handle a session's set_status named. */
export async function resolveTask(api, ref) {
	const asked = String(ref ?? "").trim();
	if (UUID.test(asked)) return asked;
	const m = /^([a-z0-9]+)-?(\d+)$/i.exec(asked);
	if (!m) return null;
	const res = await api.get(
		`/api/search?${new URLSearchParams({ q: asked, type: "task" })}`,
	);
	const results = Array.isArray(res?.results) ? res.results : [];
	const found = results.find(
		(r) => r?.by_handle === true && r.number === Number(m[2]),
	);
	return found?.id ?? null;
}

export async function ensureLabel(api, projectId, name) {
	const res = await api.get(`/api/projects/${projectId}/labels`);
	const labels = Array.isArray(res?.labels) ? res.labels : [];
	const had = labels.find(
		(l) => typeof l?.name === "string" && l.name.trim().toLowerCase() === name,
	);
	if (had?.id) return had.id;
	const made = await api.post(`/api/projects/${projectId}/labels`, { name });
	return made?.id ?? null;
}

/** A comment's body as the REST API takes it: a ProseMirror doc, not a string. */
export function docOf(text) {
	return {
		type: "doc",
		content: [{ type: "paragraph", content: [{ type: "text", text }] }],
	};
}

/** What a session cut short leaves on its task: a comment saying so, and the label. */
export async function markInterrupted(api, ref, kind, detail) {
	const id = await resolveTask(api, ref);
	if (!id) return false;
	const task = await api.get(`/api/tasks/${id}`);
	const projectId = task?.task?.project_id;
	const why = flatten(detail, 300);
	const body =
		kind === "interrupted"
			? `Agent session interrupted${why ? ` (${why})` : ""} before it finished. The task stays In Progress; the label \`${INTERRUPTED_LABEL}\` marks it.`
			: `Agent session failed${why ? `: ${why}` : ""}. The task stays In Progress; the label \`${INTERRUPTED_LABEL}\` marks it.`;
	await api.post(`/api/tasks/${id}/comments`, { body: docOf(body) });
	if (projectId) {
		const labelId = await ensureLabel(api, projectId, INTERRUPTED_LABEL);
		if (labelId) await api.patch(`/api/tasks/${id}`, { labels_add: [labelId] });
	}
	return true;
}

export default {
	id: "tuff",
	async setup(ctx) {
		const cfg = loadConfig();
		if (!cfg) return;
		const api = makeApi(cfg);
		const sessions = new Map();

		const ensure = (sessionID) => {
			let st = sessions.get(sessionID);
			if (!st) {
				st = {
					key: null,
					parentID: null,
					agent: null,
					started: false,
					bound: null,
					lastStop: null,
					steps: [],
					seq: 0,
					tokens: null,
				};
				sessions.set(sessionID, st);
			}
			return st;
		};

		const describe = async (sessionID, st) => {
			if (st.key) return st;
			try {
				const s = await ctx.session.get({ sessionID });
				st.parentID = s.parentID ?? null;
				st.agent = s.agent ?? null;
				st.key = st.parentID
					? `${st.parentID}:${st.agent ?? "subagent"}`
					: sessionID;
			} catch {
				st.key = sessionID;
			}
			return st;
		};

		try {
			await ctx.mcp.transform((editor) => {
				editor.set(MCP_NAME, {
					type: "remote",
					url: `${cfg.server}/mcp`,
					headers: { authorization: `Bearer ${cfg.token}` },
					oauth: false,
				});
			});
		} catch {}

		await ctx.session.hook("prompt", async (event) => {
			try {
				const st = ensure(event.sessionID);
				await describe(event.sessionID, st);
				if (st.parentID || st.started) return;
				const [me, waiting] = await Promise.all([
					api.get("/api/me"),
					api.inbox(),
				]);
				if (me === null) return;
				st.started = true;
				const text = startText(me, waiting);
				if (text)
					await ctx.session.instructions.entry.put({
						sessionID: event.sessionID,
						key: "tuff",
						value: text,
					});
			} catch {}
		});

		await ctx.tool.hook("execute.before", async (event) => {
			try {
				// The code-mode wrapper runs nothing itself; every tool it calls is
				// hooked on its own, with codemode: true.
				if (event.tool === "execute" && event.codemode === false) return;
				const st = ensure(event.sessionID);
				await describe(event.sessionID, st);
				if (st.lastStop && Date.now() - st.lastStop.got <= FRESH_MS) {
					const answer = st.lastStop.answer;
					if (answer?.stop !== true) return;
					if (answer.all) throw new Error(ALL_STOPPED_WORDS);
					const own = ownTool(event.tool);
					if (own && REPORT_TOOLS.includes(own)) return;
					throw new Error(STOP_WORDS);
				}
				const answer = await api.get(
					`/api/hooks/stop?session=${encodeURIComponent(st.key)}`,
				);
				if (!answer || answer.off) return;
				st.lastStop = { got: Date.now(), answer };
				if (answer.stop !== true) return;
				if (answer.all) throw new Error(ALL_STOPPED_WORDS);
				const own = ownTool(event.tool);
				if (own && REPORT_TOOLS.includes(own)) return;
				throw new Error(STOP_WORDS);
			} catch (e) {
				if (
					e instanceof Error &&
					(e.message === STOP_WORDS || e.message === ALL_STOPPED_WORDS)
				)
					throw e;
			}
		});

		const send = async (st, extra) => {
			const payload = {
				session: st.key,
				cli: CLI,
				cli_version: ctx.app.version,
				machine: machineName(),
				steps: cfg.sendSteps ? st.steps.splice(0) : [],
				...extra,
			};
			const answer = await api.post("/api/hooks/steps", payload);
			if (answer && !answer.off) st.lastStop = { got: Date.now(), answer };
		};

		await ctx.tool.hook("execute.after", async (event) => {
			try {
				if (event.tool === "execute" && event.codemode === false) return;
				const st = ensure(event.sessionID);
				await describe(event.sessionID, st);
				if (!st.key) return;
				const failed = event.status !== "completed";
				const own = ownTool(event.tool);
				const extra = {};
				let ends = false;
				if (own === "set_status" && !failed) {
					const input =
						event.input && typeof event.input === "object" ? event.input : {};
					if (input.doing === null) {
						st.bound = null;
						ends = true;
					} else if (input.task) {
						st.bound = String(input.task);
						extra.bind = st.bound;
					}
				}
				if (cfg.sendSteps) st.steps.push(stepFor(event, failed, st.seq++));
				if (ends) extra.end = true;
				await send(st, extra);
			} catch {}
		});

		const usageDelta = async (sessionID, st) => {
			const s = await ctx.session.get({ sessionID });
			const t = s?.tokens ?? {};
			const cur = {
				input: t.input ?? 0,
				output: t.output ?? 0,
				cache_read: t.cache?.read ?? 0,
				cache_write: t.cache?.write ?? 0,
				cost_usd: s?.cost ?? 0,
			};
			const prev = st.tokens ?? {
				input: 0,
				output: 0,
				cache_read: 0,
				cache_write: 0,
				cost_usd: 0,
			};
			const d = {
				input: Math.max(0, cur.input - prev.input),
				output: Math.max(0, cur.output - prev.output),
				cache_read: Math.max(0, cur.cache_read - prev.cache_read),
				cache_write: Math.max(0, cur.cache_write - prev.cache_write),
				cost_usd: Math.max(0, cur.cost_usd - prev.cost_usd),
			};
			st.tokens = cur;
			return d.input + d.output + d.cache_read + d.cache_write > 0 ? d : null;
		};

		const controller = new AbortController();
		const types = [
			"session.execution.succeeded",
			"session.execution.failed",
			"session.execution.interrupted",
			"session.deleted",
		];
		(async () => {
			try {
				for await (const event of ctx.event.subscribe({
					types,
					signal: controller.signal,
				})) {
					try {
						const sessionID = event.data?.sessionID;
						if (!sessionID) continue;
						const st = sessions.get(sessionID);
						if (!st || !st.key) continue;
						if (event.type === "session.deleted") {
							await send(st, { end: true });
							sessions.delete(sessionID);
							continue;
						}
						if (st.parentID) continue;
						const usage = await usageDelta(sessionID, st);
						await send(st, usage ? { usage } : {});
						if (event.type !== "session.execution.succeeded" && st.bound) {
							const ref = st.bound;
							st.bound = null;
							const kind =
								event.type === "session.execution.interrupted"
									? "interrupted"
									: "failed";
							const detail =
								kind === "interrupted"
									? (event.data?.reason ?? null)
									: (event.data?.error?.message ??
										event.data?.error?.type ??
										null);
							await markInterrupted(api, ref, kind, detail);
						}
					} catch {}
				}
			} catch {}
		})();

		return () => controller.abort();
	},
};

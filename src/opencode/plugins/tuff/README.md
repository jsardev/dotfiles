# Tuff for OpenCode

An OpenCode plugin that connects every session on this Mac to Tuff as the
`opencode` agent: Tuff's MCP server, the Stop that holds, the agent's work on
its task, and the agent's own instructions at the start of each session.

A port of Tuff's agent-plugin for Claude Code and Codex (`agent-plugin/` and
`runner/src/hook.js` in [usetuff/tuff](https://github.com/usetuff/tuff)) to
OpenCode 2 (`ctx.mcp.transform`, `ctx.session.hook("prompt")`,
`ctx.tool.hook`, `ctx.event.subscribe`). Plain ESM, no dependencies, no
build: OpenCode loads `server.js` from the plugin directory directly.

## Setup

1. In Tuff: People & Agents → connect an agent named `opencode` (reach
   through MCP), give it the projects it may work in, and put the contract
   from `src/tuff/agents/opencode.md` into its instructions.
2. Its token, readable by you alone, and the server it may go to:

   ```sh
   mkdir -p ~/.config/tuff && rm -f ~/.config/tuff/token
   (umask 077 && printf '%s' 'tok_…' > ~/.config/tuff/token)
   (umask 077 && printf '%s' 'https://tuff.jsarnowski.com' > ~/.config/tuff/server)
   ```

3. Link the plugin with dotbot (`~/.config/opencode/plugins/tuff:
   src/opencode/plugins/tuff` in `default.conf.yaml`), or symlink the
   directory there. OpenCode discovers it under `~/.config/opencode/plugins/`.

Without a readable token in `~/.config/tuff/token` the plugin does nothing.

## What it does

- **MCP**: registers Tuff's remote MCP server (`tuff`) with the agent's
  token. The token is sent only to the server in `~/.config/tuff/server`
  (never from the environment).
- **Session start** (main sessions only, not subagents): puts the agent's
  own instructions from Tuff (`GET /api/me`) and the count of scheduled
  runs waiting (`GET /api/inbox`) into the session as a `tuff` instruction
  entry. The Claude Code and Codex plugins leave `your_instructions` to
  `my_tasks`/`read_task`; OpenCode sessions nobody handed a task would
  otherwise never see them.
- **Stop that holds**: before every tool call, asks
  `GET /api/hooks/stop` (cached 20 s) and refuses every tool while the
  agent is stopped — except `comment`, `send_message` and `set_status`,
  so it can say where it got to. The code-mode wrapper (`execute`) is let
  through; every tool it calls is checked on its own.
- **Work on the task**: after `set_status` with `doing`, the session is
  bound to that task (`bind`); `doing: null` ends the run. Steps are sent
  when `~/.config/tuff/hooks.json` has `{ "send_steps": true }`; token
  usage is sent at the end of every execution either way.
- **Session cut short** (our addition, not in the upstream plugins): on
  `session.execution.interrupted` or `.failed`, when the session is bound
  to a task, posts a comment on the task and puts the label `przerwane` on
  it (created in the project on first use). The list stays In Progress.
  A hard crash leaves nothing to send; Tuff's presence shows the agent
  away after five minutes and `set_status` working state disappears after
  three.

## Differences from the upstream plugins

| Upstream (Claude Code, Codex) | Here |
| --- | --- |
| `SessionStart` adds upload command and waiting line | no upload command (`upload_file` is a tool); waiting line and instructions |
| `PreToolUse` deny + end turn | `execute.before` throws, the model sees the reason; turn is not ended |
| `PostToolUse` steps/usage/bind | `execute.after` steps/bind; usage at `execution.succeeded` |
| `Stop`/`SessionEnd` | `execution.succeeded`/`session.deleted` |
| no interruption notice | comment + label `przerwane` |

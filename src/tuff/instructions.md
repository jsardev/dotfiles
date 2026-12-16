# Workspace agent instructions — writing rules

The field is sent to the agent with every task, after the task itself and the project's instructions for agents (`AGENTS.md` / `CLAUDE.md`). It applies to every task in the workspace.

## Limits

- Hard limit: 4,000 characters, whitespace included. Count characters before saving and trim until it fits; never assume the text will be truncated gracefully.
- Sent on every task, so every line costs tokens every time. Aim well below 4,000; if near the limit, cut the lowest-value lines, never a requirement.
- Everyone in the workspace can read it. No keys, tokens, passwords, connection strings, signed URLs, private customer data or anything that must stay confidential.
- Write it as a document the whole team may open at any time.

## What belongs here

- Workspace-wide rules that apply to every task: language, tone, boundaries, workflow defaults, where and how to report.
- Task-specific requirements belong in the task; repo conventions belong in the repo's agent instructions; tool setup belongs in project docs or MCP config.
- Reference files by path instead of copying their content.

## How to write it

- Short imperative sentences, one rule per line. State `must` / `must not` for mandatory rules; avoid `prefer`, `try`, `usually` when the rule is not optional.
- Put the most important rules first: safety and boundaries, then workflow, then output format.
- No rationale, history or filler. Keep an example only if removing it causes a concrete mistake.
- Minimal structure: a short heading per group and bullets. No tables, no nested lists, no decorative formatting.
- Update in place and delete obsolete rules instead of appending exceptions.

## Before saving

1. Every rule still applies across tasks and projects.
2. No rule duplicates the task, repo agent instructions or project docs.
3. Nothing confidential or secret is visible.
4. Character count, including spaces, is under 4,000.

---
name: jsardev-design
description: JSARDev Design entry point for design work in OpenPencil — starting a project, exploring directions, building foundations (tokens + shadcn components), or implementing screens. Load this first, then load the stage skill it names.
---

# JSARDev Design

A four-stage design pipeline for OpenPencil. Each stage owns one deliverable and ends at a user checkpoint. Do not skip a stage or do the next stage's work.

Load the `open-pencil` skill for OpenPencil tool mechanics. This skill owns the design process; `open-pencil` owns how the tools work.

## Route by project state

Read `PRODUCT.md` in the project and inspect the Cloud document (`list_documents`, `list_pages`):

| Project state | Load | Checkpoint |
| --- | --- | --- |
| No `PRODUCT.md`, no `## Design` key screen, or no Cloud document | `jsardev-design-init` | user approves `PRODUCT.md` and the key screen |
| `PRODUCT.md` exists, no `Final direction` on `Directions` | `jsardev-design-directions` | user picks regions/variants, then approves `Final direction` |
| `Final direction` approved, no `Foundations`/`Components` | `jsardev-design-foundations` | user approves tokens and components |
| Foundations approved; screens/components requested | `jsardev-design-implement` | review |

- If the user names a stage, load that stage skill directly.
- If the user asks for the whole flow, run one stage at a time and stop at its checkpoint.
- If a document already has tokens or components, read and reuse them. Never rebuild or overwrite them.
- If the state is ambiguous, ask one question.

## House rules

- Work only on Cloud documents at design.jsarnowski.com. Open the document in T3 Code's in-app browser. Never create local `.fig` files.
- `PRODUCT.md` in the project directory is the only brief. Never duplicate it as a Spec in the document. No mood board, no reference boards, no reference gathering unless the user names references explicitly.
- Pages are created lazily, only when they get content: `Directions` (directions), `Foundations` (foundations), `Components` (foundations), `Screens` (implement).
- shadcn/ui is the canonical language: component names, anatomy, variants and sizes follow shadcn; semantic token names follow shadcn CSS variables; spacing, type and other scales follow Tailwind v4 theme names. Converting the design to shadcn/ui code should be mechanical.
- For a custom component shadcn does not ship, load the `ui-sdk` skill for behavior and part anatomy inspiration; keep the same naming and axis discipline.
- Raw values (hex, px, font) are allowed only on the `Directions` page, including `Final direction`. Everything on `Foundations`, `Components` and `Screens` binds tokens.
- Foundations builds the full standard shadcn variant axes for every component visible on `Final direction`. Screens contain instances of `Components`, never detached copies.
- Record decisions as `Spec` layers in the document: direction choices and `Final direction` on `Directions`; token rules and component rules on `Foundations` and `Components`.

## Reused skills and tools

| Need | Use |
| --- | --- |
| Product brief schema and interview flow | `impeccable` — `reference/init.md`, PRODUCT.md schema |
| Design principles and critique | `impeccable` — `reference/craft-floor.md`, `reference/new-work-world.md`, `reference/critique-rubric.md` |
| Copy, type, layout, surfaces, color, motion, review | `better-*` skills, triggers in [references/craft.md](references/craft.md) |
| shadcn anatomy, variants, token names | shadcn MCP server and `context7` docs, read live before building |
| Custom component behavior and parts | `ui-sdk` skill |
| Token structure and naming | [references/tokens.md](references/tokens.md) |
| Component sets, variants and properties | [references/components.md](references/components.md) |

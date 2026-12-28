---
name: jsardev-design
description: JSARDev Design router for any design work in OpenPencil — designing, redesigning, starting a project, making a mood board, exploring directions, building tokens/foundations, or implementing screens and components. Load this first, then load the stage skill it names.
---

# JSARDev Design

A four-stage design pipeline for OpenPencil. Each stage owns one deliverable and ends at a user checkpoint. Do not skip a stage or do the next stage's work.

Load the `open-pencil` skill for OpenPencil tool mechanics. This skill owns the design process; `open-pencil` owns how the tools work.

## Route by document state

Inspect the active Cloud document in OpenPencil first (`list_documents`, `list_pages`, `get_page_tree`, `variables`). Use the furthest completed state:

| Document state | Load | Checkpoint |
| --- | --- | --- |
| No document, or no `Mood board` page | `jsardev-design-init` | user selects references from the Mood board |
| `Mood board` has a selection, no chosen direction | `jsardev-design-directions` | user chooses one direction (or a stated hybrid) |
| Direction chosen, no `Foundations` or canonical screen | `jsardev-design-foundations` | user approves Foundations and the canonical screen |
| Foundations approved; screens/components requested | `jsardev-design-implement` | review |

- If the user names a stage, load that stage skill directly.
- If the user asks for the whole flow, run one stage at a time and stop at its checkpoint.
- If a document already has tokens or components, read and reuse them. Never rebuild or overwrite them.
- If the state is ambiguous, ask one question.

## House rules

- Work only on Cloud documents at design.jsarnowski.com. Never create local `.fig` files.
- Pages are created lazily, only when they get content: `Mood board` (init), `Directions` (directions), `Foundations` (foundations), `Components` (first component in implement), `Screens` (canonical screen in foundations and later screens).
- Record decisions as `Spec` layers in the document: design brief and chosen references on `Mood board`; chosen direction on `Directions`; preset, modes, brand color source and token rules on `Foundations`.
- Tokens are generated from zero for every project, guided by a preset. No project inherits another project's token values.
- Raw values are allowed only on the `Directions` page. Everything else uses semantic tokens.
- Delegate craft rules to the `better-*` skills at the moments listed in each stage skill. Do not restate their rules here.
- MCP helpers: `inspo` and `designtaste` for real references and fonts, `standby-design` as a color/scale calculator and sanity check. They inform decisions; the skills' rules decide.

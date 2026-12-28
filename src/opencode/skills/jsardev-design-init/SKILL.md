---
name: jsardev-design-init
description: JSARDev Design stage 1 — start a design project in OpenPencil. Writes PRODUCT.md in the project directory using impeccable's schema and interview, proposes key screens for the user to pick, resolves the Cloud document. No mood board and no reference gathering. Use when starting a new design project or when PRODUCT.md or the key screen is missing.
---

# JSARDev Design — Init

Stage 1: product brief and key screen. End by asking the user to approve `PRODUCT.md` and the chosen key screen. Do not create directions, tokens, components or screens.

## 1. Locate the project directory

- `PRODUCT.md` lives on disk in the project directory (the future or current repo), never in the OpenPencil document.
- Look at the current directory and its git root; if the user named another project, use that path.
- If no project directory exists yet, ask one question for the path and create the directory there. Never fall back to a Spec in the document.
- If `PRODUCT.md` already exists, read it and resume: update only stale or missing fields, never overwrite confirmed facts silently.

## 2. Write `PRODUCT.md`

- Load the `impeccable` skill, run its `context` command once, and follow `reference/init.md` and the PRODUCT.md schema for exploration, interview and file shape.
- Explore the project first so the user never repeats facts that are already in the repo. Treat repo evidence as a hypothesis to confirm.
- Ask only for missing facts that change the design, in focused rounds with a recommended answer; no aesthetic direction during the brief interview. UI language defaults to the conversation language unless the product says otherwise.
- Extend the file with a `## Design` section (impeccable's schema does not cover it):

```markdown
## Design

- Key screen: <name> — <what it shows and why it is the core screen>
- Platform: Desktop | Mobile | Other
- Viewport: 1440×1024 | 390×844 | <W×H>
- Theme modes: Light | Dark | Light + Dark
- UI language: <language>
- Copy frame: <voice, core terms, casing>
- Avoid: <anti-references or none>
- References: <URLs or files the user named, or none>
```

- Ask Platform whenever the invocation does not state it; never assume Desktop silently. Ask Theme modes always (Light, Dark or both). For Desktop default viewport is `1440×1024`, Mobile `390×844`, Other as the user names.
- Do not search for references. Record only references the user explicitly names or points to; otherwise `References: none`.

## 3. Propose key screens

The key screen is the one screen that best shows the product's core and feel; directions will build all variants of it.

- After product truth is known, propose 2–4 candidate screens in one round: name, what it shows, why it fits the brief, and one recommendation.
- The user picks. If the user already named the screen, confirm it in one line instead of proposing alternatives.
- Write the chosen screen into `## Design → Key screen`.

## 4. Resolve the Cloud document

- Check `list_workspaces` and `list_documents`. Work in the workspace at design.jsarnowski.com; if several workspaces are returned, ask one question.
- Resolution order: document named by the user → document already open for this project → exact name match in the workspace → otherwise create it.
- For a new project create the document in the Cloud workspace (`create_document`, kind `design`) named `<Product> — design` from the product name, and open its link in T3 Code's in-app browser so the editor is active. Never create or save a local `.fig` file.
- Do not create any page in the document. Directions, Foundations, Components and Screens pages are created lazily by their stages.
- Note the `document_id` and pass it explicitly to every OpenPencil tool call.

## 5. Stop

Verify before reporting:

- `PRODUCT.md` exists on disk with the impeccable product truth and a complete `## Design` section;
- the key screen was chosen by the user (not assumed);
- the Cloud document exists and is open in the editor;
- no page, Spec, mood board or reference card was created.

Report the `PRODUCT.md` path, the product summary in two lines, the chosen key screen and the document link. Ask the user to approve the brief; next stage is `jsardev-design-directions`.

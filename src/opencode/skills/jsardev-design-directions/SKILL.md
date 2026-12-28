---
name: jsardev-design-directions
description: JSARDev Design stage 2 — turn the chosen Mood board references into three distinct exploratory directions of the key screen in OpenPencil. Use after the Mood board exists and the user has chosen references; produces raw, token-free direction frames on the Directions page and stops for the user's pick.
---

# JSARDev Design — Directions

Stage 2: three exploratory directions of one key screen, on raw values. End by asking the user to choose. Do not create tokens, components or production screens.

## Preconditions

- `Mood board` exists with the brief and the user's selected references. If not, load `jsardev-design-init`.
- Read the `Design brief` Spec and the `Reference selection` Spec. If the user has not selected references, ask one question to choose 2–3 of the listed references. When the user replies with a selection in this conversation, record it in `Reference selection` as `Selected references: <list>` before building.
- If the user is replying with a choice of direction in this session, record it in the `Directions` Spec (`Chosen direction: <A/B/C — name>`) and route onward instead of building new directions.

## Craft skills to load before deciding

Content and craft rules apply even before tokens exist. Load each skill before the work it governs:

| Before | Load | Applies to |
| --- | --- | --- |
| writing any UI copy in the frames | `better-writing` | headlines, body, labels, buttons, empty/error copy |
| choosing fonts, type sizes and hierarchy | `better-typography` | type pairing, scale, leading, tracking |
| composing the screen layout | `better-layout` | grouping, alignment, spacing rhythm |
| styling surfaces, radii, shadows, icons | `better-ui` | cards, buttons, image treatments |

Use their principles, not CSS. This page is raw: no variables, no token bindings.

## Build the directions

1. If `Directions` does not exist, create it with `create_page { name: "Directions" }`.
2. Check fonts before relying on them: verify the faces load in OpenPencil; if a reference uses a paid or unavailable face, find an open alternative with `designtaste__search_fonts` and note the substitution.
3. Build **3 directions** (2–4 only if asked) side by side on the page. Each is a static frame of the **key screen** at the brief's viewport (Desktop `1440×1024`, Mobile `390×844`, or as named for Other). Name them `Direction A — <name>`, `Direction B — <name>`, etc.
4. Each direction is a different visual world — not a recolour of one layout. Vary at least four of: composition/grid, type pairing and scale, palette and surfaces, density/spacing, imagery treatment, shape/radius language.
5. Use real copy in the brief's language, following the copy frame and `better-writing`. No lorem ipsum and no invented proof: if real numbers/quotes/logos are not in the brief, leave a clearly marked placeholder or omit them.
6. Add a caption or a `Spec` block per direction with: direction name, 2–3 source references from the Mood board, one-sentence intent ("borrows X from Y because…"), and main tradeoffs.
7. **Exploration exemption**: raw hex colors, px sizes and font values are allowed here. Do not create variables, components, component sets or instances.
8. Export/inspect the directions (`export_image`) for overflow, broken wrapping, missing fonts or accidental clipping; fix what is broken.

## Stop

Show all directions (exported images or the open document), name the differences in one line each, and ask the user to pick one direction or an explicit hybrid ("layout from B, type from A…"). Record a given answer in the `Directions` Spec as `Chosen direction: <letter> — <name>`; then route to `jsardev-design-foundations`. Do not build Foundations in this stage.

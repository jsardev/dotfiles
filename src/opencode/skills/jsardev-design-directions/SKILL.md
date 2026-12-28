---
name: jsardev-design-directions
description: JSARDev Design stage 2 — build six distinct shadcn-based directions of the key screen on raw values in OpenPencil, label shared regions for picking, then compose the user's picks into an approved Final direction. Use after init has PRODUCT.md and a chosen key screen.
---

# JSARDev Design — Directions

Stage 2: six exploratory directions of the key screen on raw values, then one composed `Final direction`. End by asking the user to pick and approve. Do not create tokens, components or production screens.

## Preconditions

- `PRODUCT.md` exists in the project directory with `## Design` (key screen, platform, viewport, theme modes, UI language, copy frame, avoid, references). If not, load `jsardev-design-init`.
- Read `PRODUCT.md` fully. The key screen, copy language and theme mode come from it; never invent them.
- If the user is replying with picks for existing directions in this session, skip building and go to step 4 (`Final direction`).
- If the user is approving `Final direction`, record it in the `Directions` Spec and route to `jsardev-design-foundations`.

## Craft skills to load before deciding

| Before | Load | Applies to |
| --- | --- | --- |
| shaping the visual worlds | `impeccable` — `reference/craft-floor.md`, `reference/new-work-world.md` | distinct worlds, craft floor |
| writing any UI copy in the frames | `better-writing` | headlines, body, labels, buttons, empty/error copy |
| choosing fonts, type sizes and hierarchy | `better-typography` | pairing, scale, leading, tracking |
| composing the screen layout | `better-layout` | grouping, alignment, spacing rhythm |
| styling surfaces, radii, shadows, icons | `better-ui` | cards, buttons, image treatments |

Use their principles, not CSS. This page is raw: no variables, no token bindings, no components or instances.

## Build the directions

1. Check the Cloud document (`list_documents`, `list_pages`). Create the `Directions` page lazily with `create_page { name: "Directions" }` if missing. Never create a Mood board page.
2. Check fonts before relying on them: verify the faces load in OpenPencil; if a direction needs a paid or unavailable face, find an open alternative with `designtaste__search_fonts` and note the substitution. Use the user-named references from `PRODUCT.md` when present; do not gather references otherwise.
3. Check shadcn anatomy live: before building, confirm the components you plan to use with the shadcn MCP server or `context7` (parts, `variant` and `size` values). For a custom component shadcn does not ship, load the `ui-sdk` skill for part and behavior inspiration.
4. Build **6 directions** side by side on the page. Each is a static frame of the **key screen** at the viewport and theme mode from `PRODUCT.md`. Name them `Direction A — <name>` … `Direction F — <name>`.
5. Each direction is a different visual world — not a recolour of one layout. Vary at least four of: composition/grid, which shadcn components appear and how they are used, type pairing and scale, palette and surfaces, density/spacing, radius/shape language, imagery treatment. All six share the shadcn component vocabulary: name elements inside frames with shadcn component names (`Button`, `Card`, `Input`, `Badge`, `Tabs`, `Sidebar`, …) and build their anatomy like shadcn so code conversion is direct.
6. Use real copy from `PRODUCT.md` in the UI language, following the copy frame and `better-writing`. No lorem ipsum and no invented proof: if real numbers, quotes or logos are not in the brief, leave a clearly marked placeholder or omit them.
7. **Region labels**: pick the common regions of the key screen dynamically (for example `Header`, `Hero`, `CTA`, `Pricing`, `Sidebar`, `Footer`, depending on the screen). Name the region frame with the same region name in every direction where it appears, so the user can say "Header from B, Hero from D". Regions are frames or sections inside the direction frame.
8. Add a `Spec` block per direction with: direction name, one-sentence intent, the main traits (layout, components used, type, palette, density, radius), the regions it contains, and tradeoffs.
9. **Exploration exemption**: raw hex colors, px sizes and font values are allowed here and in `Final direction`. Do not create variables, components, component sets or instances.
10. Export/inspect all six directions (`export_image`) for overflow, broken wrapping, missing fonts or accidental clipping; fix what is broken.

## Stop after the six directions

Show the six directions (exported images or the open document), give one line of differences each and the region map, and ask the user to pick: one direction as a whole, a per-region mix ("Header from B, Hero from D, buttons from A"), or a whole direction plus free-text tweaks. Do not build `Final direction` until the user answers.

## Compose `Final direction`

1. Build one frame `Final direction — <name>` on the `Directions` page from the user's picks: duplicate the chosen regions, resolve clashes in type, palette, spacing and radius, and apply the user's tweaks. Still raw values.
2. When picks conflict or a mix is ambiguous, ask one question with a recommendation before building.
3. Export/inspect the frame; fix overflow, wrapping and clipping.
4. Write a `Directions` Spec with the picks (`Chosen: <whole direction or region picks>`), tweaks applied, and the `Final direction` frame ID.
5. Report the composed frame and ask the user to approve `Final direction`. When approved, route to `jsardev-design-foundations`. Do not build Foundations in this stage.

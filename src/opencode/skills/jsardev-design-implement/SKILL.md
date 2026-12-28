---
name: jsardev-design-implement
description: JSARDev Design stage 4 — build the target screen and any requested screens or flows in OpenPencil from the approved Final direction, using Foundations tokens and shadcn component instances. Use after Foundations is approved.
---

# JSARDev Design — Implement

Stage 4: build the target screen from `Final direction` and any requested screens or flows on the approved token system and component library. End with a review report.

Read [references/components.md](../jsardev-design/references/components.md) and [references/craft.md](../jsardev-design/references/craft.md) before building.

## Preconditions

- `Foundations` exists with the approved token sheet, and `Components` holds the shadcn component sets. If not, route to `jsardev-design-foundations`.
- `Directions` has the approved `Final direction` frame. Read it, `PRODUCT.md` (facts, language, copy frame, modes, viewport, avoid list) and the `Token rules` / `Component rules` specs.

## 1. Orient

- List existing variables (`variables` / `export_design_tokens`) and components (`find_nodes` for `COMPONENT` / `COMPONENT_SET` per page). Reuse existing tokens and components. Never overwrite or rename them silently.
- If a needed role is missing, add a semantic token per the extension rule in [references/tokens.md](../jsardev-design/references/tokens.md) and update the Foundations specimen and notes; never use a literal value.

## 2. Load craft skills when the work touches their domain

Triggers are in [references/craft.md](../jsardev-design/references/craft.md). In short:

- before writing or editing any title, description, label, button, empty/error copy → `better-writing`;
- before any type-scale, size, weight, leading, tracking or wrapping decision → `better-typography`;
- before composing a layout, spacing or responsive structure → `better-layout`;
- before choosing or checking a color role or contrast pair → `better-colors`;
- before polishing surfaces, radii, shadows or icons → `better-ui`;
- before adding any animation or transition → `better-motion`;
- before finishing a screen or flow → `better-interface`, and `impeccable` (`reference/critique-rubric.md`) for the review.

Load the skill before the decision, not as an after-the-fact review. Apply its principles through OpenPencil tokens and props, never by adding CSS.

## 3. Build the target screen

- Create the `Screens` page lazily with `create_page { name: "Screens" }` if missing.
- Rebuild `Final direction` as the target screen on `Screens` (name it after the key screen from `PRODUCT.md`): same content, copy and composition, with auto layout where it helps, using `Component` instances from `Components` and `Semantic` color/radius tokens plus `Primitives` Tailwind scales.
- Every color/fill/stroke, text size/line-height/tracking/weight, padding/gap, radius, border width and shadow binds a token. Layout widths/heights and grid tracks may stay numeric when no token fits. Never reference primitive color ramps directly.
- Use real copy from `PRODUCT.md` in the UI language and keep the copy frame; no lorem ipsum, no invented metrics, testimonials or logos.
- Build additional screens or flows only when requested; keep consistent spacing and modes with the target screen.
- Leave `Final direction` untouched on `Directions` as reference.

## 4. Components and variants

- Prefer existing shadcn component sets. For a new standard control, add the shadcn component set on `Components` with its full standard axes (see [references/components.md](../jsardev-design/references/components.md)) and use instances on `Screens`.
- A product-specific pattern repeated two or more times across screens may become a local component on `Components`; a one-off group stays a frame. Name it by role; never rename or fork a shadcn component.
- Screens contain only instances of `Components`; no detached copies, no component sets on `Screens`.

## 5. Validate

- Run OpenPencil `lint` and fix real findings (not deliberate conventions). Check variables and bindings and component instances.
- Export each new screen and inspect for overflow, clipping, broken wrapping, missing fonts and wrong mode. Measure contrast for text/surface pairs actually used.
- Check that all instances are linked to main components, no duplicated one-off component copies exist, and every screen uses tokens.
- Compare the target screen with `Final direction` (`diff_pixels` or side by side); any difference must be an explained token-snapping or component change.
- Report anything you could not verify.

## 6. Stop

Report: screens built, components added (with axes and properties), tokens added, checks run, open questions. Wait for review.

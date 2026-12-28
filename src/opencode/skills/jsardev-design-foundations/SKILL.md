---
name: jsardev-design-foundations
description: JSARDev Design stage 3 — extract the project's token system from the chosen Direction in OpenPencil, build the Foundations page, and rebuild the chosen screen as the token-bound canonical screen on Screens. Use after a Direction has been chosen and before implementing screens or components.
---

# JSARDev Design — Foundations

Stage 3: turn the chosen Direction into the project's tokens and canonical screen. End by asking the user to approve Foundations. Do not build reusable components or additional screens here.

Read [references/tokens.md](references/tokens.md) before generating anything.

## Preconditions

- A `Mood board` brief and a `Directions` page with a chosen direction exist. If the user just stated the choice in this conversation, record it in the `Directions` Spec (`Chosen direction: <letter> — <name>`). If no direction was chosen, ask the user to pick or route back to `jsardev-design-directions`.
- Re-read the brief: key screen frame ID, platform, viewport, brand color (if any), theme modes (Light / Dark / both), language, copy frame, real material, avoid list.

## Craft skills

Load before the work they govern:

- `better-colors` — **before** choosing any color role or ramp; mandatory for this stage.
- `better-typography` — before setting the type scale and type roles.
- `better-ui` — before defining radius, shadow and elevation roles.

Translate their rules to OpenPencil variables, not CSS.

## 1. Choose the preset

Pick `product`, `editorial` or `soft` from [references/tokens.md](references/tokens.md) that matches the chosen Direction and say why in one sentence. If two fit and the choice changes the result, ask one question with a recommendation. Record `Preset: <name>` in the Foundations Spec.

## 2. Generate tokens from zero

Tokens are generated for this project. Use the preset and the chosen Direction's measured visual traits; never copy another project's values.

- **Collections**: `Primitives` (raw color ramps and raw numeric scales) and `Semantic` (roles; color roles alias primitives, numeric roles alias raw scale steps). Follow the naming, roles and mode rules in [references/tokens.md](references/tokens.md).
- **Colors**:
  - Accent = the user's brand color when given; otherwise the dominant accent hue of the chosen Direction. Neutral tinted toward the accent/ink.
  - One neutral ramp, one accent ramp, plus only status ramps the product actually renders.
  - Build ramps with the `better-colors` OKLCH rules. Use `standby-design__generate_color_palette` (brandHex, themeName, chromaScale matching the direction) as the OKLCH calculator and sanity check; record its returned share URL in the Foundations Spec. Do not paste its roles blindly — the `Primitives` → `Semantic` structure and the roles you actually use win.
  - Measure contrast for every text/surface pair actually used, in each mode. Never estimate. If a pair fails, move it to the correct ramp step or adjust the role and remeasure before locking tokens.
- **Scales**: spacing, radius, border widths, type sizes/line-heights/tracking, shadows/elevation; motion duration/easing only if the product uses motion. Snap chosen-direction values onto the preset scales rather than copying arbitrary pixels. Record font families and weight rules as named typography rules on Foundations (bind the fields OpenPencil can bind to variables; do not invent variable types).
- **Modes**: create `Light` always; add `Dark` only when the brief says Dark or both. Dark is never a straight inversion: swap semantic roles, lower accent chroma, widen the dark end and remeasure every text/surface pair.
- Create variables with OpenPencil's variable facilities (`defineVars` / `defineMode` / `designVar` in JSX, or `import_design_tokens`), then verify with `variables` or `export_design_tokens`. Semantic color tokens must reference primitive variables, not duplicate hex values.

## 3. Build the `Foundations` page

Create it lazily with `create_page { name: "Foundations" }` if missing.

- A `Spec` layer `Token rules` with: preset and why, brand color source, modes, accent/neutral derivation, `standby-design` share URL (if used), measured contrast pairs, font families and weights, and any extension rules for future tokens.
- A visual token sheet, all specimens bound to semantic variables:
  - palette swatches with token name, resolved value and role;
  - type specimens at each type role (display, headings, body, caption, label), bound to its type tokens;
  - spacing bars/inset examples bound to spacing roles;
  - radius samples, border widths, elevation/shadow samples;
  - both Light and Dark views when both exist.
- No orphan steps: every primitive ramp step is referenced by a semantic role or documented as part of the scale; no unused status ramp.

## 4. Rebuild the canonical screen

- Create `Screens` lazily with `create_page { name: "Screens" }` if missing.
- Rebuild the chosen Direction frame as `Canonical screen — <key screen>` on `Screens`: same content, copy and composition, with auto layout where it helps. Bind every color/fill/stroke, text size/leading/tracking, padding/gap, radius, border width and shadow to a semantic token (`designVar` / variable references). No raw values for those; layout dimensions/grid columns that are not tokens may stay numeric.
- Do not create components, component sets or instances yet — frames, text, icons and shapes only.
- Leave the original chosen Direction frame untouched on `Directions` as reference.
- Refresh the `Directions` Spec `Chosen direction` if not already recorded.
- Validate: export the Direction and the canonical screen, compare them side by side or with `diff_pixels`; any difference must be an explained token-snapping change. Run `lint`/variables check and fix real findings.

## 5. Stop

Report the preset, collection/token counts, key roles, `standby-design` link, measured contrast results and the canonical-screen comparison. Ask the user to approve Foundations. Do not start `jsardev-design-implement` work in this stage.

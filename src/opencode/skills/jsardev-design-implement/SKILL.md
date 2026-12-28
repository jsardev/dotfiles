---
name: jsardev-design-implement
description: JSARDev Design stage 4 — build screens and reusable components in OpenPencil on the approved token system. Use after Foundations and the canonical screen are approved, or when adding screens/flows/components to an existing token-bound project. Enforces semantic tokens, lazy component extraction and disciplined variants.
---

# JSARDev Design — Implement

Stage 4: build requested screens and extract reusable components, all on the approved token system. End with a review report.

Read [references/craft.md](references/craft.md) and [references/components.md](references/components.md) before building.

## Preconditions

- `Foundations` exists with the approved token sheet, and `Screens` contains the canonical screen. If not, route to `jsardev-design-foundations`.
- Read the `Design brief` Spec for product facts, language, copy frame, modes and viewport. Read `Token rules` on Foundations for token names and extension rules.

## 1. Orient

List existing variables (`variables` / `export_design_tokens`) and components (`find_nodes` for `COMPONENT` / `COMPONENT_SET` per page). Reuse existing semantic tokens and components. Never overwrite or rename them silently. If a needed role is missing, add a semantic token (aliasing an existing primitive scale step when one fits) and update the Foundations token sheet and notes; do not use a literal value.

## 2. Load craft skills when the work touches their domain

The trigger table lives in [references/craft.md](references/craft.md). In short:

- before writing or editing any title, description, label, button, empty/error copy → load `better-writing`;
- before any type-scale, size, weight, leading, tracking or wrapping decision → `better-typography`;
- before composing a layout, spacing or responsive structure → `better-layout`;
- before choosing or checking a color role or contrast pair → `better-colors`;
- before polishing surfaces, radii, shadows or icons → `better-ui`;
- before adding any animation/transition → `better-motion`;
- before finishing a screen or flow → `better-interface` as the cross-discipline review.

Load the skill before the decision, not as an after-the-fact review. Apply its principles through OpenPencil tokens and props, never by adding CSS.

## 3. Build screens

- Build each requested screen on `Screens` (beside the canonical screen with consistent spacing), using frames, auto layout and text. Use real copy from the brief and keep the copy frame; no lorem ipsum, no invented metrics, testimonials or logos.
- Bind every color/fill/stroke, text size/leading/tracking, padding/gap, radius, border width and shadow to **semantic** tokens. Never raw hex/px for these fields. Layout widths/heights and grid tracks may stay numeric when no token fits. Never reference primitive tokens directly from layers or components.
- Use `render` JSX with `designVar` references (or structured paints bound to variables). If a variable name is ambiguous across collections, pass the collection name. Verify bindings with `variables`.

## 4. Components and variants

- Do not build a component library up front. Build the screen first; when a pattern appears **two or more times** across screens, or is a standard control that will recur, promote it to a main `Component` on `Components` (create the page lazily) and replace its occurrences with `Instance`s. One-off groups stay frames.
- Every component lives on `Components`; screens contain only instances. Components reference semantic tokens only.
- Follow [references/components.md](references/components.md) for every component set: independent variant axes only, only valid combinations, boolean properties for visibility, text properties for copy, instance swap for one nested icon/component, slots for variable content, nested `exposed` properties only when the outer instance needs to edit them. No catch-all `type`/`variant` property with many unrelated values, no full Cartesian product, no appearance-based names.
- Name layers, components and properties by role. Keep variant/property vocabulary consistent across the library.
- Verify a few real instance combinations, especially boolean/property changes, narrow widths and long copy.

## 5. Validate

- Run OpenPencil `lint` and fix real findings (not deliberate conventions). Check variables/bindings and component instances.
- Export each new screen and inspect for overflow, clipping, broken wrapping, missing fonts and wrong mode. Measure contrast for text/surface pairs actually used.
- Check that all instances are linked to main components, no duplicated one-off component copies exist, and every screen uses semantic tokens.
- Report anything you could not verify.

## 6. Stop

Report: screens built, components created (with variant axes and properties), tokens added, checks run, open questions. Wait for review.

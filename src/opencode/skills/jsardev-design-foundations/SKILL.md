---
name: jsardev-design-foundations
description: JSARDev Design stage 3 — turn the approved Final direction into shadcn-named tokens and a shadcn component library in OpenPencil. Builds the Foundations page (token sheet) and Components page (full standard shadcn variant axes for every component visible on the screen). No screens in this stage. Use after Final direction is approved.
---

# JSARDev Design — Foundations

Stage 3: tokens and components for the approved `Final direction`. End by asking the user to approve Foundations. Do not build screens here — the target screen is built in `jsardev-design-implement`.

Read [references/tokens.md](../jsardev-design/references/tokens.md) and [references/components.md](../jsardev-design/references/components.md) before building anything.

## Preconditions

- `PRODUCT.md` has the brief and `## Design`; `Directions` has an approved `Final direction` frame. If not, route back to `jsardev-design-directions` (or init when the brief is missing).
- Re-read `PRODUCT.md`: key screen, platform, viewport, theme modes, UI language, copy frame, avoid list, brand color if any.
- Read the `Final direction` frame and the `Directions` Spec for picks and tweaks.

## Craft skills

Load before the work they govern:

- `better-colors` — **before** choosing any color role or ramp; mandatory for this stage.
- `better-typography` — before setting the type scale.
- `better-ui` — before defining radius, shadow and elevation.
- `ui-sdk` — before designing a custom component shadcn does not ship.

Translate their rules to OpenPencil variables and props, not CSS.

## 1. Tokens

Follow [references/tokens.md](../jsardev-design/references/tokens.md).

- Two collections: `Semantic` (shadcn CSS variable names: colors and radius) and `Primitives` (color ramps and Tailwind v4 theme scales: spacing, type, tracking, weight, shadow). Use only the shadcn roles the design consumes; add `sidebar*` and `chart-*` only when the screen needs them.
- Read the `Final direction` for the actual accent, neutral, radius base and font choices; snap them onto Tailwind scale steps rather than keeping arbitrary pixels. Confirm current shadcn token names with the shadcn MCP server or `context7` before naming.
- Modes: create `Light` always; add `Dark` only when `PRODUCT.md` says Dark or both. Dark is shadcn's `.dark` — roles alias different primitive steps and every used pair is remeasured.
- Build ramps with `better-colors` OKLCH rules; `standby-design__generate_color_palette` may serve as calculator and contrast check (record its share URL in `Token rules`). Measure contrast for every text/surface pair used in each mode; fix failing pairs before locking.
- Create variables with `defineVars` / `defineMode` / `designVar` in JSX or `import_design_tokens`, then verify with `variables` or `export_design_tokens`. Semantic color roles must alias primitive variables.

## 2. `Foundations` page

Create it lazily with `create_page { name: "Foundations" }` if missing.

- A `Spec` layer `Token rules` with: accent source, modes, mapping table (shadcn token → OpenPencil collection/name → CSS variable or Tailwind class), measured contrast pairs, font families and weights, `standby-design` URL if used, extension rules.
- A visual token sheet, all specimens bound to tokens:
  - color swatches with role name, resolved value and use, in each mode;
  - type specimens for the scale steps with family and weight rules;
  - spacing bars on the Tailwind spacing scale;
  - radius samples (`radius`, `radius-sm/md/lg/xl`), shadow samples and border widths;
  - Light and Dark views when both exist.
- No orphan tokens: every ramp step is consumed by a semantic role or documented as part of the scale; no unused status ramp.

## 3. `Components` page

Create it lazily with `create_page { name: "Components" }` if missing.

- List the shadcn components visible on `Final direction` (for example `Button`, `Input`, `Card`, `Badge`, `Tabs`, `Sidebar`, `Table`, `Dialog`, `DropdownMenu`). Confirm each component's current anatomy, props and `variant`/`size` values live with the shadcn MCP server or `context7`.
- Build each as a `ComponentSet` named with the shadcn component name, following [references/components.md](../jsardev-design/references/components.md): shadcn part layer names, **full standard shadcn variant axes** (`variant`, `size` with shadcn values, even when the screen shows only one), `TEXT` properties for copy, `BOOLEAN` for visibility, `INSTANCE_SWAP` for lucide icons, slots for variable content. Use OpenPencil's Reka UI parts where shadcn is built on Reka.
- For a custom component shadcn does not ship, load the `ui-sdk` skill for parts and behavior, then build it with the same naming and axis discipline.
- Every color, radius, border and spacing binds `Semantic` tokens or `Primitives` Tailwind scales; no raw values, no primitive color ramps.
- Add a `Spec` layer `Component rules` on the page: each component's purpose, parts, axes, shadcn source checked, when not to use it.
- Verify real instances: every variant once, boolean off/on, long copy, narrow width, icon swap, disabled/invalid where they exist.

## 4. Stop

Check before reporting:

- `Foundations` token sheet exported and inspected in each mode; contrast measured;
- every component visible on `Final direction` exists as a shadcn-named `ComponentSet` with full standard axes and semantic bindings;
- no screen was created on `Screens`; no raw values outside `Directions`.

Report token collections and counts, key roles, modes, contrast results, components with axes, and the `Token rules` / `Component rules` specs. Ask the user to approve Foundations; next stage is `jsardev-design-implement`.

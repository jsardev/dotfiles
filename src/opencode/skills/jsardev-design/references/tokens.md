# Tokens: shadcn names in OpenPencil variables

Read before `jsardev-design-foundations` builds or changes a token system. `better-colors` owns color rules; this file owns how those rules become OpenPencil variables that map 1:1 to shadcn/ui and Tailwind v4 code.

Before naming anything, confirm the current shadcn token list with the shadcn MCP server or `context7` (shadcn/ui docs, theming page). The names below are the baseline; the live docs win when they differ.

## Collections

| Collection | Holds | Bound on layers? |
| --- | --- | --- |
| `Semantic` | shadcn semantic tokens: color roles and radius roles | Yes, always for color and radius |
| `Primitives` | Color ramps and Tailwind v4 theme scales (spacing, type, tracking, leading, weights, shadows) | Tailwind scales yes, color ramps never |

- Color ramps are never bound to layers. A layer uses a `Semantic` color role.
- Tailwind scales are the utility classes themselves (`p-4`, `text-sm`, `font-medium`), so binding them directly keeps the mapping to code exact. Do not wrap them in extra semantic aliases.
- A raw hex value, or a numeric value outside a scale, is a defect.

## Semantic color roles (shadcn CSS variables)

Use only the roles the design consumes. Add optional groups only when a screen needs them.

| Role | CSS variable | Typical use |
| --- | --- | --- |
| `background` | `--background` | page background |
| `foreground` | `--foreground` | default text |
| `card` / `card-foreground` | `--card` / `--card-foreground` | card surface and text |
| `popover` / `popover-foreground` | `--popover` / `--popover-foreground` | menus, popovers, dialogs |
| `primary` / `primary-foreground` | `--primary` / `--primary-foreground` | main action, brand emphasis |
| `secondary` / `secondary-foreground` | `--secondary` / `--secondary-foreground` | secondary surfaces and buttons |
| `muted` / `muted-foreground` | `--muted` / `--muted-foreground` | subtle surfaces, secondary text |
| `accent` / `accent-foreground` | `--accent` / `--accent-foreground` | hover and highlight surfaces |
| `destructive` / `destructive-foreground` | `--destructive` / `--destructive-foreground` | destructive actions, errors |
| `border` | `--border` | default borders and separators |
| `input` | `--input` | form control borders |
| `ring` | `--ring` | focus rings |
| `sidebar`, `sidebar-foreground`, `sidebar-primary`, `sidebar-primary-foreground`, `sidebar-accent`, `sidebar-accent-foreground`, `sidebar-border`, `sidebar-ring` | `--sidebar-*` | only when the screen has a sidebar |
| `chart-1` … `chart-5` | `--chart-*` | only when the screen has charts |

## Semantic radius roles

shadcn derives radius steps from one base value (`--radius`). Keep the same structure:

| Role | CSS variable | Value |
| --- | --- | --- |
| `radius` | `--radius` | the base, chosen from `Final direction` |
| `radius-sm` | `--radius-sm` | base − 4 px |
| `radius-md` | `--radius-md` | base − 2 px |
| `radius-lg` | `--radius-lg` | base |
| `radius-xl` | `--radius-xl` | base + 4 px |

Create only the steps the design uses, or all four when the component library needs them. Pill shapes use a full radius on the layer, not a token.

## Primitive naming

| Kind | Pattern | Maps to |
| --- | --- | --- |
| Color ramps | `neutral/50` … `neutral/950`, `accent/50` … `accent/950`, status ramps only when rendered | Tailwind palette steps or custom ramps |
| Spacing | `spacing/1`, `spacing/2`, `spacing/4` … — name is the Tailwind multiplier, value is multiplier × 0.25 rem (4 px at 16 px root) | `p-4`, `gap-2`, `mt-8` |
| Type size | `text-xs`, `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl`, … | `text-sm` |
| Line height | `text-sm--line-height` paired with its size token | Tailwind's paired leading for that size |
| Tracking | `tracking-tight`, `tracking-normal`, `tracking-wide`, … | `tracking-tight` |
| Font weight | `font-weight-medium`, `font-weight-semibold`, … | `font-medium` |
| Shadow | `shadow-sm`, `shadow-md`, `shadow-lg`, … | `shadow-md` |

Tailwind v4 spacing is one multiplier scale, so `spacing/4` means 1 rem and corresponds to `p-4`. Never name a spacing token by pixel value (`space/16`) — the multiplier name is what code uses.

Font families are recorded as named typography rules in the `Token rules` Spec and on the Foundations specimen (display face, body face, mono, weight per role). Bind size, line height, tracking and weight fields to variables where OpenPencil accepts them; do not invent a binding the renderer rejects.

## Modes

- Always create `Light`.
- Add `Dark` only when `PRODUCT.md` says Dark or both.
- `Dark` is shadcn's `.dark` class: semantic roles alias different primitive steps. It is not a straight inversion — swap roles, lower accent chroma, widen the dark end, and remeasure every used pair (`better-colors`).
- Optional sidebar and chart roles appear in every mode the design has.

## Building the ramps

- Accent comes from the brand color in `PRODUCT.md` when given, otherwise from the dominant accent of `Final direction`. Neutral is tinted toward the accent or ink.
- One neutral ramp, one accent ramp, plus only the status ramps the product renders.
- Derive ramps with `better-colors` OKLCH rules. `standby-design__generate_color_palette` may be used as a calculator and contrast sanity check; record its share URL in `Token rules`. Do not paste its roles blindly.
- Measure contrast for every text/surface pair actually used, in each mode. Never estimate. Fix a failing pair by moving to the right ramp step or role and remeasure before locking tokens.
- Color is never the only signal for status.

## OpenPencil mechanics

- Create variables with `defineVars` / `defineMode` / `designVar` in JSX or `import_design_tokens`, then verify with `variables` or `export_design_tokens`.
- Semantic color roles must reference primitive variables, not duplicate hex values.
- Layers bind `designVar('Semantic', 'background')`, `designVar('Primitives', 'spacing/4')` and so on. Pass the collection name when a name is ambiguous.

## Extending tokens later

In later stages, when a screen needs a value with no token:

1. Reuse an existing token if it fits.
2. Otherwise add a missing shadcn role (alias primitive steps in every mode) or a missing Tailwind scale step the scale genuinely produces; add it to the Foundations specimen and notes.
3. Never add a literal value, never bind a primitive color ramp directly, never create a role with no consumer.

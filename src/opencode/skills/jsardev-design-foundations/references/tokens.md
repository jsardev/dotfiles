# Tokens, tiers and presets

Read this before `jsardev-design-foundations` builds or changes a token system. `better-colors` owns color rules; this file owns how those rules become OpenPencil variables in our two-tier structure.

## Collections

Create two variable collections per document:

| Collection | Holds | Used by layers? |
| --- | --- | --- |
| `Primitives` | Raw color ramps and raw numeric scale steps | Never |
| `Semantic` | Roles. Color roles alias primitives; numeric roles alias raw scale steps (or hold a value only where no raw step fits) | Always |

Layers and components reference only `Semantic` variables. A primitive used directly on a layer is a defect. When a new need appears, add a semantic role and point it at the nearest raw step; add a raw step only when the scale rule genuinely produces one.

## Modes

- Always create `Light`.
- Add `Dark` only when the brief says Dark or both.
- Dark semantics alias different primitive steps; they are not the light values inverted. Swap roles first, lower accent chroma, widen the dark end, and remeasure every used pair (see `better-colors`).

## Primitive naming

| Kind | Pattern | Notes |
| --- | --- | --- |
| Color ramps | `neutral/50` … `neutral/950`, `accent/50` … `accent/950`, `success/*`, `warning/*`, `danger/*` | Only status ramps the product renders |
| Spacing | `space/4`, `space/8`, `space/12` … | The name is the pixel value; raw steps come from the preset |
| Radius | `radius/0`, `radius/4`, `radius/8` … `radius/full` | Name is px, `full` is the pill value |
| Type size | `font-size/13`, `font-size/16` … | Pixel values from the type scale |
| Leading | `leading/20`, `leading/24` … | In the unit OpenPencil accepts for `lineHeight`; verify in a specimen |
| Tracking | `tracking/0`, `tracking/-1` … | Use the unit OpenPencil accepts for `letterSpacing`; verify |

## Required semantic roles

Start from the roles the screens actually use; do not create roles nothing consumes.

**Color roles** (examples of names; keep them role-based, no hue/component names):

- Surfaces: `bg/page`, `bg/surface`, `bg/subtle`, `bg/raised`
- Text: `text/primary`, `text/secondary`, `text/muted`, `text/on-accent`, `text/accent`
- Accent: `accent/solid`, `accent/solid-hover`, `accent/solid-pressed`, `accent/soft`, `accent/on-soft`, `accent/border`
- Lines: `border/subtle`, `border/default`, `border/strong`, `focus/ring`
- Status only if rendered: `status/danger/*`, `status/success/*`, `status/warning/*`, `status/info/*`

Every text/background pair that ships is measured with the actual foreground and background tokens in each mode. A failing pair is reported (pair, measured ratio, threshold) and fixed by moving to the right ramp step or role before tokens are locked. Never let color be the only signal for status.

**Numeric semantic roles** (alias raw steps; reuse before adding):

- Spacing: `space/inset-sm|md|lg`, `space/stack-sm|md|lg`, `space/inline-sm|md`, `space/section-y`, component-specific roles like `space/control-x`, `space/card-pad` only when reused.
- Radius: `radius/control`, `radius/card`, `radius/overlay`, `radius/pill` (plus `radius/none` when really used).
- Typography: type roles (`type/caption`, `type/body`, `type/body-lg`, `type/title`, `type/heading`, `type/display`, optional `type/display-lg`) each with `type/<role>/size`, `type/<role>/leading`, `type/<role>/tracking` aliases.
- Border widths: `border/hairline`, `border/strong` when used.
- Elevation: `elevation/raised`, `elevation/overlay`, etc. Bind effect fields to variables where OpenPencil supports it; otherwise record the exact token values as named elevation rules in the `Token rules` Spec and Foundations specimens and use those values consistently.

Font families and weights are recorded as named typography rules in `Token rules` and on the Foundations specimen (e.g. display face, body face, weight per role). Bind every size, leading and tracking field that OpenPencil accepts as a variable; do not invent a binding the renderer rejects.

## Presets

Pick one preset from the chosen Direction, state why, and confirm with the user if it is genuinely ambiguous. Presets are starting profiles: the Direction may shift a step, but the scale keeps its progression and every step keeps a role.

| Preset | Fits | Type base / ratio | Raw spacing steps (px) | Raw radius steps | Surface character |
| --- | --- | --- | --- | --- | --- |
| `product` | Apps, dashboards, tools, dense product UI | 16 / 1.25 | 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 | 4, 8, 12, 16, full | Quiet borders, light elevation where needed |
| `editorial` | Marketing, content, portfolio, type-led sites | 16 / 1.333 | 4, 8, 16, 24, 32, 48, 64, 96, 128, 160, 192 | 0, 2, 4, 8, full | Flat, hairlines, little or no shadow |
| `soft` | Friendly consumer products, approachable SaaS | 16 / 1.2 | 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96 | 8, 12, 20, 28, full | Rounded, layered soft shadows |

Type roles from a preset: `caption` = base ÷ ratio, `body` = base, `body-lg` = base × ratio, `title` = base × ratio², `heading` = base × ratio³, `display` = base × ratio⁴ (optional `display-lg` = base × ratio⁵). Round to whole pixels, keep the ratio direction, and set leading: display/heading 1.1–1.2, titles 1.2, body 1.5, caption 1.4 (rounded to the line-height values the renderer handles). Large display sizes may carry −1% to −2% tracking; body and captions stay near 0.

Spacing semantic roles alias raw steps by rank and intended job — for example `space/stack-sm` → the 8px step, `space/inset-md` → the 16px step, `space/section-y` → the 64px step. Name and reuse roles; never pick a random raw step at the point of use.

Color ramps are not preset-bound. Derive them from the brand color/accent with `better-colors`, using `standby-design__generate_color_palette` as a calculator and contrast sanity check. Record the `standby.design/system/...` URL it returns in `Token rules`; it is a reference, not the token source.

## Extending tokens later

In later stages, when a screen needs a value with no role:

1. Reuse an existing semantic role if it fits.
2. Otherwise alias the nearest raw step as a new semantic role and add it to the Foundations specimen and notes.
3. Add a raw step only when the preset's progression produces it; note the new step and its consumer.
4. Never add a literal value, never bind a primitive directly, never create a role with no consumer.

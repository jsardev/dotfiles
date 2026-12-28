# Craft skill triggers

Load the listed skill with the `skill` tool **before** the decision it governs, not after. Its rules apply through OpenPencil variables, frames and props — never by adding CSS files, `@apply`, or code artifacts to the design document. Where a skill talks about CSS properties, translate the principle to the equivalent token or field; if OpenPencil has no equivalent, use the closest visual control and say so.

## Triggers by stage

| Stage | Trigger | Load | What it decides |
| --- | --- | --- | --- |
| init | writing `PRODUCT.md` | `impeccable` (`reference/init.md`) | product truth schema, interview rules |
| directions | shaping each visual world | `impeccable` (`reference/craft-floor.md`, `reference/new-work-world.md`) | distinct worlds, craft floor |
| directions | writing UI copy in a variant | `better-writing` | wording, tone, labels, CTA, placeholders |
| directions | choosing fonts or type hierarchy | `better-typography` | pairing, scale, leading, tracking |
| directions | composing the screen | `better-layout` | grouping, alignment, spacing rhythm |
| directions | styling surfaces and icons | `better-ui` | radii, shadows, stroke, icons |
| foundations | choosing color roles or ramps | `better-colors` | ramps, roles, contrast measurement (mandatory) |
| foundations | setting the type scale | `better-typography` | type roles, leading, tracking |
| foundations | setting radius, shadow and elevation roles | `better-ui` | nested radius rule, elevation language |
| foundations | building a custom component | `ui-sdk` | parts, states, behavior model |
| implement | any title, description, label, button, empty/error copy | `better-writing` | copy frame, vocabulary, message clarity |
| implement | type size, weight, leading, tracking, wrapping | `better-typography` | readable measure and hierarchy using type tokens |
| implement | layout, grouping, spacing, responsive structure | `better-layout` | grouping with space, alignment edges, resize behavior |
| implement | color role choice or contrast check | `better-colors` | role use and measured contrast |
| implement | surfaces, radii, shadows, icon polish | `better-ui` | optical alignment, radius nesting, icon treatment |
| implement | any animation, transition or state change | `better-motion` | whether to animate and exact motion values |
| implement | finishing a screen or flow | `better-interface` | consolidated cross-discipline review |
| implement | final review | `impeccable` (`reference/critique-rubric.md`) | heuristic critique |

## Inputs from the pipeline

- `PRODUCT.md` carries the product truth, UI language, copy frame, theme modes, platform, viewport, avoid list and any user-named references. Every stage reads it; `better-writing` starts from its copy frame.
- `Final direction` on `Directions` carries the chosen composition, palette, type and component choices. Foundations turns it into tokens and components; implement rebuilds it.
- `Token rules` and the `Foundations` page carry token names and values. `better-typography`, `better-colors` and `better-ui` work inside those tokens; a needed extension follows the token extension rule in `references/tokens.md`.
- `better-interface` and the critique rubric reference code-oriented checks (CSS, ARIA, focus behavior). In a static OpenPencil design, apply the parts that exist on the canvas (hierarchy, overflow, truncation, contrast, state coverage) and list runtime-only checks as unverified rather than pretending they pass.

## Output shape

Craft work leaves no separate report file. Its result is visible in the design and, where a rule was broken and then fixed, in the final report line (what the fix was). Do not quote whole skill text back to the user.

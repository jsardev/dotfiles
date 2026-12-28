# Craft skill triggers

Load the listed skill with the `skill` tool **before** the decision it governs, not after. Its rules apply through OpenPencil variables, frames and props — never by adding CSS files, `@apply`, or code artifacts to the design document. Where a skill talks about CSS properties, translate the principle to the equivalent token/field; if OpenPencil has no equivalent field, use the closest visual control and say so.

| Stage | Trigger | Load | What it decides |
| --- | --- | --- | --- |
| directions | writing UI copy in a direction | `better-writing` | wording, tone, labels, CTA, placeholders |
| directions | choosing fonts or type hierarchy | `better-typography` | pairing, scale, leading, tracking |
| directions | composing a screen | `better-layout` | grouping, alignment, spacing rhythm |
| directions | styling surfaces and icons | `better-ui` | radii, shadows, stroke, icons |
| foundations | choosing color roles or ramps | `better-colors` | ramps, roles, contrast measurement (mandatory) |
| foundations | setting the type scale | `better-typography` | type roles, leading, tracking |
| foundations | setting radius/shadow/elevation roles | `better-ui` | nested radius rule, elevation language |
| implement | any title, description, label, button, empty/error copy | `better-writing` | copy frame, vocabulary, message clarity |
| implement | type size/weight/leading/tracking/wrapping | `better-typography` | readable measure and hierarchy using type tokens |
| implement | layout, grouping, spacing, responsive structure | `better-layout` | grouping with space, alignment edges, resize behavior |
| implement | color role choice or contrast check | `better-colors` | role use and measured contrast |
| implement | surfaces, radii, shadows, icon polish | `better-ui` | optical alignment, radius nesting, icon treatment |
| implement | any animation, transition or state change | `better-motion` | whether to animate and exact motion values |
| implement | finishing a screen or flow | `better-interface` | consolidated cross-discipline review |

## Inputs from the pipeline

- The `Design brief` Spec carries the copy frame: language, voice, core terms, casing. `better-writing` starts from those strings, not from a new voice.
- `Token rules` and `Foundations` carry typography families/weights and all type, color, spacing, radius, border and elevation tokens. `better-typography`, `better-colors` and `better-ui` work inside those tokens; a needed extension follows the token extension rule.
- `better-interface` may reference code-oriented checks (CSS, ARIA, focus behavior). In a static OpenPencil design, apply the parts that exist on the canvas (hierarchy, overflow, truncation, contrast, state coverage) and list the runtime-only checks as unverified rather than pretending they pass.

## Output shape

Craft work leaves no separate report file. Its result is visible in the design and, where a rule was broken and then fixed, in the final report line (what the fix was). Don't quote whole skill text back to the user.

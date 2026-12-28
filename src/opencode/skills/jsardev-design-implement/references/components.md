# Components, properties and variants

Read before creating any component set in `jsardev-design-implement`. The rules come from Figma Help, Nathan Curtis, Brad Frost, Material 3 and OpenPencil's authoring docs; the last section maps them to OpenPencil syntax.

## When to make a component

- Promote a pattern to a **main component** when it appears two or more times across screens, or is a standard control that will recur (button, input, select, checkbox, radio, tab, menu item, dialog, toast, badge).
- A one-off group or decoration stays a frame/group. Do not create a component just because a layer has a name.
- A repeated product-specific composition is a **recipe**: it may be a local component on `Components`, but don't force it into a shared primitive.
- Build screens first in `implement`; extract the component when repetition is visible. Shared atoms feed larger components by nesting instances, not by duplicating their structure.

## Variant axis vs component property

| Need | Use | Not |
| --- | --- | --- |
| Visually or structurally distinct style/size/state (colour emphasis, size, density, state) | Variant axis | A property |
| Show/hide one optional layer (icon, helper text, badge) | `BOOLEAN` property on `visible` | A `Has icon=Yes/No` variant pair |
| Per-instance words (label, title, message, value) | `TEXT` property | Duplicated variants or overrides |
| Swap one nested icon/component in a fixed slot | `INSTANCE_SWAP` property | A variant per icon or a new component per icon |
| Variable content count/arrangement (list, card body, modal content) | Slot, filled by content | Variants or swap for unknown children |
| Expose a nested instance's properties to the outer instance | `exposed` on the nested `Instance` | Flattening the nested component or duplicating its properties |
| Selected/error/disabled/loading appearance | Variant axis (e.g. `State`, `Validation`) | A `BOOLEAN` property (Figma BOOLEAN only toggles visibility) |
| Focus/hover/active | Variant values when the component is interactive and those states are designed | Extra `focus=true`/"hover=true" booleans or props by default |

## Designing variant axes

- One concern per axis: `Emphasis=Primary|Secondary|Ghost` and `Size=Small|Medium|Large` — never `Style=Primary Large` or `Type=Primary-Large`.
- A component set does **not** need the full Cartesian product. Create only valid, useful combinations; impossible pairs are omitted.
- Keep axes small: 2–3 size values at most, and not every component gets every size or every state.
- Mutually exclusive validation is one axis (`Validation=none|error|success`), not independent `error` and `success` flags.
- If two states can coexist, they are separate axes only when the combination is valid and designed (e.g. `Selected` + `Interaction`). Define precedence where they interact (`disabled` wins over hover/focus).
- Avoid a giant enum mixing purpose and appearance (`error|success|red|green|blue|large`) or compound names (`hover selected`). Keep value words purposeful (`Primary`, `Secondary`, `Danger`) and consistent.
- Every interactive component keeps meaningful visible states (`hover`, `focus`, `active`, `disabled`) where the design represents them; focus/hover are usually interaction-driven, so don't expose them as per-instance configuration props unless a real consumer needs it.
- A component set with one member or a boolean that hides everything is a smell: collapse it to a single component with properties.

## Naming and docs

- Name components by what they are/do: `Button`, `TextField`, `StatusBadge` — never `BlueButtonLarge`.
- Use one axis vocabulary across the library: `Size` everywhere, not `Size`/`Scale`/`Dimensions`; `Emphasis` consistently for tone.
- Name nested layers by role (`Label`, `Leading icon`, `Helper text`) so properties and slots bind to something a future editor understands.
- Properties are part of the API: a property/axis rename is a breaking change in a library. Don't silently rename existing ones during implementation.
- Before finishing a component set, test at least: every variant once, boolean off/on, a long text value, narrow width, swap default/other icon, and one disabled/invalid state where it exists.
- Document each component briefly on the `Components` page: purpose, props/axes, when not to use it.

## Anti-patterns

- One `type`/`variant` property with 20+ unrelated values.
- Full Cartesian product of axes, including combinations no screen uses.
- Boolean property for disabled/error/selected (use variants); variant pair for show/hide (use boolean).
- Instance swap for variable-length lists or rich content (use slots).
- Duplicating a component to change one icon or label.
- Appearance-based names, combined compound values, or inconsistent property synonyms.
- Binding components to primitive tokens or raw hex values instead of semantic roles.

## OpenPencil translation

- **Component set**: declare `<ComponentSet name="Button">` with children named by axes, e.g. `<Component name="Size=Medium, Emphasis=Primary">`, and instance with `<Instance of="Button" Size="Medium" Emphasis="Primary" />`. Only author combinations that exist; a missing variant value is an error.
- **Properties**:
  - Text: `text={property('Label', 'Save')}` on a `Text` creates a `TEXT` property.
  - Visibility: `visible={property('Show icon', true)}` on a layer creates a `BOOLEAN` property; set it on an instance as `Show icon={false}`.
  - Swap: `of={property('Icon', iconComponent)}` on an `Instance` creates an `INSTANCE_SWAP` property; its default and values accept `ref()`/component names.
  - One property belongs to the nearest `Component`, or to the `ComponentSet` across variants; same name with two types/defaults is an error.
- **Exposed**: put `exposed` on a nested `Instance` inside a component; the outer instance sets its properties as an object under the nested layer's name, e.g. `Action={{ Emphasis: 'Secondary', Label: 'Save' }}`.
- **Slots**: named frames inside a component receive content through the `Instance`'s tagged children; filling replaces default content, omitting keeps it. Use slots for variable content, not swaps.
- **Tokens**: bind colors/scalars with `designVar('Semantic', 'role-name')` or typed values passed to props; never bind primitives directly. Missing variables error — add them per the token extension rule first.
- **States**: represent real interaction states in the component set only when the product designs them; Expose only booleans that actually gate visibility, and text/swaps that are meant to vary per instance. Keep fixed headings internal.
- **Verify** with actual instances: every variant, boolean toggles, long copy, missing icon swap, narrow width. Keep main components on `Components`; screens hold instances only.

## Sources

- Figma Help — Variants and component set fundamentals: https://help.figma.com/hc/en-us/articles/39636737843735-Components-collection-Variants-and-component-set-fundamentals
- Figma Help — Create and use variants: https://help.figma.com/hc/en-us/articles/360056440594-Create-and-use-variants
- Figma Help — Tips for component management: https://help.figma.com/hc/en-us/articles/39747637290263-Components-collection-Tips-for-component-management
- Figma Help — Explore component properties: https://help.figma.com/hc/en-us/articles/5579474826519-Explore-component-properties
- Figma Help — Slots vs instance swaps vs variants: https://help.figma.com/hc/en-us/articles/38741465279895-The-difference-between-slots-instance-swaps-and-variants
- Figma Help — Create and use slots: https://help.figma.com/hc/en-us/articles/38231200344599/
- Figma blog — Components, styles, and shared library best practices: https://www.figma.com/blog/component-styles-and-shared-library-best-practices/
- Nathan Curtis — The Sorry State of States: https://nathanacurtis.substack.com/p/the-sorry-state-of-states-89dd4668737e
- Nathan Curtis — Purposeful vs Aesthetic Naming: https://nathanacurtis.substack.com/p/purposeful-vs-aesthetic-naming-4390870ef463
- Nathan Curtis — Size in Design Systems: https://nathanacurtis.substack.com/p/size-in-design-systems-64f234aec519
- Brad Frost — Design system components, recipes, and snowflakes: https://bradfrost.com/blog/post/design-system-components-recipes-and-snowflakes/
- Material 3 — Design tokens: https://m3.material.io/foundations/design-tokens/overview
- Material 3 — Type scale & tokens: https://m3.material.io/styles/typography/type-scale-tokens
- OpenPencil — Components: https://openpencil.dev/user-guide/components
- OpenPencil — Design authoring reference: https://openpencil.dev/reference/design-authoring

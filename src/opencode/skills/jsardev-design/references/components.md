# Components: shadcn anatomy in OpenPencil

Read before building any component set in `jsardev-design-foundations` or `jsardev-design-implement`. Components are named, shaped and varied like shadcn/ui so the design converts to shadcn code mechanically.

## Source of truth

Fetch the component's current shadcn page before building it (shadcn MCP server, or `context7` for shadcn/ui docs): parts, props, `variant` and `size` values, states, and the CSS variables each part uses. The live docs win over memory and over the baseline below.

Baseline to expect:

| Component | Parts (layer names) | Variant axes |
| --- | --- | --- |
| `Button` | `Button`, `Icon`, `Label` | `variant=default\|destructive\|outline\|secondary\|ghost\|link`, `size=default\|sm\|lg\|icon` |
| `Badge` | `Badge`, `Icon` | `variant=default\|secondary\|destructive\|outline` |
| `Input` | `Input` | none (states: default, focus, invalid, disabled) |
| `Card` | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardAction`, `CardContent`, `CardFooter` | none |
| `Tabs` | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent` | trigger state |
| `Dialog` | `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogFooter`, `DialogClose` | none |
| `DropdownMenu` | `DropdownMenu`, `DropdownMenuTrigger`, `DropdownMenuContent`, `DropdownMenuItem`, `DropdownMenuLabel`, `DropdownMenuSeparator` | item state |
| `Sidebar` | `Sidebar`, `SidebarHeader`, `SidebarContent`, `SidebarGroup`, `SidebarMenu`, `SidebarMenuItem`, `SidebarMenuButton`, `SidebarFooter` | menu button `size=default\|sm\|lg`, active state |
| `Table` | `Table`, `TableHeader`, `TableBody`, `TableRow`, `TableHead`, `TableCell` | none |

Other shadcn components (`Select`, `Sheet`, `Alert`, `AlertDialog`, `Avatar`, `Checkbox`, `Switch`, `RadioGroup`, `Textarea`, `Label`, `Separator`, `Tooltip`, `Popover`, `HoverCard`, `Accordion`, `Collapsible`, `Toggle`, `ToggleGroup`, `Slider`, `Progress`, `Skeleton`, `Breadcrumb`, `Pagination`, `Command`, `Sonner`) follow the same rules when the screen uses them.

## Building a component set

- Name the `ComponentSet` with the shadcn component name (`Button`, `Card`, `Badge`). No prefixes, no `DS/`, no appearance names.
- Axes use shadcn prop names and values as variant properties: `variant=default`, `variant=outline`, `size=sm`, `size=lg`. A component gets the **full standard shadcn set** of variants and sizes for every axis shadcn defines, even when the screen shows only one of them. Only combinations shadcn actually allows are created; a Cartesian product is not required.
- Variant children are named `variant=…, size=…`; a component with no axes is a plain `Component`.
- Layers inside follow shadcn part names (`Label`, `Leading icon`, `CardHeader`, `CardTitle`, …) so properties and slots bind to recognizable parts.
- Bind only `Semantic` color and radius tokens and `Primitives` Tailwind scales. Never raw values, never primitive color ramps.
- When shadcn builds the component on Reka UI (Dialog, Select, DropdownMenu, Popover, Tooltip, Tabs, Accordion, Collapsible, Switch, Checkbox, RadioGroup, Slider, ToggleGroup, Progress, HoverCard), use OpenPencil's matching Reka part names (`Dialog.Root`, `Dialog.Content`, `Select.Trigger`, `Tabs.Tab`, …) so preview and code export understand the control. Check the `open-pencil` authoring reference for the parts the installed version supports.

## Variant axis vs component property

| Need | Use | Not |
| --- | --- | --- |
| Style or size shadcn models as a prop (`variant`, `size`) | Variant axis with shadcn values | A custom property |
| Show/hide one optional layer (icon, helper text) | `BOOLEAN` property on `visible` | A `Has icon=Yes/No` variant pair |
| Per-instance words (label, title, message, value) | `TEXT` property | Duplicated variants or overrides |
| Swap one nested icon (lucide icon) | `INSTANCE_SWAP` property | A variant per icon |
| Variable content (card body, dialog body, menu items) | Slot, filled by content | Variants or swap for unknown children |
| Expose a nested instance's properties | `exposed` on the nested `Instance` | Flattening the nested component |
| Interaction appearance shadcn designs (`data-state`, disabled, invalid) | Variant axis only when the design shows that state | A boolean prop |
| Focus/hover/active | Drawn where the design represents them; not a per-instance prop | Extra `focus=true` props |

## Properties and slots in OpenPencil

- Text: `text={property('Label', 'Save')}` on a `Text` creates a `TEXT` property.
- Visibility: `visible={property('Show icon', true)}` creates a `BOOLEAN` property.
- Swap: `of={property('Icon', iconComponent)}` creates an `INSTANCE_SWAP` property.
- One property belongs to the nearest `Component`, or to the `ComponentSet` across variants; one name with two types is an error.
- `exposed` on a nested `Instance` shows its properties on outer instances: `Action={{ variant: 'secondary', Label: 'Save' }}`.
- Slots: named frames inside a component receive content through the `Instance`'s tagged children; filling replaces default content, omitting keeps it.

## Custom components shadcn does not ship

- First check whether shadcn already covers the need under another name.
- For anything genuinely custom (command bar, split pane, stepper, transfer list, emoji picker, data grid behavior), load the `ui-sdk` skill and use its part anatomy, keyboard and state model as the behavioral reference for the static design: parts as layers, states as variants, accessible names as `TEXT` properties.
- Same naming discipline: role name, one concern per axis, no catch-all `type` property, tokens only.

## Naming and docs

- Name by what the component is or does: `Button`, `TextField`, `StatusBadge` — never `BlueButtonLarge`.
- One axis vocabulary across the library; never rename a shadcn prop or value.
- Document each component briefly on the `Components` page (`Component rules` Spec): purpose, parts, axes, when not to use it, shadcn source checked.
- Before finishing, test real instances: every variant once, boolean off/on, long copy, narrow width, swap, disabled/invalid where they exist.

## Anti-patterns

- Renaming shadcn parts or variants, or inventing non-shadcn variant values.
- Only building the variant visible on the screen when shadcn defines more.
- One `type` property with many unrelated values; full Cartesian products; boolean props for state.
- Duplicating a component to change an icon or label.
- Binding primitive color ramps or raw hex/px instead of tokens.
- Building screens from detached copies instead of component instances.

## Sources

- shadcn/ui components and theming docs (read live through the shadcn MCP server or `context7`)
- OpenPencil — Design authoring reference: https://openpencil.dev/reference/design-authoring
- OpenPencil — Components: https://openpencil.dev/user-guide/components
- ui-sdk skill: `~/.agents/skills/ui-sdk`

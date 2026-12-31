# CloudChainPay Website UI System

## Canonical component system

CloudChainPay Website V1.0 uses the official shadcn/ui source-component model with the existing Radix primitive base and the `new-york` style. Components are owned in `src/components/ui`; shared controls must use these components rather than introducing parallel button, menu, dialog, form or feedback implementations.

The setup is configured by `components.json`. Tailwind CSS v4 semantic tokens are mapped in `src/app/globals.css` to the existing CloudChainPay light and dark theme values. The official `shadcn` Tailwind stylesheet and `tw-animate-css` are part of the styling runtime.

## Installed official component set

The project includes the official shadcn/ui source components for:

- Accordion, Alert, Alert Dialog, Avatar, Badge, Breadcrumb, Button, Calendar, Card, Checkbox
- Command, Dialog, Dropdown Menu, Form, Input, Label, Menubar, Navigation Menu
- Pagination, Popover, Progress, Radio Group, Scroll Area, Select, Separator, Sheet
- Skeleton, Sonner, Switch, Table, Tabs, Textarea, Tooltip, Toggle and Toggle Group

Add missing components with `npm run ui:add:components`, or add the core set with `npm run ui:add:core`. These commands do not use `--overwrite`; review and reconcile updates to existing customized components manually. Keep the lockfile committed after any dependency change.

## Current website usage

| Website area | Official components |
|---|---|
| Global navigation | Navigation Menu, Dropdown Menu, Sheet, Button, Tooltip |
| Homepage payment pipeline | Card, Badge, Button, Tabs, Progress, Sonner feedback for copied examples |
| Payment history portability | Card, Badge, Alert |
| Interactive verification playground | Card, Badge, Label, Select, Alert |
| Documentation catalogue | Input, Label, Card |
| Documentation trust-boundary FAQ | Accordion, Card, Alert |
| Protocol, security and roadmap pages | Card, Badge, Alert |
| Global notifications | Sonner |

Products and documentation cards also use the shared Card and Badge components. Status colors are expressed through variants and semantic utility classes; do not add one-off badge implementations.

## Custom components that remain appropriate

CloudChainPay-specific visualizations may remain custom React, CSS or SVG compositions when they express domain-specific information that has no general-purpose UI equivalent. Examples include the blockchain network hero, transaction/evidence topology, animated payment-flow illustration and chain-specific evidence visualization.

These custom compositions should reuse shadcn/ui primitives for surrounding controls, tabs, cards, labels, status badges, dialogs and feedback. Do not recreate accessible menu, popover, sheet, select, tooltip or keyboard interaction behavior by hand.

## Design and accessibility rules

- Light theme is the default; dark theme must remain available site-wide.
- Preserve keyboard navigation, focus visibility, accessible names and semantic headings.
- Respect `prefers-reduced-motion`; decorative motion must not be required to understand the content.
- Use the shared semantic theme tokens rather than hard-coded light-only surfaces.
- Keep all user-facing content localized in English and Simplified Chinese.
- Use a component only where the interaction or information pattern requires it; do not add components merely to inflate an adoption count.
- Do not introduce native `<button>`, `<input>`, `<select>`, `<textarea>`, `<details>` or raw data-table markup for shared UI patterns; use the corresponding shadcn/ui component. Semantic document elements such as `section`, `article`, `nav`, and `dl` content structures remain appropriate when they are not reimplementing a component.
- A custom brand treatment may adjust spacing, color, radius and animation, but must preserve the official component's behavior and accessibility contract.

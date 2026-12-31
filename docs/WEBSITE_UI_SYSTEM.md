# CloudChainPay Website UI System

## Native design system

CloudChainPay uses a project-owned React and Tailwind CSS v4 design system. There is no shadcn/ui, Radix UI, generated UI kit or third-party component framework. Shared primitives live in `src/components/primitives.tsx`; domain-specific compositions remain in their feature components.

The primitives provide consistent Button, Badge, Card, Alert, Accordion, Input, Label and Select behavior. Global notices are implemented in `src/components/toast.tsx`. Navigation, locale switching, theme switching and mobile navigation are implemented directly in `src/components/site-header.tsx`.

## Design tokens

The canonical design tokens are defined in `src/app/globals.css`. CloudChainPay brand blue is the primary accent. Light is the default theme; dark mode preserves the graphite/navy surface palette and pale-blue accent. Tailwind CSS v4 maps semantic utilities to these project-owned tokens. Do not introduce a parallel token set or generic UI framework.

## Domain-specific visualizations

Payment evidence, payment pipeline, blockchain network topology and verification states are CloudChainPay-specific product explanations. Implement them as custom React, SVG and CSS compositions rather than forcing them into generic UI widgets.

The homepage payment pipeline is a scroll-driven five-stage experience. On desktop, the explanatory stages occupy a dedicated left column while the visual remains sticky in a separate right column; it never overlays or obscures the reading content. On mobile, the visual returns to normal document flow before the stages. The active stage is selected from the stage nearest a stable viewport marker and updates on scroll and resize. The experience supports English and Simplified Chinese and respects reduced-motion preferences.

## Accessibility and responsive behavior

- Light theme is the default; dark theme remains available site-wide.
- Preserve keyboard operation, visible focus, accessible names, semantic headings and native HTML semantics.
- Respect `prefers-reduced-motion`; animation is never required to understand payment evidence.
- Keep all user-facing content localized in English and Simplified Chinese.
- Prefer native HTML controls where they provide the required interaction. Shared primitives are project-owned and must remain keyboard-accessible.
- Use CSS and SVG for purposeful motion; avoid rapid flashing, decorative noise and tiny unreadable labels.

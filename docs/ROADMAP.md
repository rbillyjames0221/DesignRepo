# DesignRepo delivery roadmap

## v0.1 — Implemented in main

- Original responsive design repository website, multi-section navigation, mobile drawer.
- Search/filter/sort, favorites, light/dark themes, keyboard command palette.
- Live component examples and copyable frontend source snippets.
- Templates, visual design hacks, UX/animation guidance, foundations.
- External library directory and API examples across Node.js, Rust, Python, Go, Next.js.
- JSON catalog endpoint and four shadcn-compatible registry files.
- TypeScript typecheck, Next production build and Playwright smoke workflow for multiple responsive widths.

## v0.2 — Hardening (next)

1. Add Playwright browser tests at mobile/tablet/desktop viewport widths, keyboard flows, dark mode and clipboard actions.
2. Run automated accessibility audits (axe) plus manual focus/screen-reader evaluations. Do not advertise WCAG certification without verifying.
3. Add a code-validation pipeline: compile React/Vue/Svelte examples in isolated fixtures, and test Node/Rust/Go/Python example commands.
4. Add independent preview sandboxing for untrusted/third-party contributions. Keep CSP and data validation explicit.
5. Normalize all gallery source to a typed content schema and validate category/slug uniqueness on CI.
6. Record chosen repository license; audit third-party dependencies and attribution.
7. Generate screenshots and social preview, and set up a production deployment.

## v0.3 — Registry and advanced UX

- Extend installable `/r/*.json` exports beyond the initial four primitives.
- Component page tabs for examples, accessibility states, API, source, integration and usage.
- Full theme playground: OKLCH color editor, alpha-border controls, gradients, shadows, typography, radii and token export.
- True preview interactions for complex patterns (tabs, combobox, menu, dialog, toast, table) built on tested primitives.
- Controlled viewport preview sizes, RTL inspection, color blindness and reduced-motion modes.
- Semantic command palette with arrow key navigation and result scoring.

## v1.0 — Community repository (requires backend)

- Accounts, permissions, approval/moderation workflow.
- Submissions and versioning with provenance and licenses.
- Library adapter metadata: library, import syntax, dependency versions, peer compatibility.
- Semantic search and contribution review.
- Analytics without unnecessary tracking or exposing user data.
- CDN storage for vetted installable registry artifacts.

**Do not** confuse cataloging other UI libraries with bundling all their implementations: the latter is a separate integration and legal review project.

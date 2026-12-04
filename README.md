# DesignRepo

**A responsive, searchable field guide to modern UI.** Browse live components, copy implementation examples, study visual craft, and find established design systems in one place.

[View repository](https://github.com/rbillyjames0221/DesignRepo) · [Read architecture](docs/ARCHITECTURE.md) · [Research notes](docs/RESEARCH.md) · [Roadmap](docs/ROADMAP.md)

## What's implemented

- Responsive Next.js / React / TypeScript website, from desktop sidebars to mobile navigation.
- Shadcn-style base components (CVA button, card, input, badge), Radix-backed composition, Tailwind v4 semantic theme mappings, Lucide icons.
- **27 authored, live-rendered UI recipes:** 9 buttons, status/count badges, inputs, controls, cards, feedback, navigation, patterns and three templates.
- Actual **copy-to-clipboard** examples for **React TSX, React JSX, HTML + CSS, Vue, and Svelte** on every component detail page.
- Example backend endpoints for **Node.js (Express), Rust (Axum), Python (FastAPI), Go, and Next.js**. Server examples are separate demonstrations, not the implementation language for frontend buttons.
- Read-only JSON index at `GET /api/catalog`.
- Four distributable shadcn-compatible registry JSON items at `/r/design-button.json`, `/r/design-card.json`, `/r/design-input.json`, and `/r/design-badge.json`.
- Ten visual techniques and 20 UX/motion principles, based on the two reference screenshots.
- Design foundations, motion previews, searchable ecosystem links, favorites, theme preference, command search (`Ctrl/⌘ K`), category filtering and list/grid views.
- Light/dark design tokens, keyboard-visible focus, reduced-motion support and responsive fluid grids.

### Local development

Requires **Node.js 20.9+** (Node 22 recommended).

```bash
git clone https://github.com/rbillyjames0221/DesignRepo.git
cd DesignRepo
npm install
npm run dev
```

Open **http://localhost:3000**. Production checks:

```bash
npm run typecheck
npm run build
npm run test:e2e
npm run start
```

The repository has a GitHub Actions workflow to run typecheck, build and Playwright browser smoke checks across 320px–1280px widths. See the Actions tab for the actual status.

### Pages

| Route | Purpose |
| --- | --- |
| `/` | Editorial introduction and featured patterns |
| `/components` | Filterable, searchable component explorer |
| `/components/:id` | Live preview, details and language-specific source |
| `/patterns` | Pattern gallery |
| `/templates` | Template gallery |
| `/saved` | Locally persisted favorites |
| `/principles` | 10 visual hacks and 20 UX/motion principles |
| `/foundations` | Palette, typography and component design rules |
| `/motion` | Reduced-motion-aware interaction previews |
| `/integrations` | Copy-ready Node.js, Rust, Python, Go and Next.js APIs |
| `/resources` | Curated links to external component libraries |
| `/api/catalog` | Public JSON catalog metadata |

### Using the shadcn-compatible registry

The app includes a `components.json` configuration and a root `registry.json`. After deploying this Next.js site with a publicly accessible hostname, initialize shadcn in a **separate** project, then install an item from your deployed URL:

```bash
npx shadcn@latest init
npx shadcn@latest add https://YOUR_DEPLOYED_HOST/r/design-button.json
```

Replace the placeholder host with your real deployed site; a public GitHub repository is not by itself a running Next.js deployment. The button uses the conventional shadcn `@/lib/utils` import, supplied by `shadcn init`. Four items are currently exported as registry JSON. The additional curated gallery examples are portable snippets, not all installable registry items yet.

### Design principles applied

**Clarity over clutter · Consistent icon weight · Perceptual color tokens · Concentric radii · Alpha borders · Visual depth without overusing shadow · Visible focus · Responsive sizing · Motion restraint · Reduced-motion support.**

The layout is original, inspired by the supplied references and the usability conventions of shadcn/ui, Material UI, Chakra, Mantine, Radix and related systems. Third-party libraries are linked, not bulk-vendored or automatically combined. This avoids incompatible providers, style systems and licensing problems.

## Project boundaries

This is a working **v0.1 reference website**, not a complete mirror of every external UI library. The gallery's HTML and CSS are authored locally and are used as the source of truth for previews and generated snippets. A source snippet demonstrates presentation; production behavior such as dialogs, complex ARIA widgets, form submission or server persistence must be integrated with tested primitives and your application logic.

Favorites and theme settings use **localStorage**; there is currently no user-account backend, cloud sync, database, submissions portal or visual component editor. The Node.js and Rust examples show standalone APIs rather than servers that are automatically started by this website.

**Licensing:** this repo currently has no project-wide LICENSE file. Publicly visible source is not the same as an explicit open-source license. The maintainer should select a license (MIT is a common fit for a copyable component repository) before promoting unrestricted code reuse. Check each linked third-party project’s license independently.

## Contributing and further work

Read [CONTRIBUTING.md](CONTRIBUTING.md) and [docs/ROADMAP.md](docs/ROADMAP.md). Useful next milestones include code-sample execution tests, more complex tested primitives, theme editing, category/metadata schema validation and a hosted preview.

*DesignRepo — the UI field guide.*

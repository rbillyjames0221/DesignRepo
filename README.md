# DesignRepo

**A responsive, searchable field guide to modern UI.**

**Live website:** https://designrepo-rbillyjames0221s-projects.vercel.app/ (mobile-friendly, deployed on Vercel).

Browse live components, copy implementation examples, study visual craft, and find established design systems in one place.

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

### Install from the GitHub shadcn registry

The root [registry.json](registry.json) is a **native shadcn GitHub registry**. The four original source components can be installed into a separate compatible shadcn project **without deploying DesignRepo first**:

```bash
npx shadcn@latest init
npx shadcn@latest add rbillyjames0221/DesignRepo/design-button
npx shadcn@latest add rbillyjames0221/DesignRepo/design-card
npx shadcn@latest add rbillyjames0221/DesignRepo/design-input
npx shadcn@latest add rbillyjames0221/DesignRepo/design-badge
```

Validate or inspect the GitHub registry using the official CLI:

```bash
npx shadcn@latest registry validate rbillyjames0221/DesignRepo
npx shadcn@latest list rbillyjames0221/DesignRepo
```

After deploying the Next.js website, you can also install from its hosted registry JSON files:

```bash
npx shadcn@latest add https://YOUR_DEPLOYED_HOST/r/design-button.json
```

The button uses the standard shadcn `@/lib/utils` helper provided by `shadcn init`. Four items are currently installable; the gallery's 27 authored examples are portable source snippets, **not all installable registry packages**.

**Hosting note:** GitHub registry installation works directly from this public source repository, but **viewing the interactive website in a browser requires a Next.js deployment**. Static GitHub Pages hosting alone cannot run the server route, `GET /api/catalog`.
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

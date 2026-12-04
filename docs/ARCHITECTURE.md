# DesignRepo architecture

## Current implementation

```
Next.js App Router / React 19 / TypeScript
  app/layout.tsx             Global SEO shell and styles
  app/[[...path]]/page.tsx    Multi-route browser-facing Studio
  app/api/catalog/route.ts   Public JSON catalog endpoint
  app/globals.css            Responsive layout and semantic design tokens
  src/components/studio.tsx  Navigation, preview, filters, command search, docs
  src/components/ui/         Small shadcn-style primitives
  src/lib/catalog.ts         Authored item data, snippets, learning guides, links
  src/lib/utils.ts           clsx + tailwind-merge
  registry.json              Catalog of distributed shadcn registry entries
  public/r/*.json            Directly installable registry payloads
  docs/                      Decision records and guidelines
```

The live browser UI is a **single client component** rendered within Next's App Router route segments. This reduces initial scaffold complexity and makes the project easy to inspect. For a large contribution community, split routes into smaller server-rendered pages and move client behavior into component islands.

## Data model

Each `CatalogItem` in `src/lib/catalog.ts` defines:

- Unique slug `id`, human-readable title, category, kind and tags.
- `markup` and `css`, original implementation examples used directly by the live preview.
- Code representations for React TSX, React JSX, HTML+CSS, Vue, Svelte.

`snippetsFor()` builds portable examples from one authored visual source. This keeps demos visually aligned, but **does not generate complex interaction state machines**. Keyboard focus management, modal behavior, typeahead, validation and data fetching should use framework-native tools or proven accessible primitives in production.

**Security boundary:** gallery previews inject only repository-owned, static markup using `dangerouslySetInnerHTML`. Never accept untrusted submissions into this path. Before a public contribution portal, adopt a sandboxed iframe origin, an allowlist sanitizer, CSP, supply-chain review and user-content moderation.

## Navigation and preferences

- Desktop: persistent left sidebar; mobile: Radix Dialog-powered navigation drawer.
- Command search: Radix Dialog and `Ctrl/⌘ K`.
- Theme and bookmarks: localStorage on the active browser only.
- Preview buttons and forms: delegated handlers demonstrate interaction and toast feedback, not production data submission.
- No user accounts or persistence service in this version.

## Design system

- Semantic CSS variables power light and dark modes; Tailwind v4 `@theme inline` exposes shadcn-compatible background, primary, secondary, card, muted, accent, border, ring and radius utilities. Brand text and action background are separate so dark mode buttons keep adequate white-text contrast.
- Tailwind v4 is available for shadcn-style base primitives.
- Small React primitives in `src/components/ui` use shadcn conventions.
- Custom gallery surfaces are CSS-first for clarity and portability.
- Responsive breakpoints at approximately 1330, 1080, 880 and 650px; layout uses fluid values.
- Real focus outlines, reduced-motion styling, informative labels, semantic headings and progress values are included.

## Code languages

**Frontend:** React TSX, React JSX, HTML/CSS, Vue, Svelte. Each component detail page supports all five.

**Backend/API examples:** Node.js Express, Rust Axum, Python FastAPI, Go net/http, Next.js. These are copy-ready independent API samples, not hidden servers or automatic translations of browser components. The actual built-in API is `GET /api/catalog`, which returns curated metadata only (not component source or user submissions).

If editing the Node sample, save it as `server.mjs` (or set `"type": "module"` in package.json) and run `node server.mjs`.

## Deployment

Deploy to a platform that can run a **Next.js Node server** for `GET /api/catalog`, such as Vercel or a Docker/Node host. Separately, the root `registry.json` supports native GitHub shadcn CLI installation, e.g. `npx shadcn@latest add rbillyjames0221/DesignRepo/design-button`, without a web deployment. Static GitHub Pages hosting alone cannot run the server route without a separate static export strategy. Neither repository creation nor pushing code automatically makes a live site available.

## Suggested future services

For a multi-user design repository, consider the following **not yet implemented** architecture:

```
Web clients ── HTTPS ── Next.js frontend / BFF
                             │
               API auth, moderation, rate limiting
                             │
               Postgres ── Search (Meilisearch/Typesense)
                             │
          Registry file storage / versioned artifact pipeline
                             │
      CI: source validation, visual tests, a11y, licenses
```

Add an ingestion pipeline only after you define provenance, licensing, duplicate handling, versioning and permission boundaries for contributions. Next.js should coordinate previews and copy actions, not execute untrusted snippets with server privileges.

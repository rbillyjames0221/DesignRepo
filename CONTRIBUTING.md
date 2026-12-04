# Contributing to DesignRepo

Thanks for helping improve the library.

## Adding a component

1. Open \`src/lib/catalog.ts\` and add an entry with a unique kebab-case slug, title, category, kind, description, tags, original HTML markup and scoped CSS.
2. Use a \`dr-\` prefix for new CSS classes, and include all styles required by the portable snippet.
3. Check the entry in light and dark themes, at 320px, 390px, 768px and desktop widths. The preview canvas is intentionally a light surface.
4. Validate keyboard use, visible focus, labels, color contrast, disabled/loading feedback and reduced-motion behavior where relevant.
5. Run \`npm run typecheck\` and \`npm run build\`; verify that generated React TSX/JSX, HTML/CSS, Vue and Svelte examples remain valid.
6. If exposing an installable shadcn item, add an entry to \`registry.json\` and a matching \`public/r/<name>.json\` payload consistent with the official shadcn schema.

## Sources and copyright

Contribute authored examples or code you have permission to redistribute. Do not copy entire third-party component libraries, template packs, branded illustrations, paid designs or unlicensed examples into this repository. Link to external projects in the resource index instead and provide attribution where appropriate.

The project-wide license has not yet been selected by the maintainer; resolve that before accepting external code contributions.

## Accessibility checklist

Semantic elements, descriptive labels, visible keyboard focus, adequate text/icon contrast, keyboard-operable controls, no hover-only disclosure, no essential motion, sensible small-screen target sizes, and no unexpected horizontal scrolling.

# DesignRepo research and interface decisions

**Research date:** December 5, 2026.

## How the ecosystem compares

| Project | Strength | What DesignRepo borrows conceptually | Caveat |
| --- | --- | --- | --- |
| [shadcn/ui](https://ui.shadcn.com/) | Code-ownership model and registry conventions | Source-first recipes, editable files and a schema-valid registry | Not a full third-party component mirror |
| [Base UI](https://base-ui.com/) | Headless, accessible React foundations | Modern default for new shadcn initiatives | Different APIs from Radix; do not combine blindly |
| [Radix Primitives](https://www.radix-ui.com/primitives) | Mature focus/keyboard behavior | Composition and accessible dialog foundations | Requires product styling |
| [Material UI](https://mui.com/material-ui/) | Comprehensive components, themes and variants | Systematic token and variant design | Its styling engine should not be mixed into the gallery automatically |
| [Mantine](https://mantine.dev/) | Sophisticated inputs, hooks and app components | Breadth of application use cases | Separate ecosystem |
| [Chakra UI](https://chakra-ui.com/) | Semantic tokens, accessible recipes | Semantic color layers and component consistency | Provider/styling assumptions |
| [React Aria](https://react-spectrum.adobe.com/react-aria/) | Robust behavior and internationalization | Accessibility priorities for complex widgets | Adopting hooks is an architectural decision |
| [Ant Design](https://ant.design/) | Enterprise forms, tables and layout | Information density and admin patterns | Visually opinionated |
| [daisyUI](https://daisyui.com/) | Tailwind-based themed classes | Fast style iteration | Different class conventions |
| [Headless UI](https://headlessui.com/) | Unstyled React and Vue patterns | Reusable behavior first | Not a complete visual system |
| [Magic UI](https://magicui.design/), [Aceternity UI](https://ui.aceternity.com/), [React Bits](https://reactbits.dev/) | Animated inspiration | Selective delight and purposeful motion | Effects may be costly or distracting |
| [Motion](https://motion.dev/) | Motion utilities and controls | Design-aware timing and reduced-motion considerations | Use only where a state change needs emphasis |

**Important 2026 development:** [shadcn/ui announced Base UI as the default for new projects in July 2026](https://ui.shadcn.com/docs/changelog/2026-07-base-ui-default). Radix is explicitly still supported. DesignRepo presently uses a small Radix composition dependency with shadcn-style source components; it does **not** make a claim of having migrated to Base UI. A future switch should be evaluated rather than performed merely for novelty.

## Evidence-based design rules

1. **Accessibility baseline.** WCAG 2.2 describes target-size minimums, keyboard focus, label and contrast requirements. A comfortable 44px touch surface is a practical product recommendation, not a blanket statement that WCAG 2.2 AA universally requires 44px: its target-size minimum is **24x24 CSS pixels** with exemptions. [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/).
2. **Use accessible primitives for complex UI.** Radix implements keyboard behaviors, focus management and ARIA semantics that are easy to mishandle with custom JavaScript. [Radix accessibility overview](https://www.radix-ui.com/primitives/docs/overview/accessibility).
3. **Be deliberate about tokens.** Semantic color names such as surface, text, border, brand and muted scale better than raw per-component hex codes. Material UI documents theme-level tokens, default props and variants. [Material UI theming](https://mui.com/material-ui/customization/theming/).
4. **Use OKLCH thoughtfully.** A modern CSS color syntax makes perceptual palette planning easier. Avoid assuming that a gradient alone guarantees contrast; always test rendered surfaces.
5. **Progressive enhancement and responsive layout.** Fluid grids, content hierarchy and modern dynamic viewport units make a site useful across desktop, tablet and mobile. Keep minimum content widths achievable at 320px.
6. **Avoid gratuitous animation.** Animate transformations and opacity rather than layout when possible; honor `prefers-reduced-motion`. [Motion reduced motion](https://motion.dev/docs/react-use-reduced-motion).
7. **Treat repeated actions differently from celebrations.** Routine toolbar interactions should feel almost instantaneous. Important success and onboarding moments can carry slightly richer feedback, provided a reduced-motion path exists.
8. **Use consistent corners and strokes.** Nested radii should be visually concentric. Match icon weight and optical size. Light alpha borders can show hierarchy without heavy box shadows.
9. **Test both color schemes.** Dark mode requires its own surface depths, focus treatments, disabled/hover states and adequate text contrast, not simply inverted colors.
10. **Keep sources honest.** A React/Vue/HTML example is frontend UI code; Node.js, Rust, Go and Python are shown as API integrations rather than implausible implementations of a browser button.

## References supplied by the user

The two screenshots show:

- **Ten niche design hacks:** concentric radius; alpha borders; OKLCH palettes; OKLCH gradients; matched icon weight; masked edges; blurred icon swaps; dark mode depth; dynamic viewport; multiply blending.
- **Twenty principles of UX & animation:** squash & stretch; anticipation wind-up; staging focus; pose to pose; follow through; slow in/out; arcs; secondary action; snappy timing; exaggerated feedback; solid drawing in 3D; overall appeal; Fitts's law; bigger hit areas; Hick's law; Miller's law; Doherty threshold; Postel's law; Jakob's law; frequency of use.

These screenshots provide a *design topic list*, not independent evidence for claims about accessibility or scientific validation. The website uses concise, qualified explanations and links to authoritative accessibility documentation.

## Why not merge all external libraries into node_modules?

It would create conflicts across providers, token scales, styling engines, dependencies and accessibility responsibilities; it would also raise nontrivial license attribution concerns. A unified **discovery index + original recipes + adapters** is a safer architecture. The directory links to other projects rather than republishing or silently modifying their code.

## Roadmap for deeper interoperability

- Add per-library metadata with license, version, and import strategy.
- Choose implementation adapters for specific libraries instead of bundling all libraries into one React tree.
- Establish browser accessibility tests, visual snapshots and server code checks.
- Expand from source snippets to installable, versioned registry packages where appropriate.
- Support contributions with metadata validation, accessibility review and design-token checks.

## Direct GitHub registry distribution (2026)

The [official shadcn GitHub registry guide](https://ui.shadcn.com/docs/registry/github) documents how a public GitHub repository with a root `registry.json` can distribute source items with `npx shadcn@latest add owner/repo/item`, without a hosted site. DesignRepo provides this format alongside optional hosted `public/r/*.json` item payloads. Website hosting and source component distribution are separate concerns.

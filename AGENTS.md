<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# MAJTER Website Development Guide

## Project

- MAJTER is the turbine ventilator brand of CV Adam Jaya, serving commercial buildings and industrial facilities in Indonesia.
- The website is a Next.js App Router site with an embedded Sanity Studio at `/studio`.
- Use Indonesian for user-facing website copy unless a specific page or content requirement calls for another language.
- Preserve the existing architecture and nearby coding style. Inspect the current implementation before adding or replacing components.

## Verified Stack

Installed versions from `pnpm list --depth 0` at the time this guide was written:

- Next.js `16.5.2`, React and React DOM `19.3.1`, TypeScript `5.9.3`.
- Tailwind CSS `4.3.3`, using the CSS-first setup in `app/globals.css` and `@tailwindcss/turbopack`.
- Sanity `7.1.0`, `next-sanity` `13.5.2`, and `@sanity/image-url` `2.2.0`.
- GSAP `3.15.1`, `@gsap/react` `2.1.2`, Lenis `1.3.30`, Motion `15.0.3`, and Lucide React `1.93.0`.
- Package manager: PNPM `12.29.0`.

Check `package.json` and the lockfile for current versions before relying on this list. Do not assume every installed package is used by the current UI or add another dependency without a clear need.

## Repository Map

- `app/page.tsx`: homepage, navigation, Hero, catalog, About, and Contact composition.
- `app/produk/[slug]/page.tsx`: Sanity-backed product detail route.
- `app/studio/[[...tool]]/page.tsx` and `sanity.config.ts`: embedded Sanity Studio.
- `components/`: `ProductCatalog`, `FeaturedProductVisual`, `MobileNavigation`, `AboutSection`, and `ContactSection`.
- `components/animations/`: `FadeIn`, `TextReveal`, `ScrollReveal`, `Parallax`, and `FeaturedProductMotion`.
- `components/providers/SmoothScroll.tsx`: shared Lenis and ScrollTrigger integration.
- `sanity/lib/`: client, live data, image URL builder, environment values, and GROQ queries.
- `sanity/schemaTypes/`: product and category schemas.
- `public/images/`: local visual assets. Inspect each asset and its intended use before presenting it as a real product image or technical specification.

There is no separate Tailwind config in the current project. Tailwind is imported from `app/globals.css`; color values and utility classes are currently used directly in components.

## Design System

- Direction: Clean Industrial Luxury / Premium Industrial, with editorial spacing, strong typography, restrained motion, and accurate product information.
- Palette: off-white `#F7F7F4`, charcoal `#171918`, signal orange `#E45B32`, and concrete `#D8D8D2`.
- Prioritize authentic MAJTER product photography and verified CMS content. Do not invent product names, dimensions, materials, performance figures, installation claims, or project histories.
- Keep technical diagrams clearly illustrative unless their model and specifications have been verified for the product being shown.

## Sanity and Data

- Sanity is the source of product and category content. Reuse the existing schemas and GROQ queries; do not change schemas without a specific reason and explicit user approval.
- The current schemas are `product` and `category`. Product fields include descriptions, specifications, images, gallery, brochure, and SEO fields; inspect the schema before using optional fields.
- Use the existing `sanityFetch` from `sanity/lib/live.ts`, `sanity/lib/queries.ts`, and `urlFor` from `sanity/lib/image.ts` where applicable.
- The live client has `serverToken: false` and `browserToken: false`. Never expose or print secrets, and do not add tokens to client code or `NEXT_PUBLIC_*` variables.
- Cache Components are enabled in `next.config.ts`. Review the installed Next.js docs in `node_modules/next/dist/docs/` before using unfamiliar or version-sensitive APIs. Keep Sanity fetches compatible with the existing inline `"use cache"` patterns; do not call cache APIs outside their supported cache scope.

## Motion and Accessibility

- Reuse existing GSAP components and the shared Lenis provider. Do not create a second Lenis instance or duplicate animation systems.
- Respect `prefers-reduced-motion` in every new animation. Keep movement subtle, clean up GSAP work on unmount, and reduce or remove ambient motion on smaller screens when appropriate.
- Avoid stacking `Parallax`, ScrollTrigger, and continuous motion on the same element without a clear need.
- Keep Server Components as the default. Add a Client Component boundary only for browser APIs, event handlers, or animation lifecycle logic.

## Roadmap and Existing Work

The owner has identified the Hero as complete but subject to future explicit updates; Product Catalog as the next development priority; About / Engineering, Portfolio Project, and Contact / Consultation as planned areas. Reconcile this roadmap with the actual repository before starting work:

- The current repository already contains `ProductCatalog`, `AboutSection`, `ContactSection`, and a product detail route. Extend these where requested; do not recreate or duplicate them.
- A Portfolio Project section is planned but is not currently present. Do not create it until a task explicitly requests implementation.
- Do not change the completed Hero without a specific instruction. Do not refactor unrelated sections or global configuration without approval.

## Commands and Verification

- Use `pnpm dev`, `pnpm lint`, and `pnpm build` from the scripts in `package.json`.
- There is no dedicated TypeScript-check script; use `pnpm exec tsc --noEmit` when a TypeScript check is requested or appropriate.
- Report the checks actually run and their results. Do not claim browser or responsive visual verification unless the site was opened and inspected at the relevant viewport.
- Keep changes focused and report the files changed. Do not add or run tests unless requested; use the repository's existing lint, type-check, and build commands when requested by the task.

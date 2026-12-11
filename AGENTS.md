# Repository Guidelines

## Project Structure & Module Organization

The DeepBio website uses Next.js App Router, React, TypeScript, and Tailwind CSS. Routes live in `app/`, with `page.tsx` files for pages and `app/layout.tsx` for the shared layout. Reusable UI lives in `components/`, including the site shell in `components/minimal/`. Edit typed site content in `lib/`, such as `lib/research/projects.ts`, `lib/training/courses.ts`, and `lib/blog/posts.ts`. Store static assets in `public/`. Image maintenance scripts live in `scripts/`, and archived pages and components live in `backups/`.

## Build, Test, and Development Commands

- `npm ci` installs dependencies from `package-lock.json`.
- `npm run dev` starts the development server at `http://localhost:3000`.
- `npm run build` creates the production build and checks types and route generation.
- `npm run start` serves the completed production build locally.
- `npx tsc --noEmit` runs a standalone TypeScript check.

The existing `npm run lint` script invokes `next lint`, which fails with the installed Next.js version.

## Coding Style & Naming Conventions

Follow the surrounding TypeScript and TSX style. Active route files generally use two-space indentation, single quotes, and omit trailing semicolons. Use PascalCase for React components, camelCase for functions and variables, and lowercase kebab-case for URL slugs. Use the configured `@/` alias for imports from the repository root. Keep shared styles in `app/globals.css` and reuse existing Tailwind utilities and components.

## Testing Guidelines

The repository has no configured automated test suite or coverage threshold. Run the production build and smoke-test affected routes locally. For visual changes, check desktop and mobile layouts in both themes. When changing a slug, verify the generated page, its links, and any redirect in `next.config.mjs`.

## Commit & Pull Request Guidelines

Follow the history with a short, action-oriented subject such as `fix: improve mobile figure readability`. Common prefixes include `feat:`, `fix:`, `content:`, and `refactor:`. In pull requests, summarize the change, list affected routes and verification steps, link any related issue, and attach screenshots for visible changes.

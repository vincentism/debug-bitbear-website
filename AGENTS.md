# Repository Guidelines

## Project Structure & Module Organization
- `app/` holds the Next.js App Router: `app/(teshop)` runs the Telegram mini-app shell, and `app/[lang]/(website)` serves localized marketing routes.
- `src/` gathers reusable code—`src/ui` for building blocks, `src/state` for client stores, `src/types` for shared typings, and `src/ui/utils` for presentation helpers.
- Cross-cutting utilities (e.g., `lib/i18n` for dictionaries/providers, `lib/utils.ts` for Tailwind helpers) live in `lib/`; `middleware.ts` performs locale negotiation.
- Static assets live in `public/`, while `docker/` carries optional Compose scaffolding.

## Build, Test, and Development Commands
- `npm install` – restore dependencies (npm is canonical via the lockfile).
- `npm run dev` – launch Next.js with Turbopack at `http://localhost:3000`.
- `npm run build` – create the production bundle; run before shipping.
- `npm run start` – serve the compiled bundle locally to verify deploys.
- `npm run lint` – execute ESLint with the Next.js config; fix findings or document follow-ups.
- `docker compose -f docker/docker-compose.yml up` – boot auxiliary containers when working against external services.

## Coding Style & Naming Conventions
- Use TypeScript functional components; prefer composition over deep prop drilling via `src/ui` primitives.
- Keep two-space indentation, double quotes in JSX, single quotes elsewhere, and include trailing commas where ESLint allows.
- Adopt `PascalCase` for components/files in `src/ui/components`, `camelCase` for functions and state, and `SCREAMING_SNAKE_CASE` for environment constants.
- Co-locate feature styles with their routes (e.g., `app/(teshop)/teshop.css`); global styles belong in `app/globals.css`.

## Testing Guidelines
- Automated tests are not yet wired; when adding them, scaffold `next/jest` with `@testing-library/react` and name files `*.test.ts(x)` beside the code under test.
- Prioritize coverage for async hooks in `src/state` and locale logic in `lib/i18n`; mock network clients instead of hitting live APIs.
- Document manual QA steps in pull requests until automation is in place.

## Commit & Pull Request Guidelines
- Follow Conventional Commits (`feat:`, `refactor:`, `fix:`) as reflected in recent history.
- Each PR should include a concise summary, linked issue or context, screenshots/GIFs for UI changes, and a testing checklist covering `npm run lint` and relevant manual steps.
- Rebase on `main` before requesting review, avoid merge commits, and surface new environment variables or migration steps in the description.

## Localization & Configuration Tips
- Update supported languages through `lib/i18n/dictionary.ts` and matching assets under `app/[lang]/(website)`; verify locale redirects via `middleware.ts`.
- When adjusting Telegram mini-app behavior, coordinate updates between `app/(teshop)` scripts and the related helpers in `src/ui/components`.

## Localization
- Always respond in Chinese-simplified
# Repository Guidelines

## Project Structure

- Edit `profile.config.json` for GitHub profile changes. The `Update Profile README` workflow regenerates `README.md` from that configuration.
- `portfolio/` is a Next.js portfolio deployed as a static site on GitHub Pages. Routes live in `portfolio/app/`, with Portuguese at `/` and English at `/en`. The site icon is `portfolio/app/icon.svg`.
- In `portfolio/src/`, use `domain/` for models, `application/` for data orchestration, `infrastructure/` for content and external integrations, and `presentation/` for UI, styles, and localization. Read `portfolio/AGENTS.md` before editing the app.
- `apps/` holds desktop app configuration backups. `_os/windows/answer-files/` holds the Windows unattended setup XML.

## Build and Development

Run these commands from `portfolio/` with Node.js 22 or later. GitHub Actions uses Node.js 24.

- `npm ci` installs dependencies from `package-lock.json`.
- `npm run dev` starts the local Next.js server.
- `npm run lint` runs ESLint with the project's Next.js configuration.
- `npm run typecheck` generates Next.js types and checks TypeScript without emitting JavaScript.
- `npm run build` generates the static export in `out/`.

## Coding Style

Match nearby TypeScript and TSX files with two-space indentation, double quotes, and semicolons. Use kebab-case module names such as `project-row.tsx` and PascalCase component names such as `ProjectRow`. Follow Next.js route filenames such as `page.tsx` and `layout.tsx`. Update both locales when changing shared UI copy.

## Testing and Verification

The portfolio has no configured automated test suite or coverage threshold. Run lint, type checking, and the static build for portfolio changes. Smoke-test affected routes in both languages and check narrow layouts for UI changes. Validate edited JSON and XML with a parser. Review exported settings for credentials before committing.

## Commits and Pull Requests

Use short, imperative subjects with the prefixes seen in recent commits, such as `feat:`, `fix:`, `refactor:`, and `ci:`. Describe the change and the checks you ran in the pull request. Link related issues when available and include screenshots for visible portfolio changes.

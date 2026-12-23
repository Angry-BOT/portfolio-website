<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Shailesh Das portfolio

These instructions apply throughout the repository. Keep the generated Next.js block above intact.

## Local development

- Use Node.js 22 or later and npm. Run `npm ci` on a fresh checkout, then `npm run dev`.
- Edit source files in `app/` and assets in `public/`. Next.js regenerates `.next/` and `out/`.
- Check `git status --short` before editing. Preserve unrelated changes and untracked assets.

## Where to make changes

- `app/page.jsx` composes the page and holds contact links, employers, and projects. Keep career dates, metrics, and project claims grounded in user-provided information.
- `app/portfolio-interactions.jsx` controls navigation, sound, and GSAP motion. When changing section IDs, update the navigation targets and check any matching CSS and ScrollTrigger selectors.
- `app/layout.jsx` defines metadata, imports global styles, and initializes the theme before hydration. Keep initial theme selection in sync with `app/theme-preference.js` and `app/theme-toggle.jsx`.
- Reuse the color and typography variables in `app/portfolio.css`. Check `app/fonts.css` for local fonts and `public/portfolio/` for artwork.

## Rendering and interactions

- Keep static content in Server Components. Isolate browser interactions in client components and access browser APIs in effects or event handlers. Client components also render during static export.
- Respect both the site's pause control and `prefers-reduced-motion`. Keep content readable with motion disabled. Revert GSAP animations and clean up listeners, observers, and animation frames on unmount.
- Netlify serves static files from `out/`. Avoid features that require a Next.js server, including Server Actions and the default image optimization loader. See `node_modules/next/dist/docs/01-app/02-guides/static-exports.md`.

## Repository tools

- Use `$portfolio-ui` for visual or interaction work and `$portfolio-export` for release checks or build failures. Their instructions live in `.agents/skills/`.
- When a delegated review is requested, choose `portfolio_ui_reviewer` for interaction and accessibility issues or `portfolio_release_reviewer` for static hosting and CI issues.
- The Codex session hook reports missing dependencies, unsupported Node versions, or existing tracked edits. Inspect untracked files separately.
- Run `npm run hooks:install` once per clone to enable the staged whitespace and conflict marker check. It preserves existing hook configurations.

## Verify changes

- Run `npm run check` for application changes. It builds with the Netlify export flag and checks the rendered heading, navigation, fragment links and local asset references. With dependencies already installed, `node scripts/check-export.mjs` runs the same check.
- Confirm the build succeeds and produces `out/index.html`. For a local production server, run `npm run build` with the export flag unset, then `npm start`. There are no dedicated lint or test scripts.
- For UI changes, check the affected sections at mobile and desktop widths in light and dark themes. Test keyboard access, section links, and any affected controls. For motion changes, also check pause, resume, and reduced motion.

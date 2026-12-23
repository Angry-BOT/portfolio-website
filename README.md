# Shailesh Das · Portfolio

Personal portfolio built with Next.js App Router, React, and GSAP.

## Run locally

Use Node.js 22 or later.

```sh
npm ci
npm run dev
```

Open the local URL printed by Next.js. Run `npm run build` and `npm start` to check the production build locally.

Next.js generates the page at build time. The client adds GSAP motion and interactive disclosures, with reduced-motion support.

Netlify builds and publishes the static site from `out/`.

## Development checks

Run `npm run hooks:install` once per clone to enable the lightweight Git pre-commit check. It runs `git diff --cached --check` without modifying files. To undo this installation, run `git config --local --unset core.hooksPath` if the value is still `.githooks`.

Run `npm run check` before opening a pull request. It creates the static export and checks the rendered homepage. GitHub Actions runs it on pull requests and pushes to `master`. Run `npm run build` again before using `npm start`.

## Codex

See [AGENTS.md](AGENTS.md) for the source map and review checklist. Use `$portfolio-ui` for interface work or `$portfolio-export` for static build checks. For a separate review, ask Codex to use `portfolio_ui_reviewer` or `portfolio_release_reviewer`.

The [session hook](.codex/hooks.json) checks local prerequisites and tracked edits at startup or resume. Review the hook before enabling it if Codex prompts for trust. The Git hook runs independently.

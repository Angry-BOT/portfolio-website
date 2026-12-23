---
name: portfolio-export
description: Verify the portfolio static build before a PR or release, or diagnose missing assets, broken anchors and Netlify export failures.
---

# Portfolio export

1. Check git status, Node version, netlify.toml and next.config.mjs. Compare the export flag and publish directory. Use npm ci on fresh checkouts.
2. Run npm run check from the repo root. If npm is unavailable but dependencies are installed, use node scripts/check-export.mjs.
3. For a build failure, inspect the first relevant diagnostic and the installed Next.js static export guide. For a missing asset, compare the rendered URL and filename case with git ls-files. Check whether local untracked files mask CI failures.
4. Fix source files within scope and rerun the full check. Use --verify-only only to inspect an existing export.
5. Report the build result and any browser or deployment checks still unverified. A local check does not publish the site.

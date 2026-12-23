---
name: portfolio-ui
description: Change or review this portfolio's layout, artwork, themes, navigation, responsive behavior, and GSAP interactions.
---

# Portfolio UI

1. Read AGENTS.md and trace the affected section from app/page.jsx into its component, CSS selectors and interaction handlers. Check whether a similarly named component is actually mounted.
2. Capture the current behavior at a phone and desktop width when a browser is available. Preserve unrelated sections and existing copy.
3. Make the smallest coherent change. Reuse theme variables. Keep navigation targets, focus handling and motion cleanup in sync.
4. Verify light and dark themes and check for horizontal overflow. For interaction changes, exercise keyboard and touch paths. For animations, toggle pause and reduced motion and confirm content remains visible.
5. Run npm run check for code changes. Report the widths, states and checks actually exercised, plus any gaps.

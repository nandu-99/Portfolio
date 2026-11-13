# Preserved portfolio versions

Archived before promoting the floating-dock portfolio to the main routes on 2026-11-13.

- `app/page.tsx`, `app/projects/`, `app/contact/`: original public pages.
- `app/demo/`, `app/demo1/`, `app/demo3/`: complete earlier route source, unchanged.
- Root layout, global styles, configuration, and SiteEffects copies preserve prior integration.
- Original shared components and public assets remain in their existing locations.
- `manifest.json` records SHA-256 hashes of app and component files before migration.

This directory is outside Next.js routing, excluded from TypeScript and ESLint, and never publicly served. To restore a version, copy its route files back to `app/` and restore the relevant configuration. The active portfolio lives in `components/portfolio/`.

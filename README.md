# Vivekananda’s portfolio

Run `npm run dev` for local development and `npm run build` for a production build.

## Public routes

- `/`: intro, About, Projects, Work & Skills, Education & Awards, and Contact, with the floating dock and Spinny.
- `/projects`: all 21 projects, connected through the shared curtain transition.
- `/contact`: redirects to `/#contact`.

The active implementation is in `components/portfolio/`; `app/` contains the public route entries and shared root layout. Internal section navigation uses URL fragments and supports browser history.

## Preserved versions

The previous portfolio pages and all earlier presentation routes remain in `archive/portfolio-before-main-migration-2026-11-13/`, outside public routing. Original shared components and public assets remain available. The archive includes a pre-migration SHA-256 manifest and configuration copies. Earlier presentation URLs redirect to the main portfolio.

See `components/portfolio/README.md` for implementation details and attribution.

## Release hygiene

- `.gitignore` excludes dependencies, generated output, OS metadata, local environment files, and private-key files. Already tracked files still need review before a later commit.
- `.vercelignore` keeps archives, OS metadata, build caches, local planning files, and the unrelated data-quality YAML out of Vercel uploads. Next.js server traces exclude the same non-runtime files.
- Archives remain local and can be versioned; they are excluded from TypeScript, ESLint, and deployment uploads. Original public assets are preserved.
- For another hosting provider, apply equivalent source-upload exclusions; do not upload the whole workspace as the public directory.
- Local credential scanning found no likely secrets in readable source or public files. This does not audit Git history or hosting-provider environment settings.

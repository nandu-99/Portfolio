# Main portfolio

Active presentation components for `/` and `/projects`.

- `page.tsx`: portfolio intro and section shell, local fonts, and presentation styles.
- `layout.tsx`: persistent route-curtain provider shared by both public pages through the root layout.
- `dock-shell.tsx`: floating dock, section history, and curtain transitions. Desktop labels appear on hover/focus; the mobile dock uses icons with accessible labels.
- `experience-data.ts`: three companies and 22 skills.
- `projects/all-projects-data.ts`: complete original 21-project collection.
- `contact-form.tsx`: existing email endpoint and recipient, with validation and delivery feedback.
- `companion.tsx`: Spinny mascot and shortcuts.

The floating dock adapts Aceternity UI’s Floating Dock component: https://ui.aceternity.com/components/floating-dock . Skill and company assets remain in `public/portfolio-assets/` with their existing license notices.

Previous route source is preserved outside public routing in `archive/portfolio-before-main-migration-2026-11-13/`. Legacy route redirects are configured in `next.config.ts`. Production pages allow indexing. Root HTML and body use the sage background, native scrolling, and native cursor.

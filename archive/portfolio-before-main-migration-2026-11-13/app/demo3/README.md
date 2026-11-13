# Floating dock portfolio

Route: `/demo3`. Separate from `/demo` and `/demo1`.

## Composition

- The hero is copied from `/demo`, with the same portrait, original four cards and wording, typography, silhouette outline, name-hover interaction, and entrance sequence.
- The content views are copied from `/demo1`: personal About, selectable Projects, Experience and Skills, Education and Highlights, and Contact.
- There is no side rail or repeated bottom section navigation. Aceternity's Floating Dock sits at the bottom center on desktop; mobile uses a permanent bottom dock with labelled destinations.
- Dock destinations: Intro, Projects, Experience, Highlights, Contact, and a direct resume download. The hero's About link opens the personal About view; Intro remains the active navigation group there.
- The existing deep-green curtain handles view changes, hash deep links, and browser history.
- Spinny, the cricket-ball companion, remains interactive. On the hero it sits toward the right edge, between the cards. Other desktop views keep it at the bottom right; mobile places a smaller companion near the top, avoiding the dock and eliminating the need for a large bottom clearance.
- The character's shortcut panel offers the best project, resume, and contact.
- On every home visit, Spinny makes two visible hops after the hero entrance; the brief introduction bubble appears only once per session. Hover, keyboard focus, and tapping replay the hops and expose the existing shortcuts. Hop keyframes run on an inner image wrapper, independently of Motion's button interactions. The mobile greeting faces inward, and reduced-motion preferences disable the hops. Greeting timers and observers are cleaned up when leaving the view.
- Mobile uses natural content height, reduced bottom padding, and visible project details and achievements instead of large empty summary views. Experience and Skills have separate tabs at all sizes. The hero contact CTA is hidden on mobile, and its introduction sentence fits on one responsive line.
- `/demo` and `/demo1` presentation files are unchanged. Source classes are scoped to `dock3-` so the variants can coexist.

## Aceternity attribution

The floating dock is adapted from the official registry source downloaded from:

- https://ui.aceternity.com/components/floating-dock
- https://ui.aceternity.com/registry/floating-dock.json

It preserves the original pointer-distance transforms, Motion springs, growing icons, and tooltips. Adaptations add the sage/green palette, active states, navigation callbacks, keyboard focus, accessible names, a permanent labelled mobile dock, and reduced-motion handling. Both required dependencies, `motion` and `@tabler/icons-react`, were already installed.

The mascot asset is reused from `/demo1` at `public/seam-cricket-mascot.png`.

## Experience and Skills

`experience-data.ts` combines the supplied experience notes with the final v2 resume. Zuvees is one Software Development Engineer role spanning Jan–Dec 2025, with six consolidated contributions and four highlight badges. Durations count the named calendar months inclusively; no exact start or end days were supplied.

The Experience and Skills tabs and company selector support arrow keys, Home, End, and roving focus. All panels have associated labels and hidden inactive content. Company logos and names link to the official sites in a new tab.

The 22 labelled skills appear in one uncategorized, responsive grid with local icons: Devicon (MIT), Shopify from Simple Icons (CC0), and the existing Tabler SQL icon. License files are stored beside the assets. Source repositories:

- https://github.com/devicons/devicon
- https://github.com/simple-icons/simple-icons

Company logos were downloaded from their official websites:

- Emergent: https://emergent.sh (Webflow-hosted logo asset)
- Zuvees: https://zuvees.com (Shopify-hosted logo asset)
- MoveInSync: https://moveinsync.com

## Verification limit

Visual browser QA requires a connected browser; the provided browser runtime has not exposed one during this session.

## Contact form

The Contact view pairs existing contact links with a Name, Email, and Message form, stacking them on mobile. `contact-form.tsx` reuses the original `/contact` email endpoint and recipient. It includes required fields, sending and disabled states, success confirmation, and recoverable error feedback. Submission behavior was checked with mocked requests, without sending an email; live delivery has not been verified.

## Project collection

The featured section is titled Things I’ve built, with a View all projects link at the top right to `/demo3/projects`. The separate page uses the same sage styling and all 21 existing projects from the original portfolio, with local previews, live links, and available repository links, without a search bar. A back link returns to `/demo3#projects`. A shared route curtain persists across both pages, using the existing 540ms cover, 620ms reveal, palette, and easing. It also restores scroll/focus and respects reduced motion. The dock uses the concise Projects label. The original `/projects` page is unchanged.

# Story portfolio experiment

Route: `/demo1`. This is a separate copy of the `/demo` hero and About presentation, with independently scoped CSS and components. `/demo` remains unchanged.

## Design and placement

- Sage paper, deep green, cream, and the existing portrait. No purple.
- Fixed 84px desktop rail: clockwise-rotated Intro, Projects, Experience, Highlights, and Contact labels centered vertically; resume download at the bottom. No logo or About rail item. Intro is active on the hero and its related About view.
- The active rail marker moves between sections. The cricket-ball guide, Seam, moves toward hovered labels and hops when the active view changes.
- Hero cards retain the original `/demo` labels and copy: Full-stack developer, Built for real people, Problem solver, and Cricketer at heart. Navigation is handled by the rail. The original name/portrait hover, entrance sequence, silhouette outline, and gentle portrait motion remain.
- Projects use a keyboard-accessible selector and real screenshots, with problem/build/outcome narratives and live/source links.
- Experience uses a keyboard-accessible role selector, with grouped skills alongside on desktop and a dedicated Skills toggle on mobile.
- Highlights contains education and resume-backed achievements.
- About stays personal. Contact offers email, copy email, social links, and resume download.
- Each content view has a next destination. Deep links and browser Back/Forward work with the deep-green curtain transition.
- On mobile, an Explore button opens a native modal navigation sheet; the rail becomes hidden. The companion moves to the lower right, with room reserved below the content.
- Companion shortcuts: best project, resume download, and contact. The panel closes on Escape or outside click. It is a navigation helper, not a chatbot.
- Content views use the original About page as their spacing and type reference, with larger headings, readable body text, and generous gutters. The original About layout is restored. Mobile projects offer full details in a native dialog, and mobile achievements show one selected milestone at a time. Content remains reachable on short viewports rather than being clipped or reduced to tiny text.
- The hero’s display font is explicit, and shared button resets use low specificity so they cannot override the condensed name typography.
- Design variance 8, motion 6, visual density 3. Reduced-motion users get immediate view changes and no decorative movement.

## Character asset

Generated using built-in imagegen, saved at `public/seam-cricket-mascot.png`, with an RGBA alpha channel. The original generated artifact is preserved.

Final prompt:

> Use case: illustration-story. Asset type: small interactive character for a refined personal developer portfolio with a sage-paper and forest-green visual palette. Create ONE full-body cricket-ball mascot, front-facing three-quarter pose, centered with small margins on a true transparent background. Character has a round warm terracotta-red leather CRICKET ball body, recognizable double rows of cream stitched cricket seam (not baseball seams), two expressive cream oval eyes with small dark pupils, a tiny friendly smile, small simple cream gloved arms, and short forest-green sneakers. One hand gives a modest friendly wave, the other rests on its hip. A charming understated editorial paper-cut illustration with subtle grain, crisp clean silhouette, tactile matte colors, restrained soft shading, tasteful proportions; suitable as a 90px web companion, readable at small sizes. Mature, distinctive, not a glossy 3D toy, not emoji, not childish clip art. No props, no cap, no background, no floor shadow outside silhouette, no text, no letters, no labels, no watermark. Preserve true alpha transparency.

## Verification limit

The browser runtime has no connected browser. Visual and live interaction QA must still be completed in a connected browser; it is not claimed as verified.

# Portfolio hero concept

Preview route: `/demo`. The portrait hero opens a dedicated About view at `/demo#about` when “A little about me” is clicked. The existing homepage is preserved.

## About transition

- A deep-green curtain rises to cover the viewport, the visible view changes while covered, and the curtain continues upward to reveal the destination.
- The About view keeps the sage palette and contains only the portrait, personal introduction, education, and cricket story. It has one small Back link, with no navbar, projects, career timeline, skills, resume CTA, or contact footer.
- The Back link and browser Back/Forward use the same transition. Direct `#about` links are supported. Keyboard focus moves to the destination heading or the original About link.
- Repeated clicks are ignored while animating, history changes are queued, and scrolling is restored after completion or cancellation. Reduced-motion users switch views immediately.
- Purple accents are removed from both views.

## Composition and interaction

- A viewport-height, background-free portrait, condensed name, surrounding notes, and a lightly textured sage background take inspiration from the supplied screenshot and recording. Supporting copy and the contact link are restored; the name remains approximately 11% smaller than the original version.
- A light outline follows the portrait’s alpha silhouette using hard CSS shadows. A subtle 7px vertical drift with 0.4 degrees of total rotation runs over nine seconds and pauses while the name is in front.
- Hovering the name raises it above the portrait. The portrait blurs, fades slightly, and recedes. Leaving restores the original layers.
- Keyboard focus reveals the name; Escape clears it. On touch devices, tapping the name toggles the same effect.
- Reduced-motion preferences disable entrance and transition animations.
- On load, the name rises from below the viewport first, the portrait and halo follow, then cards and sparkles pop into place with staggered supporting text. The sequence waits for the font and portrait to load, preserves the mobile layout, and hands off to the existing subtle portrait drift. Entrance transforms are separate from the hover interaction and resting card rotations.
- Design variance: 8. Motion intensity: 5. Visual density: 3.
- Native CSS and existing Tabler icons; local Barlow Condensed, Caveat, and Geist fonts.
- Below 768px, the hero uses a flowing layout inspired by the supplied mobile reference: header, two staggered highlight cards, the single name Vivekananda, a full-width portrait, then readable introduction and contact copy. The extra two cards remain visible on desktop. Mobile height follows the content instead of squeezing everything into one viewport.
- Mobile introduction and contact content share the same left edge, follow the portrait without negative overlap, and wrap naturally. Bottom padding includes the device safe area.

## Portrait asset

Saved asset: `public/vivekananda-cutout.png`.

Source: `public/vivekananda.jpeg`. Created with the built-in imagegen tool using transparent-background output. The source is preserved. The generated PNG has an RGBA alpha channel ranging from 0 to 255.

Final edit prompt:

> Use case: background-extraction. Asset type: transparent PNG cutout for a full-screen personal portfolio hero. Edit target: the supplied photograph of Vivekananda wearing a tan sweatshirt. Remove ONLY the entire background to true alpha transparency. Keep the person, exact facial identity, smile, skin texture, hair, clothing, shoulders, arms, pose, proportions, original lighting and original framing unchanged. Preserve fine hair edges with clean natural alpha, without a white outline or fringe. Keep all visible torso and sleeves to the bottom and side image boundaries. No new backdrop, no shadows, no text, no illustration, no retouching, no changes to the face. Output the same person as a precise photographic cutout on a genuinely transparent background.

## Verification limit

The supplied browser runtime has no connected browser. Visual viewport and live hover testing require a connected browser; they were not claimed as completed.

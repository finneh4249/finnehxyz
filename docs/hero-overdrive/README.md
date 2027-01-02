# Hero: living topology

Implemented on the existing `phase-2/human-systems` branch. No deployment.

The hero uses continuous currents that divide around the portrait, with small signals travelling along them. A fixed clearance region keeps the network off the face. The violet field gives the composition depth; the headline remains the strongest element and the CTAs stay available without waiting for animation.

Ambient breathing and signal travel use CSS. Pointer input bends the paths through a damped spring, running requestAnimationFrame only during interaction and settling. The field pauses offscreen and when the document is hidden. Reduced motion stops both CSS and pointer animation. There are no new dependencies or assets.

Mobile uses a square portrait crop and a full-width current field, with the headline and actions first. This preserves a deliberate portrait composition without requiring pointer input.

## Visual review

- [Desktop, 1440 × 1000](desktop.png)
- [Mobile, 390 × 844](mobile.png)
- [Complete mobile hero](mobile-hero.png)
- [Cursor response](cursor.png)
- [Reduced motion](reduced-motion.png)
- [Mobile without JavaScript](mobile-no-js.png)

Several rendered passes were reviewed. Initial lines crossed the face, and the mobile portrait sat too far below the headline. Spacing was tightened, the field was widened, and a clearance mask added. A global SVG max-width rule was found to offset the field from the portrait; the component now explicitly overrides that rule. The final composition has a broad arc above the portrait and a returning current below it, without covering the face. The portrait remains a real photograph; no generated portrait or screenshot was introduced.

The initial continuous JavaScript ambient loop was removed after a poor Lighthouse result. CSS now owns idle motion, and JavaScript stops once the spring settles.

## Verification

Chromium, local production build, 10 November 2026. Results are local laboratory evidence, not production or real-device measurements.

- Axe WCAG A/AA and best-practice checks: zero violations at 320, 390, 768 and 1440px.
- No horizontal overflow at those widths; no browser runtime errors.
- Browser assertions passed for ambient movement, pointer deformation, offscreen pausing, reduced motion and content/CTA availability with JavaScript disabled. Details: [browser-results.json](browser-results.json).
- Impeccable mechanical detector: no findings in the hero page or new component at the detector pass.
- `npm run verify` passed in an isolated copy of committed site content plus the hero changes: Astro check, build, links, SEO, redirects and case-study visuals. 34 pages; 29 indexable; 64 redirects; 24 case-study figures.
- Shared working-tree verification was also attempted. It initially failed at the unrelated Agent Quality Gate case study's DecisionIndex render. A later run failed Astro check with seven FlowDiagram step-tone type errors in concurrently edited case-study components. Those files were left untouched by this task. Do not interpret the isolated pass as verification of concurrent changes.

Safari, Firefox, physical mobile devices and Cloudflare preview were not tested. No production release is authorised or performed.

## Lighthouse limitation

The optimized CSS-ambient implementation measured 96 performance / 100 accessibility / 100 best practices / 100 SEO before the final SVG bounds correction (50ms TBT, zero CLS). The final full-size field measured 52 / 100 / 100 / 92, with 6,680ms TBT and zero CLS, while the machine load average was 36.70. Earlier concurrent browser runs also produced poor results. Both readings are retained in [lighthouse-results.json](lighthouse-results.json).

Host contention is a plausible contributor, not proof that the final implementation meets its performance target. **Final mobile Lighthouse performance remains unverified.** Re-measure the final build on an idle machine or Cloudflare preview before release. The 96 result must not be presented as the final composition's verified score.

# TSIS #01 — Task #04: UI/UX Refinement and Dark Bento Grid Improvement

The initial website implementation is functionally accepted, but student visual review identified several UI/UX problems.

Continue Task #04 Phase 1 and refine the existing implementation. Do not rebuild the entire website.

Preserve the original initial implementation prompt and first usable output snapshot unchanged.

## 1. Context

Inspect the current website source, approved requirements, content inventory, design documentation, wireframes, private visual reference and existing implementation evidence.

Preserve the static single-page HTML/CSS/vanilla JavaScript architecture.

The goal is to achieve a more polished, visually expressive and compact Dark Bento Grid portfolio.

## 2. Fix navigation and header

The student observed a visually clipped or sharp rectangular edge near the upper-right area of the navigation.

Reproduce and investigate the issue in the browser before applying a fix.

Inspect:

- Header and navigation container dimensions.
- Border radius.
- Overflow behavior.
- Language selector alignment.
- Active language styling.
- Responsive behavior.
- Decorative elements and possible viewport overflow.

Correct genuine website defects without hiding them through arbitrary global overflow rules.

Maintain all eight navigation destinations and three language controls.

## 3. Redesign the academic subjects section

The current subjects section contains excessively tall cards and large unused spaces caused by unequal content lengths.

Replace this layout with a compact, accessible accordion containing the six existing academic categories.

Prefer native HTML details and summary elements where practical.

Each category should display:

- Category title.
- Number of subjects.
- Original decorative icon or CSS graphic.
- Expand/collapse indicator.

When expanded, display every corresponding subject identifier, localized title and complete description.

Include an Expand All / Collapse All control if it can be implemented accessibly and without unnecessary complexity.

Preserve all 20 subjects in all three languages.

Do not remove, truncate or replace the academic content.

Ensure:

- Keyboard accessibility.
- Visible focus.
- Correct expanded state.
- No horizontal overflow.
- Compatibility with longer Kazakh and Russian text.
- Usable English fallback with JavaScript disabled.

Keep expanded content in the document flow instead of creating unnecessary modal dialogs or nested scroll containers.

Review FR-03 and its acceptance criterion against this interaction. All required content must remain accessible. If an explicit requirement mandates default visibility, report the conflict rather than silently weakening it.

## 4. Improve overall Bento Grid composition

Reduce excessive empty space throughout the website, especially in Activities, Projects and Academic Foundations.

Create a more visually balanced composition using:

- Unequal but intentional card dimensions.
- Intrinsic content heights.
- Consistent spacing.
- Distinct card variants.
- Restrained violet gradients.
- Subtle luminous borders and glow effects.
- Strong visual hierarchy.
- Original networking and technology-inspired graphics.

Make the hero section more visually distinctive.

Improve the NFC project presentation, education cards, academic statistics, technical skills, future career and professional contact sections.

Use the private reference only as visual inspiration.

Do not copy third-party photographs, branding, graphics, text or exact compositions.

Avoid unnecessary blank space, fixed card heights, CSS masonry reordering and identical text-only cards.

Maintain logical DOM, visual and keyboard reading order.

## 5. Typography and readability

Inspect actual computed font sizes at normal browser zoom.

Create a consistent typography system using CSS custom properties and responsive sizing.

Suggested desktop targets:

- Hero heading: 48–64 px.
- Section headings: 24–32 px.
- Card headings: 18–22 px.
- Main body text: approximately 16 px.
- Supporting text: 13–14 px.

Adapt these sizes appropriately on mobile.

Improve line height, text contrast and readability.

Avoid excessively small uppercase labels, thin low-contrast text and disproportionate statistics.

Maintain accessible contrast according to the approved design targets.

## 6. Prepare for future photographs

Add the following rule to .gitignore:

/personal-photos/

This directory will contain private original student photographs supplied later.

Do not search for, download, generate or publish personal photographs during this interaction.

Prepare layouts that can accommodate future approved photographs without displaying empty image placeholders in the current website.

When photographs are supplied in a later authorized task, only approved and optimized public copies may be placed in src/assets/images/.

Preserve the existing asset licensing and privacy rules.

Also remove the previously reported trailing whitespace from .gitignore without changing unrelated ignore rules.

## 7. Preserve existing functionality

Maintain:

- All eight mandatory section markers.
- KK, RU and EN language controls.
- All 20 subjects.
- Ten technical skills and ten academic foundations.
- Truthful student-approved content.
- Safe professional profile links.
- Semantic HTML.
- Complete English fallback.
- Safe translation rendering.
- Current-section retention during language switching.
- Mobile menu accessibility.
- Reduced-motion support.
- No application storage, tracking or external runtime dependencies.

Localize all newly introduced visible labels, accessible names and status messages.

Do not introduce fabricated achievements, qualifications or professional experience.

## 8. Design documentation consistency

Update docs/03_design.md to describe the revised compact subjects layout and the design rationale for interactive disclosure.

Revise the affected desktop/mobile wireframe sources and previews to represent the new interaction where practical.

Document the visual refinement and relevant trade-offs.

Preserve the original static architecture and existing UML component boundaries unless a genuine architectural change is required.

Do not silently modify the requirements baseline.

## 9. Validation

Rerun the existing source and browser smoke checks.

Extend the checks where necessary to cover:

- Expanding and collapsing all six subject categories.
- Accessibility of every subject and description.
- Keyboard operation.
- Language switching while a category is expanded.
- Default HTML fallback.
- Header and navigation rendering.
- Actual typography and responsive layout.
- No horizontal overflow at 375, 768 and 1440 px.
- All three supported languages.
- Console errors and failed requests.
- Existing performance budgets.

Visually inspect actual browser screenshots, not only DOM assertions.

Capture new genuine screenshots of:

- Desktop first viewport at 1440 px.
- Full desktop page with collapsed academic categories.
- Expanded academic category.
- Mobile first viewport at 375 px.
- Mobile academic subjects interaction.

Save the revised screenshots and a concise validation note in a separate Task #04 refinement evidence directory.

Do not overwrite the original first-output snapshot or previously captured screenshots.

## 10. Allowed changes

Only modify relevant files in:

- src/
- docs/03_design.md
- docs/diagrams/ for affected wireframes
- docs/evidence/ for new refinement evidence
- README.md
- AGENTS.md
- .gitignore
- LICENSES.md, if required

Do not modify Word reports or AI exchange records during this phase.

Do not add runtime dependencies, commit, push, deploy or start Task #05.

## 11. Expected response

Provide a concise summary containing:

1. Identified UI/UX problems and their causes.
2. Implemented visual improvements.
3. Academic subjects accordion behavior.
4. Typography and responsive changes.
5. Modified files.
6. Actual validation commands and results.
7. New screenshot locations.
8. Performance measurements.
9. Remaining limitations.

Preserve the original implementation evidence and stop for student review.
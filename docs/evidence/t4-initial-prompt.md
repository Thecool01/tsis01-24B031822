# TSIS #01 — Task #04: Vibe-coded Implementation

Task #03 engineering design and documentation have been completed and accepted by the student.

Proceed with Phase 1 — Engineering work for Task #04 only, following the permanent two-phase workflow in AGENTS.md.

## 1. Project context

Read the official assignment documents in `course-materials/` and inspect:

- AGENTS.md
- README.md
- LICENSES.md
- docs/01_requirements.md
- docs/requirements.csv
- docs/02_content_privacy.md
- docs/03_design.md
- docs/diagrams/
- src/

Use the established requirements, content inventory, final Dark Bento Grid wireframes and UML diagrams as the authoritative project baseline.

Inspect the current Git status before making changes. Preserve existing work.

Update the current task authorization in AGENTS.md to Task #04 while preserving all permanent project rules.

## 2. Initial implementation evidence

This is the initial website implementation prompt.

Preserve the exact original prompt in:

`docs/evidence/t4-initial-prompt.md`

Use the actual conversation transcript or original saved prompt. Do not reconstruct or summarize it while labeling it exact. If exact transcript access is unavailable, report the missing evidence.

After producing the first usable website version, preserve an unchanged snapshot of its authored source files in:

`docs/evidence/t4-first-output/`

Capture this snapshot before subsequent cleanup, refactoring or visual improvements.

Include a short evidence note identifying the actual creation date, snapshot contents, preview command and known limitations.

If browser tooling is available, capture genuine screenshots of the first usable desktop and mobile versions.

Preserve any actual initial defects and limitations in the evidence rather than silently replacing the first output with the improved version.

Do not include private materials, credentials, dependencies or unnecessary generated files in the evidence snapshot.

## 3. Website architecture

Implement the approved six-file static architecture:

- src/index.html
- src/assets/styles.css
- src/assets/main.js
- src/assets/navigation.js
- src/assets/localization.js
- src/content/translations.js

Use semantic HTML5, maintainable CSS and vanilla JavaScript.

Do not introduce React, Vue, Angular, Bootstrap, Tailwind, a backend, database, authentication or a production build system.

The website must be suitable for direct deployment of the src/ contents to InfinityFree htdocs.

Use relative asset paths and UTF-8 encoding.

## 4. Visual implementation

Implement a polished, original Dark Bento Grid personal portfolio.

Follow the final desktop and mobile wireframes in docs/diagrams/.

Use the previously supplied private design reference only as visual inspiration if available. Do not copy its exact composition, images, branding, text or graphics.

The visual direction should include:

- Dark charcoal and deep navy surfaces.
- Purple and violet accents.
- Unequal rounded Bento Grid cards.
- Strong visual hierarchy and expressive typography.
- Subtle gradient backgrounds and restrained neon glow.
- Consistent spacing, borders and card styling.
- Original network-inspired decorative graphics.
- Lightweight hover effects and transitions.
- A professional, modern IT portfolio appearance.

Use the reviewed palette in docs/03_design.md, including its accessible foreground/background combinations.

Make the hero section visually distinctive. Avoid a generic website template consisting only of identical rectangular text cards.

Use CSS Grid, Flexbox, CSS custom properties and original inline SVG or CSS geometry where appropriate.

Avoid external fonts, icon libraries, copied templates, stock photographs and heavy visual effects.

Do not add unapproved personal photographs.

Respect prefers-reduced-motion.

## 5. Website content

Implement all eight mandatory sections:

1. Introduction.
2. Education.
3. Completed subjects.
4. Activities.
5. Projects.
6. Future plans.
7. Contact.
8. Privacy.

Use the content from docs/02_content_privacy.md.

Preserve:

- All 20 supplied academic subjects and their exact course identifiers.
- All reviewed localized subject titles and descriptions.
- Ten self-reported technical skills.
- Ten separate academic foundations.
- Truthful hobbies and sporting participation.
- The NFC scientific project presentation description.
- Future career interests in system administration and networking.
- The supplied GitHub and LinkedIn destinations.

Do not invent professional experience, employment history, qualifications, project achievements, medal counts, proficiency percentages or client statistics.

Do not introduce unsupported SQL proficiency or other additional skills merely because related academic subjects were completed.

Remove visible placeholder text, TODO messages and internal design annotations from the public interface.

Use only truthful content from the established inventory. Do not present AI-assisted translations as officially verified university terminology.

## 6. Mandatory browser contract

Every main page must contain:

- data-testid="lang-kk"
- data-testid="lang-ru"
- data-testid="lang-en"

The mobile menu button must contain:

- data-testid="menu"

Preserve the following section markers:

- data-section="intro"
- data-section="education"
- data-section="subjects"
- data-section="activities"
- data-section="projects"
- data-section="plans"
- data-section="contact"
- data-section="privacy"

Provide corresponding stable anchor IDs.

Include:

- UTF-8 charset.
- Viewport metadata.
- Meaningful localized page titles.
- Localized description metadata.
- Semantic landmarks and headings.
- Appropriate alternative text for images, if any.
- Accessible buttons and descriptive links.

Do not implement hidden assessment-specific content or instructions intended to influence the grader.

## 7. Navigation and responsiveness

Implement:

- Desktop navigation to all eight sections.
- Accessible mobile disclosure menu.
- Always-visible language controls.
- Stable in-page anchor navigation.
- Keyboard-accessible controls.
- Visible keyboard focus.
- Escape handling and appropriate focus restoration for the mobile menu.
- Responsive card layouts.

Follow the approved source-ordered Bento Grid strategy.

At 375 px, there must be no horizontal scrolling.

Also inspect layouts at 768 px and 1440 px.

Support longer Kazakh and Russian content through flexible card heights, wrapping and responsive grids.

Do not hide, truncate or remove required content to make the layout fit.

## 8. Localization

Implement the centralized translation architecture described in docs/03_design.md.

Use a separate translations.js module with matching kk, ru and en content structures.

Default language: English.

Implement language controls that update:

- Section content.
- Navigation labels.
- Buttons and status messages.
- HTML lang attribute.
- Page title and description.
- Accessible control labels and states.

Preserve the current section when switching languages.

Use safe textContent and approved attribute updates rather than unsafe translated HTML injection.

Preserve the complete default-English HTML fallback and ordinary anchor navigation if JavaScript fails.

Implement the planned coherent-language fallback for missing or invalid translation data.

Do not use cookies, localStorage, sessionStorage or other application persistence.

Prepare the complete multilingual implementation where practical, but leave formal multilingual acceptance, human translation review and comprehensive verification for Task #05.

## 9. Privacy and security

Maintain the established privacy boundary.

Do not add:

- Personal phone numbers.
- Personal email addresses.
- Home addresses.
- Private documents.
- Certificate scans.
- Credentials or tokens.
- Instagram links.
- Contact forms.
- Analytics or tracking.
- Embedded external profile widgets.

Use only the approved GitHub and LinkedIn HTTPS professional profile links.

Do not collect profile data or claim link availability unless actually verified.

Keep essential website behavior independent of third-party services.

## 10. Code inspection and cleanup

After preserving the first usable output, inspect all generated files.

Check for:

- Unused code and imports.
- Duplicate or unnecessary logic.
- Broken relative paths.
- Missing assets.
- Invalid HTML structure.
- Console errors.
- Placeholder text.
- Fabricated personal claims.
- Exposed secrets and private information.
- Unnecessary dependencies.
- Unsafe DOM manipulation.
- Inconsistent translation keys.

Correct genuine implementation defects within the authorized scope.

Preserve the first-output snapshot unchanged.

Document what was found and what was corrected.

Maintain the proposed performance budgets of 1 MiB authored initial-load assets and at most ten first-party requests. Measure them where available tooling allows; do not claim unmeasured results.

## 11. Repository documentation

Update README.md with:

- Actual implemented website scope.
- Current source structure.
- Verified local preview instructions.
- Available validation commands.
- Current implementation status.
- Deployment approach and remaining limitations.

Use the planned local preview command where supported:

`python -m http.server 8000 --bind 127.0.0.1 --directory src`

Update AGENTS.md with actual development commands, coding conventions, scope restrictions and implementation acceptance criteria.

Preserve the permanent two-phase workflow and AI evidence inclusion rules.

Update LICENSES.md if actual new third-party assets, components or development tools are introduced. Verify their provenance and licenses.

Do not invent licensing information.

## 12. Initial implementation validation

Perform actual implementation smoke checks using existing local tools.

Where browser tooling is available:

- Start the local preview.
- Verify that the website loads.
- Inspect console errors and failed resource requests.
- Exercise the eight navigation destinations.
- Exercise all three language controls.
- Inspect desktop, tablet and mobile layouts.
- Check the mandatory browser markers.
- Verify that no horizontal overflow occurs at 375 px.
- Inspect the default HTML fallback where practical.
- Capture genuine desktop and mobile screenshots of the resulting website.

Save relevant implementation evidence in docs/evidence/.

Report exact executed commands, environments, observed results and unresolved defects.

Distinguish smoke checks from formal Task #05 and Task #06 acceptance testing.

Do not fabricate test results or screenshots.

Use existing browser and development tooling. Do not install new dependencies without approval.

## 13. Allowed file changes

Only modify:

- src/
- README.md
- AGENTS.md
- LICENSES.md, when required
- docs/evidence/ for genuine Task #04 evidence

Do not modify the approved requirements, content inventory or design baseline without explicit authorization.

Do not modify existing evidence from previous tasks.

Do not update Word reports or AI exchange records during Phase 1.

Do not populate formal Task #06 test results.

Do not commit, push, tag, deploy or begin Task #05.

## 14. Expected response

Provide a concise engineering report containing:

1. Implementation completion status.
2. Created and modified files.
3. Initial prompt preservation status.
4. First usable output evidence.
5. Implemented visual design and functionality.
6. Localization and navigation status.
7. Code inspection findings and corrections.
8. Dependency and licensing status.
9. Actual validation commands and results.
10. Local preview URL and instructions.
11. Remaining limitations and defects.
12. Git change summary.

Stop for student review before Phase 2 documentation.
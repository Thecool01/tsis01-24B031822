# Design

## Review status and assignment basis

Task #03, Phase 1 engineering design, revised on 4 December 2026. The student provisionally accepts the existing architectural design and requests a Dark Bento Grid visual revision before Phase 2. The earlier Task #03 changes are already present in the working tree at commit `1f0a7be` and are preserved; this revision does not start from a clean tree. The revised visual design awaits student review; teacher Design Checkpoint #02 approval is not established. No website component, runtime behavior, browser test, teacher checkpoint, Word report or AI exchange is completed by these artifacts.

Mandatory design outputs come from `Lesson 14 - Software Engineering - TSIS 01.pdf`, pp. 22–23: sitemap, desktop/mobile wireframes, one use-case or sequence diagram plus one component or class diagram in editable source, architecture/navigation/localization/storage explanation and at least two decisions with trade-offs. `TSIS #01 Submission Guide.pdf`, pp. 1 and 3, fixes paths, editable diagram requirements, browser markers, licensing and public-data rules. This request additionally specifies two PlantUML sources, Mermaid sitemap, editable SVG wireframes and at least three decisions. The Dark Bento Grid direction is the student's new preference; its palette, default English locale, file split and breakpoints are project proposals, not university mandates.

The approved requirements and content inventory remain unchanged. Historical status text in README/Task #01 documents does not supersede the current user authorization. All public copy must come from the reviewed `docs/02_content_privacy.md` inventory; no new biography, proficiency level, award or NFC implementation claim is introduced here.

## Sitemap and wireframes

### Editable artifacts and local exports

| Artifact | Source | Available export | Meaning |
| --- | --- | --- | --- |
| Sitemap | `diagrams/sitemap.mmd` | `diagrams/sitemap.svg` and `diagrams/sitemap.png` — student manual Mermaid Live Editor exports | One `index.html` document, eight anchor destinations, shared language controls, nested skills/hobbies and two external HTTPS profiles |
| Desktop wireframe | `diagrams/wireframe-desktop.svg` | `diagrams/wireframe-desktop.png` | 1440 px-wide desktop composition; all eight content regions |
| Mobile wireframe | `diagrams/wireframe-mobile.svg` | `diagrams/wireframe-mobile.png` | Four 375 px-wide continuation panels of the same page, plus an expanded-menu state inset |
| Language-switch sequence | `diagrams/language-switching-sequence.puml` | Matching `.svg` and `.png` | Successful switch, missing-data fallback and rollback on update failure |
| Static component diagram | `diagrams/website-components.puml` | Matching `.svg` and `.png` | Browser responsibilities, InfinityFree static hosting and external link destinations |

The sitemap represents sections as `#intro` through `#privacy`, never separate HTML pages. Technical skills/academic foundations belong within Projects; hobbies and sporting participation belong within Activities. Professional links point only to the exact GitHub and LinkedIn URLs already supplied by the student. These URLs were not visited or checked for availability.

Both wireframes are original grayscale, low-fidelity vector drawings with no external image/font/icon/template files. Their labels describe planned regions and review annotations, not final public text or functional controls. Each SVG includes eight `data-section` groups and three language-control annotations; the mobile menu also carries `data-testid="menu"` in its drawing metadata. This does not implement or pass the website's browser checks.

### Original Bento composition and reading order

Desktop proposes a 12-column CSS Grid with variable card spans, 24 px schematic gaps and rounded corners. Use normal source-ordered row placement, not masonry, `grid-auto-flow: dense`, CSS `order` or positive tabindex. Each semantic section remains intact; visual card divisions do not add navigation destinations or change the DOM/keyboard order.

| Section order | Desktop card composition | Mobile order |
| --- | --- | --- |
| 1. Introduction | Hero/name/specialization/interests: 8 columns; original network motif: 4 columns, both inside Intro | Hero then non-interactive motif |
| 2. Education | Education: 8 columns; academic snapshot: 4 columns, both inside Education | Education then third-year / 20-subject snapshot |
| 3. Subjects | Full-width section, six category cards in three columns; preserve inventory category/item order | Six stacked categories; all 20 entries remain visible |
| 4. Activities | 4-column card at the start of the Activities/Projects row | Hobbies and cautious sporting participation |
| 5. Projects | 8-column region: featured NFC presentation above two skill/foundation cards | NFC topic, ten self-reported skills, ten separate foundations |
| 6. Plans | 8-column career-intentions card | Future career intentions |
| 7. Contact | 4-column professional-link card | GitHub and LinkedIn |
| 8. Privacy | Full-width statement | Privacy statement |

The DOM, visual and keyboard reading order is introduction → education → subjects → activities → projects → plans → contact → privacy, left-to-right within desktop rows. The academic snapshot means third-year study and 20 supplied completed subjects, not three years of employment, a project total or a qualification. The featured NFC card describes presentation participation only. No client percentages, fabricated metrics, professional experience, employment badges, medal counts or project implementation are introduced.

The grayscale wireframes show all 20 exact course IDs with their inventory English titles, all ten self-reported skills and ten distinct academic foundations. These labels establish coverage, not complete final trilingual copy: each actual subject must also show its reviewed localized summary. Full summaries are not squeezed into this low-fidelity drawing. Final section/card heights are intrinsic and grow with text; do not interpret drawing heights as CSS limits or add nested scroll boxes, clipped excerpts, carousels or a reduced subject subset.

Mobile uses one column of fluid cards at 375 px, with 16 px schematic side margins and gaps. Panels A–D show successive scroll continuations of the same document, not routes or four fixed-height screens. Panel A starts Subjects; B continues that same section before Activities; C contains Projects; D completes Plans/Contact/Privacy and a separately labeled menu-state inset. The Subjects SVG group remains one section even though its illustration crosses panels. Language controls remain visible outside the menu. The wider 1650 px drawing canvas is a report board, not website overflow. Insert individual panels or two-panel detail crops for readable report figures; SVG is the preferred editable source and PNG a preview.

For intermediate widths, propose a two-column composition only when the longest reviewed headings and controls fit; retain source order and collapse to one column otherwise. Keep the existing proposed 768 px transition as a starting point, with the full 12-column composition proposed from 1200 px. Breakpoints and spans are content-driven proposals to validate at 375/768/1440 px in KK/RU/EN. Use `minmax(0, 1fr)`, `min-width: 0`, wrapping text/links and auto-height rows; no fixed content heights, absolute card positioning or visual reordering. The drawings do not simulate a translated responsive browser.

### Private visual reference boundary

The requested `course-materials/design-reference.webp` is absent. The available local `course-materials/ae7b8da42cdeab133316987da6e9a030.webp` was inspected as a possible reference; its equivalence to the requested filename is unconfirmed. Only the broad dark modular-card/violet treatment informs this original design. Its composition, photograph, branding, graphics, copy, social icons and employment/client/experience statistics are not reused. No permission to redistribute the reference is established. Keep it private in ignored course materials; do not embed it in website files, wireframes, reports, exports or a public commit. The original network drawing uses simple authored lines/circles and no person/photo, logo, live-network claim or private topology.

## UML diagrams

### Sequence responsibilities

The sequence includes Visitor, Language controls, Localization controller, Translation/content data, Navigation controller and the Website DOM including metadata. It captures the current section/offset and active control, reads the requested preloaded locale, validates all required keys, prepares safe changes, updates content/attributes/HTML language/metadata, and restores section and focus.

Unavailable or incomplete data retains the current coherent locale and announces a non-blocking failure using that retained language. A failed DOM commit restores the prior coherent snapshot and metadata. Initial script/data failure leaves the reviewed default-language HTML and plain anchors usable. Missing required locale data is a release-blocking defect, not evidence of a successful language switch. All these paths are proposed and still require later implementation and failure testing.

### Component boundaries

The component source separates the visitor device/browser runtime, InfinityFree HTTPS static hosting, and external professional profile destinations. HTML, CSS, bootstrap, navigation, localization and translation data execute or render in the browser. Hosting only serves files. Profile destinations are links, not embedded widgets, APIs or runtime dependencies. No backend, database, authentication or private-content area is introduced. The proposed original network motif is inline decorative geometry in HTML/CSS or inline SVG, not an external image, new module, library or fetched asset. It fits the existing HTML/CSS responsibilities, so the component boundaries do not change.

## Architecture and page structure

### Proposed source structure — not created in this task

```text
src/
  index.html                 semantic document; reviewed default-English fallback
  assets/
    styles.css               shared responsive presentation, focus and print rules
    main.js                  bootstrap; initialize navigation/localization safely
    navigation.js            mobile disclosure, anchor focus and current-section state
    localization.js          locale validation, safe text/attribute updates and fallback
  content/
    translations.js          one public static module exporting kk/ru/en content
```

These are proposed responsibilities, not a scaffold or implemented source. Upload the future contents of `src/` directly to InfinityFree `htdocs/`; do not deploy repository metadata, diagrams, reports, university PDFs or credentials. Relative asset/module URLs and hash anchors need no server-side routing, framework, build service, API or database. Static ES-module serving, MIME types, case-sensitive paths and HTTPS behavior must be verified on the actual host later. Hosting compatibility is a design expectation, not a tested deployment claim.

| Planned component | Responsibility | Boundary |
| --- | --- | --- |
| `index.html` | Semantic header/nav/main/footer, eight stable sections, language/status controls, meaningful title/description, charset/viewport and default content | Structure and progressive fallback; no private data |
| `styles.css` | Shared cards, typography, spacing, responsive grids, wrapping, focus indicators and anchor scroll margins | No textual translations or external font requests |
| `main.js` | Initialize independent navigation and localization enhancements; report initialization failure without destroying fallback content | No business server/API or package runtime |
| `navigation.js` | Disclosure state, Escape/focus handling, stable anchor destinations and current section/offset capture/restore | Temporary UI state only |
| `localization.js` | Accept only kk/ru/en, validate bundle/key completeness, stage updates, set language/metadata and retain/restore coherent view | Use text operations and approved attribute targets, not executable translations |
| `translations.js` | Student-approved public content for all three locales with equal keys; source-ordered subjects/skills | No fetched profile content, private facts, secrets or copied syllabuses |

### Eight-section contract

| Section ID and mandatory marker | Planned content | Requirement |
| --- | --- | --- |
| `#intro`, `data-section="intro"` | Reviewed short student introduction | FR-01 |
| `#education`, `data-section="education"` | KBTU, Information Systems, third year, previous school and approved honors wording; text only | FR-02 |
| `#subjects`, `data-section="subjects"` | 20 exact supplied course identifiers and reviewed localized titles/summaries, grouped in six editorial categories | FR-03 |
| `#activities`, `data-section="activities"` | Hobbies and supplied swimming/Muay Thai participation; unconfirmed counts/titles omitted | FR-04 |
| `#projects`, `data-section="projects"` | NFC presentation participation plus distinct self-reported skills and academic foundations | FR-05 |
| `#plans`, `data-section="plans"` | Future system-administration/network-engineering intentions | FR-06 |
| `#contact`, `data-section="contact"` | Supplied GitHub and LinkedIn HTTPS professional links; no collection form | FR-07 |
| `#privacy`, `data-section="privacy"` | Reviewed disclosure and external-platform statement, reconciled with actual hosted behavior before launch | FR-08 |

Subjects retain the T2 categories and counts: programming/discrete foundations 6, databases 1, systems/networks/protection 4, mathematics/statistics 4, languages 3, history/social studies 2. Category names are editorial, not official university departments. Preserve mixed Cyrillic/Latin-looking course identifiers and spacing exactly. Ten reported skills and ten academic foundations remain distinct; no visual proficiency percentages or fabricated project evidence.

### Proposed visual direction and accessibility

Propose an original Dark Bento Grid with charcoal/deep-navy surfaces, unequal rounded cards, purple/violet accents, consistent spacing and locally resolved system typography. Maintain a professional student portfolio rather than a game/dashboard aesthetic. The wireframes remain grayscale; intended color is specified here rather than applied to low-fidelity drawings. No external font, photograph, icon, logo or copied template is selected.

| Actual proposed foreground / background | Calculated contrast | Decision / intended use |
| --- | --- | --- |
| `#F1F0F5` / `#0C0C14` | 17.18:1 | Main text on page |
| `#F1F0F5` / `#1C192B` | 15.14:1 | Main text on cards |
| `#B7AEC9` / `#1C192B` | 8.10:1 | Muted supporting text |
| `#C084FC` / `#1C192B` | 6.50:1 | Violet links and labels on cards |
| `#C084FC` / `#0C0C14` | 7.37:1 | Violet links/focus ring on page |
| `#0C0C14` / `#C084FC` | 7.37:1 | Dark label on light-violet filled button |
| `#8B5CF6` / `#0C0C14` | 4.60:1 | Passes normal-text target but small margin; reserve primary accent for decoration |
| `#8B5CF6` / `#1C192B` | 4.05:1 | Reject for normal card text; use `#C084FC` instead |
| `#F1F0F5` / `#8B5CF6` | 3.73:1 | Reject normal button label; use the light-violet/dark-label combination above |
| `#C084FC` / `#8B5CF6` | 1.60:1 | Reject as an essential contrasting boundary/focus pair |

Ratios were calculated locally from sRGB relative luminance for these exact opaque pairs. Accepted normal-text pairs exceed the existing proposed 4.5:1 target; 3:1 for large text remains a separate target, not a reason to accept low-contrast body copy. Use a solid `#C084FC` focus ring with a dark offset gap around filled controls; against card/page surfaces its contrast is 6.50:1/7.37:1. Do not rely on a glow or the 1.60:1 accent-to-accent boundary for focus. Links also use underlines and selected language uses text/pressed state, so meaning does not rely on color.

Optional subtle gradients stay in decorative areas behind the network motif or card edges; body copy and controls remain on the tested opaque surfaces. If any future gradient sits behind text, test its lightest local background and all states separately. Limit neon-like emphasis to a restrained static shadow on one decorative motif/selected detail; no pulsing, particle fields, blur over text or full-screen animated glow. The original non-interactive motif is decorative (`aria-hidden="true"` if inline SVG; no focusable parts); if made informative later, supply an appropriate localized accessible description. Any actual image still requires alt text.

Motion is optional and absent by default. If approved later, use short opacity/transform transitions, never layout-shifting animated grids, and disable nonessential transitions/animations under `prefers-reduced-motion: reduce`. Information and focus must remain clear with effects disabled. These palette/geometry checks do not certify future CSS states, translated layouts or full WCAG conformance.

Use one h1, ordered section headings, semantic landmarks, a keyboard-visible skip link, descriptive links, actual buttons for actions and visible focus. Every image, if later selected, needs an appropriate localized `alt` attribute, with empty alt only for decoration. Avoid fixed content heights and horizontal carousels. Use fluid widths, wrapping for long translations/URLs and one-column mobile cards. Propose content-driven 768 px / 1200 px layout transitions and 375/768/1440 px checks; only the 375 px no-horizontal-scroll threshold is explicitly mandated. Suggested 44 px control targets and spacing are proposed usability choices, not university numerical requirements. Honor reduced-motion preferences as described above; decoration must not carry essential information.

Every main page (currently only `index.html`) needs `data-testid="lang-kk"`, `data-testid="lang-ru"` and `data-testid="lang-en"`, plus correct `<html lang>` after switching. The mobile disclosure uses `data-testid="menu"` even though language controls remain outside it. Include `<meta charset="utf-8">`, viewport metadata and a meaningful localized `<title>`/description. Keep the eight section markers unchanged across locales. Do not treat SVG drawing annotations as functional browser markers in an implemented site.

## Navigation

Desktop: show all eight in-page links and the three language buttons. Mobile: show the brand, a native Menu disclosure button and always-visible KK/RU/EN controls; the expanded disclosure contains the same eight anchor links. This keeps locale selection independent of menu state. The target navigation budget is one activation on desktop and at most two on mobile, including opening the disclosure (NFR-02).

The menu is a non-modal disclosure, not a dialog. Its native button has localized accessible text, `aria-expanded` and `aria-controls`. Escape closes it and returns focus to the toggle; choosing a section closes it and focuses the destination heading as appropriate. Keep focus order consistent with the DOM. No focus trap is needed. Use a sticky header only if its measured height is reserved in anchor scroll margins; it must not cover headings, focused controls or content at narrow widths/zoom. With JavaScript unavailable, the base HTML should expose the ordinary anchor list rather than leave a hidden, unusable menu.

Keep IDs/href targets stable across languages. Navigation records the current section and relative viewport offset in memory; use the current visible section rather than an out-of-date hash alone when the visitor has scrolled manually. `aria-current="location"` may mark the active destination. Fragment URLs support direct section links without routing to additional HTML documents. Professional links navigate to the two approved HTTPS destinations; they do not import profile data or imply verified account ownership/availability.

## Language switching

### Data contract

Propose one static `translations.js` module with `kk`, `ru` and `en` entries and identical key structures for `meta`, `nav`, `controls`, `status` and `sections`. Section keys are exactly intro, education, subjects, activities, projects, plans, contact and privacy. Nested item IDs preserve the course identifiers and inventory skill/project keys; do not infer a corrected spelling or normalize Cyrillic characters to Latin lookalikes. Shared destination URLs and stable structural IDs are maintained as approved constants, not arbitrary translated markup.

All essential content, navigation, buttons, metadata and applicable messages/alt text must be localized; no collection form or associated form-validation messages are proposed. The no-form applicability question remains for teacher clarification. Require complete key parity and reviewed translations before release; missing text must not silently mix languages.

### Proposed switching algorithm

1. Propose `en` as the initial reviewed HTML language, pending student approval. The default HTML contains complete reviewed content and plain anchors so that script failure does not erase the portfolio. Its English text is a fallback snapshot that must be checked against `translations.en`; this limited duplication is an explicit maintenance trade-off.
2. On a supported locale request, capture the current section/offset, active language control and previous coherent state. Read the requested bundle from the already loaded local module; switching does not call an API or re-fetch a remote language file.
3. Validate locale membership, expected keys and all required public strings before mutating the DOM. Prepare updates for existing text nodes/approved attributes; keep structure and section IDs unchanged.
4. Apply safe `textContent` updates and fixed-target text attributes. Change `document.documentElement.lang`, `document.title`, description metadata, navigation/control labels and `aria-pressed` together before the next paint. Do not replace the page using translated `innerHTML`, evaluate strings, or let translations choose arbitrary executable attributes/URLs.
5. Restore the same section and a bounded viewport offset without animation; keep focus on the activated language control and announce success in the selected language using a non-blocking status region.
6. If the bundle is missing/invalid, retain the previous complete language, selected-control state and metadata and announce failure in that retained language. If a DOM update unexpectedly fails, restore the prior snapshot. Never set `lang="ru"` while retaining English content. On initial script/data failure, preserve the default HTML; the base text can explain that interactive switching requires JavaScript. These failures block release acceptance for the affected locale, although the fallback remains useful.

This is a design only. Safe rendering, atomic-looking visual updates, focus preservation, failure recovery, character rendering and complete translations remain unimplemented and must be tested in later tasks.

## Storage

Use static public source files and temporary in-memory state for active locale, current section/offset and menu state. Refreshing/reopening resets the proposed locale to the approved default; no persistence is promised. Hash fragments identify a section, not a user or stored preference. No cookies, localStorage, sessionStorage, IndexedDB, service-worker cache, database, backend, analytics, authentication or contact submission is proposed. Browser/hosting HTTP caching is not application preference storage; inspect actual hosted caching and resource behavior later before final privacy wording.

Load the six planned authored files from the same HTTPS host, using relative paths and UTF-8. Preserve the proposed first-load budget of at most 10 first-party requests and 1 MiB of authored assets. The proposed Bento layout uses the same six authored files: CSS Grid, rounded cards, a small inline network motif and restrained gradients require no extra requests or runtime dependency. Additional CSS/SVG bytes, larger DOM from complete subject text, shadows and repaint cost can still affect payload/rendering; avoid heavy filters, large raster backgrounds and repeated glow layers. Keep essential content available with effects disabled. Actual authored sizes, request counts, paint cost and host-injected resources are not measured until implementation/hosting. No optional visual asset is required; any later asset increases the budget and requires rights review. Maintain source backup through the existing repository under separately authorized commits; no commit or deployment occurs in T3.

## Design decisions and trade-offs

### ADR-01 — Static single page

- **Context:** eight related portfolio sections need simple portable navigation and free static hosting.
- **Selected:** one semantic HTML document, hash anchors, CSS and small vanilla JS modules.
- **Alternative:** framework-based application or multiple content pages.
- **Advantages:** no build/runtime framework, fewer requests and deployment assumptions; straightforward markers, fallback and shared navigation.
- **Trade-offs:** a longer scrolling page and more initial content; navigation/locale enhancements must be maintained explicitly. A multi-page design can split content but duplicates navigation/localization concerns. A framework could structure a larger app but adds tooling that this scope does not need.
- **Related requirements:** FR-01–FR-10; NFR-01, NFR-02, NFR-05, NFR-06, NFR-07.

### ADR-02 — Centralized locale data with progressive HTML fallback

- **Context:** kk/ru/en must contain equivalent content, labels and metadata while preserving section position.
- **Selected:** one static module with matching locale keys, safe fixed-target updates and an initial complete English HTML fallback snapshot.
- **Alternative:** separate HTML pages for each language.
- **Advantages:** one structural DOM/marker set and a single locale contract; no reload for switching; shared item IDs and section restoration.
- **Trade-offs:** interactive switching depends on JavaScript, with explicit validation/rollback complexity. The default HTML duplicates some English content, so validate it against the central data after every change. Separate language pages improve no-script locale access but duplicate structure and can drift. Default English and the duplication policy await student approval.
- **Related requirements:** FR-09, FR-10; NFR-02, NFR-03, NFR-05, NFR-07.

### ADR-03 — Professional links instead of a form

- **Context:** visitors need a contact route while the static portfolio should minimize personal-data collection.
- **Selected:** the student-provided GitHub and LinkedIn HTTPS profile links, with meaningful localized labels; no widgets.
- **Alternative:** a contact form backed by a service/backend.
- **Advantages:** no submitted-message storage, credentials or input-validation backend; fewer dependencies and less private contact exposure.
- **Trade-offs:** visitors depend on external platforms and their policies; profiles may be unavailable or require an account to message. Availability/ownership are not checked. Clarify the assignment's forms-testing category with the teacher rather than fabricating form tests.
- **Related requirements:** FR-07, FR-08; NFR-04, NFR-05, NFR-06.

### ADR-04 — Source-ordered Bento Grid versus conventional linear layout

- **Context:** the student requests an original modular visual identity while all eight sections, truthful claims, full subjects and accessible navigation must remain intact.
- **Selected:** CSS Grid with unequal card spans inside source-ordered semantic sections; single-column mobile, intrinsic heights and static optional decoration.
- **Alternative:** conventional full-width linear sections with uniform cards, as in the previous visual proposal.
- **Advantages:** distinguishes hero, education facts, NFC participation and separate skill/foundation groups without new routes or invented statistics; shares card/spacing tokens across all content.
- **Trade-offs:** more grid/breakpoint decisions and long-translation QA; a longer mobile page and additional decoration/payload/paint risk. A linear layout is simpler and can be easier to scan. Reject masonry/dense packing, fixed-height truncation and keyboard/visual reordering; preserve the same budget and remove effects if they harm clarity or performance.
- **Related requirements:** FR-01–FR-10; NFR-01, NFR-02, NFR-03, NFR-04, NFR-06, NFR-07.

## Reused components

Planned internal reuse consists of shared spacing/color/type tokens, card patterns, native anchor/disclosure behavior, one navigation state model, one locale-key schema, and safe text-update/validation functions. These are original proposed structures; no runtime implementation or copied third-party component is claimed. The small network motif is authored geometric decoration, not a reused illustration; the private visual reference is inspiration only, with unknown ownership/license and no redistribution permission.

No website photograph, icon, font file, UI template, CSS framework or runtime package is selected. System-resolved fonts do not require shipping a font file. Local PlantUML/Java and sharp render development artifacts only; they are not website runtime dependencies and their binaries/source packages are not copied into this repository. `LICENSES.md` records verified tool metadata and the distinction between internal design reuse and actual external-asset reuse.

## Requirements consistency and planned verification

| Root requirement | Design coverage | Later verification (not executed website tests) |
| --- | --- | --- |
| FR-01 | Intro region in both wireframes and the semantic page contract | Compare intro with reviewed inventory and marker |
| FR-02 | Education region, public text only | Check KBTU/major/school and no private records |
| FR-03 | 20 subjects in six source-aligned categories | Verify exact identifiers and all approved summaries |
| FR-04 | Activities contains hobbies and limited sporting participation | Confirm truthful copy and omitted unconfirmed details |
| FR-05 | Projects separates NFC participation, ten reported skills and ten foundations | Compare claims/evidence and avoid invented implementation |
| FR-06 | Plans are future intentions | Review wording in all locales |
| FR-07 | Two approved external professional links | Check actual HTTPS destinations and labels |
| FR-08 | Privacy section reflects minimal disclosure and later actual behavior | Review storage/network behavior before launch |
| FR-09 | Stable anchors, disclosure and current-section state | Exercise all eight destinations by keyboard/viewport |
| FR-10 | Three controls, key parity, metadata/lang updates and sequence fallback | Verify AC-10–AC-13, all locales and error cases |
| NFR-01 | Fluid grid/stack layout and 375 px wireframe panels | Check 375/768/1440 px, zoom and long translations |
| NFR-02 | Desktop direct links and mobile two-activation disclosure | Verify AC-15 with another person |
| NFR-03 | Semantic landmarks, skip link, focus and proposed high-contrast palette | Verify AC-16 with actual HTML/keyboard/contrast checks |
| NFR-04 | Public inventory only; no collection/persistence; links without embeds | Verify AC-17 against source, history and hosted requests/storage |
| NFR-05 | HTTPS static release, safe text updates and coherent failures | Verify AC-18 and failed-data/resource cases on actual host |
| NFR-06 | Six planned authored files; no optional media/runtime packages | Measure AC-19 budgets and host-added resources |
| NFR-07 | Separated content, CSS, controllers and stable locale keys | Verify AC-20 and default-HTML/data consistency |

Every root maps through the existing CSV stories/criteria; this design does not renumber or change them. Final tests must cover every AC as well as the official minimum of 12 executed tests. No test result is entered into `docs/tests.csv` in this task.

## Local artifact validation and remaining decisions

This final diagram verification preserves `sitemap.mmd`, both student-provided sitemap exports, the language-switch/component sources and exports, and both approved wireframes/previews. They were reviewed against the Bento proposal: the page/anchors, section order, six browser file responsibilities, locale/key validation, metadata/lang updates, current-section restoration, memory-only state, static hosting and external-link boundaries remain unchanged. CSS layout and small inline decoration fit the existing HTML/CSS components; no UML/sitemap edit is warranted.

### Executed artifact checks

The final task response records the actual completed validation. PASS: both revised wireframes have eight source-ordered section markers, three locale controls, eight navigation targets, all 20 exact inventory course IDs/titles, ten skill items and ten foundations. SVG/grayscale/rounded-card checks, measured text/card bounds, non-overlap and four 375 px mobile-panel containment checks passed. The desktop preview is 1440 × 2565 px; the four-panel mobile board is 1650 × 1899 px. Both revised SVGs were locally rasterized with existing sharp 0.35.5 and visually inspected; the matching PNGs are actual renders, not website screenshots. The ten palette pairs above were calculated directly; three unsafe intended combinations were rejected rather than reported as passes. Review the saved diff and file hashes against the beginning of this revision, preserving pre-existing Task #03 work.

All 17 root requirements remain mapped and four ADRs contain all requested fields from the prior design checks. The final verification below reruns UML syntax and checks the newly supplied sitemap exports; it does not rerun or alter the approved architecture/wireframes.

### Final sitemap and UML verification — 4 December 2026

The student reports successful rendering of the existing `sitemap.mmd` in Mermaid Live Editor and manual export to `sitemap.svg` and `sitemap.png`, with earlier independent structural/visual inspection. The saved exports now provide evidence of successful Mermaid rendering; the former "not rendered" limitation is resolved. The agent inspected the supplied PNG and a local browser rendering of the supplied SVG, without re-exporting, changing the source or using an online editor. The exact editor/embedded Mermaid version, original export date and student browser version are not recorded in the supplied files; do not substitute the current online release. Manual GUI export has no CLI command or process exit code to report.

**Source/export consistency — PASS:** XML extraction matches all 15 node IDs and labels, two cluster labels, 14 directed edges and both exact student-supplied HTTPS link destinations against `sitemap.mmd`. All eight section anchors are reachable; skills remain under Projects and hobbies under Activities. All 15 node boxes are finite, within the viewBox and mutually non-overlapping. The SVG viewBox is 1630 × 917 units; the PNG decodes at 8150 × 4585 px, exactly 5× in each dimension. No script, external image, font request or remote resource load is present in the inspected SVG; the two external hyperlinks are navigation destinations. The diagram's automatic sibling placement is not a change to the website's approved DOM/reading order. PNG and SVG have matching visible content/topology, not an asserted pixel-identical rendering.

**Visual result — PNG PASS; SVG viewer limitation:** the supplied PNG is readable and includes the complete external-destinations heading. Existing local Chrome 158.0.8127.89, driven by Playwright 1.62.1 at a 1640 × 930 viewport, displays the SVG graph and all nodes/edges. Of 19 HTML label frames, one has a viewer-specific overflow: `External HTTPS destinations - links only, no embeds` occupies 42 px of content height inside a 21 px `foreignObject` frame, clipping its final word in this viewer. The complete heading remains in the SVG XML. This current observation qualifies the student's reported earlier visual pass; do not label SVG portability fully passed. No external request occurred (HTTP(S) requests were blocked by the local check). Keep the supplied exports unchanged in this task; a student re-export with adequate label bounds, followed by reinspection, remains advisable before using this SVG in a report. The supplied PNG can be used for complete visible content, subject to readable scaling.

**Executed commands and results:** paths below use placeholders solely to avoid publishing local account paths. `<PlantUML-JAR>` is the pre-existing VS Code extension `jebbs.plantuml-2.18.1/plantuml.jar`; Python/Node denote the existing bundled executables. `<temporary>` is the local `codex-tsis03-final-diagrams` verification directory, and `<repository>` is the actual repository root. The temporary helper scripts are validation aids, not new repository deliverables or website dependencies. No dependency was installed.

| Actual invocation / argument sequence | Tool version | Exit code | Observed result |
| --- | --- | --- | --- |
| `java -version` | Oracle Java 25.0.2, build 25.0.2+10-LTS-69 | 0 | Runtime identified |
| `java -jar <PlantUML-JAR> -version` | PlantUML 1.2024.3; reported bundled dot 2.44.1 | 0 | Installation reports OK; syntax checking does not require a new renderer |
| `java -jar <PlantUML-JAR> -charset UTF-8 -checkonly docs/diagrams/language-switching-sequence.puml` | PlantUML 1.2024.3 / Java 25.0.2 | 0 | PASS; no syntax diagnostics |
| `java -jar <PlantUML-JAR> -charset UTF-8 -checkonly docs/diagrams/website-components.puml` | Same | 0 | PASS; no syntax diagnostics |
| `python -X utf8 <temporary>/verify_sitemap.py <repository>` | Python 3.12.16; standard-library ElementTree; Pillow 13.0.0 | 0 | PASS; exact XML/source topology, labels, URLs, node bounds and PNG integrity/dimensions |
| `node <temporary>/check_svg_viewer.cjs <repository>` | Playwright 1.62.1; existing Chrome 158.0.8127.89 | 1 | Detected the single clipped cluster heading above; 15 nodes, 14 edges, 19 labels, zero external requests |
| Student manual Mermaid Live Editor rendering/export | Editor / Mermaid engine versions unknown | N/A | Student-reported GUI operation; supplied SVG/PNG independently inspected here |
| `git --version` | Git 2.54.0.windows.1 | 0 | Git identified |

Run `git diff --check` and compare the final saved file hashes/status against the start of this verification; report its actual exit code and changed-file scope in the task response. The latest file-scope check must preserve all existing uncommitted work, not mistake it for changes made by this verification. Existing local tool provenance and the independently checked Mermaid Live Editor upstream license are in `LICENSES.md`.

These are design-artifact checks, not browser responsiveness, keyboard, accessibility, translation correctness, performance, security or hosting tests. The drawings contain reviewed-inventory labels and schematic summary space; final localized summaries, long KK/RU text, zoom, all states and reduced-motion behavior require later implementation testing. Reference-image ownership/license and the requested filename equivalence are unverified; no reference image is redistributed. Supplied profile availability/ownership remains unverified.

Pending student decisions: revised palette/typography, grid spans/transitions, proposed default English and fallback duplication, localized menu/status wording, module split, target sizing and optional sticky-header/effect behavior. The prior architecture is provisionally accepted by the student; the revised visual artifacts still await review. No teacher Design Checkpoint #02 approval is claimed. Word reports and AI exchange records remain unchanged until separately approved Phase 2; Task #04 has not started.

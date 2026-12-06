# Task #04 — UI/UX refinement verification

4 December 2026, Asia/Qyzylorda (UTC+5). Phase 1 only; initial behavior is student-accepted, current visual refinement awaits review. These are implementation smoke checks, not formal Task #05/#06 acceptance.

## Findings and changes

| Observed cause | Implemented refinement |
| --- | --- |
| Narrow sticky header had a square nearly opaque background: 1280 px wide / 0 px radius at 1440 px; selector fitted and document did not overflow | Rounded opaque frame/border; controls remain contained and focus unclipped; no global overflow hiding |
| Categories have unequal 6/1/4/4/3/2 item counts, making open cards tall/uneven | Six independent native details/summary disclosures, initially closed, with title, localized count, original icon and plus/minus |
| 100%-height activity cards and paired skill/foundation stretching amplified blank space | Independent activity cards, full-width NFC feature, unequal intrinsic skill/foundation cards and compact foundation columns |
| Computed desktop hero/navigation/descriptions were 93.6/12/13.92 px | Shared type tokens: desktop 64 px hero, 28.8 section, 20 card, 16 body/descriptions, 13–14 supporting/navigation; mobile 45/24/18/16 px; body line height 1.65 |

Bulk Expand all/Collapse all controls appear only after enhancement and synchronize disabled states. Multiple categories stay open, including across language changes. Every complete subject stays in HTML/normal flow, without clipping, dialogs, nested scrolling or fetches. All new labels are localized and await human review. FR-03/AC-03 have no explicit expanded-by-default clause; ADR-05 records the authorized disclosure interpretation for review, without changing or formally passing the baseline.

The requested `/personal-photos/` ignore rule and whitespace correction are applied; other ignore rules remain intact. No photograph or empty image placeholder was added, searched for, downloaded, generated or published. Existing graphic-bearing/modular cards support a later separately approved optimized public image; private originals never belong in src. LICENSES is unchanged: all graphics are original and all tools already registered; no dependency was installed.

## Source and diagram checks

Executed from the repository root with existing bundled Python 3.12.16 / Node 24.22.3. Generic executable names abbreviate those installed paths. `<temporary>` explicitly generalizes the local working directory; saved scripts are byte-identical reproducible copies where indicated.

| Command / actual operation | Exit / result |
| --- | --- |
| `python -X utf8 docs/evidence/t4-source-check.py` | 0; original check rerun unchanged; all inventory copy, HTML, six files and first-snapshot hashes |
| `node --check` for main.js, navigation.js, localization.js, translations.js | 0 each |
| `python -X utf8 docs/evidence/t4-refinement/source-check.py` | 0; six native categories, localized labels/counts, exact content, ignore behavior, eight intended opaque text pairs, wireframe metadata/XML/PNG consistency |
| `node <temporary>/render-wireframes.cjs` | Final 0; sharp 0.35.5; equivalent reusable renderer saved here |
| `node docs/evidence/t4-refinement/check-wireframe-bounds.cjs` | 0; saved SVG text has zero overlaps or labels outside canvas |

Both revised wireframes were rendered and visually inspected: desktop 1440×2940, four-panel mobile board 1650×2210, with collapsed categories and alternative expanded/menu insets. They are design artifacts, distinct from browser screenshots. All eight section groups, navigation destinations, language annotations, twenty course records and separate ten-item lists are retained. Intended opaque text-pair ratios are 6.50:1–17.18:1; this does not certify every pixel or full accessibility.

## Browser checks

| Executed command | Result |
| --- | --- |
| `node docs/evidence/t4-smoke.cjs` with separate temporary T4_OUTPUT_DIR | 0; original nine locale/viewport checks rerun unchanged; existing-browser-results.json |
| `node <temporary>/browser-smoke.cjs` with separate REFINEMENT_OUTPUT_DIR | Final 0; identical script saved here as browser-smoke.cjs; refinement-browser-results.json |

Existing Playwright 1.62.1 / Chrome 158.0.8127.89 checked EN/RU/KK at 1440×1000, 768×1000 and 375×900, normal visual/device scale 1. Coverage:

- Eight destinations per combination, mobile Escape/focus, section retention, missing/invalid locale fallback and reduced motion (original smoke).
- All six categories opened/closed with Enter/Space in every combination; every identifier, localized title and complete description visible after expansion; all twenty open together.
- Chrome accessibility-tree disclosure names/focusability and expanded state, bulk disabled states, open-state retention on language changes and visible keyboard outline.
- Actual typography, rounded-header control containment and no horizontal overflow at all widths/locales.
- JavaScript-disabled keyboard expansion at all three widths exposes all twenty complete English descriptions; eight ordinary anchors remain visible, bulk controls hidden.
- Normal console/page-error and failed-request lists empty; only first-party requests; checked cookie/local/session storage state empty.

Measured fresh load: **six requests / 90,458 decoded authored bytes**, equal to the six-file size, within ten requests / 1 MiB. This is larger than the initial 77,370-byte source; disclosure reduces visual length, not download. Hosted resources, timing/cache and deployment are unmeasured.

Required genuine captures: desktop-en-top.png, desktop-collapsed-full.png, desktop-subjects-expanded.png, mobile-en-top.png, mobile-subject-interaction.png and mobile-subjects-expanded.png. Additional top captures cover every locale/width. Before captures and before-browser.json document the header investigation. Visual review used actual PNGs.

## Harness and draft corrections

The first extended run exited 1: Playwright’s text snapshot omitted an expanded marker although Chrome’s native accessibility node correctly exposed DisclosureTriangle/expanded. The corrected test reads that tree; browser-harness-run-01.json preserves the genuine failure with marked local-path redaction. This was a harness mismatch, not a fabricated website defect.

A temporary renderer exited 1 after creating both PNGs because its package-version query used a blocked package subpath. Direct metadata reading fixed it; the final render exited 0. Visual review corrected overlapping mobile-inset labels and collapsed-space academic figures in the draft SVGs. Draft element captures scrolled headings behind the sticky header; final viewport captures use actual Subjects navigation. Final wireframe bounds and capture review pass.

## Git, preservation and limits

`git diff --check`: **0**. `git check-ignore --no-index personal-photos/not-created.jpg`: **0** (ignored); the corresponding src/assets/images test: **1**, expected not ignored. No photo/test directory was created. `git diff --cached --exit-code`: **0**. Git 2.54.0.windows.1. Final hashes/HEAD/index and changed-file scope are in scope-validation.json; unavailable initial Word hashes are qualified by metadata checks rather than invented byte equality.

Original prompt, first output and all earlier evidence are preserved. Requirements, inventory, sitemap/UML, Word reports, AI exchanges, formal tests and submission/checkpoints are untouched. Remaining: student visual/factual wording and human translation review, formal AC-03/other acceptance, screen-reader/zoom/cross-browser/device and comprehensive keyboard/contrast/security testing, independent tester, profile availability/ownership and InfinityFree HTTPS/MIME/performance/privacy verification. The earlier sitemap SVG limitation remains. No commit, push, deployment, Phase 2 documentation or Task #05 occurred.

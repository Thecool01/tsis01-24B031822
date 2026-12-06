# Task #05 — Multilingual and Accessible Experience

## Status and assignment coverage

Engineering performed on **6 December 2026 (UTC+5)**; student review pending. Task #04 documentation was accepted before this authorization. This is Phase 1 only: no Word/AI exchange edits, formal Task #06 records, teacher approval, commit/push/tag/deployment or dependency installation.

Official Lesson pp. 26–27 require complete KK/RU/EN essential content/navigation/buttons/messages/metadata, consistent structure, language switching without losing position, UTF-8/lang and human translation review including deployed character checks. Submission Guide p. 3 requires browser markers, image alternatives, no 375 px overflow, safe public content and eventual HTTPS/deployed checks. This task verifies the local implementation; human linguistic and deployed checks remain pending. University requirements are distinguished from the student's additional photo/medal/width/accessibility checks.

## Implemented content and privacy

- Confirmed combined totals: **22 medals = 13 gold + 7 silver + 2 bronze**; two gold medals are personalized Muay Thai medals. Exact distribution by sport remains unknown. A compact card shows these statistics without inferring titles, dates or rankings.
- NFC copy states grade-10 in-person scientific presentation involving NFC tags and practical everyday-use demonstration. No invented implementation, award, commercial result or university coursework project. There are no photos of the actual NFC demonstration.
- Four photo subjects, each in 480/960 px WebP: portrait; student-only crop from grade-11 certificate receipt; medal collection; guitar. Source originals and precise asset dimensions/sizes/crop are in `assets.json` and LICENSES. Student explicitly confirmed “I own them or have publication permission”; exact photographer identities and a general redistribution license are unestablished. Other-person consent was not supplied.
- Group graduation, swimming ceremony and classroom/certificate photo are omitted because they include other identifiable people/documents. No achievement is inferred from `project-nfc.jpg`. The graduation crop shows a closed school certificate cover, no private interior/identifier/grades or other identifiable face. A partial unidentifiable forearm remains.
- All seven private originals are byte-exact. No original is hosted. Public derivatives have no EXIF/XMP/IPTC; local source candidates, explicit intrinsic dimensions, localized alt/captions and native below-fold lazy loading are implemented. No photos were uploaded to external processing services.

## Commands, versions and actual results

Existing tools only: Python 3.12.16, Node v24.22.3, Playwright 1.62.1, Chrome 158.0.8127.89 and Sharp 0.35.5. Python lxml/Pillow inspect source/images; Sharp is development-time optimization, never runtime. `commands.json` records actual exits and command output. Relative commands run from the repository root with the existing bundled runtimes and `NODE_PATH`.

| Command | Exit | Actual result |
| --- | --- | --- |
| `node docs/evidence/t5/prepare-assets.cjs` | 0 | Eight optimized local assets; metadata absence checked with Sharp. |
| `python -X utf8 docs/evidence/t5/source-check.py` | 0 | Six authored files; 98,564 authored bytes; matching KK/RU/EN keys, exact inventory/public text and 20 course IDs/titles/descriptions per locale; ten reported skills + ten foundations; all image paths/alt/captions/dimensions; native disclosure structure; no unsupported coursework project. Immutable initial-output manifest matches. |
| `node --check` for main.js, navigation.js, localization.js, translations.js | 0 each | All four JavaScript files parse. |
| `node docs/evidence/t5/browser-check.cjs`, attempt 1 | 1 | Test harness inspected focus before the existing requestAnimationFrame callback. No website defect inferred. Original failure retained as browser-run-01.json. |
| Same browser command, corrected harness | 0 | All nine width/locale cases and three no-JavaScript widths passed. |
| `node docs/evidence/t5/characters-keyboard.cjs` | 0 | Nine character/font, keyboard-anchor/skip and Education-section retention cases; KK/RU screenshots. Focused final rerun waits for screenshot transitions to finish. |
| `git diff --check` | 0 | No whitespace error. |

### Local browser coverage

375×900, 768×1000 and 1440×1000 viewports, each KK/RU/EN at DPR=1 and visual viewport scale=1:

- Eight required section markers, three language markers and menu marker; every visible text target, accessible label, photo alternative, title and description matched its active locale. The source check verifies new inventory/caption rows and complete schemas including status strings.
- Twenty complete course records across six categories (6/1/4/4/3/2) and separate ten-item skill/foundation lists. All categories tested with Enter and Space; Chrome accessibility tree reports native DisclosureTriangle expanded/collapsed state; bulk buttons synchronize correctly. Open category and section/focus survive switching.
- All eight anchors activated; focus reaches the matching section heading. A focused supplementary keyboard check activates the Education anchor and skip link with Enter, including return to the current section across locale changes. Mobile menu opens by keyboard and Escape closes it with focus restoration. Focus outline is a visible 3 px solid line.
- No horizontal overflow in normal layout or open menu; normal-zoom measured typography remains 16 px body/course descriptions, 24–32 px section headings and 18–22 px card headings. All loaded images have nonempty matching alt, valid natural sizes and proportions or explicit contain fitting. One leading h1 and no skipped heading levels.
- Reduced-motion transition duration is 0s. Intended opaque text pairs range **6.5:1–17.18:1** (source-results.json); these are defined color-pair checks, not a whole-site WCAG audit or every possible transient/overlay state.
- No normal-load console/page errors, failed resources, external requests, cookies or storage keys. Intentional missing/corrupt locale injection is separate: missing RU image-alt key retains English, missing translation module retains readable English/navigation, and invalid initial metadata retains static fallback. English no-JavaScript content/navigation and native keyboard access to all 20 descriptions work at all three widths.
- Kazakh-specific and Cyrillic characters occur as expected, no replacement character is present in the focused checks, and Chrome reports actual platform-font glyph usage. Two genuine mobile KK/RU images were visually inspected, as were English desktop/mobile hero, achievements and the graduation privacy crop. This is local script rendering, not fluent human linguistic approval or deployed character verification.

### Performance (unchanged budgets)

| Width | Initial first-party requests | Initial decoded bytes | After all sections |
| --- | --- | --- | --- |
| 1440 | 10 | 213,074 | 10 requests / 213,074 bytes |
| 768 | 9 | 174,512 | 10 requests / 213,074 bytes |
| 375 | 8 | 135,972 | 10 requests / 213,074 bytes |

Original limits remain **≤10 first-party requests and ≤1,048,576 initial decoded bytes**. Four loaded 480 px images add 114,510 bytes; authored source adds 8,106 bytes relative to the accepted T4 refinement (90,458 → 98,564). All-section total increases by 122,616 bytes to 213,074. Chrome may prefetch lazy below-fold assets; it loaded all four immediately on desktop. The measured contexts selected only 480 px candidates; other DPR/device choices may select 960 px variants. These are loopback Chrome decoded-body measurements, not hosted network-speed or Core Web Vitals results.

## Changes, evidence and limitations

Existing modified files: AGENTS.md, README.md, LICENSES.md, docs/02_content_privacy.md, docs/03_design.md, src/index.html, src/assets/styles.css, src/assets/localization.js, src/content/translations.js. New files are confined to `src/assets/images/` and this `docs/evidence/t5/` directory. main.js/navigation.js, baseline, diagrams, all Word/AI files and all historical T4 evidence remain byte-exact. Scope validation compared against the pre-T5 state, preserving pre-existing staged/unstaged changes; it did not stage/reset anything. Ninety-four protected files, including seven originals, passed byte comparison.

New localized alt handling extends fixed safe attribute updates and rollback; no translated HTML injection or storage is introduced. Source assumptions for pre-photo T4 checks were adapted in new T5 scripts rather than rewriting old evidence. The only failed browser attempt was the recorded harness timing race, fixed by waiting for actual heading focus. No unresolved functional defect was observed in the executed checks.

Six representative genuine screenshots: desktop-en-top.png, mobile-en-top.png, desktop-subjects-expanded.png, desktop-achievements.png, mobile-kk-characters.png and mobile-ru-characters.png. The exact engineering request is in request.md. Permission confirmation is recorded truthfully in LICENSES/inventory; no separate engineering AI exchange was created during Phase 1.

Remaining: student visual/content review and fluent human translation review; independent photographer identities/releases and consent for omitted other people are not established; external profile availability/ownership is unverified. One-other-person testing, screen-reader use, broader-browser/device/DPR/zoom coverage, comprehensive accessibility/security testing and hosted HTTPS/character verification belong to later authorized work. No teacher approval or deployment is claimed. Historical sitemap SVG heading clipping remains unchanged. Stop for student review; Phase 2 needs explicit approval.

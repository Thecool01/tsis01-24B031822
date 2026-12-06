# Task #04 — implementation inspection and smoke evidence

Date: 4 December 2026 (Asia/Qyzylorda, UTC+5). Scope: initial implementation only. These are implementation smoke checks; Task #05/#06 formal acceptance, manual tester records and deployment have not begun.

## Provenance and immutable first output

`t4-initial-prompt.md` is a byte-for-byte copy of the actual attached initial implementation request, not a reconstructed summary. `t4-first-output/src/` freezes the first usable six authored files before cleanup; its README and SHA-256 manifest identify the actual capture date, contents, preview and limitations. The initial desktop/mobile viewport and full-page PNGs and `t4-initial-smoke.json` are genuine local Chrome captures. No source, note, hash manifest or screenshot in that first-output set was replaced during cleanup. The current source intentionally differs from it in the inspected corrections below.

## Inspection findings and corrections

| Finding observed after first-output capture | Live-source correction |
| --- | --- |
| Escaped quotes in selected-language CSS attribute selectors prevented the intended violet active-button state | Corrected selectors; browser smoke checks actual final background color after the lightweight transition |
| Intro's h2 label preceded the page h1 | Converted the label to an eyebrow paragraph and made the name h1 the focusable intro heading |
| Sticky expanded no-script mobile navigation could cover anchor targets | Header becomes sticky only after navigation enhancement; ordinary no-script anchors remain exposed and the fallback header stays static |
| Both root scroll padding and section scroll margin applied the same offset, leaving excessive space after anchor navigation | Use a single section/main scroll margin; tightened section-retention checks; retain the chosen target for shared desktop rows without trusting a stale hash after scrolling elsewhere |
| Initial English schema could be incomplete in metadata/status even if visible-key parity happened to match | Validate required metadata and status keys explicitly; malformed initial data leaves complete English HTML rather than enabling broken controls |
| Unused rollback status value, unused aria-current CSS selector and duplicate initial English flattening | Removed unnecessary state/selector and reused the validated initial bundle |

All public content was compared directly with the inventory: 20 exact course IDs and all localized titles/summaries per locale, ten reported skills, ten foundations and every public-copy row. The runtime contains no additional SQL-proficiency claim, fabricated project feature, medal total, qualification, employment statistic or copied private/reference asset. Structural HTML checks, relative paths, mandatory markers, IDs, source order, safe text updates, dependency/privacy patterns and authored budgets were inspected. Pattern checks are limited, not a comprehensive security audit or official HTML certification.

Two failed evidence-harness runs are preserved: `t4-smoke-run-01.json` (exit 1, Node assertion mistakenly referenced browser-only innerHeight) and `t4-smoke-run-02.json` (exit 1, color assertion read an active transition before its endpoint). The harness was corrected to use its viewport height and await the computed endpoint; these were not fabricated website defects. The explicitly marked redaction removes only the local repository root from their stack traces. Final browser results are in `t4-smoke-results.json`.

## Actual commands and environments

Executed from the actual repository root using existing bundled Python/Node executables; generic names below abbreviate those executable paths. README contains the Windows bundled-runtime setup. No command installed or fetched a package.

| Executed argument sequence | Exit / observation |
| --- | --- |
| `python -m http.server 8000 --bind 127.0.0.1 --directory src` | Running local preview at http://127.0.0.1:8000/; HTTP 200 in browser loads; server is a running process, not a claimed completed exit-0 command |
| `python -X utf8 docs/evidence/t4-source-check.py` | 0, final-source/English fallback/inventory/snapshot checks passed; Python 3.12.16, lxml 6.1.1 |
| `node --check src/assets/main.js` | 0 |
| `node --check src/assets/navigation.js` | 0 |
| `node --check src/assets/localization.js` | 0 |
| `node --check src/content/translations.js` | 0; all syntax checks used Node 24.22.3 |
| `node docs/evidence/t4-smoke.cjs` with existing NODE_PATH and a separate temporary T4_OUTPUT_DIR | Final exit 0; Playwright 1.62.1 / existing Google Chrome 158.0.8127.89 |

`git diff --check` returned native Git exit 2 solely for pre-existing trailing whitespace in `.gitignore` line 29; that file matches its initial SHA-256 and is preserved. Earlier PowerShell command wrappers surfaced this nonzero result as process exit 1; a direct subprocess captured Git’s native exit 2. `git diff --check -- AGENTS.md README.md LICENSES.md` returned 0. Final scope validation found only these three changed existing documents, six new source files and new T4 evidence; no deletions or out-of-scope additions. Requirements, content, design, diagrams, AI records and prior evidence match their initial hashes. Both Word files were unreadable for initial hashing; their size and modification timestamps remain unchanged, so byte equality is not claimed for them. HEAD is unchanged and `git diff --cached --exit-code` returns 0; the 45 index entries match HEAD. The initial index text capture was empty, so direct index-to-HEAD comparison was used instead. The source/results/screenshot records establish the observed T4 state, not a final release.

## Observed smoke results

- Nine locale/viewport combinations: EN/RU/KK at 1440×1000, 768×1000 and 375×900.
- Eight navigation destinations exercised in each combination, with stable fragment/focused heading and visibility below the header. The mobile/tablet disclosure closes with Escape and restores focus.
- Three locale controls: all localized visible keys, accessible labels, selected state, HTML lang, title and description match their bundles. Current Subjects section and active language-button focus remain after a switch.
- Each locale has 20 course entries, ten self-reported skills and ten separate academic foundations. Complete content is not hidden or truncated to fit.
- No document horizontal overflow at the checked widths, including 375 px. Actual normal-load console/page-error and failed-request lists are empty.
- JavaScript-disabled 375 px context retains complete English, twenty subjects and ordinary anchor navigation. Isolated invalid RU, missing-module and invalid-initial-English-metadata checks retain coherent/readable English and appropriate enabled/disabled controls.
- Reduced-motion media query sets the checked transition duration to 0s. This is not a full accessibility/motion audit.
- Fresh contexts made six first-party requests and decoded 77,370 authored bytes, equal to the six-file source size; both proposed budgets (10 requests / 1 MiB) passed locally. Observed cookies, localStorage and sessionStorage keys were empty and normal requests were all same-origin. Host-injected resources, caching/timing and deployed behavior are not measured.
- Genuine final screenshots include all three locales at all three sizes, full desktop/mobile pages and section/menu details. Source/hash/fence and final visual review were performed; the original wireframes/diagrams were not changed.

## Remaining limitations

Human translation review (including newly authored UI/menu/status labels), factual wording approval, full keyboard/screen-reader/contrast/accessibility review, cross-browser/device and zoom tests, exhaustive fallback/rollback/failure checks, independent manual tester review, formal AC-to-test mapping and hosted HTTPS/MIME/performance/privacy behavior remain for later authorized tasks. Professional links were transcribed exactly but not visited or checked for availability/ownership. The private reference's original filename/rights remain unconfirmed and no reference content is published. No teacher approval, deployment, release readiness or full WCAG/security conformance is claimed.

Word reports, AI exchanges, requirements/content/design baselines, prior evidence, .gitignore and submission/test/checkpoint files are preserved. Student review is required before Phase 2; no commit/push/tag/deployment or Task #05 occurs here.

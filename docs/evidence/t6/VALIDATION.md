# Task #06 validation record

7 December 2026, UTC+5. Current local source and actual results; no hosted/manual participant/teacher acceptance claim.

- 30 distinct local test cases, latest30PASS;35 CSV execution rows preserve five earlierFAIL attempts. All20AC mapped;18 locally covered,AC-15/AC-18 remain pending. Partial mechanics/security tests are not substituted for human/hosted acceptance.
- Chrome158.0.8127.108 and Edge158.0.4370.61, Playwright1.62.1, Node24.22.3, Python3.12.16, Git2.54.0.windows.1, Windows AMD64. Both browsers Chromium;Firefox/Safari untested.
- Each browser: nine375/768/1440×EN/RU/KK cases; all eight anchors, localized copy/meta/labels/alt,20subject descriptions, native keyboard/expanded states, bulk/state retention, semantics/typography, no overflow, reduced motion, empty storage, no normal console/failed-resource errors; three English no-JS widths and three locale-failure scenarios.
- Focused: approved content/medals/five artists, synthetic literal DOM attack, locale allowlist, text-only update trial, nine full visible-control keyboard traversals, reveal timing, hover elevation, reduced motion/API fallback, nine image-containment cases. Glyph check adds nine current script/font/keyboard cases, no screenshots.
- 10 requests /219757 decoded bytes at each tested width, initially and after sections, both browsers/DPR1. Limits10requests/1048576bytes unchanged; no hosted/DPR/network-timing inference.
- Privacy-copy omission corrected; former delay-sampling, native-scrolling and CRLF archive failures retained separately. Native smooth is disabled in default headless configuration; an isolated --enable-smooth-scrolling test gives 11→85→2406px and passes focus/locale/history. No claim that platform settings or student motion acceptance were fixed.
- Authored/history secret-pattern/path review, eight stripped WebPs, ignored originals, Git connectivity and local committed/current-source recovery are scoped checks, not proof of comprehensive security or remote backup. See security-results.json for final counts.
- Exactly two new screenshots: desktop-final.png and mobile-final.png. Both visually inspected; images/cards/captions remain contained/readable. Source/metadata checks confirm existing photo assets, old evidence, first prompt/output and baseline remain untouched in Git diff.

## Reproduce without overwriting recorded evidence

Use existing tools, no install. From the repository root in PowerShell:

```powershell
$tsisRuntime = Join-Path $env:USERPROFILE '.cache/codex-runtimes/codex-primary-runtime/dependencies'
& "$tsisRuntime/python/python.exe" -m http.server 8066 --bind 127.0.0.1 --directory src
# In another shell, define the same tsisRuntime and:
$env:NODE_PATH = "$tsisRuntime/node/node_modules"
$env:PREVIEW_URL = 'http://127.0.0.1:8066/'
$env:T6_OUTPUT_DIR = Join-Path $env:TEMP ('tsis06-recheck-' + [guid]::NewGuid().ToString())
$env:BROWSER_EXECUTABLE = 'C:/Program Files/Google/Chrome/Application/chrome.exe'
& "$tsisRuntime/python/python.exe" -X utf8 docs/evidence/t6/source-check.py
& "$tsisRuntime/node/bin/node.exe" docs/evidence/t6/browser-regression.cjs
# Repeat regression with a different fresh output directory and:
# $env:BROWSER_EXECUTABLE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
& "$tsisRuntime/node/bin/node.exe" docs/evidence/t6/glyph-check.cjs
& "$tsisRuntime/python/python.exe" -X utf8 docs/evidence/t6/security-check.py
# Focused interpolation requires this recorded environment setting:
$env:T6_ENABLE_SMOOTH = '1'
& "$tsisRuntime/node/bin/node.exe" docs/evidence/t6/focused-check.cjs
```

Focused reruns: set T6_ONLY_IDS (original IDs such as T-21,T-23) and T6_RESULTS_FILE to a fresh filename. Original focused IDs T-15-AUTO/T-16-KBD/T-18-LOCAL/T-20-EDIT map to stable CSV T-15/T-16/T-18/T-20. Full focused run optionally captures two images; the separate glyph check captures none. Scripts default to evidence directories, so always use fresh output paths. Clear selection/smoothing variables for unrelated reruns. `commands.json` records actual commands/exits; original run JSON remains authoritative.

## Pending review

Manual procedure and deployed-site procedure are in docs/04_testing.md. Obtain another uncoached participant's genuine results, student motion/translation feedback, actual public HTTPS/TLS/network/storage/performance and profile availability. No form/auth execution is claimed. Wider engines/devices/DPR/zoom/screen readers and comprehensive security remain unverified. Word/AI exchanges and Task#07 are outside this Phase1.

Final saved-record checks: exact CSV header;30distinct/latest30PASS and35total/five earlierFAIL;all20AC referenced withAC-15/18 explicitly pending;all evidence paths/JSON valid;two PNG integrity/dimensions checked;final JS/Python syntax and git diff --check exit0. Git HEAD/index unchanged;changed/new path allowlist passed, with prior tracked evidence/requirements/diagrams unchanged. See record-validation.json for actual file list.
